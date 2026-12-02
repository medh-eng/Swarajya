/* Phase 4 (session 22): the mechanics of chapters 18 and 19.
   - deploy `buffAllBoth` (Chhatrapati Shivaji Maharaj): every other unit of his side +1/+1;
   - deploy `buffCavalry` (Hambirrao Mohite): every other horseman of his side +1 attack;
   - order `withdraw` (Ganimi Kava): after the strike, the most wounded unit on the Yudhbhumi
     falls back to the Rajya line (Swarajya rules only);
   - the Golconda ally cards (empire `golconda`): Madanna and Akkanna, the Golconda Guns.
   The golden test is untouched (none of these cards is in a classic deck). */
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
const mk = (): GameState => {
  const st = newGame({
    seed: 3, rules: 'swarajya',
    player: { empire: 'swarajya', deck: Array(20).fill('sw_mavla') },
    enemy: { empire: 'adilshahi', deck: Array(20).fill('as_hasham') }
  });
  st.players.forEach(p => { p.support = []; p.hand = []; p.kosha = 10; p.maxKosha = 10; });
  st.front = { owner: null, units: [] };
  st.nextUid = 500; // hand-built units below use small uids; keep new ones clear of them
  return st;
};

describe('Chhatrapati Shivaji Maharaj (deploy buffAllBoth)', () => {
  it('gives every other unit of his side +1 attack and +1 health, on both lines', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_mavla', 0)];
    st.front = { owner: 0, units: [unit(2, 'sw_shiledar', 0)] };
    st.players[1].support = [unit(9, 'as_hasham', 1)];
    st.players[0].hand = ['sw_chhatrapati'];
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    const m = st.players[0].support.find(u => u.uid === 1)!, s = st.front.units[0];
    expect([m.atk, m.hp, m.maxHp]).toEqual([2, 3, 3]);
    expect([s.atk, s.hp]).toEqual([4, 4]);
    const king = st.players[0].support.find(u => u.cardId === 'sw_chhatrapati')!;
    expect([king.atk, king.hp]).toEqual([6, 8]);
    expect(st.players[1].support[0].atk).toBe(2);
  });
  it('has a glossary entry', () => { expect(glossFor('sw_chhatrapati').some(g => g.title === 'CHHATRAPATI')).toBe(true); });
});

describe('Hambirrao Mohite (deploy buffCavalry)', () => {
  it('gives the horse +1 attack and leaves the foot as they are', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_mavla', 0), unit(2, 'sw_bargir', 0), unit(3, 'sw_shiledar', 0)];
    st.players[0].hand = ['sw_hambirrao'];
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    const atk = (uid: number) => st.players[0].support.find(u => u.uid === uid)!.atk;
    expect([atk(1), atk(2), atk(3)]).toEqual([1, 3, 4]);
  });
  it('has a glossary entry', () => { expect(glossFor('sw_hambirrao').some(g => g.title === 'SENAPATI')).toBe(true); });
});

describe('Ganimi Kava (order withdraw)', () => {
  it('strikes for 2, then the most wounded unit on the Yudhbhumi falls back', () => {
    const st = mk();
    st.front = { owner: 0, units: [unit(1, 'sw_shiledar', 0), unit(2, 'sw_havaldar', 0, { hp: 1 })] };
    st.players[1].support = [unit(9, 'as_hasham', 1)];
    st.players[0].hand = ['sw_ganimi_kava'];
    expect(applyAction(st, { type: 'play', handIndex: 0, target: { kind: 'unit', owner: 1, uid: 9 } }).ok).toBe(true);
    expect(st.players[1].support[0].hp).toBe(1);
    expect(st.front.units.map(u => u.uid)).toEqual([1]);
    expect(st.players[0].support.map(u => u.uid)).toEqual([2]);
  });
  it('leaves the Yudhbhumi empty and unowned when the last man falls back', () => {
    const st = mk();
    st.front = { owner: 0, units: [unit(1, 'sw_shiledar', 0)] };
    st.players[1].support = [unit(9, 'as_gaja', 1)];
    st.players[0].hand = ['sw_ganimi_kava'];
    expect(applyAction(st, { type: 'play', handIndex: 0, target: { kind: 'unit', owner: 1, uid: 9 } }).ok).toBe(true);
    expect(st.front).toEqual({ owner: null, units: [] });
  });
  it('does nothing more when the Rajya line is full', () => {
    const st = mk();
    st.front = { owner: 0, units: [unit(1, 'sw_shiledar', 0, { hp: 1 })] };
    st.players[0].support = [2, 3, 4, 5].map(i => unit(i, 'sw_mavla', 0));
    st.players[1].support = [unit(9, 'as_gaja', 1)];
    st.players[0].hand = ['sw_ganimi_kava'];
    expect(applyAction(st, { type: 'play', handIndex: 0, target: { kind: 'unit', owner: 1, uid: 9 } }).ok).toBe(true);
    expect(st.front.units.map(u => u.uid)).toEqual([1]);
  });
  it('has a glossary entry', () => { expect(glossFor('sw_ganimi_kava').some(g => g.title === 'GANIMI KAVA')).toBe(true); });
});

describe('the Golconda allies', () => {
  it('Madanna and Akkanna: 2 Kosha and a card', () => {
    const st = mk();
    st.players[0].kosha = 4;
    st.players[0].hand = ['gk_madanna'];
    const deck = st.players[0].deck.length;
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(st.players[0].kosha).toBe(4);
    expect(st.players[0].hand.length).toBe(1);
    expect(st.players[0].deck.length).toBe(deck - 1);
  });
  it('the Golconda Guns cannot leave the Rajya line', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'gk_topkhana', 0)];
    expect(applyAction(st, { type: 'move', uid: 1 }).ok).toBe(false);
  });
  it('both carry the ALLY glossary entry', () => {
    for (const id of ['gk_madanna', 'gk_topkhana']) expect(glossFor(id).some(g => g.title === 'ALLY')).toBe(true);
  });
});
