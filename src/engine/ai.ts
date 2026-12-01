/* ============================================================
   YUDDH — computer opponent (prototype heuristics, ported as-is).
   Every decision goes through the public rules API, so the AI can
   never cheat. Phase 2 replaces this with a search-based AI; until
   then it must play exactly like the prototype (golden test).
   ============================================================ */
import { frontCap, isYuddhRules } from './ruleset';
import { CARDS } from './cards';
import {
  allUnits, applyAction, canAttack, canFallback, canMove, canPlay, findUnit, isCavalry, isGadCard, isShip, koshaCost, other, strikeDamage, wouldRout
} from './rules';
import { searchTurn } from './search';
import type { AiLevel, CardDef, GameState, PlayerIndex, Target, Unit } from './types';

interface PlayOption { i: number; c: CardDef; target: Target | null; kind: 'unit' | 'removal' | 'order' | 'gad'; victim?: Unit }

const unitValue = (u: Unit) =>
  u.atk * 1.35 + u.hp + (u.kw.includes('raksha') ? 1.5 : 0) + (u.kw.includes('veg') ? 1 : 0)
  + (u.kw.includes('ganim') ? 0.5 : 0); // DESIGN 3.3: strikes without lasting exposure, worth a little more

/** is this Gad one the scenario's `capture` objective actually wants? */
function gadWantedByObjective(st: GameState, cardId: string): boolean {
  return st.objective.type === 'capture' && st.objective.forts.includes(cardId);
}

/** total damage we could put into the enemy Durg this turn */
export function faceDamageAvailable(st: GameState, pIdx: PlayerIndex): number {
  const enemy = other(pIdx);
  const cands = allUnits(st, pIdx)
    .filter(x => canAttack(st, pIdx, x.unit.uid, { kind: 'hq', owner: enemy }).ok)
    .map(x => x.unit)
    .sort((a, b) => a.op - b.op);
  let kosha = st.players[pIdx].kosha, total = 0;
  for (const u of cands) { if (kosha >= u.op) { kosha -= u.op; total += u.atk; } }
  return total;
}

export const hasLethal = (st: GameState, pIdx: PlayerIndex) =>
  faceDamageAvailable(st, pIdx) >= st.players[other(pIdx)].hq.hp;

function boardPower(st: GameState, owner: PlayerIndex): number {
  let v = 0;
  allUnits(st, owner).forEach(x => { v += unitValue(x.unit); });
  return v;
}

function attackScore(st: GameState, pIdx: PlayerIndex, a: Unit, target: Target, aggr?: number): number {
  const enemy = other(pIdx);
  const k = aggr || 1;
  if (target.kind === 'hq') {
    const hp = st.players[enemy].hq.hp;
    // DESIGN 3.6 `raid`: a blow on the Durg is plunder; the one that fills the saddles wins
    const o = st.objective;
    if (o.type === 'raid' && pIdx === 0 && (st.plunder ?? 0) + a.atk >= o.plunder) return 5000;
    // DESIGN 3.6 `escape`: leaving by the gate is the whole game (canAttack has already checked the watch and the bed)
    if (o.type === 'escape') return 5000;
    return a.atk >= hp ? 5000 : a.atk * (o.type === 'raid' && pIdx === 0 ? 2.2 : 1.6) * k;
  }
  const f = findUnit(st, enemy, target.uid);
  if (!f) return -1;
  const d = f.unit;
  // a neutral strongpoint (Surat's factories) is no one's soldier: striking it only invites its fire
  if (CARDS[d.cardId]?.neutralStructure) return -5;
  const isGad = isGadCard(d.cardId);
  const hitDmg = isGad ? strikeDamage(st, a, d) : a.atk;
  const kills = hitDmg >= d.hp;
  const yuddh = isYuddhRules(st.rules);
  // morale: a routed unit turns its back and strikes no counter-blow
  const retaliation = (a.range === 'melee' && d.range === 'melee' && !(yuddh && d.routed)) ? d.atk : 0;
  const weDie = retaliation >= a.hp;
  // a Gad never strikes back: beating one down captures it (DESIGN 3.1) — a fort is worth taking
  const capturePrize = isGad ? 4 + (gadWantedByObjective(st, d.cardId) ? 8 : 0) : 0;
  let s = 0;
  if (kills) s += unitValue(d) + 2.5 + capturePrize;
  else s += Math.min(hitDmg, d.hp) * (isGad ? 0.7 : 0.45);
  // a blow that breaks them takes them out of the next turn; a blow that breaks us costs us the same
  if (yuddh && !kills && wouldRout(st, d, d.hp, d.hp - a.atk)) s += unitValue(d) * 0.45 + (f.line === 'front' ? 1.2 : 0);
  if (yuddh && !weDie && retaliation && wouldRout(st, a, a.hp, a.hp - retaliation) && !kills) s -= unitValue(a) * 0.35;
  if (retaliation) s -= Math.min(retaliation, a.hp) * 0.7;
  if (weDie) s -= unitValue(a) * 0.85;
  if (kills && !weDie) s += 2;
  if (f.line === 'front' && kills) s += 1.5;   // breaking their hold on the line
  if (d.atk >= 5) s += 1.5;                     // kill their big threats
  return s;
}

function bestAttackFor(st: GameState, pIdx: PlayerIndex, unit: Unit): { target: Target; score: number } | null {
  const enemy = other(pIdx);
  const opts: { target: Target; score: number }[] = [];
  const hq: Target = { kind: 'hq', owner: enemy };
  if (canAttack(st, pIdx, unit.uid, hq).ok) opts.push({ target: hq, score: attackScore(st, pIdx, unit, hq) });
  allUnits(st, enemy).forEach(x => {
    const t: Target = { kind: 'unit', owner: enemy, uid: x.unit.uid };
    if (!canAttack(st, pIdx, unit.uid, t).ok) return;
    opts.push({ target: t, score: attackScore(st, pIdx, unit, t) });
  });
  opts.sort((a, b) => b.score - a.score);
  return opts[0] || null;
}

function playableCards(st: GameState, pIdx: PlayerIndex): PlayOption[] {
  const p = st.players[pIdx];
  const out: PlayOption[] = [];
  p.hand.forEach((cardId, i) => {
    const c = CARDS[cardId];
    if (p.kosha < koshaCost(st, pIdx, c)) return;
    if (c.type === 'unit') {
      if (!canPlay(st, pIdx, i).ok) return;
      out.push({ i, c, target: null, kind: 'unit' });
    } else if (c.type === 'gad') {
      if (!canPlay(st, pIdx, i).ok) return;
      out.push({ i, c, target: null, kind: 'gad' });
    } else if (c.target === 'enemyUnit' || c.target === 'enemyGad') {
      const enemy = other(pIdx);
      allUnits(st, enemy).forEach(x => {
        const t: Target = { kind: 'unit', owner: enemy, uid: x.unit.uid };
        if (canPlay(st, pIdx, i, t).ok) out.push({ i, c, target: t, kind: 'removal', victim: x.unit });
      });
    } else if (canPlay(st, pIdx, i).ok) {
      out.push({ i, c, target: null, kind: 'order' });
    }
  });
  return out;
}

function orderValue(st: GameState, pIdx: PlayerIndex, entry: PlayOption): number {
  const p = st.players[pIdx];
  const enemy = other(pIdx);
  const id = entry.c.id;
  if (id === 'n_aakraman' || id === 's_agni' || (entry.kind === 'removal' && entry.c.power)) {
    const v = entry.victim;
    if (!v) return 0;
    const dmg = (entry.c.powerVsLegendary && CARDS[v.cardId]?.rarity === 'legendary')
      ? entry.c.powerVsLegendary
      : (entry.c.power ?? (id === 's_agni' ? 5 : 2));
    // Ganimi Kava: pulling a badly hurt man off the Yudhbhumi is worth a little more
    const saved = entry.c.withdraw && st.front.owner === pIdx && st.front.units.some(u => u.hp * 2 <= u.maxHp) ? 1.5 : 0;
    return (dmg >= v.hp ? unitValue(v) + 2 : dmg * 0.6) + (entry.c.hqDamage ?? 0) * 0.5 + saved;
  }
  if (id === 'm_sindhu_nauka') return st.front.owner !== other(pIdx) && p.support.filter(u => u.canAct && !u.moved).length >= 1 ? 6.5 : 0;
  if (id === 'm_gaja_sandhi') return (p.hq.maxHp - p.hq.hp) >= 6 ? 8 : (p.hand.length <= 5 ? 3 : 0);
  if (id === 'sa_marubhumi') return allUnits(st, enemy).length >= 3 ? 8 : (allUnits(st, enemy).length === 2 ? 3 : 0);
  if (id === 'sa_mudra') return p.hand.some(h => CARDS[h].cost > p.kosha && CARDS[h].cost <= p.kosha + 2) ? 6 : 2.5;
  if (id === 'g_navaratna') return p.hand.length <= 5 ? 8 : 3.5;
  if (id === 'se_megasthenes') return p.hand.length <= 6 ? 6 : 2;
  if (id === 's_chakravyuha') {
    const n = allUnits(st, enemy).length;
    return n >= 2 ? 4 + n * 2 : 0;
  }
  if (id === 's_ashwamedha') return allUnits(st, pIdx).length >= 3 ? 9 : 1;
  if (id === 'y_vighna' || id === 'y_kavach' || id === 'y_pratikar' || id === 'g_loha_stambha') return p.yantras.length >= 2 ? 0 : 3.5;
  if (id === 'n_sena_bhojan' || id === 'c_shilpa') return (p.hq.maxHp - p.hq.hp) >= 6 ? 7 : 0;
  if (id === 'g_swarn_yug') return p.hand.length <= 6 ? 7.5 : 3;
  if (id === 'n_yudh_niti' || id === 'm_arthashastra') return p.hand.length <= 5 ? 7 : 2;
  if (id === 'n_visha_baan') return allUnits(st, enemy).length >= 3 ? 9 : (allUnits(st, enemy).length === 2 ? 3 : 0);
  if (id === 'r_kshatra') return (st.front.owner === pIdx && st.front.units.length >= 2) ? 8 : 0;
  if (id === 'ch_vyapari') return 5.5;
  if (id === 'nd_nanda_kosha') return p.hand.some(h => CARDS[h].cost > p.kosha && CARDS[h].cost <= p.kosha + 2) ? 6 : 0;
  if (id === 'nd_kashtha_prakara') return p.yantras.length >= 2 ? 0 : 3.5;
  // a Khind Ambush is worth setting while the enemy still has units to send into the pass
  if (id === 'sw_khind_ambush') return p.yantras.length >= 2 || p.yantras.some(y => y.cardId === id) ? 0 : (st.players[enemy].support.some(u => !isGadCard(u.cardId)) || st.players[enemy].hand.length > 0 ? 4 : 1.5);
  // Ratri Halla (Ratra): 3 straight onto the Durg, and cover for the men already on the Yudhbhumi
  // Lut (raid): plunder straight into the saddles, and a card; decisive when it fills them
  if (entry.c.plunder && pIdx === 0 && st.objective.type === 'raid') {
    const gain = entry.c.plunder + (entry.c.plunderFront && st.front.owner === 0 ? entry.c.plunderFront : 0);
    return 6 + gain - entry.c.plunder + ((st.plunder ?? 0) + gain >= st.objective.plunder ? 20 : 0);
  }
  // the baskets (escape): every one brings the gate nearer while the guards still search
  if (entry.c.lull) return pIdx === 0 && st.objective.type === 'escape' && (st.watch ?? 0) > 0 ? 9 : 0;
  // Rope Ladders (Ratra): worth it when two or more men are waiting on the Rajya line to go up and strike
  if (entry.c.surgeAll) {
    const ready = p.support.filter(u => !isGadCard(u.cardId) && u.canAct && !u.moved && !u.attacked && !CARDS[u.cardId]?.static).length;
    return st.front.owner === enemy ? 0 : ready >= 2 ? 6 + ready : 1;
  }
  if (id === 'sw_ratri_halla') return 5 + (st.players[enemy].hq.hp <= 3 ? 10 : 0) + (st.front.owner === pIdx && st.front.units.length ? 2 : 0);
  if (id === 'm_garuda_vyuha') return allUnits(st, pIdx).filter(x => x.unit.canAct && !x.unit.attacked).length >= 2 ? 7 : 0;
  if (id === 'm_makara_vyuha') return st.front.owner === pIdx && st.front.units.length >= 2 ? 6 : 0;
  return 3;
}

function unitPlayScore(st: GameState, pIdx: PlayerIndex, entry: PlayOption): number {
  const c = entry.c;
  const p = st.players[pIdx];
  const cost = koshaCost(st, pIdx, c);
  let s = ((c.atk ?? 0) * 1.35 + (c.hp ?? 0)) - cost * 0.55;
  if (c.kw && c.kw.includes('veg')) s += 2.2;
  if (c.kw && c.kw.includes('raksha')) s += 1.4;
  if (c.deploy) s += 1.2;
  // Bahirji Naik: worth far more when the enemy has traps waiting
  if (c.deploy === 'disarmDraw') s += 1.5 * st.players[other(pIdx)].yantras.length;
  // Jai Singh: his deploy batters every enemy Gad, more so when one is close to falling
  if (c.deploy === 'gadDamageAll') st.players[other(pIdx)].support.forEach(u => { if (CARDS[u.cardId]?.type === 'gad') s += u.hp <= 2 ? 3 : 1.2; });
  // Suryaji Malusare: rallies every broken unit of his side at once
  if (c.deploy === 'rallyAll') s += 1.5 * allUnits(st, pIdx).filter(x => x.unit.routed).length;
  // the Chhatrapati: +1/+1 to every unit of his side; Hambirrao: +1 attack to the cavalry
  if (c.deploy === 'buffAllBoth') s += 1.6 * allUnits(st, pIdx).filter(x => !isGadCard(x.unit.cardId)).length;
  if (c.deploy === 'buffCavalry') s += 1.1 * allUnits(st, pIdx).filter(x => isCavalry(x.unit)).length;
  // Daulat Khan: +1 attack to the other ships of his fleet
  if (c.deploy === 'buffShips') s += 1.1 * allUnits(st, pIdx).filter(x => isShip(x.unit)).length;
  if (st.players[other(pIdx)].support.length >= 3 && (c.hp ?? 0) <= 2) s -= 0.8;
  if (p.hand.length >= 8) s += 1;
  return s;
}

/** DESIGN 3.1: a Gad is cheap defence with no attack — worth raising early, and worth racing to
    put down when the scenario's `capture` objective names it (a fort not yet on the board can't
    be taken). */
function gadPlayScore(st: GameState, pIdx: PlayerIndex, entry: PlayOption): number {
  const c = entry.c;
  const cost = koshaCost(st, pIdx, c);
  let s = (c.hp ?? 0) * 0.7 - cost * 0.4 + 1.5;
  if (c.gad === 'rakshaHp' && allUnits(st, pIdx).some(x => x.unit.kw.includes('raksha'))) s += 2;
  // walls before the Durg (Chakan): worth more the harder the enemy is pressing it
  if (c.gad === 'durgWard') s += 1.5 + (st.front.owner === other(pIdx) ? 2 : 0);
  if (gadWantedByObjective(st, c.id)) s += 6;
  return s;
}

export function aiPlayPhase(st: GameState, pIdx: PlayerIndex, level: AiLevel): void {
  let guard = 0;
  const rng = st.rng;
  while (guard++ < 14) {
    const options = playableCards(st, pIdx);
    if (!options.length) break;
    const scored = options.map(o => ({
      o, score: o.kind === 'unit' ? unitPlayScore(st, pIdx, o) : o.kind === 'gad' ? gadPlayScore(st, pIdx, o) : orderValue(st, pIdx, o)
    })).filter(x => x.score > 0);
    if (!scored.length) break;

    if (level === 'easy') {
      if (rng() < 0.2) break;
      const pick = scored[Math.floor(rng() * scored.length)];
      if (!applyAction(st, { type: 'play', handIndex: pick.o.i, target: pick.o.target }).ok) break;
      continue;
    }
    scored.sort((a, b) => b.score - a.score);
    const pick = scored[0];
    if (!applyAction(st, { type: 'play', handIndex: pick.o.i, target: pick.o.target }).ok) break;
  }
}

function advance(st: GameState, pIdx: PlayerIndex, level: AiLevel): void {
  const rng = st.rng;
  let guard = 0;
  while (guard++ < 12) {
    const p = st.players[pIdx];
    if (st.front.owner !== null && st.front.owner !== pIdx) break;
    if (st.front.units.length >= frontCap(st)) break;
    // escape: the Raje stays in the house until the watch is down and someone lies in his bed
    const o = st.objective;
    const holdBack = (u: Unit) => o.type === 'escape' && u.cardId === o.unit
      && ((st.watch ?? 0) > 0 || !p.support.some(x => CARDS[x.cardId]?.decoy));
    const movable = p.support.filter(u => canMove(st, pIdx, u.uid).ok && !holdBack(u));
    if (!movable.length) break;
    movable.sort((a, b) => (b.atk + b.hp) - (a.atk + a.hp));
    const candidate = movable[0];
    // keep a body at home if the enemy is already on our doorstep
    const enemyOnLine = st.front.owner === other(pIdx);
    if (enemyOnLine && p.support.length >= 3 && candidate.atk <= 1 && level !== 'easy') break;
    if (level === 'easy' && rng() < 0.3) break;
    if (!applyAction(st, { type: 'move', uid: candidate.uid }).ok) break;
  }
}

/** DESIGN 3.3, Ganim ("the AI must value withdrawing"): after the combat phase, pull a Ganim unit
    that attacked back to the Rajya line — it is free and leaves nothing to counter-charge next turn.
    The one exception: if it is the only unit holding the Yudhbhumi and the enemy already has a
    second wave massed in support, holding the ground a turn longer is worth more than the safety. */
function ganimFallback(st: GameState, pIdx: PlayerIndex): void {
  let guard = 0;
  while (guard++ < 4) {
    const cand = st.front.units.find(u => canFallback(st, pIdx, u.uid).ok);
    if (!cand) break;
    const soleDefender = st.front.units.length === 1;
    const enemyMassed = st.players[other(pIdx)].support.length >= 2;
    if (soleDefender && enemyMassed) break;
    if (!applyAction(st, { type: 'fallback', uid: cand.uid }).ok) break;
  }
}

function strikeLethal(st: GameState, pIdx: PlayerIndex, ready: { unit: Unit }[]): boolean {
  const hq: Target = { kind: 'hq', owner: other(pIdx) };
  const cand = ready.filter(x => canAttack(st, pIdx, x.unit.uid, hq).ok).sort((a, b) => a.unit.op - b.unit.op)[0];
  if (!cand) return false;
  applyAction(st, { type: 'attack', uid: cand.unit.uid, target: hq });
  return true;
}

export function aiCombatPhase(st: GameState, pIdx: PlayerIndex, level: AiLevel): void {
  const rng = st.rng;
  advance(st, pIdx, level);
  let guard = 0;
  while (guard++ < 24) {
    const p = st.players[pIdx];
    const ready = allUnits(st, pIdx).filter(x => !x.unit.attacked && x.unit.canAct && p.kosha >= x.unit.op);
    if (!ready.length) break;
    if (level === 'hard' && hasLethal(st, pIdx) && strikeLethal(st, pIdx, ready)) continue;

    let best: { uid: number; target: Target; score: number } | null = null;
    ready.forEach(x => {
      if (level === 'easy' && rng() < 0.45) return;
      const pick = bestAttackFor(st, pIdx, x.unit);
      if (!pick) return;
      if (!best || pick.score > best.score) best = { uid: x.unit.uid, target: pick.target, score: pick.score };
    });
    const b = best as { uid: number; target: Target; score: number } | null;
    if (!b) break;
    if (level !== 'easy' && b.score <= 0.4) break;
    if (!applyAction(st, { type: 'attack', uid: b.uid, target: b.target }).ok) break;
  }
  ganimFallback(st, pIdx);
}

function hardCombatPhase(st: GameState, pIdx: PlayerIndex): void {
  // advance: same rules as normal, without the random hesitation
  let guard = 0;
  while (guard++ < 12) {
    const p = st.players[pIdx];
    if (st.front.owner !== null && st.front.owner !== pIdx) break;
    if (st.front.units.length >= frontCap(st)) break;
    const movable = p.support.filter(u => canMove(st, pIdx, u.uid).ok);
    if (!movable.length) break;
    movable.sort((a, b) => (b.atk + b.hp) - (a.atk + a.hp));
    const cand = movable[0];
    if (st.front.owner === other(pIdx) && p.support.length >= 3 && cand.atk <= 1) break;
    if (!applyAction(st, { type: 'move', uid: cand.uid }).ok) break;
  }

  guard = 0;
  while (guard++ < 24) {
    const p = st.players[pIdx];
    const ready = allUnits(st, pIdx).filter(x => !x.unit.attacked && x.unit.canAct && p.kosha >= x.unit.op);
    if (!ready.length) break;
    const mine = boardPower(st, pIdx), theirs = boardPower(st, other(pIdx));
    const aggr = Math.max(0.7, Math.min(2.2, 1 + (mine - theirs) / 12));
    if (hasLethal(st, pIdx) && strikeLethal(st, pIdx, ready)) continue;

    let best: { uid: number; target: Target; score: number } | null = null;
    for (const x of ready) {
      const targets: Target[] = [];
      const hq: Target = { kind: 'hq', owner: other(pIdx) };
      if (canAttack(st, pIdx, x.unit.uid, hq).ok) targets.push(hq);
      allUnits(st, other(pIdx)).forEach(t => {
        const tg: Target = { kind: 'unit', owner: other(pIdx), uid: t.unit.uid };
        if (canAttack(st, pIdx, x.unit.uid, tg).ok) targets.push(tg);
      });
      for (const tg of targets) {
        const sc = attackScore(st, pIdx, x.unit, tg, aggr);
        if (!best || sc > best.score) best = { uid: x.unit.uid, target: tg, score: sc };
      }
    }
    if (!best || best.score <= 0.4) break;
    if (!applyAction(st, { type: 'attack', uid: best.uid, target: best.target }).ok) break;
  }
  ganimFallback(st, pIdx);
}

export function aiTurn(st: GameState, pIdx: PlayerIndex, level?: AiLevel): void {
  if (st.over) return;
  const lvl = level || st.aiLevel || 'normal';
  if (lvl === 'search') { searchTurn(st, pIdx); return; }
  if (lvl === 'hard') {
    aiPlayPhase(st, pIdx, 'normal');
    hardCombatPhase(st, pIdx);
  } else {
    aiPlayPhase(st, pIdx, lvl);
    aiCombatPhase(st, pIdx, lvl);
  }
  if (!st.over) applyAction(st, { type: 'end' });
}
