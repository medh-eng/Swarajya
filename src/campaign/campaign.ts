/* ============================================================
   The Maurya campaign ("Rise of Magadha"): the battles in order,
   and which of them the player has won. Phase 3 adds more campaigns
   and the briefings/cutscenes; for now this is the spine:
   The Training Ground → The First Throne → The Indus Line.
   ============================================================ */
import type { Scenario } from './scenario';
import { localizeScenario } from './scenario';
import { pick } from '../i18n';
import { TUTORIAL, tutorialDone } from './tutorial';
import { FIRST_THRONE_SCENARIO } from './firstThrone';
import { INDUS_LINE_SCENARIO } from './indusLine';
import { KALINGA_SCENARIO } from './kalinga';
import { DIGVIJAYA_SCENARIO } from './digvijaya';
import { NARMADA_LINE_SCENARIO } from './narmada';
import { MAHAKANTARA_SCENARIO } from './mahakantara';
import { KANCHI_SCENARIO } from './kanchi';
import { GOLDEN_AGE_SCENARIO } from './goldenAge';
import { KADARAM_SCENARIO } from './kadaram';
import { GANGA_SCENARIO } from './ganga';
import { LANKA_SCENARIO } from './lanka';
import { TARAIN1_SCENARIO } from './tarain1';
import { TARAIN2_SCENARIO } from './tarain2';
import { CHANDAWAR_SCENARIO } from './chandawar';
import { PULLALUR_SCENARIO } from './pullalur';
import { BADAMI_SCENARIO } from './badami';
import { KOPPAM_SCENARIO } from './koppam';
import { VIKRAM_RETURN_SCENARIO } from './vikramReturn';
import { MAVAL_TUTORIAL } from './mavalTutorial';
import { TORNA } from './torna';
import { JAOLI } from './jaoli';
import { PURANDAR_1648 } from './purandar1648';
import { PRATAPGAD } from './pratapgad';
import { KOLHAPUR } from './kolhapur';
import { PAVANKHIND } from './pavankhind';
import { CHAKAN } from './chakan';
import { UMBERKHIND } from './umberkhind';
import { LALMAHAL } from './lalmahal';
import { SURAT } from './surat';
import { PURANDAR } from './purandar';
import { KONDHANA } from './kondhana';
import { AGRA } from './agra';
import { VANI } from './vani';
import { SALHER } from './salher';
import { PANHALA } from './panhala';
import { UMRANI } from './umrani';
import { TIRUVADI } from './tiruvadi';
import { KHANDERI } from './khanderi';
import { SANGAMNER } from './sangamner';

export interface CampaignNode {
  scenario: Scenario;
  /** the painting shown on the campaign map: the enemy's leader, or the teacher */
  face: string;
  /** one line under the title on the map */
  blurb: string;
}

export interface Campaign {
  id: string;
  /** small heading on the map */
  kicker: string;
  title: string;
  /** battlefield painted behind the map */
  ground: string;
  /** a painted campaign map (art/PROMPTS-MAPS.md), used instead of the battlefield once delivered: name of a file in art/source/battlefields, e.g. 'map_chola' */
  map?: string;
  nodes: CampaignNode[];
  /** Marathi for `kicker`/`title` (Phase 1 step 8; unreviewed — see src/i18n.ts) */
  mr?: { kicker?: string; title?: string };
  /** the campaign's acts, each from its first battle on (data/chapters.json's "acts"). When set, the map's
      kicker names the act of the battle in the middle of the view instead of the fixed `kicker`. */
  acts?: { from: string; kicker: string; mr?: string }[];
}

/** the kicker for the battle at `index` in `c.nodes`: its act, or the campaign's own kicker */
export function actKicker(c: Campaign, index: number): string {
  if (!c.acts?.length) return c.kicker;
  let label = c.kicker;
  for (let i = 0; i <= index && i < c.nodes.length; i++) {
    const a = c.acts.find(x => x.from === c.nodes[i].scenario.id);
    if (a) label = a.kicker;
  }
  return label;
}

/** a shallow copy of `c` with its own Marathi text swapped in, and the same done to each node's
    scenario (`localizeScenario`) — so the campaign screen reads in Marathi end to end. */
export function localizeCampaign(c: Campaign): Campaign {
  return {
    ...c,
    kicker: pick(c.kicker, c.mr?.kicker),
    title: pick(c.title, c.mr?.title),
    acts: c.acts?.map(a => ({ ...a, kicker: pick(a.kicker, a.mr) })),
    nodes: c.nodes.map(n => ({ ...n, scenario: localizeScenario(n.scenario) }))
  };
}

export const MAURYA_CAMPAIGN: CampaignNode[] = [
  { scenario: TUTORIAL, face: 'm_chanakya', blurb: 'Chanakya teaches the war.' },
  { scenario: FIRST_THRONE_SCENARIO, face: 'nd_dhana_nanda', blurb: 'Take Pataliputra from the Nanda.' },
  { scenario: INDUS_LINE_SCENARIO, face: 'se_seleucus', blurb: 'Meet Seleucus at the river.' },
  { scenario: KALINGA_SCENARIO, face: 'kl_gaja', blurb: 'Take Kalinga, and count the cost.' }
];
export const GUPTA_CAMPAIGN: CampaignNode[] = [
  { scenario: DIGVIJAYA_SCENARIO, face: 'na_ganapati_naga', blurb: 'Break the Naga kings of the Ganges plain.' },
  { scenario: MAHAKANTARA_SCENARIO, face: 'mk_vyaghraraja', blurb: 'March into the Great Forest of the tiger-king.' },
  { scenario: KANCHI_SCENARIO, face: 'pk_vishnugopa', blurb: 'Take the walls of Kanchi, far down the coast.' },
  { scenario: GOLDEN_AGE_SCENARIO, face: 'sa_rudrasimha', blurb: 'Take Ujjain from the Satraps.' }
];

export const CHALUKYA_CAMPAIGN: CampaignNode[] = [
  { scenario: NARMADA_LINE_SCENARIO, face: 'c_pulakeshin', blurb: 'Stop Harsha of Kanauj on the Narmada.' },
  { scenario: PULLALUR_SCENARIO, face: 'pv_mahendravarman', blurb: 'Break the clever king of Kanchi before the gates close.' },
  { scenario: BADAMI_SCENARIO, face: 'pv_narasimhavarman', blurb: 'Hold Vatapi itself against the wrestler-king\'s grudge.' },
  { scenario: VIKRAM_RETURN_SCENARIO, face: 'c_vikramaditya1', blurb: 'Take Vatapi back and restore the Chalukya kingdom.' }
];

export const RAJPUT_CAMPAIGN: CampaignNode[] = [
  { scenario: TARAIN1_SCENARIO, face: 'gh_muizz', blurb: "Break the sultan of Ghur at Tarain, 1191." },
  { scenario: TARAIN2_SCENARIO, face: 'gh_aibak', blurb: "Hold the plain against the patient plan of 1192." },
  { scenario: CHANDAWAR_SCENARIO, face: 'gh_marksmen', blurb: "Hold the Yamuna for Kannauj against the elephant-shooters, 1194." }
];

export const CHOLA_CAMPAIGN: CampaignNode[] = [
  { scenario: LANKA_SCENARIO, face: 'si_mahinda', blurb: 'Cross the strait and take Anuradhapura from Mahinda V.' },
  { scenario: GANGA_SCENARIO, face: 'pl_mahipala', blurb: 'March north to the Ganga and beat the Pala elephants on its bank.' },
  { scenario: KADARAM_SCENARIO, face: 'sv_sangrama', blurb: 'Sail to Kadaram and break the harbour of the sea kings.' },
  { scenario: KOPPAM_SCENARIO, face: 'wc_someshvara', blurb: "Hold the field at Koppam against Someshvara I, whatever it costs." }
];

/** the real campaign (session 8). Kept out of `CAMPAIGNS` below on purpose: that list, and the
    Renown/standing meta-system and tests built on it, are YUDDH-specific scaffolding (D-17) that
    the Swarajya title never shows. `src/main.ts` imports `SWARAJYA` directly. */
export const SWARAJYA_CAMPAIGN: CampaignNode[] = [
  { scenario: MAVAL_TUTORIAL, face: 'sw_jijau_counsel', blurb: "Jijabai's counsel and a mavla's first lessons." },
  { scenario: TORNA, face: 'sw_gad_torna', blurb: 'Take Torna before Bijapur reacts.' },
  { scenario: PURANDAR_1648, face: 'sw_gad_purandar', blurb: 'Hold Purandar against Fateh Khan while Shahaji is a prisoner.' },
  { scenario: JAOLI, face: 'jm_chandrarao', blurb: 'Break the Mores in their forest valley.' },
  { scenario: PRATAPGAD, face: 'as_afzal_khan', blurb: 'Meet Afzal Khan below Pratapgad.' },
  { scenario: KOLHAPUR, face: 'as_rustam_zaman', blurb: 'Strike Rustam Zaman before he is ready.' },
  { scenario: PAVANKHIND, face: 'sw_bajiprabhu', blurb: 'Hold Ghod Khind until the Raje is safe.' },
  { scenario: CHAKAN, face: 'sw_firangoji', blurb: 'Hold Chakan against Shaista Khan\'s siege.' },
  { scenario: UMBERKHIND, face: 'sw_netaji', blurb: 'Trap Kartalab Khan in the forest pass.' },
  { scenario: LALMAHAL, face: 'sw_bahirji', blurb: 'Strike Shaista Khan in the Lal Mahal, by night.' },
  { scenario: SURAT, face: 'sw_lut', blurb: 'Raid Surat, the richest port of the empire.' },
  { scenario: PURANDAR, face: 'sw_murarbaji', blurb: 'Hold Purandar against Jai Singh\'s siege.' },
  { scenario: AGRA, face: 'sw_mithai_petara', blurb: 'Leave the emperor\'s city in the baskets of sweets.' },
  { scenario: KONDHANA, face: 'sw_tanaji', blurb: 'Take Kondhana back by night, up the rock.' },
  { scenario: VANI, face: 'sw_chauth', blurb: 'Bring the plunder of Surat home past Daud Khan.' },
  { scenario: SALHER, face: 'sw_gad_salher', blurb: 'Break the siege of Salher in open battle.' },
  { scenario: PANHALA, face: 'sw_kondaji', blurb: 'Climb Panhala in the dark and take it back.' },
  { scenario: UMRANI, face: 'as_bahlol_khan', blurb: 'Ring Bahlol Khan on the dry plain, far from water.' },
  { scenario: TIRUVADI, face: 'as_sher_khan_lodi', blurb: 'Ride down Sher Khan Lodi before he slips away in the dark.' },
  { scenario: KHANDERI, face: 'sw_gad_khanderi', blurb: 'Hold the island fort against the Company frigate and the Siddi fleet.' },
  { scenario: SANGAMNER, face: 'sw_sidhoji', blurb: 'Hold the road at Sangamner while the army gets home. Then, Raigad.' }
];
export const SWARAJYA: Campaign = {
  id: 'swarajya', kicker: 'ACT I · THE REBEL', title: 'Hindavi Swarajya', ground: 'torna', nodes: SWARAJYA_CAMPAIGN,
  // Phase 1 step 8 (TASKS.md), unreviewed — see src/i18n.ts
  mr: { kicker: 'अंक १ · बंडखोर', title: 'हिंदवी स्वराज्य' },
  // the five acts of data/chapters.json (tests/scenarios.test.ts keeps them in step); Marathi unreviewed (Q-05)
  acts: [
    { from: 'ch00_maval', kicker: 'ACT I · THE REBEL OF THE SAHYADRI · 1646–1659', mr: 'अंक १ · सह्याद्रीचा बंडखोर · १६४६–१६५९' },
    { from: 'ch06_pavankhind', kicker: 'ACT II · TWO EMPIRES AGAINST ONE · 1660–1665', mr: 'अंक २ · एकाविरुद्ध दोन साम्राज्ये · १६६०–१६६५' },
    { from: 'ch12_agra', kicker: 'ACT III · THE LION IN THE CAGE · 1666', mr: 'अंक ३ · पिंजऱ्यातला सिंह · १६६६' },
    { from: 'ch13_kondhana', kicker: 'ACT IV · THE RETURN OF THE LION · 1670–1674', mr: 'अंक ४ · सिंहाचे पुनरागमन · १६७०–१६७४' },
    { from: 'ch19_tiruvadi', kicker: 'ACT V · CHHATRAPATI · 1675–1680', mr: 'अंक ५ · छत्रपती · १६७५–१६८०' }
  ]
};

export const CAMPAIGNS: Campaign[] = [
  { id: 'maurya', kicker: 'THE MAURYA CAMPAIGN', title: 'Rise of Magadha', ground: 'pataliputra', map: 'map_maurya', nodes: MAURYA_CAMPAIGN },
  { id: 'gupta', kicker: 'THE GUPTA CAMPAIGN', title: 'The Golden Age', ground: 'ujjain', map: 'map_gupta', nodes: GUPTA_CAMPAIGN },
  { id: 'chalukya', kicker: 'THE CHALUKYA CAMPAIGN', title: 'Tigers of the South', ground: 'narmada', map: 'map_chalukya', nodes: CHALUKYA_CAMPAIGN },
  { id: 'chola', kicker: 'THE CHOLA CAMPAIGN', title: 'The Tiger Banner', ground: 'ganga', map: 'map_chola', nodes: CHOLA_CAMPAIGN },
  { id: 'rajput', kicker: 'THE RAJPUT CAMPAIGN', title: 'The Saffron Banner', ground: 'tarain', map: 'map_rajput', nodes: RAJPUT_CAMPAIGN }
];

/** every scenario reachable from either the YUDDH scaffolding campaigns or the real one */
export const scenarioById = (id: string): Scenario | undefined =>
  [...CAMPAIGNS.flatMap(c => c.nodes), ...SWARAJYA_CAMPAIGN].find(n => n.scenario.id === id)?.scenario;

/** the first campaign that still has a battle not won (the last one when all are done) */
export function currentCampaign(): Campaign {
  const won = battlesWon();
  return CAMPAIGNS.find(c => c.nodes.some(n => !won.includes(n.scenario.id))) ?? CAMPAIGNS[CAMPAIGNS.length - 1];
}

const KEY = 'yuddh.campaign.v1';
const read = (): string[] => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };

/** battles won at least once (the training ground also counts when its own flag is set) */
export function battlesWon(): string[] {
  const won = read();
  if (tutorialDone() && !won.includes(TUTORIAL.id)) won.push(TUTORIAL.id);
  return won;
}
export function markBattleWon(id: string): void {
  const won = read();
  if (won.includes(id)) return;
  won.push(id);
  try { localStorage.setItem(KEY, JSON.stringify(won)); } catch { /* private mode */ }
}

/** which empire's campaign a battle belongs to (the coached training ground belongs to none) */
export function empireOfBattle(id: string): string | undefined {
  return CAMPAIGNS.find(c => c.nodes.some(n => n.scenario.id === id && !n.scenario.coached))?.id;
}
