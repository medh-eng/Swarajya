/* Phase 2, chapter 10 (session 16): the `raid` objective (DESIGN 3.6, D-28) with its plunder
   counter, the Lut order, and the neutral strongpoint (`neutralStructure`: Surat's factories).
   Swarajya-only. */
import { describe, expect, it } from 'vitest';
import { applyAction, canAttack, canMove, newGame, objectiveStatus, type GameState } from '../src/engine';
import { evaluate } from '../src/engine/search';

const mk = (opts: { rules?: 'swarajya' | 'yuddh'; plunder?: number; turns?: number; preset?: string[] } = {}): GameState => {
  const st = newGame({
    seed: 11, rules: opts.rules ?? 'swarajya', season: 'sharad',
    objective: { type: 'raid', plunder: opts.plunder ?? 12, turns: opts.turns ?? 10 },
    player: { empire: 'swarajya', deck: Array(20).fill('sw_mavla'), hq: 18 },
    enemy: { empire: 'mughal', deck: Array(20).fill('mg_surat_sipahi'), hq: 20 },
    preset: { enemySupport: opts.preset ?? [] }
  });
  st.players.forEach(p => { p.kosha = 10; p.maxKosha = 10; });
  st.front = { owner: null, units: [] };
  st.active = 0;
  return st;
};
const onFront = (st: GameState, cardId: string) => {
  st.players[0].hand = [cardId];
  expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
  const u = st.players[0].support.pop()!;
  u.canAct = true; st.front = { owner: 0, units: [u] };
  return u;
};

describe('raid objective (plunder)', () => {
  it('starts at 0 plunder and reports it', () => {
    const st = mk();
    expect(objectiveStatus(st)).toEqual({ type: 'raid', plunder: 0, goal: 12, remaining: 10, total: 10 });
  });
  it('every point of damage on the enemy Durg is plunder', () => {
    const st = mk();
    const u = onFront(st, 'sw_shiledar');
    expect(applyAction(st, { type: 'attack', uid: u.uid, target: { kind: 'hq', owner: 1 } }).ok).toBe(true);
    expect(st.plunder).toBe(3);
    expect(st.over).toBe(false);
  });
  it('a blow turned aside by walls gives only the damage that lands', () => {
    const st = mk({ preset: ['mg_gad_surat_castle'] });
    const u = onFront(st, 'sw_shiledar');
    applyAction(st, { type: 'attack', uid: u.uid, target: { kind: 'hq', owner: 1 } });
    expect(st.plunder).toBe(2);
  });
  it('Lut adds 3 plunder and draws a card', () => {
    const st = mk();
    st.players[0].hand = ['sw_lut'];
    const deck = st.players[0].deck.length;
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(st.plunder).toBe(3);
    expect(st.players[0].deck.length).toBe(deck - 1);
  });
  it('reaching the plunder wins at once, though the Durg still stands', () => {
    const st = mk({ plunder: 3 });
    st.players[0].hand = ['sw_lut'];
    applyAction(st, { type: 'play', handIndex: 0 });
    expect(st.over).toBe(true); expect(st.winner).toBe(0); expect(st.winReason).toBe('raid');
    expect(st.players[1].hq.hp).toBeGreaterThan(0);
  });
  it('running out of turns loses the raid', () => {
    const st = mk({ turns: 1 });
    applyAction(st, { type: 'end' });
    applyAction(st, { type: 'end' });
    expect(st.over).toBe(true); expect(st.winner).toBe(1); expect(st.winReason).toBe('raid');
  });
  it('plunder is a Swarajya rule: under yuddh rules Lut gathers nothing', () => {
    const st = mk({ rules: 'yuddh' });
    st.players[0].hand = ['sw_lut'];
    applyAction(st, { type: 'play', handIndex: 0 });
    expect(st.plunder ?? 0).toBe(0);
  });
  it('the search values plunder for the raider', () => {
    const st = mk();
    const before = evaluate(st, 0);
    st.plunder = 5;
    expect(evaluate(st, 0)).toBeGreaterThan(before);
    expect(evaluate(st, 1)).toBeLessThan(evaluate(mk(), 1) + 0.001);
  });
});

describe('neutral strongpoint (Surat factory)', () => {
  it('never attacks, never moves', () => {
    const st = mk({ preset: ['ei_factory_guard'] });
    const f = st.players[1].support[0];
    st.active = 1;
    expect(canAttack(st, 1, f.uid, { kind: 'hq', owner: 0 }).ok).toBe(false);
    expect(canMove(st, 1, f.uid).ok).toBe(false);
  });
  it('does not guard the Durg', () => {
    const st = mk({ preset: ['ei_factory_guard'] });
    const u = onFront(st, 'sw_shiledar');
    expect(canAttack(st, 0, u.uid, { kind: 'hq', owner: 1 }).ok).toBe(true);
  });
  it('strikes back at a ranged attacker too', () => {
    const st = mk({ preset: ['ei_factory_guard'] });
    const f = st.players[1].support[0];
    const u = onFront(st, 'sw_hetkari');
    const hp = u.hp;
    expect(applyAction(st, { type: 'attack', uid: u.uid, target: { kind: 'unit', owner: 1, uid: f.uid } }).ok).toBe(true);
    expect(u.hp).toBe(hp - 2);
  });
  it('is no one\'s material in the search\'s eyes', () => {
    const a = mk(), b = mk({ preset: ['ei_factory_guard'] });
    expect(evaluate(b, 0)).toBeCloseTo(evaluate(a, 0), 5);
  });
});
