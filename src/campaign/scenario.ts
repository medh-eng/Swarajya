/* What the battle screen needs to know about a battle: its story, its two
   Durgs, its music, and how to set up the game. The First Throne and the
   tutorial are both scenarios; later campaign missions will be too. */
import type { GameState } from '../engine/types';
import type { BhetOdds, BhetOutcome, BhetStance, BhetWords } from '../engine/bhet';
import { pick } from '../i18n';

/** DESIGN 3.7: the scenes that can follow a battle whatever its result. A list plays them in
    order (chapter 17: the Nesari memorial, then the chapter 18 interlude, the coronation). */
export type Afterword = 'treaty' | 'nesari' | 'rajyabhishek' | 'raigad';

export interface DuelSide { name: string; hero: string; durg: string }

/** DESIGN 3.5: a scenario that opens with a Bhet (parley) before the battle. The resolution
    table and the AI's pick live in the engine (`src/engine/bhet.ts`) and in `RULES.bhet`; this
    is only the per-chapter framing and, when "Guard" wins out, which card each side's extra
    unit is. */
export interface BhetConfig {
  /** shown on the Bhet scene before the player picks a stance */
  intro: string;
  /** override the even default odds (RULES.bhet.aiOdds) for this chapter's AI pick */
  aiOdds?: BhetOdds;
  /** the unit a side gains in support when its Guard reads the other side's Strike */
  extraUnit: { player: string; enemy: string };
  /** the scene's heading; default "THE MEETING" */
  title?: string;
  /** the three choices in this chapter's own words (default: Trust / Guard / Strike, the hidden blade) */
  stances?: Record<BhetStance, { label: string; body: string }>;
  /** the reveal sentence in this chapter's own words (src/engine/bhet.ts BhetWords) */
  words?: BhetWords;
  /** what a wound or an extra unit means here, for each side (default: "commander already wounded") */
  sideText?: { wounded: string; extra: string };
  /** Marathi for the fields above (Phase 1 step 8; unreviewed — see src/i18n.ts) */
  mr?: { intro?: string; title?: string; stances?: Record<BhetStance, { label: string; body: string }>; sideText?: { wounded: string; extra: string } };
}

export interface Scenario {
  id: string;
  title: string;
  place: string;
  year: string;
  battlefield: string;
  briefing: string;
  /** one line under the briefing: how to win */
  objective: string;
  /** the painting beside the briefing and on the victory screen; and on defeat */
  heroCard: string;
  defeatCard: string;
  /** the enemy as the turn banner and hints name it */
  enemyName: string;
  /** Durg paintings: [yours, theirs] */
  durgArt: [string, string];
  winText: (turn: number) => string;
  loseText: string;
  /** the button on the briefing */
  goLabel: string;
  playerDeck: string[];
  enemyDeck: string[];
  game: (seed: number, bhet?: BhetOutcome) => GameState;
  /** DESIGN 3.5: play a Bhet scene before the battle. Absent on most chapters. */
  bhet?: BhetConfig;
  /** a short scene after the battle, whatever its result (DESIGN 3.7: the treaty of Purandar;
      chapter 17: the Nesari memorial, then chapter 18, the coronation; chapter 20b: chapter 21, the epilogue at Raigad). The battle's end screen then offers it as the way on, won or lost. */
  afterword?: Afterword | Afterword[];
  /** the battle that follows in the campaign, and the label of the victory button that leads to it */
  nextId?: string;
  nextLabel?: string;
  /** this battle's own music (files named music_<x> in art/source/sfx); any piece not delivered falls back to the standard one */
  music?: { briefing?: string; calm?: string; intense?: string };
  /** a guided battle: the coach explains each step */
  coached?: boolean;
  /** who coaches a guided battle and in which army's words. Absent: YUDDH's Chanakya (the old
      scaffolding tutorial). 'swarajya' lines teach the Swarajya tutorial hand (Hetkari, Bargir). */
  coach?: { name: string; nameMr?: string; portrait: string; lines: 'swarajya' };
  /** pass-and-play: two humans, no AI; sides[0] moves first. The battle turns the board between turns. */
  duel?: { sides: [DuelSide, DuelSide] };
  /** two phones: the link to the other player, and which end this is (the host moves first and keeps the real frame) */
  online?: { link: import('../game/net/link').Link; role: 'host' | 'guest' };
  /** two phones: both devices deal from this seed */
  fixedSeed?: number;
  /** Marathi for the chapter's own text (Phase 1 step 8; unreviewed — see src/i18n.ts).
      Generic battle-screen chrome (buttons, tooltips, the History panel) is not covered
      here — that is PLAN.md's later "Full Marathi pass." Use `localizeScenario()` to apply. */
  mr?: {
    title?: string; place?: string; briefing?: string; objective?: string;
    goLabel?: string; nextLabel?: string;
    winText?: (turn: number) => string; loseText?: string;
    // `enemyName` is deliberately NOT here: battle.ts splices it into English sentences
    // ("The ${enemyName} is moving…", "THE ${enemyName} MOVES") that this pass doesn't translate,
    // so a lone Marathi word there would read as broken, not bilingual. Leave it English until
    // those two sentences are translated too (part of the later "Full Marathi pass", PLAN.md).
  };
}

/** a shallow copy of `sc` with its Marathi text swapped in for the fields that have it,
    when Marathi is the active language; English fields stand in for any gap. */
export function localizeScenario(sc: Scenario): Scenario {
  const m = sc.mr;
  if (!m) return sc;
  return {
    ...sc,
    title: pick(sc.title, m.title),
    place: pick(sc.place, m.place),
    briefing: pick(sc.briefing, m.briefing),
    objective: pick(sc.objective, m.objective),
    goLabel: pick(sc.goLabel, m.goLabel),
    nextLabel: pick(sc.nextLabel, m.nextLabel),
    winText: pick(sc.winText, m.winText),
    loseText: pick(sc.loseText, m.loseText),
    bhet: sc.bhet && {
      ...sc.bhet,
      intro: pick(sc.bhet.intro, sc.bhet.mr?.intro),
      title: pick(sc.bhet.title, sc.bhet.mr?.title),
      stances: pick(sc.bhet.stances, sc.bhet.mr?.stances),
      sideText: pick(sc.bhet.sideText, sc.bhet.mr?.sideText)
    }
  };
}
