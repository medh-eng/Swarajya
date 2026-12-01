/* Phase 4 (session 24): the mechanics of chapter 20, Khanderi, and its sea cards.
   - DESIGN 3.13 At sea (`sea`): only ships may advance to the Yudhbhumi; a ship under sail
     advances and strikes in the same turn. Swarajya rules only;
   - deploy `buffShips` (Daulat Khan): every other ship of his side +1 attack;
   - Gad `shipsAtk` (a sea fort such as Sindhudurg): its side's ships strike 1 harder.
   The golden test is untouched (no ship is in a classic deck, and `sea` is off unless set). */
import { describe, expect, it } from 'vitest';
import { CARDS, applyAction, canAttack, canMove, newGame, strikeDamage, type GameState, type Unit } from '../src/engine';
import { glossFor } from '../src/game/ui/glossary';
import { KHANDERI, KHANDERI_FLEET_TURN, KHANDERI_TURNS } from '../src/campaign/khanderi';

const unit = (uid: number, cardId: string, owner: 0 | 1, over: Partial<Unit> = {}): Unit => {
  const c = CARDS[cardId];
  return {
    uid, cardId, name: c.name, sub: c.sub, glyph: '', empire: c.empire, atk: c.atk ?? 0, hp: c.hp ?? 1, maxHp: c.hp ?? 1,
    op: c.op ?? 1, range: c.range ?? 'melee', kw: [...(c.kw ?? [])], owner, canAct: true, moved: false, attacked: false,
    smokeBroken: false, ...over
  };
};
const mk = (sea = true, rules: 'swarajya' | 'yuddh' = 'swarajya'): GameState => {
  const st = newGame({
    seed: 3, rules, sea,
    player: { empire: 'swarajya', deck: Array(20).fill('sw_galbat') },
    enemy: { empire: 'neutral', deck: Array(20).fill('sd_galiot') }
  });
  st.players.forEach(p => { p.support = []; p.hand = []; p.kosha = 10; p.maxKosha = 10; });
  st.front = { owner: null, units: [] };
  st.nextUid = 500;
  return st;
};

describe('At sea (DESIGN 3.13)', () => {
  it('lets only ships put out onto the Yudhbhumi', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_galbat', 0), unit(2, 'sw_hetkari', 0), unit(3, 'sw_mainayak', 0)];
    expect(canMove(st, 0, 1).ok).toBe(true);
    const land = canMove(st, 0, 2);
    expect(land.ok).toBe(false);
    expect(!land.ok && land.reason).toMatch(/only ships/);
    expect(canMove(st, 0, 3).ok).toBe(false);
  });

  it('is off on land and under YUDDH rules: any unit may advance', () => {
    for (const st of [mk(false), mk(true, 'yuddh')]) {
      st.players[0].support = [unit(2, 'sw_hetkari', 0)];
      expect(canMove(st, 0, 2).ok).toBe(true);
      expect(st.sea).toBeUndefined();
    }
  });

  it('lets a ship advance and strike in the same turn, but not a land unit on land', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_gurab', 0)];
    st.players[1].support = [unit(9, 'sd_galiot', 1)];
    expect(applyAction(st, { type: 'move', uid: 1 }).ok).toBe(true);
    expect(canAttack(st, 0, 1, { kind: 'unit', owner: 1, uid: 9 }).ok).toBe(true);
    const land = mk(false);
    land.players[0].support = [unit(1, 'sw_hetkari', 0)];
    land.players[1].support = [unit(9, 'sd_galiot', 1)];
    expect(applyAction(land, { type: 'move', uid: 1 }).ok).toBe(true);
    expect(canAttack(land, 0, 1, { kind: 'unit', owner: 1, uid: 9 }).ok).toBe(false);
  });

  it('leaves the island\'s guns free to fire on ships at sea from the Rajya line', () => {
    const st = mk();
    st.players[0].support = [unit(3, 'sw_mainayak', 0)];
    st.front = { owner: 1, units: [unit(9, 'ei_revenge', 1)] };
    expect(canAttack(st, 0, 3, { kind: 'unit', owner: 1, uid: 9 }).ok).toBe(true);
  });
});

describe('Daulat Khan (deploy buffShips) and the sea fort (Gad shipsAtk)', () => {
  it('Daulat Khan gives every other ship of his side +1 attack, and nothing to land units', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_galbat', 0), unit(2, 'sw_hetkari', 0)];
    st.front = { owner: 0, units: [unit(3, 'sw_gurab', 0)] };
    st.players[0].hand = ['sw_daulat_khan'];
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(st.players[0].support.find(u => u.uid === 1)!.atk).toBe(CARDS.sw_galbat.atk! + 1);
    expect(st.front.units[0].atk).toBe(CARDS.sw_gurab.atk! + 1);
    expect(st.players[0].support.find(u => u.uid === 2)!.atk).toBe(CARDS.sw_hetkari.atk);
    const dk = st.players[0].support.find(u => u.cardId === 'sw_daulat_khan')!;
    expect(dk.atk).toBe(CARDS.sw_daulat_khan.atk);
  });

  it('a shipsAtk Gad makes its side\'s ships strike 1 harder while it stands', () => {
    const st = mk();
    const g = unit(1, 'sw_galbat', 0);
    const h = unit(2, 'sw_hetkari', 0);
    st.players[0].support = [g, h];
    const before = strikeDamage(st, g);
    st.players[0].support.push(unit(4, 'sw_gad_sindhudurg', 0));
    expect(strikeDamage(st, g)).toBe(before + 1);
    expect(strikeDamage(st, h)).toBe(strikeDamage(mk(), h));
  });

  it('has glossary entries for ships and the admiral', () => {
    expect(glossFor('sw_galbat').some(e => e.title === 'SHIP')).toBe(true);
    expect(glossFor('sw_daulat_khan').some(e => e.title === 'ADMIRAL')).toBe(true);
    expect(glossFor('sw_gad_sindhudurg').some(e => e.title === 'SEA FORT')).toBe(true);
  });
});

describe('ch20_khanderi', () => {
  it('opens at sea with Mai Nayak on the island and the Revenge on the water', () => {
    const st = KHANDERI.game(1);
    expect(st.sea).toBe(true);
    expect(st.objective).toEqual({ type: 'survive', turns: KHANDERI_TURNS });
    expect(st.players[0].support.map(u => u.cardId)).toEqual(['sw_mainayak']);
    expect(st.front.owner).toBe(1);
    expect(st.front.units.map(u => u.cardId)).toEqual(['ei_revenge']);
    expect(st.reinforce).toEqual([{ turn: KHANDERI_FLEET_TURN, side: 0, cards: ['sw_daulat_khan', 'sw_galbat', 'sw_galbat'], wait: true, done: false }]);
  });

  it('every enemy unit card is a ship (nothing else could reach the water)', () => {
    for (const id of new Set(KHANDERI.enemyDeck)) {
      if (CARDS[id].type === 'unit') expect(CARDS[id].ship, id).toBe(true);
    }
    expect(CARDS.ei_revenge.name).toBe('The Revenge');
  });
});
