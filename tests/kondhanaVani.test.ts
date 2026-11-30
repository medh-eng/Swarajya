/* Phase 3 (session 18): the mechanics of chapters 13 (Kondhana) and 14 (Surat and Vani).
   - deploy `rallyAll` (Suryaji Malusare): every broken unit of his side rallies at once;
   - order `surgeAll` (Rope Ladders): this turn any unit may advance and strike at once;
   - order `plunderFront` (the Chauth Letter): extra plunder while holding the Yudhbhumi;
   - scripted reinforcements (DESIGN 3.12): units join a side's Rajya line at the start of a set
     turn, as far as there is room, once only; Swarajya rules only. The golden test is untouched. */
import { describe, expect, it } from 'vitest';
import { CARDS, applyAction, newGame, type GameState, type Unit } from '../src/engine';
import { glossFor } from '../src/game/ui/glossary';

const unit = (uid: number, cardId: string, owner: 0 | 1, over: Partial<Unit> = {}): Unit => {
  const c = CARDS[cardId];
  return {
    uid, cardId, name: c.name, sub: c.sub, glyph: '', empire: c.empire, atk: c.atk ?? 0, hp: c.hp ?? 1, maxHp: c.hp ?? 1,
    op: c.op ?? 1, range: c.range ?? 'melee', kw: [...(c.kw ?? [])], owner, canAct: true, moved: false, attacked: false,
    smokeBroken: false, ...over
  };
};
const mk = (extra: Partial<Parameters<typeof newGame>[0]> = {}): GameState => {
  const st = newGame({
    seed: 3, rules: 'swarajya',
    player: { empire: 'swarajya', deck: Array(20).fill('sw_mavla') },
    enemy: { empire: 'mughal', deck: Array(20).fill('mg_mansabdar_sawar') },
    ...extra
  });
  st.players.forEach(p => { p.support = []; p.hand = []; p.kosha = 10; p.maxKosha = 10; });
  st.front = { owner: null, units: [] };
  return st;
};
const endTurns = (st: GameState, n: number) => { for (let i = 0; i < n; i++) applyAction(st, { type: 'end' }); };

describe('Suryaji Malusare (deploy rallyAll)', () => {
  it('rallies every broken unit at once, and they may act', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_mavla', 0, { routed: 2, canAct: false }), unit(2, 'sw_havaldar', 0, { routed: 1, canAct: false })];
    st.players[0].hand = ['sw_suryaji'];
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    for (const uid of [1, 2]) {
      const u = st.players[0].support.find(x => x.uid === uid)!;
      expect(u.routed).toBeUndefined();
      expect(u.canAct).toBe(true);
    }
  });
  it('has a glossary entry', () => { expect(glossFor('sw_suryaji').some(g => g.title === 'RALLY')).toBe(true); });
});

describe('Rope Ladders (surgeAll)', () => {
  it('a foot unit may advance and strike in the same turn', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_mavla', 0)];
    st.players[1].support = [unit(9, 'mg_toradar', 1)];
    // without the ladders: advance, then the strike is refused
    const plain = structuredClone({ ...st, rng: undefined }) as unknown as GameState; plain.rng = st.rng;
    expect(applyAction(plain, { type: 'move', uid: 1 }).ok).toBe(true);
    expect(applyAction(plain, { type: 'attack', uid: 1, target: { kind: 'unit', owner: 1, uid: 9 } }).ok).toBe(false);
    st.players[0].hand = ['sw_dor_shidi'];
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(applyAction(st, { type: 'move', uid: 1 }).ok).toBe(true);
    expect(applyAction(st, { type: 'attack', uid: 1, target: { kind: 'unit', owner: 1, uid: 9 } }).ok).toBe(true);
  });
  it('has a glossary entry', () => { expect(glossFor('sw_dor_shidi').some(g => g.title === 'UP AND STRIKE')).toBe(true); });
});

describe('The Chauth Letter (plunderFront)', () => {
  const raid = () => mk({ objective: { type: 'raid', plunder: 20, turns: 9 } });
  it('gives 3 plunder, or 4 while you hold the Yudhbhumi', () => {
    const a = raid(); a.players[0].hand = ['sw_chauth'];
    expect(applyAction(a, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(a.plunder).toBe(3);
    const b = raid(); b.players[0].hand = ['sw_chauth'];
    b.front = { owner: 0, units: [unit(1, 'sw_mavla', 0)] };
    expect(applyAction(b, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(b.plunder).toBe(4);
  });
  it('has a glossary entry', () => { expect(glossFor('sw_chauth').some(g => g.title === 'CHAUTH')).toBe(true); });
});

describe('scripted reinforcements', () => {
  const opts = { reinforce: { turn: 2, side: 1 as const, cards: ['mg_daud_khan', 'mg_topkhana'] } };
  it('join the side\'s Rajya line at the start of its turn on the set turn, once only', () => {
    const st = mk(opts);
    expect(st.players[1].support.length).toBe(0);
    endTurns(st, 1); // enemy turn 1
    expect(st.players[1].support.some(u => u.cardId === 'mg_daud_khan')).toBe(false);
    endTurns(st, 2); // player turn 2, enemy turn 2
    const ids = st.players[1].support.map(u => u.cardId);
    expect(ids).toEqual(expect.arrayContaining(['mg_daud_khan', 'mg_topkhana']));
    expect(st.reinforce![0].done).toBe(true);
    const n = st.players[1].support.length;
    endTurns(st, 2);
    expect(st.players[1].support.filter(u => u.cardId === 'mg_daud_khan').length).toBe(1);
    expect(st.players[1].support.length).toBeLessThanOrEqual(Math.max(n, 4));
  });
  it('a full Rajya line turns the rest away', () => {
    const st = mk(opts);
    st.players[1].support = [1, 2, 3].map(i => unit(100 + i, 'mg_toradar', 1));
    st.players[1].hand = []; st.players[1].deck = [];
    st.players[1].kosha = 0;
    endTurns(st, 3);
    // only one slot was free (enemy AI does not act here: no cards, no kosha)
    expect(st.players[1].support.filter(u => u.cardId === 'mg_daud_khan').length).toBe(1);
    expect(st.players[1].support.some(u => u.cardId === 'mg_topkhana')).toBe(false);
  });
  it('several waves, for either side, each come once on their own turn (Salher)', () => {
    const st = mk({ reinforce: [
      { turn: 2, side: 0, cards: ['sw_havaldar'] },
      { turn: 3, side: 0, cards: ['sw_shiledar'] },
      { turn: 2, side: 1, cards: ['mg_daud_khan'] }
    ] });
    const has = (side: 0 | 1, id: string) => st.players[side].support.filter(u => u.cardId === id).length;
    endTurns(st, 2); // player turn 1 ends, enemy turn 1 ends → player turn 2 starts
    expect(has(0, 'sw_havaldar')).toBe(1);
    expect(has(0, 'sw_shiledar')).toBe(0);
    expect(has(1, 'mg_daud_khan')).toBe(0);
    endTurns(st, 1); // enemy turn 2
    expect(has(1, 'mg_daud_khan')).toBe(1);
    endTurns(st, 1); // player turn 3
    expect(has(0, 'sw_shiledar')).toBe(1);
    expect(st.reinforce!.every(w => w.done)).toBe(true);
    endTurns(st, 4);
    expect(has(0, 'sw_havaldar')).toBe(1);
  });
  it('a waiting wave comes as room frees up instead of being turned away', () => {
    const st = mk({ reinforce: { turn: 2, side: 0, cards: ['sw_havaldar', 'sw_shiledar'], wait: true } });
    st.players[0].support = [1, 2, 3].map(i => unit(100 + i, 'sw_mavla', 0));
    st.players[0].deck = []; st.players[1].hand = []; st.players[1].deck = []; st.players[1].kosha = 0;
    endTurns(st, 2); // player turn 2 starts: one slot free
    const ids = () => st.players[0].support.map(u => u.cardId);
    expect(ids()).toContain('sw_havaldar');
    expect(ids()).not.toContain('sw_shiledar');
    expect(st.reinforce![0].done).toBe(false);
    st.players[0].support = st.players[0].support.filter(u => u.cardId !== 'sw_mavla');
    st.players[0].hand = [];
    endTurns(st, 2);
    expect(ids()).toContain('sw_shiledar');
    expect(st.reinforce![0].done).toBe(true);
  });
  it('is ignored under YUDDH rules', () => {
    const st = newGame({
      seed: 3, rules: 'yuddh', ...opts,
      player: { empire: 'swarajya', deck: Array(20).fill('sw_mavla') },
      enemy: { empire: 'mughal', deck: Array(20).fill('mg_mansabdar_sawar') }
    });
    expect(st.reinforce).toBeUndefined();
  });
});
