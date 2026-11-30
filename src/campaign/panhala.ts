/* ============================================================
   Phase 3 — "Panhala by Night" (DESIGN §5, chapter 16, a short bonus
   chapter): the night of 6 March 1673 (CHRONOLOGY C-1673-PANHALA;
   W-PANHALA1701, W-SAHASA-PANHALA, W-PANHALA-FORT). A party under Kondaji
   Farzand, sent by Annaji Datto, scaled Panhala in the dark and took it
   from Bijapur. Panhala had been handed to Bijapur after 1660
   (C-1660-PANHALA-FALL; the date is CONTESTED #8, so no count of years is printed).
   In the game: a night `capture` (Ratra, raider = Swarajya) like Kondhana,
   but shorter and smaller: Kondaji is already on the wall when it opens.
   "A few dozen" men, never a number on screen (D-04). The Bijapur
   commander was killed; the game does not show it (D-07) and the win text
   does not dwell on it. Season: Grishma (March). Balance: LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch16_panhala');
export const PANHALA_TURNS = 11;

export const PANHALA: Scenario = {
  id: 'ch16_panhala',
  title: 'Panhala by Night',
  place: 'Panhala, near Kolhapur',
  year: 'March 1673',
  battlefield: 'panhala_night',
  briefing: 'Panhala, the fort the Raje escaped from in 1660, was handed to Bijapur in the terms that followed, and it is Bijapur\'s still. Annaji Datto has planned its return to the last stone of the wall, and sent Kondaji Farzand with a few dozen men to do it. It is dark; Kondaji is already over the parapet and the garrison does not know it yet. Whatever you bring up is hidden until it strikes. Take the fort before the alarm becomes a defence.',
  objective: `Take Panhala within ${PANHALA_TURNS} turns: beat its walls down and raise the banner.`,
  heroCard: 'sw_kondaji',
  defeatCard: 'as_gad_panhala',
  enemyName: 'Panhala garrison',
  durgArt: ['durg_panhala_slope', 'durg_panhala'],
  winText: turn => `By turn ${turn} Panhala is taken in the dark, and it is the Raje's again.`,
  loseText: 'The alarm spreads along the walls before the gate is won. Kondaji\'s men slip back down the slope.',
  goLabel: 'Over the wall',
  nextId: 'ch17_umrani_nesari',
  nextLabel: 'Umrani',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'रात्रीचा पन्हाळा',
    place: 'पन्हाळा, कोल्हापूरजवळ',
    briefing: '१६६० मध्ये राजे ज्या पन्हाळ्यातून निसटले, तो नंतरच्या तहात विजापूरला दिला गेला, आणि अजून विजापूरकडेच आहे. अण्णाजी दत्तोंनी त्याच्या तटाच्या शेवटच्या दगडापर्यंत बेत आखला आहे, आणि काही डझन माणसांसह कोंडाजी फर्जंदला पाठवले आहे. अंधार आहे; कोंडाजी आधीच तटावर आला आहे आणि शिबंदीला अजून कळलेले नाही. जे पुढे आणाल ते वार करेपर्यंत लपलेले राहील. गडबडीचे रूपांतर बचावात होण्यापूर्वी किल्ला घ्या.',
    objective: `${PANHALA_TURNS} डावांच्या आत पन्हाळा घ्या: तट पाडा आणि निशाण लावा.`,
    goLabel: 'तटावर',
    nextLabel: 'उमराणी',
    winText: turn => `${turn} व्या डावापर्यंत अंधारात पन्हाळा घेतला आहे, आणि तो पुन्हा राजांचा झाला.`,
    loseText: 'दरवाजा हाती येण्यापूर्वी तटावर गडबड पसरते. कोंडाजीची माणसे उतारावरून मागे सरकतात.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 16, startKosha: 2, faction: 'Swarajya', capital: 'Below the wall' },
    enemy: { empire: 'adilshahi', deck: enemyDeck, hq: 19, faction: 'Adilshahi', capital: 'Panhala' },
    aiLevel: 'normal',
    // Kondaji is already over the parapet when the battle opens (C-1673-PANHALA: he led the party)
    preset: { enemySupport: ['as_gad_panhala'], playerFront: ['sw_kondaji'] },
    objective: { type: 'capture', forts: ['as_gad_panhala'], turns: PANHALA_TURNS },
    scenarioId: 'ch16_panhala',
    scenarioName: 'Panhala by Night',
    rules: 'swarajya',
    season: 'grishma',
    night: true,
    nightRaider: 0
  })
};
