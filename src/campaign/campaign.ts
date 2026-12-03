/* ============================================================
   The Swarajya campaign: the chapters in order, and which of them
   the player has won.
   ============================================================ */
import type { Scenario } from './scenario';
import { localizeScenario } from './scenario';
import { pick } from '../i18n';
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
}

/** a shallow copy of `c` with its own Marathi text swapped in, and the same done to each node's
    scenario (`localizeScenario`) — so the campaign screen reads in Marathi end to end. */
export function localizeCampaign(c: Campaign): Campaign {
  return {
    ...c,
    kicker: pick(c.kicker, c.mr?.kicker),
    title: pick(c.title, c.mr?.title),
    nodes: c.nodes.map(n => ({ ...n, scenario: localizeScenario(n.scenario) }))
  };
}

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
  mr: { kicker: 'अंक १ · बंडखोर', title: 'हिंदवी स्वराज्य' }
};

/** the campaigns the map can show: Swarajya only (the YUDDH scaffolding campaigns were removed, Phase 1 step 9) */
export const CAMPAIGNS: Campaign[] = [SWARAJYA];

/** every scenario of the campaign, by id */
export const scenarioById = (id: string): Scenario | undefined =>
  SWARAJYA_CAMPAIGN.find(n => n.scenario.id === id)?.scenario;

/** the first campaign that still has a battle not won (the last one when all are done) */
export function currentCampaign(): Campaign {
  const won = battlesWon();
  return CAMPAIGNS.find(c => c.nodes.some(n => !won.includes(n.scenario.id))) ?? CAMPAIGNS[CAMPAIGNS.length - 1];
}

const KEY = 'yuddh.campaign.v1';
const read = (): string[] => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };

/** battles won at least once */
export function battlesWon(): string[] {
  const won = read();
  return won;
}
export function markBattleWon(id: string): void {
  const won = read();
  if (won.includes(id)) return;
  won.push(id);
  try { localStorage.setItem(KEY, JSON.stringify(won)); } catch { /* private mode */ }
}

/** which empire's Renown ladder a battle counts for. The ladder was YUDDH scaffolding; Swarajya's
    battles count for none until its own standing system is designed (Phase 2+), as before. */
export const empireOfBattle = (_id: string): string | undefined => undefined;
