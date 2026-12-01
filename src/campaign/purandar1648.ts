/* ============================================================
   Act I, chapter 2 — "Purandar, 1648" (DESIGN §5; data/chapters.json ch02_purandar1648).
   CHRONOLOGY C-1648-SHAHAJI: while Shahaji was Bijapur's prisoner (arrested 25 July 1648),
   Bijapur sent Fateh Khan against Shivaji; he besieged Purandar, the defenders sallied out
   and his force was beaten (Vaidya 1931 ch. IX; Sardesai, New History I). Two sources, so
   HISTORY. Not printed (VERIFY or CONTESTED): which Bijapur officer fell (#37), Baji
   Pasalkar's death, Kavji at Shirwal, Fateh Khan's camp at Belsar, the release date (#36).
   No numbers (D-04). The month of the fight is not known, so no season is set.
   The first defence in the campaign: hold the twin-hill fort, then (in history) the sally.
   Battlefield: the 1665 Purandar painting until art batch 23's `purandar1648` is painted.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch02_purandar1648');
export const PURANDAR1648_HOLD = 10;

export const PURANDAR_1648: Scenario = {
  id: 'ch02_purandar1648',
  title: 'Purandar, 1648',
  place: 'Purandar fort, south-east of Pune',
  year: '1648',
  battlefield: 'purandar',
  briefing: 'Bijapur has struck back. Far away in the Karnatak, the Raje\'s father Shahaji has been arrested on the sultan\'s orders, and now a Bijapur army under Fateh Khan has marched against the young Raje himself. It has come up to Purandar and laid siege to the fort. The forts the Raje has gathered are few and new. Hold Purandar, and wait for the moment to strike back.',
  objective: `Hold Purandar for ${PURANDAR1648_HOLD} turns. Keep your Durg standing; the fort's walls help while they are yours.`,
  heroCard: 'sw_shivaji',
  defeatCard: 'as_fateh_khan',
  enemyName: 'Fateh Khan',
  durgArt: ['durg_purandar', 'durg_bijapur_camp'],
  winText: () => 'Purandar holds. In history the defenders sallied out from the fort and beat Fateh Khan\'s army, and he fell back routed. Shahaji was set free in 1649, on terms. Read the History note.',
  loseText: 'The fort falls before its time. History went the other way: the defenders held and struck back. Play it again.',
  goLabel: 'Man the walls',
  nextId: 'ch03_jaoli',
  nextLabel: 'Jaoli',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'पुरंदर, १६४८',
    place: 'पुरंदर किल्ला, पुण्याच्या आग्नेयेस',
    briefing: 'विजापूरने उलट घाव घातला आहे. दूर कर्नाटकात सुलतानाच्या हुकुमाने राजांचे वडील शहाजीराजे यांना कैद झाली आहे, आणि आता फत्तेखानाच्या हाताखाली विजापुरी फौज खुद्द तरुण राजांवर चालून आली आहे. ती पुरंदराखाली येऊन किल्ल्याला वेढा घालून बसली आहे. राजांनी मिळवलेले किल्ले थोडे आणि नवे आहेत. पुरंदर लढवा, आणि उलट तडाखा देण्याची वेळ साधा.',
    objective: `${PURANDAR1648_HOLD} डाव पुरंदर लढवा. आपला दुर्ग उभा ठेवा; किल्ल्याचे तट तुमच्या ताब्यात असेपर्यंत साथ देतील.`,
    goLabel: 'तटावर चला',
    nextLabel: 'जावळी',
    winText: () => 'पुरंदर टिकतो. इतिहासात गडकऱ्यांनी किल्ल्यातून बाहेर पडून फत्तेखानाच्या फौजेचा पराभव केला, आणि तो उधळून माघारी गेला. १६४९ मध्ये अटींवर शहाजीराजांची सुटका झाली. इतिहासाची टीप वाचा.',
    loseText: 'किल्ला वेळेआधीच पडतो. इतिहासात उलटे घडले: गडकरी टिकले आणि त्यांनी उलट घाव घातला. पुन्हा खेळा.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 18, faction: 'Swarajya', capital: 'Purandar' },
    enemy: { empire: 'adilshahi', deck: enemyDeck, hq: 24, startKosha: 2, faction: 'Adilshahi', capital: "Fateh Khan's camp" },
    // the fort stands on the Raje's line; Bijapur's vanguard is already below it. Balance (session 25): two
    // Hasham preset gave 37%, one gives 58.0% over 300 AI games (player hq 20 would be 67%)
    preset: { playerSupport: ['sw_gad_purandar'], enemyFront: ['as_hasham'] },
    aiLevel: 'normal',
    objective: { type: 'survive', turns: PURANDAR1648_HOLD },
    scenarioId: 'ch02_purandar1648',
    scenarioName: 'Purandar, 1648',
    rules: 'swarajya'
  })
};
