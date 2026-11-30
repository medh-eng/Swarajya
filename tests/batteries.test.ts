/* Phase 2 (session 17): Mirza Raja Jai Singh's deploy `gadDamageAll` (chapter 11, Purandar):
   2 damage to every enemy Gad, struck by his side, so a fort beaten to 0 is captured (DESIGN 3.1),
   not destroyed; units that are not Gads are untouched; the AI rates the card higher when there
   are enemy forts to batter. Swarajya cards only; the golden test is untouched. */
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
    enemy: { empire: 'mughal', deck: Array(20).fill('mg_mansabdar_sawar') }
  });
  st.players.forEach(p => { p.support = []; p.hand = []; p.kosha = 10; p.maxKosha = 10; });
  st.front = { owner: null, units: [] };
  st.active = 1;
  return st;
};

describe('Jai Singh\'s batteries (deploy gadDamageAll)', () => {
  it('deals 2 to every enemy Gad and leaves other units alone', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_gad_purandar', 0), unit(2, 'sw_gad_rajgad', 0), unit(3, 'sw_mavla', 0)];
    st.players[1].hand = ['mg_jai_singh'];
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    const by = (uid: number) => st.players[0].support.find(u => u.uid === uid)!;
    expect(by(1).hp).toBe(CARDS.sw_gad_purandar.hp! - 2);
    expect(by(2).hp).toBe(CARDS.sw_gad_rajgad.hp! - 2);
    expect(by(3).hp).toBe(CARDS.sw_mavla.hp);
  });

  it('a fort beaten to 0 by the batteries is captured, not destroyed', () => {
    const st = mk();
    st.players[0].support = [unit(1, 'sw_gad_rajgad', 0, { hp: 2 })];
    st.players[1].hand = ['mg_jai_singh'];
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(st.players[0].support.some(u => u.uid === 1)).toBe(false);
    expect(st.players[1].support.some(u => u.cardId === 'sw_gad_rajgad')).toBe(true);
  });

  it('does nothing harmful with no enemy Gad on the board', () => {
    const st = mk();
    st.players[0].support = [unit(3, 'sw_mavla', 0)];
    st.players[1].hand = ['mg_jai_singh'];
    expect(applyAction(st, { type: 'play', handIndex: 0 }).ok).toBe(true);
    expect(st.players[0].support[0].hp).toBe(CARDS.sw_mavla.hp);
  });

  it('has a glossary entry', () => {
    expect(glossFor('mg_jai_singh').some(g => g.title === 'BATTERIES')).toBe(true);
  });
});
