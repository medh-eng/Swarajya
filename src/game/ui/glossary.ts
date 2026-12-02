/* ============================================================
   What a card's words mean, for the reading panel beside a card
   held up for inspection (the way KARDS explains its keywords).
   Each entry is a bold heading, a short plain-language line, and
   an icon. Wording follows the Yuddh rules (src/engine/rules.ts).
   ============================================================ */
import { CARDS, EMPIRES, RANK_NAMES, frontCap, isKhind, isNight, isSteadfast, isYuddhRules, routLine, type GameState, type Season, type Unit } from '../../engine';

export type GlossIcon = 'charge' | 'foot' | 'ranged' | 'melee' | 'raksha' | 'veg' | 'rank' | 'deploy' | 'yantra'
  | 'shakti' | 'mantra' | 'kosha' | 'op' | 'empire' | 'wound' | 'gad' | 'ganim' | 'dhuan';

/** DESIGN 3.1: plain words for a Gad's standing benefit, by `CardDef.gad` */
const GAD_BENEFIT: Record<string, string> = {
  kosha1: 'While it stands, gain 1 Kosha at the start of your turn.',
  drawEvery2: 'While it stands, draw an extra card every second turn.',
  rakshaHp: 'While it stands, your Raksha units have +1 health.',
  durgWard: "While it stands, its owner's Durg takes 1 less damage from each attack.",
  shipsAtk: 'While it stands, your ships have +1 attack.',
  none: 'No standing benefit — take it and it is yours.'
};
export interface Gloss { icon: GlossIcon; title: string; body: string }

const CHARGES = new Set(['Cavalry', 'Chariot', 'Elite Chariot', 'Legendary Warrior']);

/** everything worth explaining about a card, most important first; `unit` adds its state on the board */
export function glossFor(cardId: string, unit?: Unit, cost?: number, season?: Season, turn?: number, state?: GameState): Gloss[] {
  const c = CARDS[cardId];
  if (!c) return [];
  const out: Gloss[] = [];
  if (c.type === 'unit') {
    if (unit && unit.hp < unit.maxHp) out.push({ icon: 'wound', title: `WOUNDED ${unit.hp} / ${unit.maxHp}`, body: 'Lost health does not come back.' });
    if (unit?.routed) out.push({ icon: 'wound', title: 'ROUTED', body: 'Broken and fleeing: it takes no action this turn, strikes no counter-blow, and rallies afterwards. Cutting it down earns no Dharma.' });
    else if (unit && state && isYuddhRules(state.rules)) out.push(isSteadfast(state, unit)
      ? { icon: 'raksha', title: 'STEADFAST', body: 'It will not break: a shield-wall, a hero, a twice-honoured veteran, or an army with its standard flying or at full Dharma.' }
      : { icon: 'wound', title: `MORALE: BREAKS AT ${routLine(unit)}`, body: `A blow that leaves it with ${routLine(unit)} health or less breaks it: it flees to the Rajya line and loses its next turn.` });
    if (unit?.rank) out.push({ icon: 'rank', title: RANK_NAMES[unit.rank].toUpperCase(), body: unit.rank >= 2 ? 'Honoured twice for valour: +1 attack and +2 health.' : 'Honoured for valour: +1 health. One more kill makes it Mahaveer (+1 attack).' });
    out.push(CHARGES.has(c.sub)
      ? { icon: 'charge', title: c.sub.toUpperCase(), body: season === 'varsha' ? 'Charges in dry weather; in the monsoon mud it must advance or attack, not both.' : 'Charges: can advance to the Yudhbhumi and attack in the same turn.' }
      : { icon: 'foot', title: c.sub.toUpperCase(), body: 'Each turn it advances or attacks, not both.' });
    out.push(c.range === 'ranged'
      ? { icon: 'ranged', title: 'RANGED', body: season === 'grishma' ? 'Shoots from either line and takes no counter-blow. Summer heat haze: deals 1 less damage.' : 'Shoots from either line and takes no counter-blow.' }
      : { icon: 'melee', title: 'MELEE', body: 'Trades blows with other melee units: both deal damage. Winning such a fight earns Dharma.' });
    if (/Elephant/.test(c.sub)) out.push({ icon: 'charge', title: 'TRAMPLE', body: 'When it crushes a unit, the damage it did not need falls on the enemy Durg.' });
    if (unit?.surge !== undefined && unit.surge === turn) out.push({ icon: 'charge', title: 'GARUDA VYUHA', body: 'The eagle formation: this turn it may advance and attack.' });
    if (c.id === 'm_raja_dhwaja') out.push({ icon: 'rank', title: 'MORALE', body: 'While he stands, your other units on the Yudhbhumi deal +1 damage, and none of your units will break.' });
    if (c.vsElephant) out.push({ icon: 'ranged', title: 'ELEPHANT-SHOOTERS', body: `Trained against the great beasts: deals ${c.vsElephant} extra damage to a War Elephant.` });
    if (c.neutralStructure) out.push({ icon: 'raksha', title: 'NEUTRAL', body: 'Belongs to no side. It never attacks and never guards the Durg, but it strikes back at whoever attacks it, even archers and musketeers. Leave it be.' });
    else if (c.static && !c.vsGad) out.push({ icon: 'raksha', title: 'STAYS BEHIND THE WALLS', body: 'Cannot move to the Yudhbhumi; it fights from the Rajya line.' });
    if (c.vsGad) out.push({ icon: 'ranged', title: 'SIEGE GUNS', body: `Too heavy to leave the Rajya line. From there they bombard an enemy Gad, over the heads of any Raksha, for ${c.vsGad ?? 0} extra damage.` });
    if (c.gadWard) out.push({ icon: 'gad', title: 'KILLEDAR', body: `While he stands on your Rajya line, every blow on your Gads is ${c.gadWard} weaker. Send him to the Yudhbhumi and the walls lose him.` });
    if (c.reprisal) out.push({ icon: 'raksha', title: 'PIKES', body: `A melee unit that advanced this turn and strikes it takes ${c.reprisal} damage.` });
    if (c.id === 'm_shalya_vaidya') out.push({ icon: 'wound', title: 'SURGEON', body: 'At the start of your turn he heals 2 health on your most wounded unit.' });
    if (c.kw?.includes('raksha')) out.push({ icon: 'raksha', title: 'RAKSHA', body: 'Guard: must be struck first in its line, and on the Rajya line it shields the Durg.' });
    if (c.kw?.includes('dhuan') || unit?.kw.includes('dhuan')) out.push({ icon: 'dhuan', title: 'DHUAN', body: unit?.smokeBroken ? 'It has struck, so it can now be seen and struck back.' : 'Hidden: an enemy cannot strike or target it until it strikes first.' });
    if (c.kw?.includes('veg')) out.push({ icon: 'veg', title: 'VEGA', body: 'Swift: can move or attack on the turn it is deployed.' });
    if (c.kw?.includes('ganim')) out.push({ icon: 'ganim', title: 'GANIM', body: 'Strike and fade: after it attacks, you may pull it back to your Rajya line at no cost, if there is room. It cannot be counter-charged there — it is no longer on the Yudhbhumi.' });
    if (/^Deploy/i.test(c.text) || /Deploy —/.test(c.text)) out.push({ icon: 'deploy', title: 'DEPLOY', body: 'The effect happens once, when the card is played.' });
    if (!unit?.rank) out.push({ icon: 'rank', title: 'PROMOTION', body: 'Destroy an enemy and survive: Veer (+1 health), then Mahaveer (+1 attack, +1 health more).' });
    out.push({ icon: 'op', title: `ORDERS COST ${c.op ?? 1}`, body: `Advancing or attacking spends ${c.op ?? 1} Kosha (the bronze coin).` });
  } else if (c.type === 'gad') {
    out.push({ icon: 'gad', title: 'GAD', body: 'A fort: played to your Rajya line, no attack of its own. Beaten to 0 health it does not fall — it flips to the side that struck the blow, at a third of its defence, and its benefit now works for them. It cannot be destroyed outright, only fought for.' });
    if (c.gad && c.gad !== 'none') out.push({ icon: 'gad', title: c.name.toUpperCase(), body: GAD_BENEFIT[c.gad] ?? c.text });
  } else if (c.type === 'yantra') {
    out.push({ icon: 'yantra', title: 'YANTRA', body: 'A hidden trap. It is set face-down and springs by itself when its moment comes. Setting one moves you toward Kuta.' });
    if (c.trigger === 'onEnemyAdvance') out.push({ icon: 'yantra', title: 'AMBUSH', body: 'Springs when an enemy unit advances to the Yudhbhumi, and strikes that unit as it comes into the pass.' });
  } else if (c.target === 'enemyGad') {
    out.push({ icon: 'shakti', title: 'AGAINST FORTS', body: 'Can only be aimed at an enemy Gad. If it beats the fort to 0, the fort is yours.' });
  } else if (c.kind === 'shakti') {
    out.push({ icon: 'shakti', title: 'SHAKTI', body: 'A great power: a costly order that can turn a whole battle.' });
  } else {
    out.push({ icon: 'mantra', title: 'MANTRA', body: 'An order: it takes effect at once and is then spent.' });
  }
  if (c.id === 'n_visha_baan' || c.id === 'm_gudhchar') out.push({ icon: 'yantra', title: 'KUTA', body: 'Cunning, not honour: playing it moves you one step toward Kuta.' });
  const printed = c.cost;
  if (cost !== undefined && cost < printed) out.push({ icon: 'kosha', title: `KOSHA ${cost}, NOT ${printed}`, body: "Cheaper this turn: your empire's gift." });
  if (c.empire !== 'neutral') out.push({ icon: 'empire', title: EMPIRES[c.empire].name.toUpperCase(), body: EMPIRES[c.empire].passive });
  if (c.type === 'unit' && state && isKhind(state)) out.push({ icon: 'foot', title: 'KHIND', body: khindText(frontCap(state)) });
  if (state && isNight(state)) out.push({ icon: 'dhuan', title: 'RATRA · NIGHT', body: ratraText(state.nightRaider) });
  if (c.plunder) out.push({ icon: 'kosha', title: 'PLUNDER', body: raidText() });
  if (c.dhuanFront) out.push({ icon: 'dhuan', title: 'DHUAN', body: 'Hidden: an enemy cannot strike or target it until it strikes first.' });
  if (c.deploy === 'disarmDraw') out.push({ icon: 'yantra', title: 'SCOUT', body: 'When he is deployed, every hidden enemy Yantra is found out and spent without effect. Then you draw a card.' });
  if (c.deploy === 'rallyAll') out.push({ icon: 'deploy', title: 'RALLY', body: 'When he is deployed, every unit of yours that has broken and fled rallies at once and may fight this turn.' });
  if (c.deploy === 'buffAllBoth') out.push({ icon: 'deploy', title: 'CHHATRAPATI', body: 'When he is deployed, every other unit of yours gets +1 attack and +1 health.' });
  if (c.deploy === 'buffShips') out.push({ icon: 'deploy', title: 'ADMIRAL', body: 'When he is deployed, every other ship of yours gets +1 attack.' });
  if (c.ship) out.push({ icon: 'charge', title: 'SHIP', body: 'At sea only ships can put out onto the open water of the Yudhbhumi; men and guns fight from the shore.' });
  if (c.gad === 'shipsAtk') out.push({ icon: 'gad', title: 'SEA FORT', body: 'While it stands, your ships strike 1 harder.' });
  if (c.deploy === 'buffCavalry') out.push({ icon: 'deploy', title: 'SENAPATI', body: 'When he is deployed, every other cavalry unit of yours gets +1 attack.' });
  if (c.withdraw) out.push({ icon: 'charge', title: 'GANIMI KAVA', body: 'After the strike, your most wounded unit on the Yudhbhumi falls back to your Rajya line, if there is room.' });
  if (c.empire === 'golconda') out.push({ icon: 'kosha', title: 'ALLY', body: 'Sent by Golconda, Shivaji\'s ally in the march south of 1677.' });
  if (c.surgeAll) out.push({ icon: 'charge', title: 'UP AND STRIKE', body: 'This turn any of your units may advance to the Yudhbhumi and strike in the same turn, as if it were cavalry.' });
  if (c.lull) out.push({ icon: 'dhuan', title: 'THE WATCH', body: `Lowers the guards' watch by ${c.lull}. When the watch is 0 they no longer search what leaves the house.` });
  if (c.watch) out.push({ icon: 'raksha', title: 'ON GUARD', body: `When it takes its post the watch rises by ${c.watch}. It keeps to its post and never leaves it.` });
  if (c.decoy) out.push({ icon: 'dhuan', title: 'DECOY', body: 'While he lies on your Rajya line, the Raje\'s empty bed is not noticed. The Raje cannot leave without him there.' });
  if (c.plunderFront) out.push({ icon: 'kosha', title: 'CHAUTH', body: `Worth ${c.plunderFront} more plunder if your side holds the Yudhbhumi when you play it.` });
  if (c.deploy === 'gadDamageAll') out.push({ icon: 'gad', title: 'BATTERIES', body: 'When he is deployed, every enemy Gad takes 2 damage. A fort beaten to 0 this way is captured by his side.' });
  return out;
}

/** DESIGN 3.2: the plain-language rule for a Khind (mountain pass) battle, for the glossary and the briefing */
export const khindText = (n: number): string =>
  `A mountain pass: only ${n} unit${n === 1 ? '' : 's'} can stand on the Yudhbhumi at once. A few defenders can hold back many.`;

/** DESIGN 3.6: the plain-language rule for the escape puzzle (Agra), for the glossary and the briefing */
export const escapeText = (): string =>
  'An escape: no blade is drawn and no card is drawn; you have only the cards you hold. Lower the guards\' watch to 0, have someone lie in the bed, and bring the Raje to the Yudhbhumi; next turn he can leave by the gate (strike the enemy Durg). If he falls, or the turns run out, the escape fails.';

/** DESIGN 3.6 (D-28): the plain-language rule for a raid, for the glossary and the briefing */
export const raidText = (): string =>
  'A raid: gather the plunder before the turns run out. Every point of damage on the enemy Durg is plunder, and plunder orders (Lut, the Chauth Letter) add more. The Durg need not fall.';

/** DESIGN 3.4 (D-27): the plain-language rule for a night battle, for the glossary and the briefing */
export const ratraText = (raider?: 0 | 1): string =>
  `${raider === undefined ? 'Every unit' : raider === 0 ? 'Every unit you' : 'Every unit the enemy'} deploy${raider === 1 ? 's' : ''} is hidden by Dhuan until it first strikes. Ranged units deal 1 less (you cannot see the target). Yantras cost 1 less.`;
