/* ============================================================
   Phase 3 — "Umrani" (DESIGN §5, chapter 17, part 1) and its afterword,
   Nesari (part 2). CHRONOLOGY C-1673-UMRANI (W-UMRANI, W-PRATAPRAO,
   W-SAHASA-UMRANI) and C-1674-NESARI (W-SARKAR-NESARI, W-NESARI).
   Spring 1673: the Bijapur general Bahlol Khan (Abdul Karim) marched to
   answer the loss of Panhala. Prataprao Gujar surrounded him at Umrani,
   west of Bijapur, and cut him off from water; Bahlol Khan asked for terms
   and Prataprao let him go on his promise not to attack again. Shivaji was
   displeased.
   In the game: a `deadline` battle (destroy the Durg in time) (the camp must break
   before the Bijapur army can fight its way to water); Cut Off the Water
   (`damageFront`) wears down whoever holds the Yudhbhumi. Win or lose,
   the afterword is the Nesari memorial (`afterword: 'nesari'`,
   src/game/scenes/nesari.ts): no battle you can win, nothing shown of the
   deaths (D-07). Why Prataprao charged, and the names of the six, are
   TRADITION and appear only in the History note. Balance: LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch17_umrani_nesari');
export const UMRANI_TURNS = 13;

export const UMRANI: Scenario = {
  id: 'ch17_umrani_nesari',
  title: 'Umrani',
  place: 'Umrani, west of Bijapur',
  year: 'Spring 1673',
  battlefield: 'umrani',
  briefing: 'Panhala has fallen, and Bijapur has sent its general Bahlol Khan to answer for it. Prataprao Gujar, the Sarnaubat, has caught his army on the dry plain at Umrani and closed round it. The only water is on your side of the field. Hold it, keep the ring tight, and break the camp before thirst turns into a desperate charge.',
  objective: `Destroy the Bijapur camp within ${UMRANI_TURNS} turns. Cut Off the Water strikes every enemy on the Yudhbhumi.`,
  heroCard: 'sw_prataprao',
  defeatCard: 'as_bahlol_khan',
  enemyName: 'Bahlol Khan',
  durgArt: ['durg_umrani_ring', 'durg_bijapur_camp'],
  winText: turn => `By turn ${turn} Bahlol Khan's camp can hold no longer, and he asks for terms. Prataprao lets him go on his promise never to attack again. When the news reaches the Raje, he is displeased.`,
  loseText: 'The Bijapur army fights its way to the water and the ring is broken. Bahlol Khan marches away free.',
  goLabel: 'Close the ring',
  // chapter 17 part 2, then chapter 18 (the coronation interlude), then on to Tiruvadi
  afterword: ['nesari', 'rajyabhishek'],
  nextId: 'ch19_tiruvadi',
  nextLabel: 'Nesari',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'उमराणी',
    place: 'उमराणी, विजापूरच्या पश्चिमेस',
    briefing: 'पन्हाळा पडला आहे, आणि त्याचा जाब विचारायला विजापूरने आपला सरदार बहलोलखान पाठवला आहे. सरनौबत प्रतापराव गुजरांनी उमराणीच्या कोरड्या मैदानात त्याच्या फौजेला गाठून वेढले आहे. पाणी फक्त तुमच्या बाजूला आहे. ते धरा, वेढा घट्ट ठेवा, आणि तहानेचे रूपांतर बेभान हल्ल्यात होण्यापूर्वी छावणी मोडा.',
    objective: `${UMRANI_TURNS} डावांच्या आत विजापूरची छावणी मोडा. "पाणी तोडा" रणांगणावरच्या प्रत्येक शत्रूवर घाव घालते.`,
    goLabel: 'वेढा आवळा',
    nextLabel: 'नेसरी',
    winText: turn => `${turn} व्या डावापर्यंत बहलोलखानाची छावणी तग धरू शकत नाही, आणि तो तह मागतो. पुन्हा कधी चालून न येण्याच्या वचनावर प्रतापराव त्याला सोडून देतात. ही बातमी राजांना कळते, तेव्हा ते नाराज होतात.`,
    loseText: 'विजापूरची फौज लढत पाण्यापर्यंत पोहोचते आणि वेढा फुटतो. बहलोलखान मोकळा निघून जातो.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 20, startKosha: 3, faction: 'Swarajya', capital: 'The water' },
    enemy: { empire: 'adilshahi', deck: enemyDeck, hq: 20, faction: 'Adilshahi', capital: "Bahlol Khan's camp" },
    aiLevel: 'normal',
    preset: { playerFront: ['sw_prataprao'] },
    objective: { type: 'deadline', turns: UMRANI_TURNS },
    scenarioId: 'ch17_umrani_nesari',
    scenarioName: 'Umrani',
    rules: 'swarajya',
    season: 'grishma'
  })
};
