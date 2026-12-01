/* ============================================================
   YUDDH — core types for the rules engine.
   The engine has no DOM code: it runs in the browser, in a web
   worker for the AI, and in node for tests and balance runs.
   ============================================================ */

export type EmpireId = 'maurya' | 'gupta' | 'chalukya' | 'chola' | 'rajput' | 'swarajya' | 'adilshahi' | 'jaoli' | 'mughal' | 'golconda' | 'neutral';
export type PlayerIndex = 0 | 1;
/** 'ganim' (DESIGN 3.3, strike and fade / ganimi kava): Swarajya rules only. After this unit attacks,
    its owner may pull it back to the Rajya line at no Kosha cost (if there is room) — see the
    'fallback' Action and canFallback() in rules.ts. */
export type Keyword = 'veg' | 'raksha' | 'dhuan' | 'ganim';
export type CardType = 'unit' | 'order' | 'yantra' | 'gad';
/** DESIGN 3.1: the standing benefit a Gad gives the side that holds it, while it stands.
    'none' = no standing benefit (a bare fort, e.g. an enemy-held Torna waiting to be taken).
    durgWard is wired (session 13, Chakan); shipsAtk (your ships +1 attack) is wired (session 24) for Sindhudurg
    and is not yet applied by the engine. */
export type GadEffect = 'kosha1' | 'drawEvery2' | 'rakshaHp' | 'durgWard' | 'shipsAtk' | 'none';
export type Range = 'melee' | 'ranged';
export type AiLevel = 'easy' | 'normal' | 'hard' | 'search';
export type Line = 'support' | 'front';
export type DeployEffect = 'draw1' | 'drawKosha' | 'kosha1' | 'buffLine' | 'buffAll' | 'kosha2' | 'setYantra' | 'hillVolley' | 'elephantBuff' | 'drawHeal' | 'disarmDraw' | 'gadDamageAll' | 'rallyAll' | 'buffAllBoth' | 'buffCavalry' | 'buffShips';
export type YantraTrigger = 'onEnemyDeploy' | 'onHQAttack' | 'onUnitAttack' | 'onEnemyAdvance';
export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface Empire {
  id: EmpireId;
  name: string;
  capital: string;
  color: string;
  glyph: string;
  passive: string;
}

export interface CardDef {
  id: string;
  name: string;
  sub: string;
  empire: EmpireId;
  type: CardType;
  /** 'shakti' marks power orders; 'yantra' marks face-down traps */
  kind?: 'shakti' | 'yantra';
  cost: number;
  op?: number;
  atk?: number;
  hp?: number;
  range?: Range;
  kw?: Keyword[];
  glyph: string;
  text: string;
  deploy?: DeployEffect;
  /** 'enemyGad' (Swarajya): an order aimed only at an enemy fort, e.g. the Surang */
  target?: 'enemyUnit' | 'enemyGad';
  trigger?: YantraTrigger;
  power?: number;
  /** Swarajya: damage instead of `power` when the target is a Legendary unit (the Wagh Nakh) */
  powerVsLegendary?: number;
  /** data-driven order effects (cards.json): damage to the enemy Durg, cards drawn, Dharma steps */
  hqDamage?: number;
  draw?: number;
  heal?: number;
  kosha?: number;
  /** damage to every enemy unit (orders) */
  damageAll?: number;
  /** damage to every enemy unit on the Yudhbhumi */
  damageFront?: number;
  /** +attack for all your units */
  buffAtk?: number;
  dharma?: number;
  /** Pikes: a melee unit that advanced this turn and strikes this unit takes this much damage (Yuddh rules) */
  reprisal?: number;
  /** Elephant-slayers: extra damage when this unit strikes a War Elephant (Yuddh rules) */
  vsElephant?: number;
  rarity?: Rarity;
  /** Swarajya: siege guns. Cannot leave the Rajya line (no move to the Yudhbhumi) */
  static?: boolean;
  /** Swarajya (units): a ship. At sea (DESIGN 3.13) only ships may advance to the Yudhbhumi; `buffShips` and a `shipsAtk` Gad strengthen them */
  ship?: boolean;
  /** Swarajya: an order that adds this much plunder for a `raid` objective (Lut) */
  plunder?: number;
  /** Swarajya: belongs to no side (Surat's factories): never acts, never guards, and strikes
      back at anything that attacks it, ranged or not. Placed on a side's Rajya line by preset. */
  neutralStructure?: boolean;
  /** Swarajya: extra damage when this unit strikes a Gad; such a unit may also bombard an enemy Gad
      from its own Rajya line, over the heads of any Raksha (the Imperial Topkhana) */
  vsGad?: number;
  /** Swarajya aura: while this unit stands on its owner's Rajya line, each blow on that owner's
      Gads is this much weaker (Firangoji Narsala) */
  gadWard?: number;
  /** Swarajya (orders): your units on the Yudhbhumi gain Dhuan, hidden until they next strike (Ratri Halla) */
  dhuanFront?: boolean;
  /** Swarajya (orders): this turn every unit you have may advance and strike at once (Rope Ladders, Kondhana) */
  surgeAll?: boolean;
  /** Swarajya (orders, `raid`): extra plunder when your side holds the Yudhbhumi (the Chauth Letter) */
  plunderFront?: number;
  /** Swarajya (orders): after the order, your most wounded unit on the Yudhbhumi falls back to your Rajya line (Ganimi Kava) */
  withdraw?: number;
  /** Swarajya (orders, `escape`): lowers the guards' watch by this much (the baskets of sweets, Agra) */
  lull?: number;
  /** Swarajya (units, `escape`): raises the guards' watch by this much when it arrives (a new guard on the house) */
  watch?: number;
  /** Swarajya (units, `escape`): while it lies on its owner's Rajya line, the escaper's absence is not noticed */
  decoy?: boolean;
  /** Swarajya rules, type 'gad' only: the standing benefit this fort gives while it stands */
  gad?: GadEffect;
}

export interface Unit {
  uid: number;
  cardId: string;
  name: string;
  sub: string;
  glyph: string;
  empire: EmpireId;
  atk: number;
  hp: number;
  maxHp: number;
  op: number;
  range: Range;
  kw: Keyword[];
  owner: PlayerIndex;
  canAct: boolean;
  moved: boolean;
  attacked: boolean;
  smokeBroken: boolean;
  upgraded?: number;
  /** Yuddh rules: the turn a Garuda Vyuha let this unit charge */
  surge?: number;
  /** Yuddh rules: battle honours won by destroying enemy units (0–2): Veer +1 health, Mahaveer also +1 attack */
  rank?: number;
  /** Yuddh rules, morale: 1 = just broke and fled (loses its next turn), 2 = resting this turn, rallies at the start of the next */
  routed?: 1 | 2;
}

export interface SetYantra { cardId: string; uid: number }

export interface Player {
  side: 'p0' | 'p1';
  empire: EmpireId;
  ally: EmpireId;
  faction: string;
  hq: { name: string; hp: number; maxHp: number };
  kosha: number;
  maxKosha: number;
  deck: string[];
  hand: string[];
  discard: string[];
  support: Unit[];
  yantras: SetYantra[];
  fatigue: number;
  upgrades: Record<string, number>;
  drawBonus: number;
  counters: { ordersPlayed: number; unitsThisTurn: number; mantraThisTurn?: boolean };
  /** Yuddh rules: the Dharma–Kuta meter, −3 (Kuta, cunning) to +3 (Dharma, honour); 0 if unset */
  dharma?: number;
}

export type Objective =
  | { type: 'destroy'; turns?: number }
  | { type: 'survive'; turns: number }
  | { type: 'deadline'; turns: number }
  /** DESIGN 3.6: take the listed Gad(s) (by cardId) away from whoever starts holding them.
      Checked after every capture, and (if `turns` is set) as a deadline at the start of a round,
      the same way `survive`/`deadline` are. */
  | { type: 'capture'; forts: string[]; turns?: number }
  /** DESIGN 3.6 (D-28): gather `plunder` (a counter fed by orders such as Lut and by every blow
      on the enemy Durg) before `turns` run out. Reaching it wins at once; the Durg need not fall. */
  | { type: 'raid'; plunder: number; turns: number }
  /** DESIGN 3.6 `escape` (Agra, Swarajya rules only): a puzzle. The house is closed (nobody draws), no blade is
      drawn by player 0, and the guards' `watch` starts at `watch`. Orders with `lull` lower it; a unit with `watch`
      that arrives raises it. Player 0 wins when its `unit` strikes the enemy Durg (leaves by the gate) while the
      watch is 0 and a `decoy` unit lies on its Rajya line. It loses if that unit falls or the turns run out. */
  | { type: 'escape'; unit: string; watch: number; turns: number };

export type WinReason = 'destroy' | 'both' | 'survive' | 'deadline' | 'capture' | 'raid' | 'escape' | null;

export interface LogEntry { turn: number; msg: string; side: number }

export type GameEvent =
  | { t: 'deploy'; owner: PlayerIndex; uid: number; cardId: string }
  | { t: 'move'; owner: PlayerIndex; uid: number }
  | { t: 'attack'; owner: PlayerIndex; uid: number; target: { owner: PlayerIndex; uid: number }; dmg: number }
  | { t: 'death'; owner: PlayerIndex; uid: number }
  | { t: 'hq'; owner: PlayerIndex; dmg: number; attacker: PlayerIndex; uid: number }
  | { t: 'order'; owner: PlayerIndex; cardId: string }
  | { t: 'yantra'; owner: PlayerIndex; cardId: string }
  | { t: 'yantraSet'; owner: PlayerIndex }
  | { t: 'promote'; owner: PlayerIndex; uid: number; rank: number }
  | { t: 'trample'; owner: PlayerIndex; uid: number; dmg: number }
  | { t: 'heal'; owner: PlayerIndex; uid: number; amount: number; by: number }
  | { t: 'rout'; owner: PlayerIndex; uid: number; fled: boolean }
  | { t: 'rally'; owner: PlayerIndex; uid: number }
  /** DESIGN 3.1: a Gad is beaten down but does not fall — it flips to the attacker's side */
  | { t: 'capture'; owner: PlayerIndex; uid: number; cardId: string; from: PlayerIndex }
  | { t: 'escape'; owner: PlayerIndex; uid: number }
  /** DESIGN 3.3: a Ganim unit strikes and fades back to the Rajya line after attacking */
  | { t: 'fallback'; owner: PlayerIndex; uid: number }
  | { t: 'dharma'; owner: PlayerIndex; value: number; delta: number; why: string }
  | { t: 'attrition'; owner: PlayerIndex; dmg: number; fatigue: number };

export interface GameState {
  seed: number;
  turn: number;
  active: PlayerIndex;
  over: boolean;
  winner: PlayerIndex | null;
  winReason: WinReason;
  log: LogEntry[];
  nextUid: number;
  events: GameEvent[];
  front: { owner: PlayerIndex | null; units: Unit[] };
  players: [Player, Player];
  aiLevel: AiLevel;
  objective: Objective;
  scenarioId: string | null;
  scenarioName: string | null;
  rules?: Ruleset;
  season?: Season;
  /** DESIGN 3.2 Khind (Swarajya rules only): how many units the Yudhbhumi holds; unset = 4 */
  frontSize?: number;
  /** DESIGN 3.4 Ratra (Swarajya rules only): the battle is fought at night */
  night?: boolean;
  /** DESIGN 3.13 (Swarajya rules only): a sea battle; only ships may advance to the Yudhbhumi */
  sea?: boolean;
  /** Ratra: the side moving under cover of dark; only its deployed units get Dhuan (unset = both sides, D-27) */
  nightRaider?: PlayerIndex;
  /** DESIGN 3.6 `raid` (Swarajya rules only): plunder gathered so far by player 0 */
  plunder?: number;
  /** DESIGN 3.6 `escape` (Swarajya rules only): how closely the guards still search what leaves the house */
  watch?: number;
  /** Swarajya rules: scripted reinforcements (DESIGN 3.12) — waves of units, each joining its `side`'s Rajya
      line at the start of that side's turn `turn`, as far as there is room; `done` once it has come */
  reinforce?: Reinforcement[];
  rng: () => number;
}

export type Target =
  | { kind: 'hq'; owner: PlayerIndex }
  | { kind: 'unit'; owner: PlayerIndex; uid: number };

export type Action =
  | { type: 'play'; handIndex: number; target?: Target | null }
  | { type: 'move'; uid: number }
  | { type: 'attack'; uid: number; target: Target }
  /** DESIGN 3.3, Ganim only: fall back from the Yudhbhumi to the Rajya line at no Kosha cost. */
  | { type: 'fallback'; uid: number }
  | { type: 'end' };

export type Check = { ok: true } | { ok: false; reason: string };

export interface SideConfig {
  empire: EmpireId;
  ally?: EmpireId;
  deck?: string[];
  hq?: number;
  faction?: string;
  capital?: string;
  startKosha?: number;
  drawBonus?: number;
  upgrades?: Record<string, number>;
  handSize?: number;
  openingHand?: string[];
}

export interface Preset {
  enemyFront?: string[];
  playerFront?: string[];
  enemySupport?: string[];
  playerSupport?: string[];
  /** DESIGN 3.5 (Bhet): wound a side's commander at creation — a fraction of max health taken
      off its preset front unit, or off its own Durg if it has none placed. Never below 1 hp. */
  enemyWoundFrac?: number;
  playerWoundFrac?: number;
}

export interface NewGameOptions {
  seed?: number;
  player: SideConfig;
  enemy: SideConfig;
  preset?: Preset;
  aiLevel?: AiLevel;
  objective?: Objective;
  scenarioId?: string | null;
  scenarioName?: string | null;
  /** 'classic' = the prototype's rules (golden traces); 'yuddh' = Raksha guards the Durg,
      and a unit either moves or attacks in a turn unless it is mounted (see canCharge);
      'swarajya' = everything in 'yuddh' plus the Swarajya mechanics (see isYuddhRules) */
  rules?: Ruleset;
  season?: Season;
  /** DESIGN 3.2 Khind: a mountain pass, where the Yudhbhumi holds only this many units (Swarajya rules only; default 4) */
  frontSize?: number;
  /** DESIGN 3.4 Ratra: a night battle (Swarajya rules only) */
  night?: boolean;
  /** Ratra: the raider, whose deployed units alone get Dhuan (unset = both sides, D-27) */
  nightRaider?: PlayerIndex;
  /** DESIGN 3.13 At sea: only ships may advance to the Yudhbhumi (Swarajya rules only) */
  sea?: boolean;
  /** Scripted reinforcements (Swarajya rules only; DESIGN 3.12): one wave or a list of waves */
  reinforce?: Reinforcement | Reinforcement[];
}
/** `wait`: units with no room on the Rajya line come at the start of the side's next turn instead of being
    turned away (Salher's relief armies); without it a full line turns them away (Vani). */
export interface Reinforcement { turn: number; side: PlayerIndex; cards: string[]; wait?: boolean; done?: boolean }
export type Ruleset = 'classic' | 'yuddh' | 'swarajya';
/** Ritu, the season a battle is fought in (Yuddh rules) */
export type Season = 'sharad' | 'varsha' | 'grishma' | 'hemanta';
