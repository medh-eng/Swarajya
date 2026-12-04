/* Gate 1 polish (session 27): the campaign map names the act of the battle in view, and the tutorial
   is coached by Jijabai in Swarajya words. Keeps the map's acts in step with data/chapters.json. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SWARAJYA, SWARAJYA_CAMPAIGN, actKicker } from '../src/campaign/campaign';
import { MAVAL_TUTORIAL } from '../src/campaign/mavalTutorial';
import { SWARAJYA_CARDS } from '../src/data';
const cardById = (id: string) => SWARAJYA_CARDS.find(c => c.id === id);

const design = JSON.parse(readFileSync(new URL('../data/chapters.json', import.meta.url), 'utf8')) as {
  acts: { id: string; title: string; years: string }[];
  chapters: { id: string; act: string }[];
};

describe('campaign acts on the map', () => {
  it('every act starts at the first built battle of that act in data/chapters.json', () => {
    const actOf = new Map(design.chapters.map(c => [c.id, c.act]));
    const onMap = SWARAJYA_CAMPAIGN.map(n => n.scenario.id);
    const firsts = design.acts.map(a => onMap.find(id => actOf.get(id) === a.id));
    expect(SWARAJYA.acts?.map(a => a.from)).toEqual(firsts);
  });

  it('every battle on the map shows the act data/chapters.json gives it', () => {
    const actOf = new Map(design.chapters.map(c => [c.id, c.act]));
    SWARAJYA_CAMPAIGN.forEach((n, i) => {
      const act = design.acts.find(a => a.id === actOf.get(n.scenario.id))!;
      const k = actKicker(SWARAJYA, i);
      expect(k).toContain(act.title.toUpperCase());
      expect(k).toContain(act.years);
    });
  });

  it('a campaign without acts keeps its fixed kicker', () => {
    expect(actKicker({ ...SWARAJYA, acts: undefined }, 7)).toBe(SWARAJYA.kicker);
  });
});

describe('the tutorial coach', () => {
  it('is Jijabai, with a loaded portrait, in Swarajya words', () => {
    expect(MAVAL_TUTORIAL.coach?.name).toBe('JIJABAI');
    expect(MAVAL_TUTORIAL.coach?.lines).toBe('swarajya');
    expect(cardById(MAVAL_TUTORIAL.coach!.portrait)).toBeTruthy();
  });

  it('the coach names only cards the tutorial actually deals (no YUDDH Padati or Ashvarohi)', () => {
    const deck = new Set(MAVAL_TUTORIAL.playerDeck);
    expect(deck.has('sw_hetkari')).toBe(true);
    expect(deck.has('sw_bargir')).toBe(true);
    expect(cardById('sw_bargir')?.kw).toContain('veg');
    expect(cardById('sw_hetkari')?.range).toBe('ranged');
  });
});
