/* Phase 1 step 5: a light sanity check on the three vertical-slice scenarios (ch00_maval,
   ch01_torna, ch04_pratapgad) — that each builds a playable game from its own deck and setup,
   and that ch01_torna's capture objective and preset fort are wired as DESIGN 3.1/3.6 describe.
   This is scene-building content, not a new engine mechanic, so it is a sanity test rather than
   a rules test (the Gad/capture mechanics themselves are already covered by tests/gad.test.ts). */
import { describe, expect, it } from 'vitest';
import { findUnit } from '../src/engine';
import { MAVAL_TUTORIAL } from '../src/campaign/mavalTutorial';
import { TORNA } from '../src/campaign/torna';
import { JAOLI } from '../src/campaign/jaoli';
import { PURANDAR_1648 } from '../src/campaign/purandar1648';
import { PRATAPGAD } from '../src/campaign/pratapgad';
import { KOLHAPUR } from '../src/campaign/kolhapur';
import { PAVANKHIND } from '../src/campaign/pavankhind';
import { CHAKAN } from '../src/campaign/chakan';
import { UMBERKHIND } from '../src/campaign/umberkhind';
import { LALMAHAL } from '../src/campaign/lalmahal';
import { SURAT } from '../src/campaign/surat';
import { PURANDAR } from '../src/campaign/purandar';
import { KONDHANA } from '../src/campaign/kondhana';
import { AGRA } from '../src/campaign/agra';
import { VANI } from '../src/campaign/vani';
import { SALHER } from '../src/campaign/salher';
import { PANHALA } from '../src/campaign/panhala';
import { UMRANI } from '../src/campaign/umrani';
import { TIRUVADI } from '../src/campaign/tiruvadi';
import { KHANDERI } from '../src/campaign/khanderi';
import { SANGAMNER } from '../src/campaign/sangamner';
import { resolveBhet, BHET_STANCES } from '../src/engine/bhet';
import { CARDS } from '../src/engine/cards';
import { scenarioById, SWARAJYA_CAMPAIGN } from '../src/campaign/campaign';

describe('the Swarajya vertical slice (Phase 1 step 5)', () => {
  it('every scenario builds a game from a non-empty deck on both sides', () => {
    for (const sc of [MAVAL_TUTORIAL, TORNA, JAOLI, PRATAPGAD, KOLHAPUR, PAVANKHIND, CHAKAN, UMBERKHIND, LALMAHAL, SURAT, PURANDAR, AGRA, KONDHANA, VANI, SALHER, PANHALA, UMRANI, TIRUVADI, KHANDERI, SANGAMNER]) {
      expect(sc.playerDeck.length).toBeGreaterThan(0);
      expect(sc.enemyDeck.length).toBeGreaterThan(0);
      const st = sc.game(1);
      expect(st.over).toBe(false);
      expect(st.rules).toBe('swarajya');
    }
  });

  it('chains ch00_maval → ch01_torna → ch02_purandar1648 → ch03_jaoli → ch04_pratapgad → ch05_kolhapur → ch06_pavankhind → ch07_chakan → ch08_umberkhind → ch09_lalmahal → ch10_surat → ch11_purandar → ch12_agra → ch13_kondhana → ch14_vani → ch15_salher → ch16_panhala → ch17_umrani_nesari by nextId', () => {
    expect(MAVAL_TUTORIAL.nextId).toBe('ch01_torna');
    expect(TORNA.nextId).toBe('ch02_purandar1648');
    expect(PURANDAR_1648.nextId).toBe('ch03_jaoli');
    expect(scenarioById('ch02_purandar1648')).toBe(PURANDAR_1648);
    expect(JAOLI.nextId).toBe('ch04_pratapgad');
    expect(scenarioById('ch03_jaoli')).toBe(JAOLI);
    expect(PRATAPGAD.nextId).toBe('ch05_kolhapur');
    expect(KOLHAPUR.nextId).toBe('ch06_pavankhind');
    expect(PAVANKHIND.nextId).toBe('ch07_chakan');
    expect(CHAKAN.nextId).toBe('ch08_umberkhind');
    expect(UMBERKHIND.nextId).toBe('ch09_lalmahal');
    expect(LALMAHAL.nextId).toBe('ch10_surat');
    expect(SURAT.nextId).toBe('ch11_purandar');
    expect(PURANDAR.nextId).toBe('ch12_agra');
    expect(AGRA.nextId).toBe('ch13_kondhana');
    expect(scenarioById('ch12_agra')).toBe(AGRA);
    expect(KONDHANA.nextId).toBe('ch14_vani');
    expect(VANI.nextId).toBe('ch15_salher');
    expect(SALHER.nextId).toBe('ch16_panhala');
    expect(PANHALA.nextId).toBe('ch17_umrani_nesari');
    expect(UMRANI.nextId).toBe('ch19_tiruvadi');
    expect(UMRANI.afterword).toEqual(['nesari', 'rajyabhishek']);
    expect(TIRUVADI.nextId).toBe('ch20_khanderi');
    expect(KHANDERI.nextId).toBe('ch20b_sangamner');
    expect(SANGAMNER.nextId).toBeUndefined();
    expect(SANGAMNER.afterword).toBe('raigad');
    expect(scenarioById('ch20_khanderi')).toBe(KHANDERI);
    expect(scenarioById('ch20b_sangamner')).toBe(SANGAMNER);
    expect(scenarioById('ch19_tiruvadi')).toBe(TIRUVADI);
    expect(scenarioById('ch15_salher')).toBe(SALHER);
    expect(scenarioById('ch16_panhala')).toBe(PANHALA);
    expect(scenarioById('ch17_umrani_nesari')).toBe(UMRANI);
    expect(scenarioById('ch13_kondhana')).toBe(KONDHANA);
    expect(scenarioById('ch14_vani')).toBe(VANI);
    expect(PURANDAR.afterword).toBe('treaty');
    expect(scenarioById('ch11_purandar')).toBe(PURANDAR);
    expect(scenarioById('ch10_surat')).toBe(SURAT);
    expect(scenarioById('ch09_lalmahal')).toBe(LALMAHAL);
    expect(scenarioById('ch08_umberkhind')).toBe(UMBERKHIND);
    expect(scenarioById('ch07_chakan')).toBe(CHAKAN);
    expect(scenarioById('ch05_kolhapur')).toBe(KOLHAPUR);
    expect(scenarioById('ch06_pavankhind')).toBe(PAVANKHIND);
    expect(scenarioById('ch01_torna')).toBe(TORNA);
    expect(scenarioById('ch04_pratapgad')).toBe(PRATAPGAD);
  });

  it('is reachable as its own campaign, in chapter order', () => {
    expect(SWARAJYA_CAMPAIGN.map(n => n.scenario.id)).toEqual(['ch00_maval', 'ch01_torna', 'ch02_purandar1648', 'ch03_jaoli', 'ch04_pratapgad', 'ch05_kolhapur', 'ch06_pavankhind', 'ch07_chakan', 'ch08_umberkhind', 'ch09_lalmahal', 'ch10_surat', 'ch11_purandar', 'ch12_agra', 'ch13_kondhana', 'ch14_vani', 'ch15_salher', 'ch16_panhala', 'ch17_umrani_nesari', 'ch19_tiruvadi', 'ch20_khanderi', 'ch20b_sangamner']);
  });

  it('ch01_torna starts with Bijapur’s fort already on the board, waiting to be captured', () => {
    const st = TORNA.game(1);
    expect(st.objective).toEqual({ type: 'capture', forts: ['as_gad_torna_held'], turns: 14 });
    const held = findUnit(st, 1, st.players[1].support[0]?.uid ?? -1);
    expect(held?.unit.cardId).toBe('as_gad_torna_held');
  });

  it('ch04_pratapgad starts with Afzal Khan already on the Yudhbhumi', () => {
    const st = PRATAPGAD.game(1);
    expect(st.front.owner).toBe(1);
    expect(st.front.units.some(u => u.cardId === 'as_afzal_khan')).toBe(true);
  });

  it('ch02_purandar1648: hold Purandar against Fateh Khan; the fort is on the line and every id the screens draw is a loaded card', () => {
    const st = PURANDAR_1648.game(1);
    expect(st.players[1].empire).toBe('adilshahi');
    expect(st.objective).toEqual({ type: 'survive', turns: 10 });
    expect(st.players[0].support.some(u => u.cardId === 'sw_gad_purandar')).toBe(true);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch02_purandar1648')!;
    for (const id of [PURANDAR_1648.heroCard, PURANDAR_1648.defeatCard, node.face, ...PURANDAR_1648.playerDeck, ...PURANDAR_1648.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    expect(PURANDAR_1648.enemyDeck).toContain('as_fateh_khan');
  });

  it('ch03_jaoli: the Mores fight as their own faction, and every id the screens draw is a loaded card', () => {
    const st = JAOLI.game(1);
    expect(st.players[1].empire).toBe('jaoli');
    expect(st.objective).toEqual({ type: 'destroy' });
    // cardFace() looks these up in the live CARDS table (STATE.md lesson 4) — a draft-only id would crash the screen
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch03_jaoli')!;
    for (const id of [JAOLI.heroCard, JAOLI.defeatCard, node.face, ...JAOLI.playerDeck, ...JAOLI.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    expect(JAOLI.playerDeck).toContain('sw_shivaji');
  });

  it('ch05_kolhapur: a destroy battle against Bijapur; every id the screens draw is a loaded card', () => {
    const st = KOLHAPUR.game(1);
    expect(st.players[1].empire).toBe('adilshahi');
    expect(st.objective).toEqual({ type: 'destroy' });
    expect(st.frontSize).toBeUndefined();
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch05_kolhapur')!;
    for (const id of [KOLHAPUR.heroCard, KOLHAPUR.defeatCard, node.face, ...KOLHAPUR.playerDeck, ...KOLHAPUR.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    expect(KOLHAPUR.playerDeck).toContain('sw_siddi_hilal');
  });

  it('ch06_pavankhind: the first Khind — a pass that holds 2, survive 8 turns in the monsoon, Baji Prabhu already holding it', () => {
    const st = PAVANKHIND.game(1);
    expect(st.frontSize).toBe(2);
    expect(st.objective).toEqual({ type: 'survive', turns: 8 });
    expect(st.season).toBe('varsha');
    expect(st.front.owner).toBe(0);
    expect(st.front.units.map(u => u.cardId)).toEqual(['sw_bajiprabhu']);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch06_pavankhind')!;
    for (const id of [PAVANKHIND.heroCard, PAVANKHIND.defeatCard, node.face, ...PAVANKHIND.playerDeck, ...PAVANKHIND.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    // the siege cards were not at the pass (CHRONOLOGY C-1660-PANHALA-SIEGE vs C-1660-PAVANKHIND)
    expect(PAVANKHIND.enemyDeck).not.toContain('as_siddi_jauhar');
    expect(PAVANKHIND.enemyDeck).not.toContain('as_angrezi_gola');
  });

  it('ch07_chakan: the first Mughal chapter — a siege, held 10 turns in the monsoon, the walls and the killedar already in place', () => {
    const st = CHAKAN.game(1);
    expect(st.players[1].empire).toBe('mughal');
    expect(st.objective).toEqual({ type: 'survive', turns: 10 });
    expect(st.season).toBe('varsha');
    expect(st.frontSize).toBeUndefined();
    expect(st.players[0].support.map(u => u.cardId)).toEqual(['sw_gad_chakan', 'sw_firangoji']);
    expect(st.players[1].support.map(u => u.cardId)).toEqual(['mg_topkhana']);
    expect(st.front.owner).toBe(1);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch07_chakan')!;
    for (const id of [CHAKAN.heroCard, CHAKAN.defeatCard, node.face, ...CHAKAN.playerDeck, ...CHAKAN.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    // Shivaji was shut in Panhala, not at Chakan (CHRONOLOGY C-1660-PANHALA-SIEGE, C-1660-CHAKAN)
    expect(CHAKAN.playerDeck).not.toContain('sw_shivaji');
  });

  it('ch08_umberkhind: a Khind of 2 with the Mughal column already in the pass, and the ambush in the player deck', () => {
    const st = UMBERKHIND.game(1);
    expect(st.players[1].empire).toBe('mughal');
    expect(st.objective).toEqual({ type: 'destroy' });
    expect(st.frontSize).toBe(2);
    expect(st.front.owner).toBe(1);
    expect(st.front.units.map(u => u.cardId)).toEqual(['mg_mansabdar_sawar', 'mg_rajput_officer']);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch08_umberkhind')!;
    for (const id of [UMBERKHIND.heroCard, UMBERKHIND.defeatCard, node.face, ...UMBERKHIND.playerDeck, ...UMBERKHIND.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    expect(UMBERKHIND.playerDeck).toContain('sw_khind_ambush');
    expect(UMBERKHIND.enemyDeck).toContain('mg_rai_bagan');
  });

  it('ch09_lalmahal: a night raid against the clock, the Lal Mahal held by the Mughals', () => {
    const st = LALMAHAL.game(1);
    expect(st.players[1].empire).toBe('mughal');
    expect(st.objective).toEqual({ type: 'deadline', turns: 10 });
    expect(st.night).toBe(true);
    expect(st.nightRaider).toBe(0);
    expect(st.players[1].support.map(u => u.cardId)).toEqual(['mg_gad_lalmahal', 'mg_ahadi']);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch09_lalmahal')!;
    for (const id of [LALMAHAL.heroCard, LALMAHAL.defeatCard, node.face, ...LALMAHAL.playerDeck, ...LALMAHAL.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    expect(LALMAHAL.playerDeck).toEqual(expect.arrayContaining(['sw_ratri_halla', 'sw_bahirji', 'sw_shivaji']));
  });

  it('ch10_surat: a raid for plunder, the castle and a neutral factory on the Mughal line', () => {
    const st = SURAT.game(1);
    expect(st.players[1].empire).toBe('mughal');
    expect(st.objective).toEqual({ type: 'raid', plunder: 14, turns: 10 });
    expect(st.plunder ?? 0).toBe(0);
    expect(st.players[1].support.map(u => u.cardId)).toEqual(['mg_gad_surat_castle', 'ei_factory_guard']);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch10_surat')!;
    for (const id of [SURAT.heroCard, SURAT.defeatCard, node.face, ...SURAT.playerDeck, ...SURAT.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    expect(SURAT.playerDeck).toContain('sw_lut');
    expect(SURAT.enemyDeck).toContain('mg_inayat_khan');
  });

  it('ch11_purandar: a 10-turn siege, Purandar on the Swarajya line, Vajragad\'s guns on the Mughal line; every Bhet outcome builds', () => {
    const st = PURANDAR.game(1);
    expect(st.players[1].empire).toBe('mughal');
    expect(st.objective).toEqual({ type: 'survive', turns: 10 });
    expect(st.players[0].support.map(u => u.cardId)).toEqual(['sw_gad_purandar']);
    expect(st.players[1].support.map(u => u.cardId)).toEqual(['mg_topkhana']);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch11_purandar')!;
    for (const id of [PURANDAR.heroCard, PURANDAR.defeatCard, node.face, PURANDAR.bhet!.extraUnit.player, PURANDAR.bhet!.extraUnit.enemy, ...PURANDAR.playerDeck, ...PURANDAR.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    expect(PURANDAR.enemyDeck).toEqual(expect.arrayContaining(['mg_jai_singh', 'mg_diler_khan']));
    expect(PURANDAR.playerDeck).toContain('sw_murarbaji');
    for (const p of BHET_STANCES) for (const e of BHET_STANCES) {
      const o = resolveBhet(p, e, PURANDAR.bhet!.words);
      expect(o.resultLine).not.toMatch(/blade|armoured/);
      const g = PURANDAR.game(2, o);
      expect(g.over).toBe(false);
      expect(g.players[0].support.length).toBe(o.playerExtra ? 2 : 1);
      expect(g.players[1].support.length).toBe(o.enemyExtra ? 2 : 1);
    }
    // the storm-during-talks outcome tells it in the chapter's words
    expect(resolveBhet('trust', 'strike', PURANDAR.bhet!.words).resultLine).toBe('You sent an envoy to the camp; the other side stormed the walls while the envoys talked.');
    expect(resolveBhet('guard', 'guard', PURANDAR.bhet!.words).resultLine).toMatch(/siege goes on/);
  });

  it('ch13_kondhana: a night capture of Kondhana, Udaybhan on its walls; only the raiders are hidden', () => {
    const st = KONDHANA.game(1);
    expect(st.players[1].empire).toBe('mughal');
    expect(st.objective).toEqual({ type: 'capture', forts: ['mg_gad_kondhana'], turns: 12 });
    expect(st.night).toBe(true);
    expect(st.nightRaider).toBe(0);
    expect(st.players[1].support.map(u => u.cardId)).toEqual(['mg_gad_kondhana', 'mg_udaybhan']);
    expect(st.front.owner).toBe(0);
    expect(st.front.units.map(u => u.cardId)).toEqual(['sw_tanaji']);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch13_kondhana')!;
    for (const id of [KONDHANA.heroCard, KONDHANA.defeatCard, node.face, ...KONDHANA.playerDeck, ...KONDHANA.enemyDeck]) expect(CARDS[id], id).toBeDefined();
    expect(KONDHANA.playerDeck).toEqual(expect.arrayContaining(['sw_suryaji', 'sw_dor_shidi']));
  });

  it('ch14_vani: a raid with Ikhlas Khan already on the field and Daud Khan due on turn 4', () => {
    const st = VANI.game(1);
    expect(st.objective).toEqual({ type: 'raid', plunder: 12, turns: 10 });
    expect(st.front.owner).toBe(1);
    expect(st.front.units.map(u => u.cardId)).toEqual(['mg_ikhlas_khan']);
    expect(st.reinforce).toEqual([{ turn: 4, side: 1, cards: ['mg_daud_khan', 'mg_topkhana'], done: false }]);
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === 'ch14_vani')!;
    for (const id of [VANI.heroCard, VANI.defeatCard, node.face, ...VANI.playerDeck, ...VANI.enemyDeck, ...st.reinforce!.flatMap(w => w.cards)]) expect(CARDS[id], id).toBeDefined();
    expect(VANI.playerDeck).toContain('sw_chauth');
    expect(VANI.playerDeck).not.toContain('sw_prataprao'); // his Vani command is VERIFY
  });

  const allIdsDefined = (sc: typeof SALHER, extra: string[] = []) => {
    const node = SWARAJYA_CAMPAIGN.find(n => n.scenario.id === sc.id)!;
    for (const id of [sc.heroCard, sc.defeatCard, node.face, ...sc.playerDeck, ...sc.enemyDeck, ...extra]) expect(CARDS[id], id).toBeDefined();
  };

  it('ch15_salher: Salher held, Ikhlas Khan in the field, two relief waves (Konkan turn 3, Khandesh turn 5)', () => {
    const st = SALHER.game(1);
    expect(st.objective).toEqual({ type: 'destroy' });
    expect(st.players[0].support.map(u => u.cardId)).toEqual(['sw_gad_salher']);
    expect(st.front.units.map(u => u.cardId)).toEqual(['mg_ikhlas_khan']);
    expect(st.reinforce).toEqual([
      { turn: 3, side: 0, cards: ['sw_moropant', 'sw_suryarao_kakade'], wait: true, done: false },
      { turn: 5, side: 0, cards: ['sw_prataprao'], wait: true, done: false }
    ]);
    allIdsDefined(SALHER, st.reinforce!.flatMap(w => w.cards));
    expect(SALHER.enemyDeck).not.toContain('mg_ikhlas_khan'); // he is on the field already
  });

  it('ch16_panhala: a short night capture of Panhala from Bijapur, Kondaji already over the wall', () => {
    const st = PANHALA.game(1);
    expect(st.objective).toEqual({ type: 'capture', forts: ['as_gad_panhala'], turns: 11 });
    expect(st.night).toBe(true);
    expect(st.nightRaider).toBe(0);
    expect(st.players[1].empire).toBe('adilshahi');
    expect(st.players[1].support.map(u => u.cardId)).toEqual(['as_gad_panhala']);
    expect(st.front.units.map(u => u.cardId)).toEqual(['sw_kondaji']);
    allIdsDefined(PANHALA);
    expect(PANHALA.playerDeck).toContain('sw_annaji');
  });

  it('ch17_umrani_nesari: Prataprao rings Bahlol Khan against the clock; Nesari follows as a memorial', () => {
    const st = UMRANI.game(1);
    expect(st.objective).toEqual({ type: 'deadline', turns: 13 });
    expect(st.players[1].empire).toBe('adilshahi');
    expect(st.front.units.map(u => u.cardId)).toEqual(['sw_prataprao']);
    allIdsDefined(UMRANI);
    expect(UMRANI.playerDeck).toContain('sw_pani_band');
    expect(UMRANI.enemyDeck).toContain('as_bahlol_khan');
    expect(UMRANI.afterword).toContain('nesari');
  });

  it('ch19_tiruvadi: a night pursuit of Sher Khan Lodi, with Golconda allies and the Chhatrapati', () => {
    const st = TIRUVADI.game(1);
    expect(st.objective).toEqual({ type: 'deadline', turns: 12 });
    expect(st.night).toBe(true);
    expect(st.players[1].empire).toBe('adilshahi');
    expect(st.players[1].support.map(u => u.cardId)).toContain('as_sher_khan_lodi');
    allIdsDefined(TIRUVADI);
    expect(TIRUVADI.playerDeck).toEqual(expect.arrayContaining(['gk_madanna', 'gk_topkhana', 'sw_chhatrapati', 'sw_ashta_pradhan']));
    expect(CARDS.gk_madanna.empire).toBe('golconda');
  });
  it('ch20_khanderi: at sea, every id defined (the fleet that arrives included)', () => {
    const st = KHANDERI.game(1);
    allIdsDefined(KHANDERI, st.reinforce!.flatMap(w => w.cards));
  });

  it('ch20b_sangamner: a narrow rearguard; Sidhoji before the road, Ranmast Khan in the field; then Raigad', () => {
    const st = SANGAMNER.game(1);
    expect(st.objective).toEqual({ type: 'survive', turns: 8 });
    expect(st.frontSize).toBe(3);
    expect(st.players[1].empire).toBe('mughal');
    expect(st.players[0].support.map(u => u.cardId)).toEqual(['sw_sidhoji']);
    expect(st.front.units.map(u => u.cardId)).toContain('mg_ranmast_khan');
    allIdsDefined(SANGAMNER);
    expect(SANGAMNER.playerDeck).not.toContain('sw_chhatrapati');
  });
});
