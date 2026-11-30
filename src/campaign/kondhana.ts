/* ============================================================
   Phase 3 — "Kondhana" (DESIGN §5, chapter 13): the night assault on
   Kondhana, night of 4 February 1670 (CHRONOLOGY C-1670-SINHAGAD; Takakhav
   ch. 21 = W-TAKAKHAV-SINHAGAD, W-SINHAGAD, W-TANAJI, W-SURYAJI).
   A `capture` objective at night (Ratra, DESIGN 3.4; the Swarajya side is
   the raider, so only its units get Dhuan): beat Kondhana's walls down and
   raise the banner within the turns, with Udaybhan Rathod (Raksha) on the
   walls. Tanaji leads; Suryaji, held back with the other half of the men,
   rallies whoever has broken (deploy `rallyAll`). Rope Ladders (`surgeAll`)
   let the men already waiting go up and strike in the same turn.
   History: both Tanaji and Udaybhan died in the fighting; the game never
   shows a death (D-07) and the win text says it plainly, without detail.
   No lizard (TRADITION, CONTESTED #11): only the History note mentions it,
   labelled. The Kalyan gate is VERIFY and is not named. No numbers (D-04).
   Season: Hemanta (the cold season; the battle is in Magh). Balance: LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch13_kondhana');
export const KONDHANA_TURNS = 12;

export const KONDHANA: Scenario = {
  id: 'ch13_kondhana',
  title: 'Kondhana',
  place: 'Kondhana, above Pune',
  year: 'February 1670',
  battlefield: 'kondhana',
  briefing: 'Kondhana was given up at Purandar, and a Rajput killedar, Udaybhan Rathod, holds it for the emperor. The Raje wants it back. Tanaji Malusare, a subhedar of the Mavla foot, has offered to take it. It is a dark night of Magh, the moon not yet up. Tanaji and half the men are already up the rope ladder and lying flat on the rampart; his brother Suryaji waits below with the rest. Whatever you bring up is hidden until it strikes. Take the walls before dawn.',
  objective: `Take Kondhana within ${KONDHANA_TURNS} turns: beat its walls down and raise the banner.`,
  heroCard: 'sw_tanaji',
  defeatCard: 'mg_udaybhan',
  enemyName: 'Kondhana garrison',
  durgArt: ['durg_kondhana_cliff', 'durg_kondhana'],
  winText: turn => `By turn ${turn} the banner is over Kondhana. The fort is taken, but Tanaji Malusare has fallen in the fighting, and Udaybhan Rathod with him; Suryaji brought the rest of the men up and finished it.`,
  loseText: 'Dawn comes with the walls still held. The men slip back down the rock, and Kondhana waits for another night.',
  goLabel: 'Up the rock',
  nextId: 'ch14_vani',
  nextLabel: 'Surat and Vani',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'कोंढाणा',
    place: 'कोंढाणा, पुण्याजवळ',
    briefing: 'पुरंदरच्या तहात कोंढाणा द्यावा लागला, आणि आता उदयभान राठोड हा रजपूत किल्लेदार तो बादशहासाठी राखतो आहे. राजांना तो परत हवा आहे. मावळ्यांचा सुभेदार तानाजी मालुसरे याने तो घेण्याचे पत्करले आहे. माघातली अंधारी रात्र आहे, चंद्र अजून उगवलेला नाही. तानाजी आणि निम्मी माणसे दोराच्या शिडीने वर पोहोचून तटावर पालथी पडून आहेत; बाकीच्यांसह त्याचा भाऊ सूर्याजी खाली थांबला आहे. जे पुढे आणाल ते वार करेपर्यंत लपलेले राहील. पहाटेपूर्वी तट घ्या.',
    objective: `${KONDHANA_TURNS} डावांच्या आत कोंढाणा घ्या: तट पाडा आणि निशाण लावा.`,
    goLabel: 'कडा चढा',
    nextLabel: 'सुरत आणि वणी',
    winText: turn => `${turn} व्या डावापर्यंत कोंढाण्यावर निशाण लागले आहे. किल्ला मिळाला, पण लढाईत तानाजी मालुसरे पडले, आणि उदयभान राठोडही; सूर्याजीने बाकीची माणसे वर आणून काम पुरे केले.`,
    loseText: 'तट अजून शत्रूकडे असतानाच पहाट होते. माणसे कडा उतरून परततात, आणि कोंढाणा दुसऱ्या रात्रीची वाट पाहतो.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 18, startKosha: 2, faction: 'Swarajya', capital: 'Below the cliff' },
    enemy: { empire: 'mughal', deck: enemyDeck, hq: 20, faction: 'Mughal', capital: 'Kondhana' },
    aiLevel: 'normal',
    // Tanaji is already on the rampart when the battle opens: he led the climb (C-1670-SINHAGAD)
    preset: { enemySupport: ['mg_gad_kondhana', 'mg_udaybhan'], playerFront: ['sw_tanaji'] },
    objective: { type: 'capture', forts: ['mg_gad_kondhana'], turns: KONDHANA_TURNS },
    scenarioId: 'ch13_kondhana',
    scenarioName: 'Kondhana',
    rules: 'swarajya',
    season: 'hemanta',
    night: true,
    nightRaider: 0
  })
};
