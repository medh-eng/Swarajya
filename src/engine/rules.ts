/* ============================================================
   YUDDH — rules: board state, legality, actions, events.
   Ported line-for-line from the prototype engine; the golden
   trace test proves the two produce identical games.
   ============================================================ */
import { frontCap, isKhind, isNight, isSea, isSwarajyaRules, isYuddhRules } from './ruleset';
import { CARDS, CARD_LIST, EMPIRES } from './cards';
import { RULES } from '../data';
import type {
  Action, CardDef, Check, EmpireId, GadEffect, GameEvent, GameState, Line, NewGameOptions,
  Player, PlayerIndex, SideConfig, Target, Unit, YantraTrigger
} from './types';

/* ---------------- helpers ---------------- */
export function rngFactory(seed: number): () => number {
  let s = (seed >>> 0) || 1;
  return function () {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: T[], rng: () => number): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildDeck(empire: EmpireId, ally: EmpireId): string[] {
  const deck: string[] = [];
  CARD_LIST.filter(c => c.empire === empire).forEach(c => { deck.push(c.id); deck.push(c.id); });
  CARD_LIST.filter(c => c.empire === ally).forEach(c => deck.push(c.id));
  CARD_LIST.filter(c => c.empire === 'neutral').forEach(c => deck.push(c.id));
  return deck;
}

export const other = (p: PlayerIndex): PlayerIndex => (1 - p) as PlayerIndex;

function log(st: GameState, msg: string, side?: number): void {
  st.log.push({ turn: st.turn, msg, side: side === undefined ? st.active : side });
  if (st.log.length > 240) st.log.shift();
}

export function pushEvent(st: GameState, e: GameEvent): void {
  if (!st.events) st.events = [];
  st.events.push(e);
}

export function drainEvents(st: GameState): GameEvent[] {
  const e = st.events || [];
  st.events = [];
  return e;
}

function makeUnit(st: GameState, cardId: string, owner: PlayerIndex): Unit {
  const c = CARDS[cardId];
  const u: Unit = {
    uid: st.nextUid++, cardId, name: c.name, sub: c.sub, glyph: c.glyph, empire: c.empire,
    atk: c.atk ?? 0, hp: c.hp ?? 0, maxHp: c.hp ?? 0, op: c.op ?? 0, range: c.range ?? 'melee',
    kw: (c.kw || []).slice(), owner,
    canAct: false, moved: false, attacked: false, smokeBroken: false
  };
  const lvl = (st.players[owner].upgrades && st.players[owner].upgrades[cardId]) || 0;
  if (lvl) { u.atk += lvl; u.hp += lvl; u.maxHp += lvl; u.upgraded = lvl; }
  const emp = st.players[owner].empire;
  if (emp === 'rajput' && u.kw.includes('veg')) u.atk += 1;
  if (emp === 'chola' && u.range === 'ranged') u.atk += 1;
  if (emp === 'chalukya' && u.kw.includes('raksha')) u.atk += 1;
  // Pratapgad-like Gads (DESIGN 3.1, `rakshaHp`): a Raksha unit raised while one stands is born with the bonus
  if (u.kw.includes('raksha')) { const b = raksaHpBonus(st, owner); if (b) { u.hp += b; u.maxHp += b; } }
  return u;
}

function makePlayer(st: GameState, side: 'p0' | 'p1', cfg: SideConfig): Player {
  const empire = cfg.empire, ally = cfg.ally || 'neutral';
  const emp = EMPIRES[empire];
  const baseHq = cfg.hq || (empire === 'chalukya' ? 28 : 24);
  const deckList = cfg.deck && cfg.deck.length ? cfg.deck.slice() : buildDeck(empire, ally);
  return {
    side, empire, ally,
    faction: cfg.faction || emp.name,
    hq: { name: cfg.capital || emp.capital, hp: baseHq, maxHp: baseHq },
    kosha: 1, maxKosha: cfg.startKosha || 1,
    deck: shuffle(deckList, st.rng),
    hand: [], discard: [],
    support: [], yantras: [], fatigue: 0,
    upgrades: cfg.upgrades || {},
    drawBonus: cfg.drawBonus || 0,
    counters: { ordersPlayed: 0, unitsThisTurn: 0 }
  };
}

function draw(st: GameState, pIdx: PlayerIndex, n?: number): void {
  // DESIGN 3.6 `escape`: the house at Agra is closed; the puzzle is played with the cards dealt at the start
  if (isEscape(st)) return;
  const p = st.players[pIdx];
  for (let i = 0; i < (n || 1); i++) {
    if (p.deck.length === 0) {
      p.fatigue += 1;
      p.hq.hp -= p.fatigue;
      log(st, `Deck exhausted — ${EMPIRES[p.empire].name} takes ${p.fatigue} attrition damage.`, pIdx);
      pushEvent(st, { t: 'attrition', owner: pIdx, dmg: p.fatigue, fatigue: p.fatigue });
      checkDeath(st);
      continue;
    }
    if (p.hand.length >= 10) { p.discard.push(p.deck.pop()!); continue; }
    p.hand.push(p.deck.pop()!);
  }
}

function checkDeath(st: GameState): void {
  if (st.over) return;
  const a = st.players[0].hq.hp <= 0;
  const b = st.players[1].hq.hp <= 0;
  if (!a && !b) return;
  st.over = true;
  if (a && b) st.winner = null;
  else st.winner = a ? 1 : 0;
  st.winReason = a && b ? 'both' : 'destroy';
  log(st, st.winner === null ? 'Both capitals burn. A draw.' : `${EMPIRES[st.players[st.winner].empire].name} wins the war.`, st.winner === null ? 0 : st.winner);
}

export function findUnit(st: GameState, owner: PlayerIndex, uid: number): { unit: Unit; line: Line } | null {
  const p = st.players[owner];
  let u = p.support.find(x => x.uid === uid);
  if (u) return { unit: u, line: 'support' };
  if (st.front.owner === owner) {
    u = st.front.units.find(x => x.uid === uid);
    if (u) return { unit: u, line: 'front' };
  }
  return null;
}

export function allUnits(st: GameState, owner: PlayerIndex): { unit: Unit; line: Line }[] {
  const out = st.players[owner].support.map(u => ({ unit: u, line: 'support' as Line }));
  if (st.front.owner === owner) st.front.units.forEach(u => out.push({ unit: u, line: 'front' }));
  return out;
}

function destroyUnit(st: GameState, owner: PlayerIndex, uid: number): void {
  const p = st.players[owner];
  let idx = p.support.findIndex(x => x.uid === uid);
  if (idx >= 0) {
    const [u] = p.support.splice(idx, 1);
    p.discard.push(u.cardId);
    log(st, `${u.name} is destroyed.`, owner);
  } else if (st.front.owner === owner) {
    idx = st.front.units.findIndex(x => x.uid === uid);
    if (idx >= 0) {
      const [u] = st.front.units.splice(idx, 1);
      p.discard.push(u.cardId);
      // DESIGN 3.6 `escape` (D-07): in Agra the guards seize whoever they catch; nobody is shown killed
      log(st, isEscape(st) ? `${u.name} is seized by the guards.` : `${u.name} falls on the Yudhbhumi.`, owner);
      if (st.front.units.length === 0) st.front.owner = null;
    }
  }
  // DESIGN 3.6 `escape`: if the Raje falls, the escape has failed
  const o = st.objective;
  if (!st.over && owner === 0 && o?.type === 'escape' && isSwarajyaRules(st.rules)
    && !allUnits(st, 0).some(x => x.unit.cardId === o.unit)) {
    st.over = true; st.winner = 1; st.winReason = 'escape';
    log(st, 'The Raje is taken. The escape has failed.', 1);
  }
}

/* ---------------- Gad: forts that change hands (DESIGN 3.1) ----------------
   A Gad is played to the Rajya line like a unit, has defence (hp) and no attack, and gives its
   owner a standing benefit while it stands. It is never truly "destroyed": an order that destroys
   outright (e.g. a Vighna Yantra trap) simply has no code path that reaches a Gad — the capture
   logic below only ever runs from ordinary hp damage. When its hp is beaten to 0 it flips to the
   side that struck the last blow, at a third of its defence, and its benefit now works for them. */
export const isGadCard = (cardId: string): boolean => CARDS[cardId]?.type === 'gad';
/** every Gad `owner` holds whose standing benefit is `effect` */
function gadsOf(st: GameState, owner: PlayerIndex, effect: GadEffect): Unit[] {
  return st.players[owner].support.filter(u => isGadCard(u.cardId) && CARDS[u.cardId].gad === effect);
}
/** the Raksha-health bonus a side's Pratapgad-like Gads grant (DESIGN 3.1, `rakshaHp`) */
function raksaHpBonus(st: GameState, owner: PlayerIndex): number {
  return isSwarajyaRules(st.rules) ? gadsOf(st, owner, 'rakshaHp').length : 0;
}

/** DESIGN 3.1 (`durgWard`, Chakan): how much weaker each attack on `owner`'s Durg is, one per such Gad */
export function durgWardOf(st: GameState, owner: PlayerIndex): number {
  return isSwarajyaRules(st.rules) ? gadsOf(st, owner, 'durgWard').length : 0;
}
/** Swarajya aura (`CardDef.gadWard`, Firangoji): how much weaker each blow on `owner`'s Gads is */
export function gadWardOf(st: GameState, owner: PlayerIndex): number {
  if (!isSwarajyaRules(st.rules)) return 0;
  return st.players[owner].support.reduce((n, u) => n + (isGadCard(u.cardId) ? 0 : (CARDS[u.cardId]?.gadWard ?? 0)), 0);
}

/** a Gad beaten to 0 health does not fall: it flips to `attacker`'s side at a third of its
    defence, and its standing benefit (if any) now works for them. Returns false if `uid` is not
    a Gad on `owner`'s Rajya line (it can never be anywhere else), so the caller destroys it as usual. */
function captureGad(st: GameState, owner: PlayerIndex, uid: number, attacker: PlayerIndex): boolean {
  const p = st.players[owner];
  const idx = p.support.findIndex(x => x.uid === uid);
  if (idx < 0 || !isGadCard(p.support[idx].cardId)) return false;
  const [u] = p.support.splice(idx, 1);
  const c = CARDS[u.cardId];
  // the bonus it gave its old side lapses the moment the banner comes down
  if (c.gad === 'rakshaHp') allUnits(st, owner).forEach(x => {
    if (x.unit.kw.includes('raksha')) { x.unit.hp = Math.max(1, x.unit.hp - 1); x.unit.maxHp = Math.max(1, x.unit.maxHp - 1); }
  });
  u.maxHp = Math.max(1, Math.ceil(u.maxHp / 3));
  u.hp = u.maxHp;
  u.owner = attacker;
  u.canAct = false; u.moved = false; u.attacked = false;
  delete u.routed;
  const np = st.players[attacker];
  if (np.support.length < 4) {
    np.support.push(u);
    // and now works for its new side
    if (c.gad === 'rakshaHp') allUnits(st, attacker).forEach(x => {
      if (x.unit.kw.includes('raksha') && x.unit.uid !== u.uid) { x.unit.hp += 1; x.unit.maxHp += 1; }
    });
  } else {
    p.discard.push(u.cardId); // no room to raise the banner; the fort is razed instead
  }
  log(st, `${u.name} falls — ${EMPIRES[np.empire].name} raises its banner over the Gad.`, attacker);
  pushEvent(st, { t: 'capture', owner: attacker, uid: u.uid, cardId: u.cardId, from: owner });
  checkCapture(st);
  return true;
}

/** DESIGN 3.6: the `capture` objective — player 0 wins once it holds every listed Gad. */
function checkCapture(st: GameState): void {
  if (st.over) return;
  const o = st.objective;
  if (o.type !== 'capture') return;
  const p0 = st.players[0];
  const held = (cardId: string) => p0.support.some(u => u.cardId === cardId)
    || (st.front.owner === 0 && st.front.units.some(u => u.cardId === cardId));
  if (o.forts.length && o.forts.every(held)) {
    st.over = true; st.winner = 0; st.winReason = 'capture';
    log(st, 'The banner is raised. The fort is taken.', 0);
  }
}

function damageUnit(st: GameState, owner: PlayerIndex, uid: number, amount: number, attacker?: PlayerIndex): void {
  const f = findUnit(st, owner, uid);
  if (!f) return;
  // Firangoji's watch on the walls: a blow aimed at a Gad (an order, a volley) is blunted
  if (attacker !== undefined && isGadCard(f.unit.cardId)) amount = Math.max(0, amount - gadWardOf(st, owner));
  const before = f.unit.hp;
  f.unit.hp -= amount;
  if (f.unit.hp <= 0) {
    if (attacker === undefined || !captureGad(st, owner, f.unit.uid, attacker)) destroyUnit(st, owner, uid);
  } else checkRout(st, f.unit, before);
}

/* ---------------- Morale and rout ----------------
   Yuddh rules. A blow that leaves a unit at or below a third of its health (rounded up),
   when it was above that line before, breaks it: it flees to the Rajya line and takes no
   action in its owner's next turn, then rallies. A routed unit strikes no counter-blow, and
   destroying one earns no Dharma (cutting down a fleeing man is no fair fight). Never
   routed: Raksha shield-walls, Legendary Warriors, Mahaveer (twice-honoured) units, and
   every unit of an army whose standard-bearer still stands, and every unit of an army at full Dharma. */
const MORALE = RULES.morale;
/** the health at or below which a blow breaks this unit */
export const routLine = (u: { maxHp: number }): number => Math.ceil(u.maxHp / MORALE.lineDivisor);
export function isSteadfast(st: GameState, u: Unit): boolean {
  // DESIGN 3.6 `escape`: no battle is fought in the house at Agra, so nobody breaks and flees
  if (isEscape(st)) return true;
  if (u.kw.some(k => MORALE.steadfastKeywords.has(k))) return true;
  if (MORALE.steadfastClasses.has(CARDS[u.cardId]?.sub ?? '')) return true;
  if ((u.rank ?? 0) >= MORALE.steadfastRank) return true;
  // the army of a Dharma Yuddha believes in its cause
  if (dharmaOf(st.players[u.owner]) >= DHARMA_MAX) return true;
  return allUnits(st, u.owner).some(x => MORALE.rallyCards.has(x.unit.cardId));
}
/** would a blow that leaves `u` with `hpAfter` (from `hpBefore`) break it? */
export function wouldRout(st: GameState, u: Unit, hpBefore: number, hpAfter: number): boolean {
  if (!isYuddhRules(st.rules) || u.routed || hpAfter <= 0) return false;
  const line = routLine(u);
  return hpBefore > line && hpAfter <= line && !isSteadfast(st, u);
}
function checkRout(st: GameState, u: Unit, hpBefore: number): void {
  if (!wouldRout(st, u, hpBefore, u.hp)) return;
  const owner = u.owner, p = st.players[owner];
  u.routed = 1;
  u.canAct = false;
  let fled = false;
  const fi = st.front.owner === owner ? st.front.units.indexOf(u) : -1;
  if (fi >= 0 && p.support.length < 4) {
    st.front.units.splice(fi, 1);
    p.support.push(u);
    if (st.front.units.length === 0) st.front.owner = null;
    fled = true;
  }
  log(st, fled ? `${u.name} breaks and flees to the Rajya line.` : `${u.name} breaks, but has nowhere to flee.`, owner);
  pushEvent(st, { t: 'rout', owner, uid: u.uid, fled });
}

function damageAll(st: GameState, owner: PlayerIndex, amount: number, attacker?: PlayerIndex): void {
  allUnits(st, owner).slice().forEach(x => damageUnit(st, owner, x.unit.uid, amount, attacker));
}

function damageHQ(st: GameState, owner: PlayerIndex, amount: number): void {
  const p = st.players[owner];
  p.hq.hp -= amount;
  log(st, `${EMPIRES[p.empire].name}'s Durg takes ${amount} damage.`, owner);
  // DESIGN 3.6 `raid`: every blow on the enemy Durg carries off plunder
  if (owner === 1 && amount > 0) addPlunder(st, amount);
  checkDeath(st);
}

/** DESIGN 3.6 (D-28), Swarajya rules only: the `raid` objective's plunder counter (player 0's).
    Reaching the target wins at once, unless the game is already decided. */
export function addPlunder(st: GameState, amount: number): void {
  const o = st.objective;
  if (o.type !== 'raid' || !isSwarajyaRules(st.rules) || amount <= 0) return;
  st.plunder = (st.plunder ?? 0) + amount;
  log(st, `Plunder: ${Math.min(st.plunder, o.plunder)} of ${o.plunder}.`, 0);
  if (!st.over && st.plunder >= o.plunder && st.players[0].hq.hp > 0) {
    st.over = true; st.winner = 0; st.winReason = 'raid';
    log(st, 'The pack-saddles are full. The raiders ride away.', 0);
  }
}

export function koshaCost(st: GameState, owner: PlayerIndex, card: CardDef): number {
  let c = card.cost;
  const pl = st.players[owner];
  const lvl = (pl.upgrades && pl.upgrades[card.id]) || 0;
  if (card.type !== 'unit' && lvl) c = Math.max(1, c - lvl);
  if (card.type === 'unit' && card.cost >= 3 && pl.empire === 'maurya' && (pl.counters.unitsThisTurn || 0) === 0) c = c - 1;
  if (isYuddhRules(st.rules) && card.type !== 'unit' && dharmaOf(pl) <= -DHARMA_MAX) c = Math.max(0, c - 1);
  // Ratra (DESIGN 3.4): traps are cheaper to lay in the dark
  if (card.type === 'yantra' && isNight(st)) c = Math.max(0, c - 1);
  return c;
}

/* ---------------- Dharma–Kuta ----------------
   Yuddh rules. Fighting face to face (a melee unit destroying an enemy in its own attack)
   moves a side toward Dharma; hidden traps, poison and spies toward Kuta. At +3 (Dharma
   Yuddha) the army's blows on the enemy Durg strike 1 harder; at −3 (Kuta Yuddha) its
   orders and Yantras cost 1 less. The meter can swing back and forth all battle. */
export const DHARMA_MAX = RULES.dharmaMax;
const KUTA_CARDS = RULES.kutaCards;
export const dharmaOf = (p: Player): number => p.dharma ?? 0;
function shiftDharma(st: GameState, idx: PlayerIndex, delta: number, why: string): void {
  if (!isYuddhRules(st.rules)) return;
  const p = st.players[idx];
  const v = Math.max(-DHARMA_MAX, Math.min(DHARMA_MAX, dharmaOf(p) + delta));
  if (v === dharmaOf(p)) return;
  p.dharma = v;
  if (v === DHARMA_MAX && delta > 0) log(st, `${p.faction} fights a Dharma Yuddha: its blows on the Durg strike harder.`, idx);
  if (v === -DHARMA_MAX && delta < 0) log(st, `${p.faction} wages a Kuta Yuddha: its orders and Yantras cost less.`, idx);
  pushEvent(st, { t: 'dharma', owner: idx, value: v, delta, why });
}

/* ---------------- game creation ---------------- */
export function newGame(opts: NewGameOptions): GameState {
  const st = {
    seed: opts.seed === undefined ? 1 : opts.seed,
    turn: 1, active: 0, over: false, winner: null, winReason: null,
    log: [], nextUid: 1, events: [],
    front: { owner: null, units: [] },
    players: [] as unknown as [Player, Player],
    aiLevel: opts.aiLevel || 'normal',
    objective: opts.objective || { type: 'destroy' },
    scenarioId: opts.scenarioId || null,
    scenarioName: opts.scenarioName || null,
    rules: opts.rules || 'classic',
    season: isYuddhRules(opts.rules) ? opts.season || 'sharad' : undefined,
    ...(isSwarajyaRules(opts.rules) && opts.frontSize ? { frontSize: opts.frontSize } : {}),
    ...(isSwarajyaRules(opts.rules) && opts.reinforce ? { reinforce: (Array.isArray(opts.reinforce) ? opts.reinforce : [opts.reinforce]).map(w => ({ ...w, cards: w.cards.slice(), done: false })) } : {}),
    ...(isSwarajyaRules(opts.rules) && opts.objective?.type === 'escape' ? { watch: opts.objective.watch } : {}),
    ...(isSwarajyaRules(opts.rules) && opts.sea ? { sea: true } : {}),
    ...(isSwarajyaRules(opts.rules) && opts.night ? { night: true, ...(opts.nightRaider !== undefined ? { nightRaider: opts.nightRaider } : {}) } : {}),
    rng: () => 0
  } as GameState;
  st.rng = rngFactory(st.seed);
  (st.players as Player[]).push(makePlayer(st, 'p0', opts.player));
  (st.players as Player[]).push(makePlayer(st, 'p1', opts.enemy));

  const preset = opts.preset || {};
  (preset.enemyFront || []).slice(0, frontCap(st)).forEach(cardId => {
    const u = makeUnit(st, cardId, 1);
    u.canAct = true;
    st.front.units.push(u);
  });
  if (st.front.units.length) st.front.owner = 1;
  (preset.playerFront || []).slice(0, frontCap(st)).forEach(cardId => {
    if (st.front.owner !== null) return;
    const u = makeUnit(st, cardId, 0);
    u.canAct = true;
    st.front.units.push(u);
    st.front.owner = 0;
  });
  (preset.enemySupport || []).forEach(cardId => { const u = makeUnit(st, cardId, 1); u.canAct = true; st.players[1].support.push(u); });
  (preset.playerSupport || []).forEach(cardId => { const u = makeUnit(st, cardId, 0); u.canAct = true; st.players[0].support.push(u); });

  /* DESIGN 3.5 (Bhet): wound the side's preset commander if it has one on the front, else
     take the same fraction off its own Durg. Never leaves a unit or Durg below 1 hp. */
  const woundSide = (idx: PlayerIndex, frac: number | undefined): void => {
    if (!frac) return;
    const commander = st.front.owner === idx ? st.front.units[0] : undefined;
    if (commander) commander.hp = Math.max(1, commander.hp - Math.round(commander.maxHp * frac));
    else { const hq = st.players[idx].hq; hq.hp = Math.max(1, hq.hp - Math.round(hq.maxHp * frac)); }
  };
  woundSide(0, preset.playerWoundFrac);
  woundSide(1, preset.enemyWoundFrac);

  draw(st, 0, opts.player.handSize || 4);
  draw(st, 1, opts.enemy.handSize || 4);
  if (opts.player.openingHand && opts.player.openingHand.length) {
    const p0 = st.players[0];
    const wanted = opts.player.openingHand.slice();
    // put the randomly drawn cards back, then take the scripted ones out
    p0.deck.push(...p0.hand);
    shuffle(p0.deck, st.rng);
    wanted.forEach(cid => {
      const i = p0.deck.indexOf(cid);
      if (i >= 0) p0.deck.splice(i, 1);
    });
    p0.hand = wanted;
  }
  startTurn(st, 0, true);
  log(st, 'The war begins.', 0);
  return st;
}

function startTurn(st: GameState, idx: PlayerIndex, first?: boolean): void {
  if (st.over) return;
  const p = st.players[idx];
  st.active = idx;
  p.maxKosha = Math.min(12, p.maxKosha + 1);
  p.kosha = p.maxKosha;
  // Hemanta: the harvest is in, and every treasury holds one more
  if (isYuddhRules(st.rules) && st.season === 'hemanta') p.kosha += 1;
  // army surgeons tend the most wounded
  if (isYuddhRules(st.rules)) {
    allUnits(st, idx).filter(x => x.unit.cardId === 'm_shalya_vaidya').forEach(sv => {
      const hurt = allUnits(st, idx).map(x => x.unit).filter(u => u.hp < u.maxHp).sort((a, b) => (b.maxHp - b.hp) - (a.maxHp - a.hp))[0];
      if (!hurt) return;
      const amount = Math.min(2, hurt.maxHp - hurt.hp);
      hurt.hp += amount;
      log(st, `${sv.unit.name} tends ${hurt.name} (+${amount}).`, idx);
      pushEvent(st, { t: 'heal', owner: idx, uid: hurt.uid, amount, by: sv.unit.uid });
    });
  }
  p.counters.unitsThisTurn = 0;
  p.counters.mantraThisTurn = false;
  allUnits(st, idx).forEach(x => {
    // a Gad never acts: it only ever sits on the Rajya line and gives its standing benefit
    if (isGadCard(x.unit.cardId)) return;
    x.unit.canAct = true;
    x.unit.moved = false;
    x.unit.attacked = false;
    // a routed unit loses this turn, and rallies at the start of the next
    if (x.unit.routed === 2) {
      delete x.unit.routed;
      log(st, `${x.unit.name} rallies.`, idx);
      pushEvent(st, { t: 'rally', owner: idx, uid: x.unit.uid });
    } else if (x.unit.routed === 1) {
      x.unit.routed = 2;
      x.unit.canAct = false;
    }
  });
  if (!first) draw(st, idx, 1 + (p.drawBonus || 0));
  log(st, `${EMPIRES[p.empire].name} — turn begins.`, idx);
  arriveReinforcements(st, idx);

  // Gad upkeep (DESIGN 3.1): the standing benefit of every fort this side holds
  if (isSwarajyaRules(st.rules)) {
    const kosha1 = gadsOf(st, idx, 'kosha1').length;
    if (kosha1) {
      p.kosha = Math.min(p.maxKosha + kosha1, p.kosha + kosha1);
      log(st, `${EMPIRES[p.empire].name}'s forts yield ${kosha1} Kosha.`, idx);
    }
    const drawEvery2 = gadsOf(st, idx, 'drawEvery2').length;
    if (drawEvery2 && st.turn % 2 === 0) {
      draw(st, idx, drawEvery2);
      log(st, `${EMPIRES[p.empire].name}'s forts supply an extra card.`, idx);
    }
  }

  // clock objectives, checked when a new round begins
  const o = st.objective;
  // a Durg that fell to attrition earlier in this same turn-start has already decided the game:
  // the clock must not overwrite that loss with a 'survived' win (found in the ch06 playtest, session 11).
  // Classic rules keep the old order so the golden traces replay unchanged.
  if (st.over && isYuddhRules(st.rules)) return;
  if (idx === 0 && o.turns && st.turn > o.turns) {
    if (o.type === 'survive') {
      st.over = true; st.winner = 0; st.winReason = 'survive';
      log(st, 'The enemy host disperses. The line held.', 0);
    } else if (o.type === 'deadline') {
      st.over = true; st.winner = 1; st.winReason = 'deadline';
      log(st, 'Reinforcements arrive. The moment has passed.', 1);
    } else if (o.type === 'capture') {
      st.over = true; st.winner = 1; st.winReason = 'capture';
      log(st, 'The defenders hold; the moment has passed.', 1);
    } else if (o.type === 'escape') {
      st.over = true; st.winner = 1; st.winReason = 'escape';
      log(st, 'The order comes to move the Raje to another house. The chance has passed.', 1);
    } else if (o.type === 'raid') {
      st.over = true; st.winner = 1; st.winReason = 'raid';
      log(st, 'The imperial relief is near. The raiders must go with what they have.', 1);
    }
  }
  if (idx === 0) checkCapture(st);
}

/** DESIGN 3.12 (Swarajya rules only): scripted reinforcements join their side's Rajya line at the start
    of the named turn, as far as there is room (a full line turns the rest away). They may act at once.
    A scenario may script several waves, for either side (Salher: two relief armies). */
function arriveReinforcements(st: GameState, idx: PlayerIndex): void {
  if (!st.reinforce || !isSwarajyaRules(st.rules)) return;
  for (const r of st.reinforce) {
    if (r.done || r.side !== idx || st.turn < r.turn) continue;
    const p = st.players[idx];
    const came: string[] = [];
    const left: string[] = [];
    r.cards.forEach(cardId => {
      if (p.support.length >= 4) { left.push(cardId); return; }
      const u = makeUnit(st, cardId, idx);
      u.canAct = true;
      p.support.push(u);
      came.push(u.name);
      pushEvent(st, { t: 'deploy', owner: idx, uid: u.uid, cardId });
      shiftWatch(st, CARDS[cardId]?.watch ?? 0);
    });
    if (came.length) log(st, `Reinforcements arrive: ${came.join(', ')}.`, idx);
    if (r.wait && left.length) { r.cards = left; log(st, `More reinforcements wait for room on the line.`, idx); }
    else r.done = true;
  }
}

/* ---------- Yantra resolution ---------- */
function fireYantra(st: GameState, owner: PlayerIndex, trigger: YantraTrigger): { card: CardDef; power: number } | null {
  const p = st.players[owner];
  if (!p || !p.yantras || !p.yantras.length) return null;
  const idx = p.yantras.findIndex(y => {
    const c = CARDS[y.cardId];
    return c && c.trigger === trigger;
  });
  if (idx < 0) return null;
  const [y] = p.yantras.splice(idx, 1);
  const c = CARDS[y.cardId];
  p.discard.push(y.cardId);
  log(st, `${EMPIRES[p.empire].name} springs a ${c.name}.`, owner);
  pushEvent(st, { t: 'yantra', owner, cardId: y.cardId });
  return { card: c, power: c.power || 0 };
}

/* ---------------- legality ---------------- */
const hasGuard = (list: Unit[]) => list.some(u => u.kw.includes('raksha') && !CARDS[u.cardId]?.neutralStructure);

/** promotion: ranks a unit can earn by destroying enemies (Yuddh rules) */
export const MAX_RANK = RULES.ranks.length - 1;

/** the four seasons a Yuddh battle can be fought in, and what each changes */
/** the damage a unit deals when it strikes (Grishma haze blunts archers) */
export function strikeDamage(st: GameState, a: Unit, target?: { cardId: string; owner?: PlayerIndex }): number {
  if (!isYuddhRules(st.rules)) return a.atk;
  let d = a.atk;
  // a standard-bearer's morale: +1 for his comrades on the Yudhbhumi
  if (a.cardId !== 'm_raja_dhwaja' && st.front.units.includes(a)
    && allUnits(st, a.owner).some(x => x.unit.cardId === 'm_raja_dhwaja')) d += 1;
  if (st.season === 'grishma' && a.range === 'ranged') d = Math.max(Math.min(1, d), d - 1);
  // Ratra (DESIGN 3.4): you cannot see the target (one penalty only, not stacked on Grishma's haze)
  if (isNight(st) && st.season !== 'grishma' && a.range === 'ranged') d = Math.max(Math.min(1, d), d - 1);
  if (target && isElephant(target)) d += CARDS[a.cardId]?.vsElephant ?? 0;
  // DESIGN 3.1 `shipsAtk` (a sea fort such as Sindhudurg): while it stands, its side's ships strike 1 harder
  if (isSwarajyaRules(st.rules) && isShip(a)) d += gadsOf(st, a.owner, 'shipsAtk').length;
  // Swarajya: siege guns hit forts harder; a killedar on the walls blunts every blow on them
  if (target && isSwarajyaRules(st.rules) && isGadCard(target.cardId)) {
    d += CARDS[a.cardId]?.vsGad ?? 0;
    if (target.owner !== undefined) d = Math.max(0, d - gadWardOf(st, target.owner));
  }
  return d;
}

export const SEASONS = RULES.seasons;
export const RANK_NAMES = RULES.ranks;

/** unit classes fast enough to advance and strike in the same turn (Yuddh rules) */
const CHARGE_CLASSES = RULES.chargeClasses;
/** a horseman: any unit whose class names cavalry (Shiledar, Bargir, a Sarnaubat's horse...), or one that charges */
export const isCavalry = (u: { cardId: string }): boolean => /cavalry/i.test(CARDS[u.cardId]?.sub ?? '') || canCharge(u);
export const canCharge = (u: { cardId: string }): boolean => CHARGE_CLASSES.has(CARDS[u.cardId]?.sub ?? '');
export const isElephant = (u: { cardId: string }): boolean => /Elephant/.test(CARDS[u.cardId]?.sub ?? '');
/** a ship (DESIGN 3.13): galleys, warships, frigates */
export const isShip = (u: { cardId: string }): boolean => !!CARDS[u.cardId]?.ship;

export function canAttack(st: GameState, pIdx: PlayerIndex, attackerUid: number, target: Target): Check {
  if (st.over) return { ok: false, reason: 'Game over' };
  if (pIdx !== st.active) return { ok: false, reason: 'Not your turn' };
  const p = st.players[pIdx];
  const found = findUnit(st, pIdx, attackerUid);
  if (!found) return { ok: false, reason: 'No such unit' };
  const a = found.unit;
  if (isGadCard(a.cardId)) return { ok: false, reason: 'A Gad has no attack of its own' };
  if (CARDS[a.cardId]?.neutralStructure) return { ok: false, reason: 'It belongs to no side and only defends itself' };
  if (!a.canAct || a.attacked) return { ok: false, reason: 'Already acted' };
  const yuddh = isYuddhRules(st.rules);
  // DESIGN 3.13 At sea: a ship under sail closes and fires in the same turn, as cavalry charge on land
  const sails = isSea(st) && isShip(a);
  if (yuddh && a.moved && !canCharge(a) && !sails && a.surge !== st.turn) return { ok: false, reason: 'It advanced this turn; only cavalry and chariots can charge straight in' };
  if (yuddh && a.moved && st.season === 'varsha') return { ok: false, reason: 'Monsoon mud: no unit can advance and charge in the same turn' };
  if (p.kosha < a.op) return { ok: false, reason: 'Not enough Kosha' };
  const fromSupport = found.line === 'support';

  if (target.kind === 'hq') {
    if (target.owner === pIdx) return { ok: false, reason: 'Own capital' };
    if (fromSupport) return { ok: false, reason: 'Only from the Yudhbhumi' };
    if (st.front.owner !== pIdx) return { ok: false, reason: 'You do not hold the Yudhbhumi' };
    // DESIGN 3.6 `escape`: the gate is no Durg to batter; only the Raje passes it, and the guards on it do not stop a basket
    if (isEscape(st)) { const why = escapeBlock(st, pIdx, a); return why ? { ok: false, reason: why } : { ok: true }; }
    // classic rules: Raksha guards protect units only. Yuddh rules: a Raksha on the defender's
    // Rajya line stands before the Durg and must fall first.
    if (yuddh && hasGuard(st.players[target.owner].support)) return { ok: false, reason: 'A Raksha unit guards the Durg; strike it first' };
    return { ok: true };
  }

  if (target.owner === pIdx) return { ok: false, reason: 'Friendly unit' };
  // DESIGN 3.6 `escape`: in the emperor's city the Raje's people draw no blade (and no fight is played, D-07)
  if (isEscape(st) && pIdx === 0) return { ok: false, reason: 'No blade is drawn in the emperor\'s city' };
  const f = findUnit(st, target.owner, target.uid);
  if (!f) return { ok: false, reason: 'No such target' };
  if (f.unit.kw.includes('dhuan') && !f.unit.smokeBroken) return { ok: false, reason: 'Hidden by Dhuan' };
  // Swarajya: siege guns (`vsGad`) bombard an enemy Gad from their own Rajya line, over any Raksha
  const bombard = isSwarajyaRules(st.rules) && !!CARDS[a.cardId]?.vsGad && isGadCard(f.unit.cardId);
  if (fromSupport && f.line !== 'front' && !bombard) return { ok: false, reason: 'From your Rajya line you can only strike the Yudhbhumi' };

  const sameLine = f.line === 'front' ? st.front.units : st.players[target.owner].support;
  if (!bombard && hasGuard(sameLine) && !f.unit.kw.includes('raksha')) return { ok: false, reason: 'A Raksha unit shields this one' };
  return { ok: true };
}

export function canMove(st: GameState, pIdx: PlayerIndex, uid: number): Check {
  if (st.over) return { ok: false, reason: 'Game over' };
  if (pIdx !== st.active) return { ok: false, reason: 'Not your turn' };
  const p = st.players[pIdx];
  const found = findUnit(st, pIdx, uid);
  if (!found || found.line !== 'support') return { ok: false, reason: 'Only from the Rajya line' };
  const u = found.unit;
  if (isGadCard(u.cardId)) return { ok: false, reason: 'A Gad cannot leave the Rajya line' };
  if (isSwarajyaRules(st.rules) && CARDS[u.cardId]?.static) return { ok: false, reason: CARDS[u.cardId]?.watch ? 'A guard keeps to its post' : 'Siege guns cannot leave the Rajya line' };
  if (isSea(st) && !isShip(u)) return { ok: false, reason: 'At sea: only ships can put out onto the open water' };
  if (!u.canAct || u.moved) return { ok: false, reason: 'Already acted' };
  if (isYuddhRules(st.rules) && u.attacked) return { ok: false, reason: 'It has already attacked this turn' };
  if (p.kosha < u.op) return { ok: false, reason: 'Not enough Kosha' };
  if (st.front.owner !== null && st.front.owner !== pIdx) return { ok: false, reason: 'The enemy holds the Yudhbhumi' };
  if (st.front.units.length >= frontCap(st)) return { ok: false, reason: isKhind(st) ? 'The pass is full: only ' + frontCap(st) + ' can stand in the Khind' : 'The Yudhbhumi is full' };
  return { ok: true };
}

/** DESIGN 3.3, Ganim ("strike and fade"), Swarajya rules only: after attacking, a Ganim unit may
    pull back from the Yudhbhumi to the Rajya line at no Kosha cost, if there is room. It cannot be
    counter-charged there next turn because it is no longer on the front. */
export function canFallback(st: GameState, pIdx: PlayerIndex, uid: number): Check {
  if (st.over) return { ok: false, reason: 'Game over' };
  if (pIdx !== st.active) return { ok: false, reason: 'Not your turn' };
  if (!isSwarajyaRules(st.rules)) return { ok: false, reason: 'Ganim is a Swarajya rule' };
  const found = findUnit(st, pIdx, uid);
  if (!found || found.line !== 'front') return { ok: false, reason: 'Only from the Yudhbhumi' };
  const u = found.unit;
  if (!u.kw.includes('ganim')) return { ok: false, reason: 'Only a Ganim unit can fall back' };
  if (!u.attacked) return { ok: false, reason: 'It must attack first' };
  if (st.players[pIdx].support.length >= 4) return { ok: false, reason: 'The Rajya line is full' };
  return { ok: true };
}

export function canPlay(st: GameState, pIdx: PlayerIndex, handIdx: number, target?: Target | null): Check {
  if (st.over) return { ok: false, reason: 'Game over' };
  if (pIdx !== st.active) return { ok: false, reason: 'Not your turn' };
  const p = st.players[pIdx];
  const cardId = p.hand[handIdx];
  if (!cardId) return { ok: false, reason: 'No such card' };
  const c = CARDS[cardId];
  if (p.kosha < koshaCost(st, pIdx, c)) return { ok: false, reason: 'Not enough Kosha' };
  if ((c.type === 'unit' || c.type === 'gad') && p.support.length >= 4) return { ok: false, reason: 'Rajya line is full' };
  if (c.id === 'm_sindhu_nauka' && ferryable(st, pIdx).length === 0) return { ok: false, reason: 'No ready unit on your Rajya line can cross' };
  if (c.type === 'yantra' && p.yantras.length >= 2) return { ok: false, reason: 'You have two Yantras set' };
  if (c.target === 'enemyUnit') {
    if (!target || target.kind !== 'unit') return { ok: false, reason: 'Choose an enemy unit' };
    const f = findUnit(st, target.owner, target.uid);
    if (!f || target.owner === pIdx) return { ok: false, reason: 'Choose an enemy unit' };
    if (f.unit.kw.includes('dhuan') && !f.unit.smokeBroken) return { ok: false, reason: 'Hidden by Dhuan' };
  }
  if (c.target === 'enemyGad') {
    if (!target || target.kind !== 'unit' || target.owner === pIdx) return { ok: false, reason: 'Choose an enemy Gad' };
    const f = findUnit(st, target.owner, target.uid);
    if (!f || !isGadCard(f.unit.cardId)) return { ok: false, reason: 'Choose an enemy Gad' };
  }
  return { ok: true };
}

/** units that Sindhu Nauka can ferry: ready, on the Rajya line, room and right to hold the Yudhbhumi; strongest first */
function ferryable(st: GameState, pIdx: PlayerIndex): Unit[] {
  if (st.front.owner !== null && st.front.owner !== pIdx) return [];
  const room = frontCap(st) - st.front.units.length;
  return st.players[pIdx].support.filter(u => u.canAct && !u.moved && !u.attacked && (!isSea(st) || isShip(u))).sort((a, b) => b.atk - a.atk).slice(0, Math.max(0, room));
}

/* ---------------- effects ---------------- */
function applyDeploy(st: GameState, pIdx: PlayerIndex, unit: Unit, line: Line): void {
  const c = CARDS[unit.cardId];
  const p = st.players[pIdx];
  switch (c.deploy) {
    case 'draw1': draw(st, pIdx, 1); break;
    case 'drawKosha': draw(st, pIdx, 1); p.kosha = Math.min(p.maxKosha + 1, p.kosha + 1); break;
    case 'kosha1': p.kosha = Math.min(p.maxKosha + 1, p.kosha + 1); break;
    case 'buffLine': {
      const list = line === 'front' ? st.front.units : p.support;
      list.forEach(u => { if (u.uid !== unit.uid) u.atk += 1; });
      break;
    }
    case 'buffAll': allUnits(st, pIdx).forEach(x => { x.unit.atk += 1; }); break;
    case 'kosha2': p.kosha = Math.min(p.maxKosha + 2, p.kosha + 2); break;
    case 'setYantra':
      p.yantras.push({ cardId: 'y_pratikar', uid: st.nextUid++ });
      log(st, `${unit.name} sets a hidden Pratikar Yantra.`, pIdx);
      pushEvent(st, { t: 'yantraSet', owner: pIdx });
      shiftDharma(st, pIdx, -1, 'a hidden trap');
      break;
    case 'hillVolley':
      if (st.front.owner === other(pIdx)) [...st.front.units].forEach(u => damageUnit(st, other(pIdx), u.uid, 1));
      break;
    case 'drawHeal': draw(st, pIdx, 1); p.hq.hp = Math.min(p.hq.maxHp, p.hq.hp + 2); break;
    case 'disarmDraw': {
      // Bahirji Naik (Swarajya): the enemy's hidden traps are found out and come to nothing
      const foe = st.players[other(pIdx)];
      if (foe.yantras.length) {
        log(st, `${unit.name} finds out ${foe.yantras.length === 1 ? 'a hidden Yantra' : `${foe.yantras.length} hidden Yantras`}; they come to nothing.`, pIdx);
        foe.yantras.forEach(y => { foe.discard.push(y.cardId); pushEvent(st, { t: 'yantra', owner: other(pIdx), cardId: y.cardId }); });
        foe.yantras.length = 0;
      }
      draw(st, pIdx, 1);
      break;
    }
    case 'gadDamageAll': {
      // Mirza Raja Jai Singh (Swarajya): the siege batteries open on every enemy fort at once.
      // Struck by pIdx, so a fort beaten to 0 is captured, not destroyed (DESIGN 3.1).
      const foe = other(pIdx);
      const gads = st.players[foe].support.filter(u => isGadCard(u.cardId)).map(u => u.uid);
      if (gads.length) log(st, `${unit.name}'s batteries open on ${gads.length === 1 ? 'the enemy fort' : `${gads.length} enemy forts`}.`, pIdx);
      gads.forEach(uid => damageUnit(st, foe, uid, 2, pIdx));
      break;
    }
    case 'rallyAll': {
      // Suryaji Malusare (Swarajya): the men who broke are brought back into the fight at once
      allUnits(st, pIdx).forEach(x => {
        if (!x.unit.routed) return;
        delete x.unit.routed;
        if (!x.unit.attacked) x.unit.canAct = true;
        log(st, `${unit.name} rallies ${x.unit.name}.`, pIdx);
        pushEvent(st, { t: 'rally', owner: pIdx, uid: x.unit.uid });
      });
      break;
    }
    case 'buffAllBoth':
      // Chhatrapati Shivaji Maharaj (Swarajya, after the coronation): every unit of his side +1/+1
      allUnits(st, pIdx).forEach(x => { if (x.unit.uid === unit.uid || isGadCard(x.unit.cardId)) return; x.unit.atk += 1; x.unit.hp += 1; x.unit.maxHp += 1; });
      break;
    case 'buffShips':
      // Daulat Khan (Swarajya): the admiral's fleet, every other ship of his side +1 attack
      allUnits(st, pIdx).forEach(x => { if (x.unit.uid !== unit.uid && isShip(x.unit)) x.unit.atk += 1; });
      break;
    case 'buffCavalry':
      // Hambirrao Mohite (Swarajya): the senapati's horse
      allUnits(st, pIdx).forEach(x => { if (x.unit.uid !== unit.uid && isCavalry(x.unit)) x.unit.atk += 1; });
      break;
    case 'elephantBuff':
      allUnits(st, pIdx).forEach(x => { if (isElephant(x.unit)) { x.unit.atk += 1; x.unit.hp += 1; x.unit.maxHp += 1; } });
      break;
  }
}

/** DESIGN 3.6 `escape` (Agra), Swarajya rules only */
export function isEscape(st: GameState): boolean {
  return st.objective?.type === 'escape' && isSwarajyaRules(st.rules);
}
/** the escape puzzle: the guards' watch rises or falls (never below 0) */
function shiftWatch(st: GameState, delta: number): void {
  if (!isEscape(st) || !delta) return;
  st.watch = Math.max(0, (st.watch ?? 0) + delta);
  log(st, delta < 0
    ? (st.watch === 0 ? 'The guards no longer search the baskets.' : `The guards search the baskets less closely (watch ${st.watch}).`)
    : `The watch on the house is tightened (watch ${st.watch}).`, delta < 0 ? 0 : 1);
}
/** the escape puzzle: why the escaper cannot leave by the gate now, or null if it can */
export function escapeBlock(st: GameState, pIdx: PlayerIndex, a: Unit): string | null {
  const o = st.objective;
  if (o.type !== 'escape') return null;
  if (pIdx !== 0 || a.cardId !== o.unit) return 'Only the Raje can leave by the gate';
  if ((st.watch ?? 0) > 0) return `The guards still search every basket (watch ${st.watch})`;
  if (!st.players[0].support.some(u => CARDS[u.cardId]?.decoy)) return 'The empty bed would be noticed: someone must lie in it';
  return null;
}

/** Ganimi Kava: your most wounded unit on the Yudhbhumi falls back to your Rajya line (room allowing) */
function withdrawWounded(st: GameState, pIdx: PlayerIndex): void {
  if (st.front.owner !== pIdx || !st.front.units.length) return;
  const p = st.players[pIdx];
  if (p.support.length >= 4) return;
  const u = [...st.front.units].sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp) || a.hp - b.hp)[0];
  st.front.units.splice(st.front.units.indexOf(u), 1);
  p.support.push(u);
  if (!st.front.units.length) st.front.owner = null;
  log(st, `${u.name} falls back to the Rajya line.`, pIdx);
  pushEvent(st, { t: 'fallback', owner: pIdx, uid: u.uid });
}

function applyOrder(st: GameState, pIdx: PlayerIndex, cardId: string, target?: Target | null): void {
  const p = st.players[pIdx];
  const t = target as Extract<Target, { kind: 'unit' }>;
  switch (cardId) {
    case 'n_aakraman': damageUnit(st, t.owner, t.uid, 2, pIdx); break;
    case 'n_sena_bhojan': p.hq.hp = Math.min(p.hq.maxHp, p.hq.hp + 4); break;
    case 'n_yudh_niti': draw(st, pIdx, 2); break;
    case 'n_visha_baan': damageAll(st, other(pIdx), 1, pIdx); break;
    case 'm_arthashastra': draw(st, pIdx, 1); p.kosha = Math.min(p.maxKosha + 1, p.kosha + 2); break;
    case 'g_swarn_yug': draw(st, pIdx, 2); p.hq.hp = Math.min(p.hq.maxHp, p.hq.hp + 3); break;
    case 'c_shilpa': p.hq.hp = Math.min(p.hq.maxHp, p.hq.hp + 5); p.kosha = Math.min(p.maxKosha + 1, p.kosha + 1); break;
    case 'ch_vyapari': p.kosha = Math.min(p.maxKosha + 1, p.kosha + 2); break;
    case 'r_kshatra': if (st.front.owner === pIdx) st.front.units.forEach(u => { u.atk += 2; }); break;
    case 's_agni': damageUnit(st, t.owner, t.uid, 5, pIdx); break;
    case 's_chakravyuha': damageAll(st, other(pIdx), 2, pIdx); break;
    case 'nd_nanda_kosha': p.kosha = Math.min(p.maxKosha + 2, p.kosha + 3); break;
    case 'm_sindhu_nauka':
      // river boats: up to two ready units cross free and may strike at once
      ferryable(st, pIdx).slice(0, 2).forEach(u => {
        p.support.splice(p.support.indexOf(u), 1);
        if (st.front.owner === null) st.front.owner = pIdx;
        st.front.units.push(u);
        u.moved = true; u.surge = st.turn;
        log(st, `${u.name} crosses the river to the Yudhbhumi.`, pIdx);
        pushEvent(st, { t: 'move', owner: pIdx, uid: u.uid });
      });
      break;
    case 'm_garuda_vyuha': allUnits(st, pIdx).forEach(x => { x.unit.atk += 1; x.unit.surge = st.turn; }); break;
    case 'm_makara_vyuha':
      if (st.front.owner === pIdx && st.front.units.length) st.front.units.forEach(u => { u.hp += 2; u.maxHp += 2; });
      else p.support.forEach(u => { u.hp += 1; u.maxHp += 1; });
      break;
    case 's_ashwamedha':
      allUnits(st, pIdx).forEach(x => { x.unit.atk += 2; x.unit.hp += 2; x.unit.maxHp += 2; });
      break;
    default: {
      // orders described by data (cards.json): power → damage to the target, hqDamage → its Durg, draw, dharma
      const c = CARDS[cardId];
      if (c.power && t && t.kind === 'unit') {
        // Wagh Nakh (Swarajya): a Legendary victim takes `powerVsLegendary` instead of `power`
        const victim = findUnit(st, t.owner, t.uid);
        const legendary = !!victim && CARDS[victim.unit.cardId]?.rarity === 'legendary';
        damageUnit(st, t.owner, t.uid, legendary && c.powerVsLegendary ? c.powerVsLegendary : c.power, pIdx);
      }
      if (c.hqDamage && t && t.kind === 'unit') damageHQ(st, t.owner, c.hqDamage);
      // an untargeted order with hqDamage strikes the enemy Durg directly (Swarajya: Ratri Halla)
      if (c.hqDamage && !c.target && isSwarajyaRules(st.rules)) damageHQ(st, other(pIdx), c.hqDamage);
      if (c.dhuanFront && isSwarajyaRules(st.rules) && st.front.owner === pIdx) st.front.units.forEach(u => {
        if (!u.kw.includes('dhuan')) u.kw.push('dhuan');
        u.smokeBroken = false;
      });
      if (c.surgeAll && isSwarajyaRules(st.rules)) allUnits(st, pIdx).forEach(x => { if (!isGadCard(x.unit.cardId)) x.unit.surge = st.turn; });
      if (c.damageAll) damageAll(st, other(pIdx), c.damageAll, pIdx);
      if (c.damageFront && st.front.owner === other(pIdx)) [...st.front.units].forEach(u => damageUnit(st, other(pIdx), u.uid, c.damageFront as number, pIdx));
      if (c.buffAtk) allUnits(st, pIdx).forEach(x => { x.unit.atk += c.buffAtk as number; });
      if (c.kosha) p.kosha = Math.min(p.maxKosha + c.kosha, p.kosha + c.kosha);
      if (c.heal) p.hq.hp = Math.min(p.hq.maxHp, p.hq.hp + c.heal);
      if (c.draw) draw(st, pIdx, c.draw);
      if (c.dharma) shiftDharma(st, pIdx, c.dharma, 'an honest account');
      if (c.lull && pIdx === 0) shiftWatch(st, -c.lull);
      // Ganimi Kava (Swarajya): strike, then pull the most wounded man off the Yudhbhumi
      if (c.withdraw && isSwarajyaRules(st.rules)) withdrawWounded(st, pIdx);
      if (c.plunder && pIdx === 0) addPlunder(st, c.plunder + (c.plunderFront && st.front.owner === 0 ? c.plunderFront : 0));
    }
  }
  p.counters.ordersPlayed += 1;
  if (p.empire === 'gupta' && CARDS[cardId].kind !== 'shakti' && !p.counters.mantraThisTurn) {
    p.counters.mantraThisTurn = true;
    draw(st, pIdx, 1);
  }
  checkDeath(st);
}

/* ---------------- actions ---------------- */
/** Observers called after every successful action — the renderer uses
    this to replay the computer's turn one step at a time. */
export const actionObservers = new Set<(st: GameState, action: Action) => void>();

export function applyAction(st: GameState, action: Action): Check {
  const res = applyActionCore(st, action);
  if (res.ok && actionObservers.size) actionObservers.forEach(fn => fn(st, action));
  return res;
}

export function applyActionCore(st: GameState, action: Action): Check {
  if (st.over) return { ok: false, reason: 'Game over' };
  const pIdx = st.active;
  const p = st.players[pIdx];

  if (action.type === 'play') {
    const chk = canPlay(st, pIdx, action.handIndex, action.target);
    if (!chk.ok) return chk;
    const cardId = p.hand[action.handIndex];
    const c = CARDS[cardId];
    p.kosha -= koshaCost(st, pIdx, c);
    p.hand.splice(action.handIndex, 1);

    if (c.type === 'unit') {
      const u = makeUnit(st, cardId, pIdx);
      p.support.push(u);
      u.canAct = u.kw.includes('veg');
      // Ratra (DESIGN 3.4): a raider's unit brought up in the dark is hidden until it first strikes.
      // Only the raider's (D-27): defenders hidden on the Yudhbhumi would make a raid unwinnable.
      if (isNight(st) && (st.nightRaider === undefined || st.nightRaider === pIdx) && !u.kw.includes('dhuan')) u.kw.push('dhuan');
      p.counters.unitsThisTurn = (p.counters.unitsThisTurn || 0) + 1;
      log(st, `${EMPIRES[p.empire].name} deploys ${u.name}.`, pIdx);
      pushEvent(st, { t: 'deploy', owner: pIdx, uid: u.uid, cardId });
      applyDeploy(st, pIdx, u, 'support');
      shiftWatch(st, CARDS[cardId]?.watch ?? 0);
      if (KUTA_CARDS.has(cardId)) shiftDharma(st, pIdx, -1, 'a spy in their camp');
      // an enemy Vighna Yantra may unmake the deployment
      const trap = fireYantra(st, other(pIdx), 'onEnemyDeploy');
      if (trap) destroyUnit(st, pIdx, u.uid);
    } else if (c.type === 'gad') {
      // DESIGN 3.1: raised on the Rajya line, not a combatant, never exposed to a deploy trap
      // (a Vighna Yantra "destroys" what it catches — a Gad is never a legal target for that).
      const u = makeUnit(st, cardId, pIdx);
      p.support.push(u);
      log(st, `${EMPIRES[p.empire].name} raises ${u.name}.`, pIdx);
      pushEvent(st, { t: 'deploy', owner: pIdx, uid: u.uid, cardId });
      if (c.gad === 'rakshaHp') allUnits(st, pIdx).forEach(x => {
        if (x.unit.kw.includes('raksha') && x.unit.uid !== u.uid) { x.unit.hp += 1; x.unit.maxHp += 1; }
      });
    } else if (c.type === 'yantra') {
      p.yantras.push({ cardId, uid: st.nextUid++ });
      log(st, `${EMPIRES[p.empire].name} sets a Yantra, face down.`, pIdx);
      pushEvent(st, { t: 'yantraSet', owner: pIdx });
      shiftDharma(st, pIdx, -1, 'a hidden trap');
    } else {
      log(st, `${EMPIRES[p.empire].name} casts ${c.name}.`, pIdx);
      pushEvent(st, { t: 'order', owner: pIdx, cardId });
      p.discard.push(cardId);
      applyOrder(st, pIdx, cardId, action.target);
      if (KUTA_CARDS.has(cardId)) shiftDharma(st, pIdx, -1, 'poisoned arrows');
    }
    checkDeath(st);
    return { ok: true };
  }

  if (action.type === 'move') {
    const chk = canMove(st, pIdx, action.uid);
    if (!chk.ok) return chk;
    const u = findUnit(st, pIdx, action.uid)!.unit;
    p.kosha -= u.op;
    p.support.splice(p.support.findIndex(x => x.uid === u.uid), 1);
    if (st.front.owner === null) st.front.owner = pIdx;
    st.front.units.push(u);
    u.moved = true;
    log(st, `${u.name} advances to the Yudhbhumi.`, pIdx);
    pushEvent(st, { t: 'move', owner: pIdx, uid: u.uid });
    // Swarajya: a Khind Ambush springs on a unit as it comes into the pass
    if (isSwarajyaRules(st.rules)) {
      const trap = fireYantra(st, other(pIdx), 'onEnemyAdvance');
      if (trap) { damageUnit(st, pIdx, u.uid, trap.power, other(pIdx)); checkDeath(st); }
    }
    return { ok: true };
  }

  if (action.type === 'fallback') {
    const chk = canFallback(st, pIdx, action.uid);
    if (!chk.ok) return chk;
    const u = findUnit(st, pIdx, action.uid)!.unit;
    st.front.units.splice(st.front.units.findIndex(x => x.uid === u.uid), 1);
    if (st.front.units.length === 0) st.front.owner = null;
    p.support.push(u);
    log(st, `${u.name} strikes and fades back to the Rajya line.`, pIdx);
    pushEvent(st, { t: 'fallback', owner: pIdx, uid: u.uid });
    return { ok: true };
  }

  if (action.type === 'attack') {
    const chk = canAttack(st, pIdx, action.uid, action.target);
    if (!chk.ok) return chk;
    const a = findUnit(st, pIdx, action.uid)!.unit;
    p.kosha -= a.op;
    a.attacked = true;
    if (a.kw.includes('dhuan')) a.smokeBroken = true;

    if (action.target.kind === 'hq' && isEscape(st)) {
      st.over = true; st.winner = 0; st.winReason = 'escape';
      log(st, `${a.name} is carried out past the guards. The Raje is gone.`, 0);
      pushEvent(st, { t: 'escape', owner: pIdx, uid: a.uid });
      return { ok: true };
    }
    if (action.target.kind === 'hq') {
      let dmg = strikeDamage(st, a) + (isYuddhRules(st.rules) && dharmaOf(p) >= DHARMA_MAX ? 1 : 0);
      const ward = fireYantra(st, action.target.owner, 'onHQAttack');
      if (ward) dmg = Math.max(0, dmg - ward.power);
      // DESIGN 3.1, `durgWard` (Chakan): the walls of a Gad stand before the Durg
      const walls = durgWardOf(st, action.target.owner);
      if (walls) dmg = Math.max(0, dmg - walls);
      // the timber walls also shoot back
      if (ward && ward.card.id === 'nd_kashtha_prakara') damageUnit(st, pIdx, a.uid, 2, action.target.owner);
      log(st, dmg > 0
        ? `${a.name} strikes the enemy Durg for ${dmg}.`
        : `${a.name}'s blow is turned aside by the ward.`, pIdx);
      pushEvent(st, { t: 'hq', owner: action.target.owner, dmg, attacker: pIdx, uid: a.uid });
      if (dmg > 0) damageHQ(st, action.target.owner, dmg);
      return { ok: true };
    }
    const tgt = action.target;
    const d = findUnit(st, tgt.owner, tgt.uid)!.unit;
    log(st, `${a.name} attacks ${d.name}.`, pIdx);
    const hit = strikeDamage(st, a, d);
    pushEvent(st, { t: 'attack', owner: pIdx, uid: a.uid, target: { owner: tgt.owner, uid: d.uid }, dmg: hit });
    const dHpBefore = d.hp, aHpBefore = a.hp;
    d.hp -= hit;
    const hpAfterHit = d.hp; // d.hp itself changes if the blow captures a Gad (see below)
    // a routed unit has turned its back: no counter-blow
    let dmgBack = (a.range === 'melee' && d.range === 'melee' && !(isYuddhRules(st.rules) && d.routed)) ? d.atk : 0;
    // Yuddh rules: pikes punish a melee unit that advanced this turn and struck them
    if (isYuddhRules(st.rules) && a.range === 'melee' && a.moved) dmgBack += CARDS[d.cardId]?.reprisal ?? 0;
    // a neutral strongpoint (Surat's factories) fires back at anything that attacks it, ranged or not
    if (isSwarajyaRules(st.rules) && CARDS[d.cardId]?.neutralStructure) dmgBack = Math.max(dmgBack, d.atk);
    if (dmgBack > 0) a.hp -= dmgBack;
    const dWasGad = isGadCard(d.cardId);
    if (hpAfterHit <= 0) {
      // DESIGN 3.1: a Gad beaten to 0 flips to the attacker's side instead of falling
      if (!dWasGad || !captureGad(st, tgt.owner, d.uid, pIdx)) {
        pushEvent(st, { t: 'death', owner: tgt.owner, uid: d.uid });
        destroyUnit(st, tgt.owner, d.uid);
      }
    }
    if (hpAfterHit <= 0 && a.range === 'melee' && !(isYuddhRules(st.rules) && d.routed) && !isEscape(st)) shiftDharma(st, pIdx, 1, 'a fair fight won');
    // Yuddh rules: a war elephant that crushes a unit tramples on; the blow it did not need falls on the enemy Durg
    if (isYuddhRules(st.rules) && hpAfterHit < 0 && a.range === 'melee' && isElephant(a)) {
      const over = -hpAfterHit;
      log(st, `${a.name} tramples on and strikes the Durg for ${over}.`, pIdx);
      pushEvent(st, { t: 'trample', owner: tgt.owner, uid: a.uid, dmg: over });
      damageHQ(st, tgt.owner, over);
    }
    if (a.hp <= 0) { pushEvent(st, { t: 'death', owner: pIdx, uid: a.uid }); destroyUnit(st, pIdx, a.uid); }
    // Yuddh rules: a unit that destroys an enemy and lives is promoted: Veer +1 health, Mahaveer +1 attack more
    else if (isYuddhRules(st.rules) && hpAfterHit <= 0 && (a.rank ?? 0) < MAX_RANK && !isEscape(st)) {
      a.rank = (a.rank ?? 0) + 1; a.hp += 1; a.maxHp += 1; if (a.rank === 2) a.atk += 1;
      log(st, `${a.name} is honoured for valour (${RANK_NAMES[a.rank]}).`, pIdx);
      pushEvent(st, { t: 'promote', owner: pIdx, uid: a.uid, rank: a.rank });
    }
    // morale: the defender may break under the blow; the attacker too, unless it destroyed its foe.
    // A captured Gad's hp is no longer the blow's hp (it was reset at a third of its defence): skip it.
    if (!dWasGad) {
      if (d.hp > 0) checkRout(st, d, dHpBefore);
      if (a.hp > 0 && d.hp > 0) checkRout(st, a, aHpBefore);
    } else if (a.hp > 0 && hpAfterHit > 0) checkRout(st, a, aHpBefore);
    // a Pratikar Yantra punishes the attacker
    const reprisal = fireYantra(st, tgt.owner, 'onUnitAttack');
    if (reprisal) damageUnit(st, pIdx, a.uid, reprisal.power, tgt.owner);
    checkDeath(st);
    return { ok: true };
  }

  if (action.type === 'end') {
    log(st, `${EMPIRES[p.empire].name} ends the turn.`, pIdx);
    const next = other(pIdx);
    if (next === 0) st.turn += 1;
    startTurn(st, next);
    return { ok: true };
  }
  return { ok: false, reason: 'Unknown action' };
}

export function objectiveStatus(st: GameState):
  | { type: 'destroy' }
  | { type: 'survive' | 'deadline'; remaining: number; total: number }
  | { type: 'capture'; forts: string[]; remaining?: number; total?: number }
  | { type: 'raid'; plunder: number; goal: number; remaining: number; total: number }
  | { type: 'escape'; watch: number; remaining: number; total: number } {
  const o = st.objective || { type: 'destroy' };
  if (o.type === 'escape') return { type: 'escape', watch: st.watch ?? 0, remaining: Math.max(0, o.turns - st.turn + 1), total: o.turns };
  if (o.type === 'raid') {
    return { type: 'raid', plunder: Math.min(st.plunder ?? 0, o.plunder), goal: o.plunder, remaining: Math.max(0, o.turns - st.turn + 1), total: o.turns };
  }
  if (o.type === 'survive' || o.type === 'deadline') {
    return { type: o.type, remaining: Math.max(0, o.turns - st.turn + 1), total: o.turns };
  }
  if (o.type === 'capture') {
    return o.turns
      ? { type: 'capture', forts: o.forts, remaining: Math.max(0, o.turns - st.turn + 1), total: o.turns }
      : { type: 'capture', forts: o.forts };
  }
  return { type: 'destroy' };
}
