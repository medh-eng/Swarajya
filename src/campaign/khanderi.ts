/* ============================================================
   Phase 4 — "Khanderi" (DESIGN §5, chapter 20): the island fort off the
   mouth of Bombay harbour, August–October 1679 (CHRONOLOGY C-1679-KHANDERI;
   W-MAINAYAK, W-NAVY, W-SCROLL-KHANDERI, W-WEEK-KHANDERI, W-SARKAR-KHANDERI).
   Shivaji's men landed on Khanderi and began to fortify it; Mai Nayak
   Bhandari held it with a few small guns against the English East India
   Company's ships, the frigate Revenge among them, and the Siddi fleet of
   Janjira. In the sea fight the Maratha fleet under Daulat Khan came out
   from the shore north of Chaul against the English squadron and took the
   ghurab Dover (Sarkar p. 317). The English and the Siddi could not
   dislodge the Marathas; the Siddi fortified Underi instead.
   In the game: the first sea battle (DESIGN 3.13, At sea): the Yudhbhumi
   is open water, so only ships may put out onto it; Mai Nayak and the
   Konkan marksmen fight from the island (the Rajya line). A `survive`
   chapter: hold the island 9 turns. The Revenge is already on the water
   when the battle opens (the blockade); Daulat Khan's fleet comes out on
   turn 4 as a scripted reinforcement (DESIGN 3.12, `wait`). Under sail a ship
   advances and strikes in the same turn (DESIGN 3.13). No numbers
   (D-04): Sarkar's ship counts stay out. The 18 October date rests on one
   source and is not printed. Balance: LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch20_khanderi');
export const KHANDERI_TURNS = 9;
export const KHANDERI_FLEET_TURN = 4;

export const KHANDERI: Scenario = {
  id: 'ch20_khanderi',
  title: 'Khanderi',
  place: 'Khanderi island, off Bombay',
  year: 'Autumn 1679',
  battlefield: 'khanderi',
  briefing: 'In August the Chhatrapati\'s men landed on Khanderi, a low rock off the mouth of Bombay harbour, and began to build walls. Mai Nayak Bhandari holds it with a few small guns while the work goes on. The English East India Company wants them gone: its frigate, the Revenge, lies off the island with the Company\'s smaller ships, and the Siddi\'s galleys have come from Janjira to join them. Hold the island. On the shore north of Chaul, Daulat Khan is gathering the fleet.',
  objective: `Hold Khanderi for ${KHANDERI_TURNS} turns. At sea only ships can sail onto the Yudhbhumi; your men and guns fight from the island. Daulat Khan's fleet comes out on turn ${KHANDERI_FLEET_TURN}.`,
  heroCard: 'sw_mainayak',
  defeatCard: 'ei_revenge',
  enemyName: 'Company squadron',
  durgArt: ['durg_khanderi', 'durg_company_squadron'],
  winText: turn => `By turn ${turn} the walls of Khanderi still stand. Daulat Khan's fleet has fallen on the English squadron at its anchorage and taken the ghurab Dover. The Company and the Siddi cannot shift the Marathas from the island, and the Siddi go off to fortify the next rock, Underi.`,
  loseText: 'The walls are not finished, and the frigate\'s guns break them. For now the island is lost.',
  goLabel: 'Man the walls',
  nextId: 'ch20b_sangamner',
  nextLabel: 'Sangamner',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'खांदेरी',
    place: 'खांदेरी बेट, मुंबईजवळ',
    briefing: 'ऑगस्टमध्ये छत्रपतींची माणसे मुंबई बंदराच्या तोंडाजवळच्या खांदेरी या खडकाळ बेटावर उतरली आणि तट बांधू लागली. काम चालू असताना मायनाक भंडारी काही लहान तोफांनिशी बेट धरून आहेत. इंग्रज ईस्ट इंडिया कंपनीला ते तिथून हटवायचे आहेत: कंपनीची फ्रिगेट "रिव्हेंज" आपल्या लहान जहाजांसह बेटासमोर उभी आहे, आणि सिद्दीची गलबते जंजिऱ्याहून त्यांना मिळाली आहेत. बेट धरा. चौलच्या उत्तरेकडच्या किनाऱ्यावर दौलतखान आरमार जमवत आहेत.',
    objective: `${KHANDERI_TURNS} डाव खांदेरी धरा. समुद्रावर फक्त जहाजे रणांगणावर जाऊ शकतात; तुमची माणसे आणि तोफा बेटावरून लढतात. दौलतखानांचे आरमार ${KHANDERI_FLEET_TURN} थ्या डावात बाहेर पडते.`,
    goLabel: 'तटावर चला',
    nextLabel: 'संगमनेर',
    winText: turn => `${turn} व्या डावापर्यंत खांदेरीचे तट उभे आहेत. दौलतखानांच्या आरमाराने नांगरलेल्या इंग्रज तांड्यावर झडप घालून "डोव्हर" हे गुराब घेतले आहे. कंपनी आणि सिद्दी मराठ्यांना बेटावरून हलवू शकत नाहीत, आणि सिद्दी शेजारच्या उंदेरी खडकाची तटबंदी करायला निघून जातात.`,
    loseText: 'तट पुरे झालेले नाहीत, आणि फ्रिगेटच्या तोफा ते फोडतात. सध्या बेट हातचे गेले आहे.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 11, startKosha: 2, faction: 'Swarajya', capital: 'Khanderi' },
    enemy: { empire: 'neutral', deck: enemyDeck, hq: 22, startKosha: 6, faction: 'Company & Siddi', capital: 'The squadron' },
    aiLevel: 'normal',
    // the blockade: the frigate is already on the water and a Siddi squadron lies behind it; Mai Nayak is on the
    // island with his guns. The enemy's startKosha 6 is the balance lever (two powers' purses); LOG.md session 24
    preset: { playerSupport: ['sw_mainayak'], enemyFront: ['ei_revenge'], enemySupport: ['sd_siddi_admiral', 'sd_galiot'] },
    reinforce: { turn: KHANDERI_FLEET_TURN, side: 0, cards: ['sw_daulat_khan', 'sw_galbat', 'sw_galbat'], wait: true },
    objective: { type: 'survive', turns: KHANDERI_TURNS },
    scenarioId: 'ch20_khanderi',
    scenarioName: 'Khanderi',
    rules: 'swarajya',
    season: 'sharad',
    sea: true
  })
};
