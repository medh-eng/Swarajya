# Art batch 11: prompt sheet (Phase 3, chapter 12: Agra)

*For Pon. 4 card paintings, 1 optional fifth, and 1 battlefield. Written 29 Nov 2026 (session 16). This
sheet is for chapter 12, the confinement in Agra and the escape: a puzzle chapter with a fixed hand, not a
battle. Same format and rules as `art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area specs
and likeness rules first. Only what is new is written here. Chapter 12 needs a new engine piece (the
`escape` objective and puzzle mode, Phase 3) before it is playable. Painting ahead is fine.*

## The story this chapter tells (context only, not for quoting in-game)

On 12 May 1666 Shivaji and his son Sambhaji were presented at Aurangzeb's court in Agra (`C-1666-AGRA`).
Made to stand among nobles of lower rank, Shivaji took offence and left the hall. He was put under house
arrest in the custody of Ram Singh, Jai Singh's son, while the court argued over what to do with him. He
feigned illness and for weeks sent out large baskets of sweets as charity; on 17 August 1666 he and Sambhaji
were carried out past the guards in the baskets (`C-1666-ESCAPE`; the date is CONTESTED #10, the baskets are
the documented account per CONTESTED #20). Tradition says Hiroji Farzand lay in Shivaji's bed as a decoy and
Madari Mehtar stayed behind to cover the escape: **both cards are TRADITION and are labelled so in the game.**

## What is the same as batch 10, what is different

- **Same two palettes**: Mughal (crimson, sandstone, ivory, gold, lapis; no green, no saffron) and Swarajya
  (basalt grey, laterite, saffron, deep teal, cream; never green).
- **New: the monsoon in the north.** August in Agra: low grey-violet rain clouds, wet red sandstone, puddles
  on flagstones, damp heavy air, light that is soft and silvery, lamps lit early. The mood is tense and
  close: a cage, not a battlefield.
- **Indoors and courtyards.** Carved red sandstone, white plaster, lattice screens (*jali*), curtained
  doorways, a garden courtyard. Nobody fights in this batch.
- **Never shown:** Aurangzeb (PEOPLE.md: never a card), Sambhaji (D-07: story only, and he was nine), any
  person inside a basket, any guard being harmed, bribed or mocked. The guards are competent men doing their
  job: the escape is clever because they were not fools.
- The puzzle cards are **objects and moments**, quiet and suspenseful.
- **No flags or banners with emblems.**

## Format and safe-area specification

Same as batch 1, unchanged.
- Character and order cards: **5:7 portrait**, 1500 × 2100 minimum.
- Battlefield: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/agra.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Mughal court miniatures: opaque watercolour and
> gouache on aged paper, fine brush outlines, richly patterned textiles, delicate gold-leaf highlights,
> subtle shading; blended with a warm "living miniature" atmosphere (soft light, depth, a little haze).
> **The monsoon in Agra:** low grey rain clouds, wet red sandstone, soft silvery light, oil lamps glowing
> early. **Palette (use the one that applies): Mughal** (the guards, the house): imperial crimson and
> vermilion, red sandstone, ivory, gold, a touch of lapis blue; never green, never saffron. **Swarajya**
> (Shivaji's people): basalt grey, laterite, saffron, deep teal and cream, never green (D-21). Dignified,
> historically careful, painterly, no caricature, no gore. Paint to the edge of the picture (no deckled
> paper edge). **Format line (use the one that applies):** *Portrait 5:7: clear space above the head, head
> top about a quarter of the way down, 3/4-length figure, lower quarter simple.* / *Landscape 16:9: calm
> middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no children, no person visible inside a basket, no religious symbols used as a
> banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-07, D-10, CLAUDE.md)

- **Hiroji Farzand** and **Madari Mehtar**: no portraits are known; both are tradition. Paint believable
  men of Shivaji's household: Hiroji a Maratha man of about Shivaji's build, Madari a young attendant. Calm
  courage, not comedy.
- **Shivaji** appears on one card only (5, optional), from period portraits (D-10): the pointed beard and
  moustache, the *jama* in **yellow or saffron, never teal or green** (D-21). Proud, not theatrical.
- **The guards** are types, not named people. Mughal and Rajput guards both kept the house; dress them in the
  Mughal palette without marking any community.

---

## A · Cards

### 1. `sw_hiroji`: Hiroji Farzand · rare · *The Sleeper in the Bed* · TRADITION
*Basis: TRADITION [C-1666-ESCAPE]. A Dhuan unit (hidden).*
**Prompt:** A dim inner chamber at dusk lit by one oil lamp in a wall niche: a low carved bed with a heavy
quilt of cream and saffron, a man lying on it turned toward the wall so that only the back of his head, a
saffron turban cloth and one hand resting on the quilt are seen, a fine ring on that hand catching the
lamplight. A half-drawn curtain at the foot of the bed; beyond it, through a carved red sandstone arch,
a sliver of a rainy courtyard with the edge of a guard's crimson sleeve and spear. Hushed, still, a held
breath. The man's face is not shown.

### 2. `sw_madari_mehtar`: Madari Mehtar · rare · *The Faithful Attendant* · TRADITION
*Basis: TRADITION [C-1666-ESCAPE]. He stayed behind so the baskets could leave.*
**Prompt:** A young Maratha attendant in his late teens in a plain cream tunic and a small saffron turban,
kneeling beside a curtained bed in a lamplit chamber, slowly waving a palm-leaf fan over the sleeper (the
sleeper hidden by the curtain), his face turned a little toward the doorway, listening. Calm and brave,
a boy holding his nerve. Rain on the lattice window behind him, an oil lamp, a brass water pot at his knee.

### 3. `sw_mithai_petara`: Baskets of Sweets · epic · order · *The Charity of a Sick Man*
*Basis: HISTORY [C-1666-ESCAPE; CONTESTED #20: the baskets are the documented account]. Order card for the
puzzle. Object-centred. **No figures.** (New id: added to `data/cards.draft.json` this session.)*
**Prompt:** A carved red sandstone gateway at the end of a wet flagstone passage in the soft grey light of a
monsoon evening: just inside it, two very large round covered baskets of woven cane, each slung from a
thick bamboo carrying-pole resting on the ground, their lids tied down with cord; a third basket with its
lid lifted shows piles of sweets (*laddu* and *pedha*) on leaves. Puddles reflecting a hanging lamp, a few
marigolds dropped on the stones. No people anywhere in the picture. Ordinary, generous, a little
too heavy-looking: the most innocent thing in Agra.

### 4. `mg_agra_pahara`: House Guard · common · *The Watch on the Door*
*Basis: HISTORY [C-1666-AGRA: house arrest under guard]. A guard unit for the puzzle (it checks what passes).
(New id: added to `data/cards.draft.json` this session.)*
**Prompt:** A guard of the imperial service standing at a carved red sandstone doorway in the rain, in a
crimson coat and white turban, a long spear grounded in one hand and a lit lantern in the other, lifting
the lantern a little to look at something just out of the picture. Water drips from the arch above him;
the courtyard behind is grey with rain. Alert, conscientious, a man who takes his orders seriously.

### 5. `sw_shivaji_darbar`: Pride at the Darbar · legendary · order · *12 May 1666* — **optional**
*Basis: HISTORY [C-1666-AGRA: made to stand among nobles of lower rank, he took offence and left the hall].
Order card for the chapter's opening. (New id: added to `data/cards.draft.json` this session.) Paint it
last, or skip it.*
**Prompt:** Shivaji in a yellow jama with a saffron sash and a pearl-strung turban, pointed beard, seen at
three-quarter length turning away from a row of richly dressed courtiers in a great hall of carved pillars
and white marble, his chin up and his face set: dignified anger, not rage. The courtiers behind him are
soft and out of focus; the throne and the emperor are **not** in the picture. Warm lamplight on gold
pillars, a strip of grey rainy sky through a high arch.

---

## B · Battlefield

### B11. `agra`: The house in Agra (chapter 12)
*Basis: HISTORY [C-1666-AGRA, C-1666-ESCAPE: house arrest in Agra; the escape past the guards]. The puzzle
board.*
**File:** `art/source/battlefields/agra.png`, 2560 × 1440.
**Prompt:** A Mughal townhouse courtyard in Agra on a monsoon evening, seen from an upper gallery: on the
left, a carved red sandstone mansion with lattice windows, one lamp lit inside; on the right, a high
outer wall with a single arched gate and a guard-post beside it with a lantern; across the middle, a wide
wet flagstone courtyard with shallow puddles and a dry fountain basin, empty; beyond the wall, rain-dark
rooftops, and far off on the skyline the long red walls of a great fort by a grey river under low violet
clouds. Tense, quiet, beautiful. **Leave the middle band calm** (the empty courtyard) for the cards. No
figures except one small guard at the gate, no flags with emblems.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/sw_hiroji` | [x] |
| 2 | `cards/sw_madari_mehtar` | [x] |
| 3 | `cards/sw_mithai_petara` | [x] |
| 4 | `cards/mg_agra_pahara` | [x] |
| 5 | `cards/sw_shivaji_darbar` (optional) | [x] |
| B11 | `battlefields/agra` | [x] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `sw_hiroji`,
`sw_madari_mehtar`, `sw_mithai_petara`, `mg_agra_pahara`, `sw_shivaji_darbar`, `agra`.*
