/* Phase 3, chapter 12 (session 21): the `escape` objective (DESIGN 3.6) and the Agra puzzle.
   The puzzle is not simulated for balance (DESIGN 9: "solvable by the scripted solution in a test"):
   this file plays the two solutions through against the real guard AI, and checks the ways to fail.
   Swarajya-only; the golden test covers the classic rules. */
import { describe, expect, it } from 'vitest';
import { aiTurn, applyAction, canAttack, objectiveStatus, type GameState } from '../src/engine';
import { AGRA, AGRA_TURNS, AGRA_WATCH } from '../src/campaign/agra';

const play = (st: GameState, cardId: string, ok = true) => {
  const i = st.players[0].hand.indexOf(cardId);
  expect(i).toBeGreaterThanOrEqual(0);
  expect(applyAction(st, { type: 'play', handIndex: i }).ok).toBe(ok);
};
const unit = (st: GameState, cardId: string) =>
  [...st.players[0].support, ...st.front.units].find(u => u.cardId === cardId && u.owner === 0)!;
const move = (st: GameState, cardId: string) => expect(applyAction(st, { type: 'move', uid: unit(st, cardId).uid }).ok).toBe(true);
/** end player 0's turn and let the guards take theirs */
const endRound = (st: GameState) => {
  expect(applyAction(st, { type: 'end' }).ok).toBe(true);
  if (st.over) return;
  aiTurn(st, 1, 'normal');
  if (!st.over && st.active === 1) applyAction(st, { type: 'end' });
};
const why = (c: { ok: boolean; reason?: string }) => c.reason ?? '';
const leave = (st: GameState) => applyAction(st, { type: 'attack', uid: unit(st, 'sw_raje_agra').uid, target: { kind: 'hq', owner: 1 } });

describe('Agra: the escape puzzle (DESIGN 3.6 `escape`)', () => {
  it('opens with the whole puzzle in hand, the Raje in the house, two guards and the watch', () => {
    const st = AGRA.game(1);
    expect(st.players[0].hand.slice().sort()).toEqual(AGRA.playerDeck.slice().sort());
    expect(st.players[0].deck).toEqual([]);
    expect(st.players[1].hand).toEqual([]);
    expect(st.players[0].support.map(u => u.cardId)).toEqual(['sw_raje_agra']);
    expect(st.players[1].support.map(u => u.cardId)).toEqual(['mg_agra_pahara', 'mg_agra_pahara']);
    expect(objectiveStatus(st)).toEqual({ type: 'escape', watch: AGRA_WATCH, remaining: AGRA_TURNS, total: AGRA_TURNS });
  });

  it('nobody draws in the closed house, so there is no attrition either', () => {
    const st = AGRA.game(1);
    const hand = st.players[0].hand.length;
    endRound(st); endRound(st);
    expect(st.players[0].hand.length).toBe(hand);
    expect(st.players[0].hq.hp).toBe(st.players[0].hq.maxHp);
    expect(st.players[0].fatigue).toBe(0);
  });

  it.each([1, 2, 3, 4, 5, 6, 7, 8])('solution 1 (seed %i): out on turn 5 (five baskets, Madari shields the Raje for one night)', seed => {
    const st = AGRA.game(seed);
    play(st, 'sw_mithai_petara'); expect(st.watch).toBe(3);                    // turn 1: 2 Kosha
    endRound(st);
    play(st, 'sw_mithai_petara'); play(st, 'sw_madari_mehtar'); expect(st.watch).toBe(2); // turn 2: 3
    endRound(st);
    play(st, 'sw_mithai_petara'); play(st, 'sw_mithai_petara'); expect(st.watch).toBe(0); // turn 3: 4
    endRound(st);
    expect(st.watch).toBe(1);                                                   // a new guard took his post
    expect(st.players[1].support).toHaveLength(3);
    play(st, 'sw_mithai_petara'); expect(st.watch).toBe(0);                    // turn 4: 5
    play(st, 'sw_hiroji');
    move(st, 'sw_madari_mehtar'); move(st, 'sw_raje_agra');
    expect(leave(st).ok).toBe(false);                                          // the monsoon: out next turn
    endRound(st);
    expect(st.over).toBe(false);
    expect(unit(st, 'sw_madari_mehtar')).toBeUndefined();                       // Madari took the first blows
    expect(unit(st, 'sw_raje_agra').hp).toBe(2);
    expect(st.turn).toBe(5);
    expect(leave(st).ok).toBe(true);
    expect(st.over).toBe(true); expect(st.winner).toBe(0); expect(st.winReason).toBe('escape');
    expect(st.log.some(l => /seized/.test(l.msg))).toBe(true);
  });

  it.each([1, 2, 3, 4, 5, 6, 7, 8])('solution 2 (seed %i): out on turn 6, with all six baskets', seed => {
    const st = AGRA.game(seed);
    play(st, 'sw_mithai_petara'); endRound(st);                                 // T1 → watch 3
    play(st, 'sw_mithai_petara'); play(st, 'sw_hiroji'); endRound(st);          // T2 → 2
    play(st, 'sw_mithai_petara'); play(st, 'sw_madari_mehtar'); endRound(st);   // T3 → 1, then a guard → 2
    expect(st.watch).toBe(2);
    play(st, 'sw_mithai_petara'); play(st, 'sw_mithai_petara'); endRound(st);   // T4 → 0
    expect(st.watch).toBe(0);
    move(st, 'sw_madari_mehtar'); move(st, 'sw_raje_agra');                     // T5 out into the open
    endRound(st);                                                               // a guard → watch 1; four guards strike
    expect(st.watch).toBe(1);
    expect(st.over).toBe(false);
    expect(unit(st, 'sw_raje_agra').hp).toBe(1);
    expect(leave(st).ok).toBe(false);
    play(st, 'sw_mithai_petara');                                               // T6: the last basket
    expect(st.watch).toBe(0);
    expect(leave(st).ok).toBe(true);
    expect(st.winner).toBe(0);
  });

  it('cannot be done by turn 4: the Kosha is not there', () => {
    // five baskets (10), Hiroji and Madari (2), two steps out (2) and the gate (1) = 15 > 2+3+4+5
    const st = AGRA.game(1);
    expect(2 + 3 + 4 + 5).toBeLessThan(5 * 2 + 1 + 1 + 1 + 1 + 1);
    expect(st.players[0].kosha).toBe(2);
  });

  it('fails if the Raje steps out too early: the guards strike him down', () => {
    const st = AGRA.game(3);
    play(st, 'sw_madari_mehtar'); endRound(st);
    move(st, 'sw_madari_mehtar'); move(st, 'sw_raje_agra');                     // out on turn 2: two nights in the open
    let n = 0;
    while (!st.over && n++ < 4) endRound(st);
    expect(st.over).toBe(true); expect(st.winner).toBe(1); expect(st.winReason).toBe('escape');
  });

  it('cannot leave while the watch is up, or with nobody in the bed', () => {
    const st = AGRA.game(4);
    const raje = unit(st, 'sw_raje_agra');
    st.players[0].support = []; st.front = { owner: 0, units: [raje] }; raje.canAct = true; raje.moved = false;
    expect(why(canAttack(st, 0, raje.uid, { kind: 'hq', owner: 1 }))).toMatch(/watch/);
    st.watch = 0;
    expect(why(canAttack(st, 0, raje.uid, { kind: 'hq', owner: 1 }))).toMatch(/bed/);
  });

  it('no blade is drawn: the Raje\'s people cannot attack the guards', () => {
    const st = AGRA.game(5);
    play(st, 'sw_madari_mehtar'); endRound(st);
    move(st, 'sw_madari_mehtar');
    const m = unit(st, 'sw_madari_mehtar'); m.moved = false;
    const g = st.players[1].support[0];
    expect(why(canAttack(st, 0, m.uid, { kind: 'unit', owner: 1, uid: g.uid }))).toMatch(/blade/);
  });

  it('the guards keep to their posts', () => {
    const st = AGRA.game(6);
    for (let i = 0; i < 4 && !st.over; i++) endRound(st);
    expect(st.front.owner === 1).toBe(false);
  });

  it('fails when the turns run out', () => {
    const st = AGRA.game(7);
    for (let i = 0; i < AGRA_TURNS && !st.over; i++) endRound(st);
    expect(st.over).toBe(true); expect(st.winner).toBe(1); expect(st.winReason).toBe('escape');
  });

  it('AI: sends a basket while the guards still search, and leaves by the gate once it can', () => {
    const st = AGRA.game(9);
    aiTurn(st, 0, 'normal');
    expect(st.watch).toBe(AGRA_WATCH - 1);
    expect(st.front.units.some(u => u.cardId === 'sw_raje_agra')).toBe(false); // the Raje stays in the house
    const s2 = AGRA.game(9);
    const raje = unit(s2, 'sw_raje_agra');
    s2.players[0].hand = ['sw_hiroji']; s2.players[0].kosha = 5;
    expect(applyAction(s2, { type: 'play', handIndex: 0 }).ok).toBe(true);
    s2.players[0].support = s2.players[0].support.filter(u => u !== raje);
    s2.front = { owner: 0, units: [raje] }; raje.canAct = true; raje.moved = false; s2.watch = 0;
    aiTurn(s2, 0, 'normal');
    expect(s2.winReason).toBe('escape'); expect(s2.winner).toBe(0);
  });
});
