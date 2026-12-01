/* ============================================================
   Phase 4 — "Sangamner" (DESIGN §5, chapter 20b): the last battle,
   November 1679 (CHRONOLOGY C-1679-JALNA; W-SANGAMNER, W-SARKAR-JALNA,
   W-TAKAKHAV-1679, W-AURANGZIB-IV).
   Late in 1679 Shivaji raided Mughal territory and sacked Jalna. On the
   way back a Mughal force under Ranmast Khan attacked him at Sangamner. A
   rearguard under Sidhoji Nimbalkar fought for about three days; Sidhoji
   was killed with many of his men, and Shivaji narrowly escaped capture.
   It was the last battle in which he took part. Its result is CONTESTED
   (#23: a Mughal victory, or indecisive): the game does not call it.
   In the game: a rearguard `survive` (as Pavan Khind, at the end of his
   life; approved by Pon 24 Nov 2026): the escape is the win. A narrow
   field (frontSize 3). Sidhoji stands before the road home on your Rajya
   line from the start (Raksha: the Durg cannot be struck while he stands);
   Ranmast Khan is already on the Yudhbhumi with his horse. The
   rearguard's deck is small (no Chhatrapati card: he is getting away). Sidhoji's death is told in
   the win text and the History note, never shown (D-07, batch 17 rule).
   No numbers (D-04). After the battle, won or lost, the epilogue
   (chapter 21, Raigad) plays, then the campaign map. Balance: LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch20b_sangamner');
export const SANGAMNER_TURNS = 8;

export const SANGAMNER: Scenario = {
  id: 'ch20b_sangamner',
  title: 'Sangamner',
  place: 'Sangamner, on the road from Jalna',
  year: 'November 1679',
  battlefield: 'sangamner',
  briefing: 'The Chhatrapati has struck deep into Mughal country and sacked Jalna. Now the army is heading home, slowed by what it carries, and at Sangamner a Mughal force under Ranmast Khan has caught up with it. Someone must hold the road while the rest get clear into the hills. Sidhoji Nimbalkar has taken the rearguard. Hold until the army is away.',
  objective: `Hold the road for ${SANGAMNER_TURNS} turns while the army gets clear. The ground is narrow: only 3 units can stand on the Yudhbhumi.`,
  heroCard: 'sw_sidhoji',
  defeatCard: 'mg_ranmast_khan',
  enemyName: 'Ranmast Khan',
  durgArt: ['durg_sangamner_road', 'durg_mughal_camp'],
  winText: () => 'The Chhatrapati gets clear into the hills, though it is a narrow escape. Sidhoji Nimbalkar\'s rearguard held the road for about three days; Sidhoji fell there with many of his men. It was the last battle the Chhatrapati fought.',
  loseText: 'The Mughal horse get round the rearguard before the army is clear, and the road home is cut. The Chhatrapati must break out another way.',
  goLabel: 'Hold the road',
  // chapter 21, the epilogue at Raigad, plays after this battle whatever its result
  afterword: 'raigad',
  nextLabel: 'Raigad',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'संगमनेर',
    place: 'संगमनेर, जालन्याहून परतीच्या वाटेवर',
    briefing: 'छत्रपतींनी मोगली मुलखात खोलवर घुसून जालना लुटले आहे. आता फौज घराकडे निघाली आहे, बरोबरच्या ओझ्याने मंदावलेली, आणि संगमनेरजवळ रणमस्तखानाच्या मोगल फौजेने तिला गाठले आहे. बाकीची फौज डोंगरात सुखरूप पोहोचेपर्यंत कुणीतरी वाट धरायला हवी. सिधोजी निंबाळकरांनी पिछाडी घेतली आहे. फौज दूर जाईपर्यंत टिकून राहा.',
    objective: `फौज सुखरूप निघेपर्यंत ${SANGAMNER_TURNS} डाव वाट धरा. जागा अरुंद आहे: रणांगणावर फक्त ३ तुकड्या उभ्या राहू शकतात.`,
    goLabel: 'वाट धरा',
    nextLabel: 'रायगड',
    winText: () => 'छत्रपती डोंगरात सुखरूप पोहोचतात, पण थोडक्यात बचावतात. सिधोजी निंबाळकरांच्या पिछाडीने सुमारे तीन दिवस वाट धरली; सिधोजी आपल्या अनेक माणसांसह तिथे पडले. छत्रपतींची ही शेवटची लढाई.',
    loseText: 'फौज दूर जाण्याआधीच मोगल स्वार पिछाडीला वळसा घालतात, आणि घराची वाट तुटते. छत्रपतींना दुसऱ्या वाटेने निसटावे लागेल.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 14, startKosha: 2, faction: 'Swarajya', capital: 'The road home' },
    enemy: { empire: 'mughal', deck: enemyDeck, hq: 24, startKosha: 4, faction: 'Mughal', capital: "Ranmast Khan's camp" },
    aiLevel: 'normal',
    // Sidhoji stands before the road; Ranmast Khan's force has already come up. A small rearguard deck against
    // a force in the field: the balance comes from that (as Pavan Khind) and the enemy's startKosha; LOG.md session 24
    preset: { playerSupport: ['sw_sidhoji'], enemyFront: ['mg_ranmast_khan', 'mg_mansabdar_sawar'], enemySupport: ['mg_toradar', 'mg_mansabdar_sawar'] },
    objective: { type: 'survive', turns: SANGAMNER_TURNS },
    frontSize: 3,
    scenarioId: 'ch20b_sangamner',
    scenarioName: 'Sangamner',
    rules: 'swarajya',
    season: 'hemanta'
  })
};
