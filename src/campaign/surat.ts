/* ============================================================
   Phase 2 — "Surat" (DESIGN §5, chapter 10): the first sack of Surat,
   January 1664 (CHRONOLOGY C-1664-SURAT; checked session 16 against Sarkar,
   Shivaji and His Times ch. IV §7-9 = W-SARKAR-SURAT, Takakhav ch. 17 and
   W-SURAT). The first `raid` chapter (DESIGN 3.6, D-28): gather plunder
   (Lut orders, and every blow on the enemy Durg) before the relief comes.
   The Durg need not fall. The governor Inayat Khan stays in the castle
   (`static`); the English factory (`ei_factory_guard`) belongs to no side
   and fires back at whoever attacks it: the factories were not taken.
   Nothing of the burning, the attempt on Shivaji's life or the punishment of
   prisoners is shown (D-07); the History note tells them. No figure is
   given for the plunder (sources differ), and no troop numbers (D-04).
   Balance (session 16): see LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch10_surat');
export const SURAT_TURNS = 10;
export const SURAT_PLUNDER = 14;

export const SURAT: Scenario = {
  id: 'ch10_surat',
  title: 'Surat',
  place: 'Surat, on the Tapti',
  year: 'January 1664',
  battlefield: 'surat',
  briefing: 'Surat is the richest port of the Mughal empire, and its walls are weak. The governor, Inayat Khan, has shut himself in the old castle on the river with his garrison. The English and Dutch factories have armed themselves: leave them be, they fire on anyone who comes at them. Every blow on the castle\'s Durg and every warehouse emptied fills the pack-saddles. Take what you came for before the emperor\'s relief arrives.',
  objective: `Gather ${SURAT_PLUNDER} plunder within ${SURAT_TURNS} turns. Every blow on the enemy Durg and every Lut order counts.`,
  heroCard: 'sw_shivaji',
  defeatCard: 'mg_inayat_khan',
  enemyName: 'Surat garrison',
  durgArt: ['durg_surat_camp', 'durg_surat_castle'],
  winText: turn => `By turn ${turn} the pack-saddles are full. Before the relief can reach Surat the Raje's horsemen are away down the coast road to the Konkan, and the governor is still in his castle.`,
  loseText: 'Word comes that the emperor\'s relief is near. The raiders ride away with what little they have gathered.',
  goLabel: 'To Surat',
  nextId: 'ch11_purandar',
  nextLabel: 'Purandar',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'सुरत',
    place: 'तापीकाठचे सुरत',
    briefing: 'सुरत हे मोगल साम्राज्याचे सर्वात श्रीमंत बंदर आहे, आणि त्याची तटबंदी कमकुवत आहे. सुभेदार इनायतखान आपल्या शिबंदीसह नदीकाठच्या जुन्या किल्ल्यात कोंडून बसला आहे. इंग्रज आणि डच वखारींनी स्वतःला सज्ज केले आहे: त्यांच्या वाटेला जाऊ नका, जो त्यांच्यावर चालून जाईल त्यावर त्या मारा करतात. किल्ल्याच्या दुर्गावरचा प्रत्येक घाव आणि रिकामी केलेली प्रत्येक वखार खोगिरे भरते. बादशहाची कुमक येण्याआधी जे घ्यायला आलात ते घ्या.',
    objective: `${SURAT_TURNS} डावांच्या आत ${SURAT_PLUNDER} लूट गोळा करा. शत्रूच्या दुर्गावरचा प्रत्येक घाव आणि प्रत्येक लूट-आज्ञा मोजली जाते.`,
    goLabel: 'सुरतेकडे',
    nextLabel: 'पुरंदर',
    winText: turn => `${turn} व्या डावापर्यंत खोगिरे भरली आहेत. कुमक सुरतेला पोहोचण्याआधीच राजांचे घोडेस्वार कोकणाच्या वाटेला लागले आहेत, आणि सुभेदार अजून किल्ल्यातच आहे.`,
    loseText: 'बादशहाची कुमक जवळ आल्याची खबर येते. जमवलेल्या थोड्याशा लुटीसह स्वार निघून जातात.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 18, startKosha: 2, faction: 'Swarajya', capital: 'The camp outside the town' },
    enemy: { empire: 'mughal', deck: enemyDeck, hq: 20, faction: 'Mughal', capital: 'Surat Castle' },
    aiLevel: 'normal',
    preset: { enemySupport: ['mg_gad_surat_castle', 'ei_factory_guard'] },
    objective: { type: 'raid', plunder: SURAT_PLUNDER, turns: SURAT_TURNS },
    scenarioId: 'ch10_surat',
    scenarioName: 'Surat',
    rules: 'swarajya',
    season: 'hemanta'
  })
};
