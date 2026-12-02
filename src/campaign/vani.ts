/* ============================================================
   Phase 3 — "Surat and Vani" (DESIGN §5, chapter 14): the second Surat
   raid (from 3 October 1670, C-1670-SURAT2) and the fight between Vani and
   Dindori on the way home, late October 1670 (C-1670-VANI; Sarkar, Shivaji
   and His Times p. 207, from Bhimsen's eyewitness Dilkasha = W-SARKAR-VANI-207).
   Surat is the briefing; the battle is Vani. A `raid` objective (D-28): the
   plunder counter is what gets through. Ikhlas Khan has charged ahead and is
   already on the Yudhbhumi; on turn 4 Daud Khan comes up with his guns —
   the first **scripted reinforcement** (DESIGN 3.12, `reinforce`).
   The Chauth Letter (`plunderFront`): after the raid Shivaji demanded a
   quarter of Surat's revenue under threat of another visit.
   VERIFY, not used: Prataprao Gujar's command at Vani (weak sources only;
   `sw_prataprao` waits for Salher), Ikhlas Khan's men charging unarmoured.
   No plunder value and no numbers (D-04). Balance: LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch14_vani');
export const VANI_TURNS = 10;
export const VANI_PLUNDER = 12;
export const VANI_REINFORCE_TURN = 4;

export const VANI: Scenario = {
  id: 'ch14_vani',
  title: 'Surat and Vani',
  place: 'Vani–Dindori, Nashik',
  year: 'October 1670',
  battlefield: 'vani',
  briefing: 'Surat again: for three days the town was emptied while its defenders sat under the castle guns, and a letter went to its merchants demanding a quarter of the revenue, or another visit. Now the long column of laden animals is climbing home through the hills by Vani and Dindori, and Prince Muazzam has sent Daud Khan to cut the road. Ikhlas Khan has charged ahead of him and is already on the field. Daud Khan and his guns will be up soon. Get the plunder through.',
  objective: `Get ${VANI_PLUNDER} plunder through within ${VANI_TURNS} turns. Every blow on the enemy Durg and every Chauth Letter counts. Daud Khan arrives on turn ${VANI_REINFORCE_TURN}.`,
  heroCard: 'sw_shivaji',
  defeatCard: 'mg_daud_khan',
  enemyName: 'Daud Khan',
  durgArt: ['durg_vani_column', 'durg_mughal_camp'],
  winText: turn => `By turn ${turn} the column is through and away into the hills with the plunder of Surat. Daud Khan's force falls back to Nashik.`,
  loseText: 'Daud Khan holds the road. The column turns back into the hills with what it can carry.',
  goLabel: 'Hold the road',
  nextId: 'ch15_salher',
  nextLabel: 'Salher',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'सुरत आणि वणी',
    place: 'वणी-दिंडोरी, नाशिक',
    briefing: 'पुन्हा सुरत: तीन दिवस शहर लुटले गेले आणि त्याचे रक्षक किल्ल्याच्या तोफांखाली बसून राहिले; व्यापाऱ्यांना पत्र गेले, महसुलाचा चौथा हिस्सा द्या, नाहीतर पुन्हा भेट. आता लादलेल्या जनावरांची लांब रांग वणी-दिंडोरीच्या डोंगरांतून घरी चढते आहे, आणि शहजादा मुअज्जमने रस्ता तोडायला दाऊदखानाला पाठवले आहे. इखलासखान त्याच्या पुढे धावून आधीच रणांगणावर आला आहे. दाऊदखान आपल्या तोफांसह लवकरच येईल. लूट पार न्या.',
    objective: `${VANI_TURNS} डावांच्या आत ${VANI_PLUNDER} लूट पार न्या. शत्रूच्या दुर्गावरचा प्रत्येक घाव आणि प्रत्येक चौथाईचे पत्र मोजले जाते. दाऊदखान ${VANI_REINFORCE_TURN} थ्या डावात येतो.`,
    goLabel: 'रस्ता धरा',
    nextLabel: 'साल्हेर',
    winText: turn => `${turn} व्या डावापर्यंत रांग सुरतेची लूट घेऊन पार होऊन डोंगरांत निघून गेली आहे. दाऊदखानाची फौज नाशिककडे मागे सरते.`,
    loseText: 'दाऊदखान रस्ता धरून आहे. रांग जे वाहून नेता येईल ते घेऊन डोंगरांत परत वळते.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 20, startKosha: 5, faction: 'Swarajya', capital: 'The laden column' },
    enemy: { empire: 'mughal', deck: enemyDeck, hq: 20, faction: 'Mughal', capital: "Daud Khan's camp" },
    aiLevel: 'normal',
    preset: { enemyFront: ['mg_ikhlas_khan'] },
    reinforce: { turn: VANI_REINFORCE_TURN, side: 1, cards: ['mg_daud_khan', 'mg_topkhana'] },
    objective: { type: 'raid', plunder: VANI_PLUNDER, turns: VANI_TURNS },
    scenarioId: 'ch14_vani',
    scenarioName: 'Surat and Vani',
    rules: 'swarajya',
    season: 'sharad'
  })
};
