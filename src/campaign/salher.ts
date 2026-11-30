/* ============================================================
   Phase 3 — "Salher" (DESIGN §5, chapter 15): the open-field victory below
   Salher, February 1672 (CHRONOLOGY C-1672-SALHER; W-SALHER, W-PRATAPRAO).
   Moropant Pingle had taken Salher in January 1671; from October 1671 a
   Mughal army under Ikhlas Khan and Bahlol Khan besieged it. Shivaji sent
   the Peshwa from the Konkan and the Sarnaubat from Khandesh; the two
   armies converged and beat the Mughal field army in open battle.
   In the game: a `destroy` battle. The fort's garrison holds at the start
   (Salher on your Rajya line, its Gad ward on your Durg); the two relief
   armies are **two scripted reinforcement waves** (DESIGN 3.12): Moropant
   and Suryarao Kakade from the Konkan on turn 3, Prataprao Gujar from
   Khandesh on turn 5; a relief army that finds the line full waits
   for room (`wait`) rather than being lost. Ikhlas Khan is on the Yudhbhumi from the start. The Mughal Bahlol Khan of Salher is not a card (not
   painted; not the Bijapur Bahlol Khan of chapter 17). Suryarao Kakade's
   death and the capture of the Mughal generals are told in the win text and
   History note, never shown (D-07). No numbers (D-04). Balance: LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch15_salher');
export const SALHER_KONKAN_TURN = 3;
export const SALHER_KHANDESH_TURN = 5;

export const SALHER: Scenario = {
  id: 'ch15_salher',
  title: 'Salher',
  place: 'Salher, Baglan',
  year: 'February 1672',
  battlefield: 'salher',
  briefing: 'A year ago Moropant Pingle took Salher from the Mughals. Since October their army under Ikhlas Khan and Bahlol Khan has sat at its foot with trenches and guns. The Raje has sent two armies to break the siege: the Peshwa, Moropant Pingle, up from the Konkan, and the Sarnaubat, Prataprao Gujar, from Khandesh. The garrison must hold the field until they come. This time there is no ambush and no night: the battle is in the open.',
  objective: `Break the Mughal army before Salher. Moropant arrives from the Konkan on turn ${SALHER_KONKAN_TURN}, Prataprao from Khandesh on turn ${SALHER_KHANDESH_TURN}.`,
  heroCard: 'sw_moropant',
  defeatCard: 'mg_ikhlas_khan',
  enemyName: 'Ikhlas Khan',
  durgArt: ['durg_salher', 'durg_mughal_camp'],
  winText: turn => `By turn ${turn} the Mughal army before Salher is broken. Ikhlas Khan and Bahlol Khan are taken, with many of their officers, and Mulher falls soon after. Suryarao Kakade fell in the battle.`,
  loseText: 'The siege lines hold and the relief is thrown back. Salher waits under the guns.',
  goLabel: 'Into the open',
  nextId: 'ch16_panhala',
  nextLabel: 'Panhala by Night',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'साल्हेर',
    place: 'साल्हेर, बागलाण',
    briefing: 'वर्षापूर्वी मोरोपंत पिंगळ्यांनी साल्हेर मोगलांकडून घेतला. ऑक्टोबरपासून इखलासखान आणि बहलोलखान यांची फौज खंदक आणि तोफा घेऊन त्याच्या पायथ्याशी बसली आहे. वेढा फोडायला राजांनी दोन फौजा पाठवल्या आहेत: पेशवे मोरोपंत पिंगळे कोकणातून, आणि सरनौबत प्रतापराव गुजर खानदेशातून. ते येईपर्यंत किल्ल्याच्या शिबंदीने मैदान धरायचे आहे. या वेळी छापा नाही, रात्र नाही: लढाई उघड्या मैदानात आहे.',
    objective: `साल्हेरसमोरची मोगल फौज मोडा. मोरोपंत ${SALHER_KONKAN_TURN} ऱ्या डावात कोकणातून येतात, प्रतापराव ${SALHER_KHANDESH_TURN} व्या डावात खानदेशातून.`,
    goLabel: 'उघड्या मैदानात',
    nextLabel: 'रात्रीचा पन्हाळा',
    winText: turn => `${turn} व्या डावापर्यंत साल्हेरसमोरची मोगल फौज मोडली आहे. इखलासखान आणि बहलोलखान अनेक सरदारांसह पकडले गेले, आणि लवकरच मुल्हेरही पडतो. सूर्यराव काकडे या लढाईत पडले.`,
    loseText: 'वेढ्याचे मोर्चे टिकून राहतात आणि कुमक मागे फेकली जाते. साल्हेर तोफांखाली वाट पाहतो.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 18, startKosha: 2, faction: 'Swarajya', capital: 'The relief armies' },
    enemy: { empire: 'mughal', deck: enemyDeck, hq: 26, faction: 'Mughal', capital: 'The siege camp' },
    aiLevel: 'normal',
    // Ikhlas Khan is already in the field when the battle opens (he led the siege army)
    preset: { playerSupport: ['sw_gad_salher'], enemySupport: ['mg_salher_morcha'], enemyFront: ['mg_ikhlas_khan'] },
    reinforce: [
      { turn: SALHER_KONKAN_TURN, side: 0, cards: ['sw_moropant', 'sw_suryarao_kakade'], wait: true },
      { turn: SALHER_KHANDESH_TURN, side: 0, cards: ['sw_prataprao'], wait: true }
    ],
    scenarioId: 'ch15_salher',
    scenarioName: 'Salher',
    rules: 'swarajya',
    season: 'hemanta'
  })
};
