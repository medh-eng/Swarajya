/* ============================================================
   Phase 3 — "Agra" (DESIGN §5, chapter 12): the escape puzzle,
   12 May – 17 August 1666 (CHRONOLOGY C-1666-PANHALA-FAIL for the
   interlude, C-1666-AGRA, C-1666-ESCAPE; W-SARKAR-AGRA, W-BRIT, W-RAMSINGH).
   After the darbar the Raje was kept under guard in Ram Singh's charge.
   He feigned illness and sent out baskets of sweets as charity for weeks;
   he and Sambhaji left in the baskets. The guards' watch that slackens
   is the game's device (Sarkar's searched-then-passed detail is single-source).
   In the game: the `escape` objective (DESIGN 3.6). No card is drawn and no
   blade is drawn (no fight is played in the emperor's city, D-07); the hand
   dealt is the whole puzzle. Each basket lowers the guards' watch; the watch
   is tightened by scripted new guards on enemy turns 3 and 5 (INVENTED). The Raje leaves
   by the gate (strikes the enemy Durg) when the watch is 0 and Hiroji lies in
   his bed (TRADITION). In the monsoon he must step out one turn and leave the
   next, so Madari Mehtar (TRADITION, Raksha) has to shield him from the
   guards for one night. Solutions: escape on turn 5 or 6 (tests/agra.test.ts).
   The date is 17 August in the game (CONTESTED #10); the History note says
   only August. Sambhaji is named, not shown as a card.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch12_agra');
export const AGRA_TURNS = 6;
export const AGRA_WATCH = 4;

export const AGRA: Scenario = {
  id: 'ch12_agra',
  title: 'Agra',
  place: 'Agra',
  year: 'May – August 1666',
  battlefield: 'agra',
  briefing: 'Under the treaty the Raje rode with Jai Singh against Bijapur. That war failed, and so did his own attempt on Panhala. Then, on Jai Singh\'s promise of his safety, he went with his son Sambhaji to the emperor\'s court at Agra. At the darbar he was made to stand among nobles of lower rank; he would not, and left the hall. Now he is kept under guard in a house in Agra, in the charge of Ram Singh, Jai Singh\'s son, while the court argues over what to do with him. He is ill, they say, and baskets of sweets leave the house as charity, day after day.',
  objective: `Leave Agra within ${AGRA_TURNS} turns: bring the watch down to 0 with the baskets, put someone in the bed, and carry the Raje out past the gate.`,
  heroCard: 'sw_raje_agra',
  defeatCard: 'mg_agra_pahara',
  enemyName: 'The guards',
  durgArt: ['durg_agra_house', 'durg_agra_gate'],
  winText: () => 'The baskets go out past the guards as they have for weeks. This evening the Raje and Sambhaji are in them. The emperor\'s prisoner is gone from Agra, and the long road south begins.',
  loseText: 'The watch on the house holds. The chance does not come again before the order to move the Raje elsewhere. Try again: there is a way out.',
  goLabel: 'Send the baskets',
  nextId: 'ch13_kondhana',
  nextLabel: 'Kondhana',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'आग्रा',
    place: 'आग्रा',
    briefing: 'तहाप्रमाणे राजे जयसिंगासोबत विजापूरवर गेले. ती मोहीम फसली, आणि त्यांचा पन्हाळ्यावरचा प्रयत्नही. मग जयसिंगाने सुरक्षिततेचे वचन दिल्यावर ते पुत्र संभाजीसह आग्र्याला बादशहाच्या दरबारात गेले. दरबारात त्यांना कमी दर्जाच्या सरदारांमध्ये उभे केले; ते त्यांनी मानले नाही, आणि ते दरबारातून निघून गेले. आता जयसिंगाचा पुत्र रामसिंग याच्या ताब्यात आग्र्यातील एका वाड्यात त्यांच्यावर पहारा आहे, आणि दरबारात त्यांचे काय करावे यावर वाद चालू आहे. ते आजारी आहेत असे म्हणतात, आणि रोज वाड्यातून दानासाठी मिठाईचे पेटारे बाहेर जातात.',
    objective: `${AGRA_TURNS} डावांच्या आत आग्र्यातून निसटा: पेटाऱ्यांनी पहारा ० वर आणा, बिछान्यावर कुणालातरी झोपवा, आणि राजांना दरवाजाबाहेर न्या.`,
    goLabel: 'पेटारे पाठवा',
    nextLabel: 'कोंढाणा',
    winText: () => 'आठवडे चालले तसे पेटारे पहाऱ्यासमोरून बाहेर जातात. आज संध्याकाळी त्यात राजे आणि संभाजी आहेत. बादशहाचा कैदी आग्र्यातून निसटला आहे, आणि दक्षिणेचा लांबचा प्रवास सुरू होतो.',
    loseText: 'वाड्यावरचा पहारा ढिला होत नाही. राजांना दुसरीकडे हलवण्याच्या हुकुमापूर्वी संधी पुन्हा येत नाही. पुन्हा प्रयत्न करा: मार्ग आहे.'
  },
  game: seed => newGame({
    seed,
    // the whole deck is the opening hand: nobody draws in the closed house (DESIGN 3.6 `escape`)
    player: { empire: 'swarajya', deck: playerDeck, hq: 10, startKosha: 1, faction: 'Swarajya', capital: 'The house in Agra', openingHand: playerDeck.slice() },
    enemy: { empire: 'mughal', deck: enemyDeck, hq: 30, faction: 'Mughal', capital: 'The gate' },
    aiLevel: 'normal',
    preset: { playerSupport: ['sw_raje_agra'], enemySupport: ['mg_agra_pahara', 'mg_agra_pahara'] },
    // the watch is tightened by a new guard on enemy turns 3 and 5 (a game device, INVENTED)
    reinforce: [
      { turn: 3, side: 1, cards: ['mg_agra_pahara'], wait: true },
      { turn: 5, side: 1, cards: ['mg_agra_pahara'], wait: true }
    ],
    objective: { type: 'escape', unit: 'sw_raje_agra', watch: AGRA_WATCH, turns: AGRA_TURNS },
    scenarioId: 'ch12_agra',
    scenarioName: 'Agra',
    rules: 'swarajya',
    season: 'varsha'
  })
};
