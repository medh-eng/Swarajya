/* ============================================================
   Phase 2 — "Purandar" (DESIGN §5, chapter 11): Mirza Raja Jai Singh's
   siege, 31 March – 11 June 1665 (CHRONOLOGY C-1665-PURANDAR, checked
   session 17 against Sarkar, Shivaji and His Times ch. V = W-SARKAR-PURANDAR,
   and W-PURANDAR). A chapter history lost: a `survive` defence of 10 turns,
   tuned to the 40–60% band for lost chapters (DESIGN 9). Vajragad has
   already fallen and its guns are turned on the fort (the imperial Topkhana
   preset on the Mughal line). The Bhet is Jai Singh's terms, told in this
   chapter's own words: send an envoy, hold the walls, or sortie; Jai Singh
   waits on the talks, keeps his batteries firing, or storms the walls. Sarkar
   tells that an assault on the outworks was under way on the very day of the
   meeting (11 June), which is the "storm" stance; the Bhet does not claim to
   show what happened. Whatever the result, the treaty scene follows
   (`afterword: 'treaty'`, src/game/scenes/treaty.ts): 23 forts go dark.
   No troop or casualty numbers (D-04); no money figure (CONTESTED #19).
   Murarbaji's death is told in the History note; Diler Khan's offer and the
   arrow stay TRADITION.
   ============================================================ */
import { newGame } from '../engine/rules';
import { RULES, decksOf } from '../data';
import type { BhetOutcome } from '../engine/bhet';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch11_purandar');
export const PURANDAR_HOLD = 10;

export const PURANDAR: Scenario = {
  id: 'ch11_purandar',
  title: 'Purandar',
  place: 'Purandar and Vajragad',
  year: 'March – June 1665',
  battlefield: 'purandar',
  briefing: 'The emperor has sent Mirza Raja Jai Singh of Amber, a veteran of many wars, with Diler Khan and a great army. They did not ride at the Raje\'s horsemen: they went for the forts. Vajragad, the hill beside Purandar, has fallen, and its guns are turned on the fort. Murarbaji Deshpande holds Purandar. Behind him Mughal columns are burning the villages round your other forts. Hold the fort, and see what terms Jai Singh will offer.',
  objective: `Hold Purandar for ${PURANDAR_HOLD} turns. Keep your Durg standing; the fort's walls help while they are yours.`,
  heroCard: 'sw_murarbaji',
  defeatCard: 'mg_jai_singh',
  enemyName: 'Jai Singh',
  durgArt: ['durg_purandar', 'durg_mughal_camp'],
  winText: () => 'Purandar still stands when the turns run out. But the siege is only one front: the country round it is burning, and the Raje goes down to Jai Singh\'s tent to talk.',
  loseText: 'The walls are breached before their time. Whatever happens on the slope, the Raje must now go down to Jai Singh\'s tent.',
  goLabel: 'To the walls',
  nextId: 'ch13_kondhana',
  nextLabel: 'The treaty',
  afterword: 'treaty',
  playerDeck, enemyDeck,
  bhet: {
    title: 'JAI SINGH\'S TERMS',
    intro: 'Word comes down from Jai Singh\'s camp: the Raja will hear an envoy. The guns on Vajragad have not fallen silent. How do you answer him?',
    extraUnit: { player: 'sw_mavla', enemy: 'mg_mansabdar_sawar' },
    stances: {
      trust: { label: 'Send an envoy', body: 'Talk, and buy time for the walls to be mended.' },
      guard: { label: 'Hold the walls', body: 'Keep every man at his post while the envoys come and go.' },
      strike: { label: 'Sortie', body: 'Strike out at the trenches while they wait on the talks.' }
    },
    words: {
      player: { trust: 'sent an envoy to the camp', guard: 'kept every man on the walls', strike: 'led a sortie at the trenches' },
      enemy: { trust: 'waited on the talks', guard: 'kept the batteries firing', strike: 'stormed the walls while the envoys talked' },
      quiet: 'Nothing is settled: the siege goes on.'
    },
    sideText: { wounded: 'starts the siege bloodied: its walls or its leading troops have taken the first blow.', extra: 'starts with one more unit ready in support.' },
    mr: {
      title: 'जयसिंगाच्या अटी',
      intro: 'जयसिंगाच्या छावणीतून निरोप येतो: राजा वकिलाचे ऐकेल. वज्रगडावरच्या तोफा अजून थांबलेल्या नाहीत. तुम्ही त्याला काय उत्तर देता?',
      stances: {
        trust: { label: 'वकील पाठवा', body: 'बोलणी करा, आणि तटाच्या दुरुस्तीसाठी वेळ मिळवा.' },
        guard: { label: 'तट राखा', body: 'वकील ये-जा करत असताना प्रत्येक माणूस आपल्या जागी ठेवा.' },
        strike: { label: 'हल्ला करा', body: 'ते बोलण्यांची वाट पाहत असताना मोर्च्यांवर तुटून पडा.' }
      },
      sideText: { wounded: 'वेढ्याची सुरुवात जखमी होऊन करते: तटाला किंवा आघाडीच्या तुकड्यांना पहिला घाव बसला आहे.', extra: 'एक जादा तुकडी सोबत घेऊन सुरुवात करते.' }
    }
  },
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'पुरंदर',
    place: 'पुरंदर आणि वज्रगड',
    briefing: 'बादशहाने अनेक युद्धे पाहिलेल्या आमेरच्या मिर्झाराजे जयसिंगाला दिलेरखान आणि प्रचंड फौजेसह पाठवले आहे. ते राजांच्या घोडदळामागे धावले नाहीत: ते किल्ल्यांवर चालून आले. पुरंदरशेजारचा वज्रगड पडला आहे, आणि त्याच्या तोफा किल्ल्याकडे वळल्या आहेत. मुरारबाजी देशपांडे पुरंदर लढवत आहेत. त्यांच्या मागे मोगल तुकड्या तुमच्या इतर किल्ल्यांभोवतीची गावे जाळत आहेत. किल्ला लढवा, आणि जयसिंग कोणत्या अटी देतो ते पाहा.',
    objective: `${PURANDAR_HOLD} डाव पुरंदर लढवा. आपला दुर्ग उभा ठेवा; किल्ल्याचे तट तुमच्या ताब्यात असेपर्यंत साथ देतील.`,
    goLabel: 'तटावर चला',
    nextLabel: 'तह',
    winText: () => 'डाव संपले तरी पुरंदर उभा आहे. पण वेढा ही एकच आघाडी आहे: भोवतालचा मुलूख जळत आहे, आणि राजे बोलणी करण्यासाठी जयसिंगाच्या तंबूकडे उतरतात.',
    loseText: 'तट वेळेआधीच फुटतो. उतारावर काहीही होवो, राजांना आता जयसिंगाच्या तंबूकडे उतरावे लागणार.'
  },
  game: (seed, bhet?: BhetOutcome) => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 18, faction: 'Swarajya', capital: 'Purandar' },
    enemy: { empire: 'mughal', deck: enemyDeck, hq: 30, startKosha: 3, faction: 'Mughal', capital: "Jai Singh's camp" },
    preset: {
      playerSupport: ['sw_gad_purandar', ...(bhet?.playerExtra ? [PURANDAR.bhet!.extraUnit.player] : [])],
      enemySupport: ['mg_topkhana', ...(bhet?.enemyExtra ? [PURANDAR.bhet!.extraUnit.enemy] : [])],
      enemyFront: ['mg_rajput_officer'],
      ...(bhet?.playerWounded ? { playerWoundFrac: RULES.bhet.woundFraction } : {}),
      ...(bhet?.enemyWounded ? { enemyWoundFrac: RULES.bhet.woundFraction } : {})
    },
    aiLevel: 'normal',
    objective: { type: 'survive', turns: PURANDAR_HOLD },
    scenarioId: 'ch11_purandar',
    scenarioName: 'Purandar',
    rules: 'swarajya',
    season: 'grishma'
  })
};
