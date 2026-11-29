/* Phase 2, chapter 9 (session 15): Ratra, the night (DESIGN 3.4, D-27), the Ratri Halla
   order (hqDamage straight onto the Durg + Dhuan for your units on the Yudhbhumi) and
   Bahirji Naik's `disarmDraw` deploy. Swarajya-only. */
import { describe, expect, it } from 'vitest';
import { applyAction, canAttack, newGame, koshaCost, strikeDamage, type GameState } from '../src/engine';
import { aiPlayPhase } from '../src/engine/ai';
import { CARDS } from '../src/engine/cards';

const mk = (opts: { rules?: 'swarajya' | 'yuddh'; night?: boolean; raider?: 0 | 1; season?: 'sharad' | 'grishma' } = {}): GameState => {
  const st = newGame({
    seed: 7, rules: opts.rules ?? 'swarajya', season: opts.season ?? 'sharad',
    night: opts.night ?? true, nightRaider: opts.raider,
    player: { empire: 'swarajya', deck: Array(20).fill('sw_mavla') },
    enemy: { empire: 'mughal', deck: Array(20).fill('mg_ahadi') }
  });
  st.players.forEach(p => { p.kosha = 10; p.maxKosha = 10; });
  st.front = { owner: null, units: [] };
  return st;
};
const deploy = (st: GameState, side: 0 | 1, cardId: string) => {
  st.active = side;
  st.players[side].hand = [cardId];
  expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
  return st.players[side].support[st.players[side].support.length - 1];
};

describe('Ratra (night)', () => {
  it('a unit deployed at night is hidden by Dhuan; by day it is not', () => {
    expect(deploy(mk(), 0, 'sw_hetkari').kw).toContain('dhuan');
    expect(deploy(mk({ night: false }), 0, 'sw_hetkari').kw).not.toContain('dhuan');
  });
  it('with a raider set, only the raider\'s units get Dhuan (D-27)', () => {
    const st = mk({ raider: 0 });
    expect(deploy(st, 0, 'sw_hetkari').kw).toContain('dhuan');
    expect(deploy(st, 1, 'mg_ahadi').kw).not.toContain('dhuan');
  });
  it('a hidden unit cannot be struck until it has struck', () => {
    const st = mk({ raider: 0 });
    const hidden = deploy(st, 0, 'sw_mavla');
    st.players[0].support = []; st.front = { owner: 0, units: [hidden] };
    const guard = deploy(st, 1, 'mg_ahadi');
    guard.canAct = true; st.active = 1;
    expect(canAttack(st, 1, guard.uid, { kind: 'unit', owner: 0, uid: hidden.uid }).ok).toBe(false);
  });
  it('ranged units strike 1 weaker at night, never below 1, and Grishma does not stack', () => {
    const st = mk();
    const h = deploy(st, 0, 'sw_hetkari'); // ranged 2
    expect(strikeDamage(st, h)).toBe(1);
    const g = mk({ season: 'grishma' });
    const h2 = deploy(g, 0, 'sw_hetkari');
    expect(strikeDamage(g, h2)).toBe(1);
    h2.atk = 4;
    expect(strikeDamage(g, h2)).toBe(3);
  });
  it('Yantras cost 1 less at night', () => {
    expect(koshaCost(mk(), 0, CARDS['sw_khind_ambush'])).toBe(1);
    expect(koshaCost(mk({ night: false }), 0, CARDS['sw_khind_ambush'])).toBe(2);
  });
  it('does nothing outside Swarajya rules', () => {
    const st = mk({ rules: 'yuddh' });
    expect(st.night).toBeUndefined();
    expect(deploy(st, 0, 'sw_hetkari').kw).not.toContain('dhuan');
    expect(koshaCost(st, 0, CARDS['sw_khind_ambush'])).toBe(2);
  });
});

describe('Ratri Halla', () => {
  it('deals 3 to the enemy Durg and hides your units on the Yudhbhumi', () => {
    const st = mk({ night: false });
    const m = deploy(st, 0, 'sw_mavla');
    st.players[0].support = []; st.front = { owner: 0, units: [m] }; m.smokeBroken = true;
    const before = st.players[1].hq.hp;
    st.players[0].hand = ['sw_ratri_halla']; st.active = 0;
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(st.players[1].hq.hp).toBe(before - 3);
    expect(m.kw).toContain('dhuan');
    expect(m.smokeBroken).toBe(false);
  });
  it('the AI plays it to finish a Durg', () => {
    const st = mk();
    st.players[1].hq.hp = 3;
    st.players[0].hand = ['sw_ratri_halla']; st.active = 0;
    aiPlayPhase(st, 0, 'normal');
    expect(st.over).toBe(true);
    expect(st.winner).toBe(0);
  });
});

describe('Bahirji Naik (disarmDraw)', () => {
  it('every enemy Yantra comes to nothing, and he draws a card', () => {
    const st = mk({ night: false });
    st.players[1].yantras = [{ cardId: 'y_kavach', uid: 901 }, { cardId: 'y_kavach', uid: 902 }];
    deploy(st, 0, 'sw_bahirji');
    expect(st.players[1].yantras).toHaveLength(0);
    expect(st.players[1].discard.filter(c => c === 'y_kavach')).toHaveLength(2);
    expect(st.players[0].hand).toHaveLength(1); // the hand held only Bahirji; one card drawn
  });
  it('with no traps set he still draws', () => {
    const st = mk({ night: false });
    deploy(st, 0, 'sw_bahirji');
    expect(st.players[0].hand).toHaveLength(1);
  });
});
