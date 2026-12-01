/* ============================================================
   Phase 4 — "Tiruvadi" (DESIGN §5, chapter 19, Dakshin Digvijaya).
   CHRONOLOGY C-1677-GOLCONDA (W-SOUTH, W-DNA-GINGEE, W-HERO-CHRONO),
   C-1677-GINGEE, C-1677-VELLORE and C-1677-TIRUVADI (W-SOUTH,
   W-SAHASA-SOUTH, W-SARKAR-TIRUVADI).
   1677: Shivaji marched south with Golconda's support (money and
   artillery); Gingee was handed over in May; Vellore was under siege from
   mid-May. On the night of 26 June the Bijapur commander Sher Khan Lodi
   tried to slip away from the fort of Tiruvadi; the Maratha horse gave
   chase, a body of his horsemen held them up in a wood, and when the moon
   set he got away south, still pursued. Shivaji came to Tiruvadi in person
   about the middle of July.
   In the game: a night pursuit (Ratra, raider = Swarajya) against the
   clock (`deadline`: break the camp before Sher Khan gets away). Golconda's
   support is two ally cards (Madanna and Akkanna: Kosha and a card; the
   Golconda Guns: a static gun on the Rajya line). The Chhatrapati's card
   is in the deck, costly, so in most games he arrives late, as in July:
   the History note says the chase and his coming are folded together.
   Sher Khan's capture is not shown (D-07); no numbers (D-04).
   Balance: LOG.md.
   ============================================================ */
import { newGame } from '../engine/rules';
import { decksOf } from '../data';
import type { Scenario } from './scenario';

const { player: playerDeck, enemy: enemyDeck } = decksOf('ch19_tiruvadi');
export const TIRUVADI_TURNS = 12;

export const TIRUVADI: Scenario = {
  id: 'ch19_tiruvadi',
  title: 'Tiruvadi',
  place: 'Tiruvadi, the Tamil country',
  year: 'June 1677',
  battlefield: 'tiruvadi',
  briefing: 'Crowned at Raigad, the Chhatrapati has marched south with Golconda as his ally: its ministers Madanna and Akkanna have sent money and guns. Gingee has been handed over, and Vellore is under siege. Bijapur\'s governor in the south, Sher Khan Lodi, holds the fort of Tiruvadi. Tonight he means to slip away towards the coast. Your horse has found out. Ride him down before the moon sets and he is gone.',
  objective: `Break Sher Khan's camp within ${TIRUVADI_TURNS} turns, before he gets away. By night your units are hidden until they strike.`,
  heroCard: 'sw_chhatrapati',
  defeatCard: 'as_sher_khan_lodi',
  enemyName: 'Sher Khan',
  durgArt: ['durg_maratha_horse', 'durg_tiruvadi_camp'],
  winText: turn => `By turn ${turn} Sher Khan's camp is broken in the dark. His horsemen hold the pursuit for a while in a wood on the road, then he gets away south with what is left, still pursued. In July the Chhatrapati comes to Tiruvadi himself to finish it.`,
  loseText: 'The moon sets with Sher Khan\'s camp still standing, and in the dark he slips away to the coast.',
  goLabel: 'Ride him down',
  nextId: 'ch20_khanderi',
  nextLabel: 'Khanderi',
  playerDeck, enemyDeck,
  // unreviewed Marathi, same status as the vertical slice's (Q-05) — see src/i18n.ts
  mr: {
    title: 'तिरुवडी',
    place: 'तिरुवडी, तमिळ प्रदेश',
    briefing: 'रायगडावर अभिषेक झाल्यावर छत्रपती गोवळकोंड्याला मित्र करून दक्षिणेत उतरले आहेत: तेथील मंत्री मादण्णा आणि आकण्णा यांनी पैसा आणि तोफा पाठवल्या आहेत. जिंजी हाती आली आहे, आणि वेलोरला वेढा पडला आहे. विजापूरचा दक्षिणेतील सुभेदार शेरखान लोदी तिरुवडीचा किल्ला धरून आहे. आज रात्री तो किनाऱ्याकडे निसटून जाणार आहे. तुमच्या घोडदळाला खबर लागली आहे. चंद्र मावळण्याआधी त्याला गाठा, नाहीतर तो हातचा जाईल.',
    objective: `${TIRUVADI_TURNS} डावांच्या आत, तो निसटण्यापूर्वी शेरखानाची छावणी मोडा. रात्री तुमची पथके घाव घालेपर्यंत लपलेली राहतात.`,
    goLabel: 'पाठलाग करा',
    nextLabel: 'खांदेरी',
    winText: turn => `${turn} व्या डावापर्यंत अंधारात शेरखानाची छावणी मोडली आहे. वाटेतल्या एका रानात त्याचे स्वार काही काळ पाठलाग अडवतात, मग उरलेल्यांसह तो दक्षिणेकडे निसटतो, पाठलाग चालूच राहतो. जुलैमध्ये ते काम संपवायला छत्रपती स्वतः तिरुवडीला येतात.`,
    loseText: 'शेरखानाची छावणी उभी असतानाच चंद्र मावळतो, आणि अंधारात तो किनाऱ्याकडे निसटतो.'
  },
  game: seed => newGame({
    seed,
    player: { empire: 'swarajya', deck: playerDeck, hq: 20, startKosha: 3, faction: 'Swarajya', capital: 'The Maratha horse' },
    enemy: { empire: 'adilshahi', deck: enemyDeck, hq: 20, faction: 'Adilshahi', capital: "Sher Khan's camp" },
    aiLevel: 'normal',
    // Sher Khan is with his camp when the chase begins
    preset: { enemySupport: ['as_sher_khan_lodi'] },
    objective: { type: 'deadline', turns: TIRUVADI_TURNS },
    scenarioId: 'ch19_tiruvadi',
    scenarioName: 'Tiruvadi',
    rules: 'swarajya',
    season: 'grishma',
    night: true,
    nightRaider: 0
  })
};
