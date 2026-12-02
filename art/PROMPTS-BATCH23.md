# Art batch 23: prompt sheet (Act I, chapter 2: Purandar, 1648)

*For Pon. 1 card painting, 1 battlefield, 1 optional Durg. Written 1 Dec 2026 (session 25). Same format and rules
as `art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area specs and likeness rules first. Only what
is new is written here. Until these are painted, the chapter uses the 1665 Purandar battlefield and Fateh Khan's
card shows the drawn placeholder.*

## The story this chapter tells (context only, not for quoting in-game)

**Chapter 2, Purandar, 1648** (`C-1648-SHAHAJI`). Alarmed by the young Raje's first forts, the Bijapur government
had his father Shahaji arrested in the Karnatak (25 July 1648) and, at the same time, sent an army under Fateh Khan
against Shivaji. It besieged Purandar; the defenders sallied out and beat it, and Fateh Khan fell back routed.
Shahaji was released in 1649, on terms. **In the game:** hold Purandar for 10 turns (`survive`).

## What is different from earlier batches

- **Early Shivaji years, Bijapur's army.** This is Bijapur, not the Mughals: the Adilshahi palette (deep green
  lacquer, lavender-grey, gold, ivory). Green belongs to Bijapur here, and only here; the Maratha side is never
  green or teal (D-21).
- **Purandar before the Mughal siege of 1665.** The same twin-hill fort, but a younger Swarajya: thinner walls,
  fewer buildings, simpler gates. Late monsoon or just after: green slopes, wet black rock, running streams,
  heavy cloud breaking.
- **Never shown:** a death, a body, blood, the fallen Bijapur officer (his name is disputed, CONTESTED #37), or
  any Maratha who is said to have fallen here (not confirmed; not painted).

## Format and safe-area specification

Same as batch 1, unchanged.
- Character card: **5:7 portrait**, 1500 × 2100 minimum. Durg: **square 1:1**, 1536 × 1536.
- Battlefield: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/<id>.png`, then run `npm run assets` and open a PR.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Maratha court miniatures: opaque watercolour and gouache on aged
> paper, fine brush outlines, patterned textiles, delicate gold-leaf highlights, subtle shading; blended with a warm
> "living miniature" atmosphere (soft light, depth, a little haze). **Setting line:** *The Sahyadri at the end of the
> monsoon: black basalt hills, steep scarps, wet green slopes, streams, heavy cloud breaking.* **Palette (use the one
> that applies): Swarajya:** saffron, cream, basalt grey, laterite, weathered timber; never green or teal (D-21).
> **Adilshahi:** deep green lacquer, lavender-grey, gold, ivory. Dignified, historically careful, painterly, no
> caricature, no gore. Paint to the edge of the picture (no deckled paper edge). **Format line (use the one that
> applies):** *Portrait 5:7: clear space above the head, head top about a quarter of the way down, 3/4-length figure,
> lower quarter simple.* / *Square 1:1: one strong subject in the centre of the picture, 8 % margin, the top fifth
> plain sky, the bottom quarter plain ground.* / *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with emblems. No
> modern clothing, no film or television likeness of any real person, no statue-like or cartoon faces, no blood or
> gore, no bodies, no injured horses, no burning buildings, no children, no religious symbols used as a banner of one
> faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-10, CLAUDE.md)

- **Fateh Khan**: a Bijapur commander; no portrait known. A serious, capable general of the Adilshahi court, with the
  same dignity as the Maratha commanders: not a villain, not a caricature. His defeat is not shown.
- Shivaji does not appear in this batch.

---

## A · Card

### 1. `as_fateh_khan`: Fateh Khan · epic · *Sent by Bijapur, 1648*
*Basis: HISTORY [C-1648-SHAHAJI: Bijapur sent an army under Fateh Khan against Shivaji; it besieged Purandar].
Adilshahi palette. Portrait 5:7.*
**Prompt:** A Bijapur general of the 1640s on horseback below a monsoon-green hill, reining in a grey horse with
gold-tasselled harness, looking up towards a fort on the heights out of the picture: a composed, middle-aged face
with a trimmed dark beard, a deep green jama with a gold sash, a lavender-grey turban with a small gold ornament, a
sheathed sword and a round shield on his back; behind him, small and soft in the haze, a line of Bijapur foot with
spears and a few green tents. Watchful and certain, the siege just begun.

## B · Battlefield

### 2. `purandar1648`: Purandar, 1648 · landscape 16:9
*Basis: HISTORY [C-1648-SHAHAJI: the siege of Purandar]. Different from the existing `purandar` battlefield (the
Mughal siege of 1665, red tents and big guns in dry season): this is the first siege, by Bijapur, at the end of the
monsoon.*
**Prompt:** The twin-hill fort of Purandar seen from the valley below: two great basalt heights joined by a saddle,
young saffron-and-cream ramparts along the upper scarp, a plain saffron pennant (no emblem), mist clinging to the
higher hill; wet green slopes streaked with white streams; in the foreground valley, small and orderly, a Bijapur
siege camp of deep green and lavender-grey tents, horse lines and a few light guns, tiny figures, no faces; heavy
monsoon clouds breaking to let in a shaft of afternoon light across the fort. A calm middle band of open valley
floor for the cards.

## C · Optional

### 3. `durg_fateh_khan_camp`: Fateh Khan's Camp · optional · square 1:1
*The enemy Durg tile. Today the chapter borrows `durg_bijapur_camp`, which already fits; paint this only if you want
the tile to match the monsoon. Adilshahi palette, Durg rules of `art/PROMPTS-BATCH19.md` (arch, darkened top fifth and
bottom quarter, one strong subject, no people close up).*
**Prompt:** A Bijapur commander's tent on wet green ground below dark hills, centred: a large deep green tent with
lavender-grey panels and gold finials, its front flaps tied open, a low screen of cloth walls around it, two tethered
horses and a plain green pennant (no emblem), tiny guards, no faces; the hills behind it lost in rain cloud; puddles
catching a pale light. Orderly and confident.

---

*After you paint: Claude registers the battlefield in `src/campaign/purandar1648.ts` (`battlefield: 'purandar1648'`)
and, if you paint the optional tile, switches `durgArt` to it.*
