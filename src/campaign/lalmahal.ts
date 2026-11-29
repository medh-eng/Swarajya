/* ============================================================
   Phase 2 step 4 — "The Lal Mahal" (DESIGN §5, chapter 9): the night raid
   on Shaista Khan in Pune, 5–6 April 1663 (CHRONOLOGY C-1663-LALMAHAL,
   C-1640-PUNE; checked session 15 against Sarkar, Shivaji and His Times
   ch. IV §6 = W-SARKAR-LALMAHAL, and Elphinstone = W-ELPHINSTONE-LALMAHAL).
   The first night chapter (Ratra, DESIGN 3.4): every unit deployed is
   hidden by Dhuan until it first strikes, ranged units strike 1 weaker
   (here Grishma's heat haze already does that; the two never stack), and
   Yantras cost 1 less. A `deadline` objective: break into the viceroy's
   quarters before the camp rallies, or the moment is gone.
   History: the band got in, Shaista Khan escaped through a window wounded
   in the hand, his son was killed, and the band got away. The game never
   shows the killing (D-07): you "win" by breaking the quarters, and the win
   text says only that the Khan escaped and the band was gone. Shaista Khan
   is not killed in the game because he was not killed in history.
   The wedding-procession disguise is TRADITION, mentioned only in the History
   note with its label. No numbers anywhere (D-04).
   Balance (session 15): see LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch09_lalmahal');
export const LALMAHAL_TURNS = 10;

export const LALMAHAL: Scenario = {
  id: 'ch09_lalmahal',
  title: 'The Lal Mahal',
  place: 'Pune',
  year: 'April 1663',
  battlefield: 'lalmahal',
  briefing: 'For three years Shaista Khan, the emperor\'s uncle, has held Pune. He lives in the Lal Mahal, the house where you grew up, with his guards and his household all round it and Maharaja Jaswant Singh\'s camp beyond. You know every wall and doorway of that house. Tonight you go in with a small chosen band. It is night: whatever you bring up is hidden until it strikes. Be in and out before the camp wakes.',
  objective: `Break into the viceroy's quarters within ${LALMAHAL_TURNS} turns, before the camp rallies.`,
  heroCard: 'sw_shivaji',
  defeatCard: 'mg_shaista_khan',
  enemyName: 'Mughal camp',
  durgArt: ['durg_pune_lanes', 'durg_lalmahal'],
  winText: turn => `By turn ${turn} the band is inside the Lal Mahal. Shaista Khan escapes through a window, wounded in the hand, and before the camp can rally the Raje's men are gone into the night.`,
  loseText: 'The camp is awake and the lanes fill with soldiers. The chance is gone: the band slips away empty-handed.',
  goLabel: 'Into the night',
  nextId: 'ch10_surat',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'लाल महाल',
    place: 'पुणे',
    briefing: 'तीन वर्षे बादशहाचा मामा शाहिस्तेखान पुणे धरून बसला आहे. तो लाल महालात राहतो, ज्या घरात तुम्ही लहानाचे मोठे झालात; भोवती त्याचे पहारेकरी आणि जनाना, आणि पलीकडे महाराजा जसवंतसिंहाची छावणी. त्या घराची प्रत्येक भिंत आणि प्रत्येक दार तुम्हाला ठाऊक आहे. आज रात्री निवडक माणसांसह तुम्ही आत शिरता. रात्र आहे: जे पुढे आणाल ते वार करेपर्यंत लपलेले राहील. छावणी जागी होण्याआधी आत जा आणि बाहेर पडा.',
    objective: `${LALMAHAL_TURNS} डावांच्या आत, छावणी सावरण्याआधी, सुभेदाराच्या महालात घुसा.`,
    goLabel: 'रात्रीत शिरा',
    winText: turn => `${turn} व्या डावापर्यंत तुकडी लाल महालात पोहोचली आहे. शाहिस्तेखान हाताला जखम घेऊन खिडकीतून निसटतो, आणि छावणी सावरण्याआधीच राजांची माणसे अंधारात नाहीशी होतात.`,
    loseText: 'छावणी जागी झाली आहे आणि गल्ल्या सैनिकांनी भरल्या आहेत. संधी गेली: तुकडी रिकाम्या हाती निसटते.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 18, startKosha: 2, faction: 'Swarajya', capital: 'The lanes of Pune' },
    enemy: { empire: 'mughal', deck: enemyDeck, hq: 12, faction: 'Mughal', capital: "The viceroy's quarters" },
    aiLevel: 'normal',
    preset: { enemySupport: ['mg_gad_lalmahal', 'mg_ahadi'] },
    objective: { type: 'deadline', turns: LALMAHAL_TURNS },
    scenarioId: 'ch09_lalmahal',
    scenarioName: 'The Lal Mahal',
    rules: 'swarajya',
    season: 'grishma',
    night: true,
    nightRaider: 0
  })
};
