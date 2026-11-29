# Art batch 9: prompt sheet (Phase 2, chapter 10: Surat)

*For Pon. 4 card paintings, 1 optional fifth, and 1 battlefield. Written 29 Nov 2026 (session 15). Batch 8
(the Lal Mahal) is painted, merged and in the game, and chapter 9 is playable. This sheet is for chapter 10,
the first sack of Surat. Same format and rules as `art/PROMPTS-BATCH1.md`: read its "How to use this sheet",
safe-area specs and likeness rules first. Only what is new is written here. Chapter 10 also needs a new
engine piece (the `raid` objective and its plunder counter) before it is playable. Painting ahead is fine.*

## The story this chapter tells (context only, not for quoting in-game)

In January 1664, nine months after the Lal Mahal, Shivaji appeared before Surat, the richest port of the
Mughal empire. The town had a castle on the river Tapti but no strong defences for the town itself. The
governor, Inayat Khan, shut himself up in the castle. For several days the town was plundered, and parts of
it were burnt. The English Company's factory under its president George Oxenden, and the Dutch factory,
armed themselves and were not taken (`C-1664-SURAT`). How much was carried off is not known (estimates
differ widely): no painting shows a pile of gold that suggests a figure.

## What is the same as batch 8, what is different

- **Same two palettes**: Mughal (crimson, sandstone, ivory, gold, lapis; no green, no saffron) and Swarajya
  (basalt grey, laterite, saffron, deep teal, cream; never green).
- **New third palette: the English Company** (for the factory guard): faded red coat, buff leather, dark
  felt hat, pewter grey, ship's-oak brown, a little brass. The English are drawn with the same dignity as
  everyone else (D-05): steady men defending their warehouse, not villains and not heroes.
- **It is day again**, a hazy winter morning on the Gujarat coast: pale gold sun, river mist, the brown
  Tapti, smoke from distant fires on the horizon. The light is warm and clear, not grim.
- **A port, not the hills.** A great merchant town on a river near the sea: warehouses, wharves, ships'
  masts, merchants' mansions of brick and carved wood, the old castle with round bastions at the water's
  edge. No hill fort, no forest.
- **What must never be shown (D-07):** people were frightened, robbed and some were killed. **No killing,
  no body, no wound, no blood, no burning house in the foreground, no frightened families.** Smoke is
  allowed only far away on the horizon. The sack is shown by objects (open bales, a dropped ledger, an
  empty quay), never by its victims.
- `sw_lut` is an **order card**: object-centred, like batch 1's orders, with **no figures**.
- The Gad card (`mg_gad_surat_castle`) is **1:1 square**, same safe area as the earlier Gads.
- **No flags or banners with emblems** on any building or ship (the Company and the Mughal standards would
  need research we have not done): plain pennants or none.

## Format and safe-area specification

Same as batch 1, unchanged.
- Character and order cards: **5:7 portrait**, 1500 × 2100 minimum.
- Gad: **1:1 square**, 1536 × 1536 (minimum 1080 × 1080): main structure in the middle three-fifths, about
  8% margin, top 12% sky, bottom 15% simple.
- Battlefield: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/surat.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Mughal court miniatures: opaque watercolour and
> gouache on aged paper, fine brush outlines, richly patterned textiles, delicate gold-leaf highlights,
> subtle shading; blended with a warm "living miniature" atmosphere (soft light, depth, a little haze).
> **A hazy winter morning on the Gujarat coast:** pale gold sunlight, river mist, warm clear light.
> **Palette (use the one that applies): Mughal** (the governor and the castle): imperial crimson and
> vermilion, sandstone buff, ivory, gold, a touch of lapis blue; never green, never saffron. **English
> Company** (the factory guard): faded red, buff leather, dark felt, pewter grey, oak brown, a little brass.
> **Swarajya** (the plunder order): basalt grey, red laterite earth, saffron, deep teal and cream, never green
> (D-21). Dignified, historically careful, painterly, no caricature, no gore. Paint to the edge of the picture
> (no deckled paper edge). **Format line (use the one that applies):** *Portrait 5:7: clear sky above the
> head, head top about a quarter of the way down, 3/4-length figure, lower quarter simple.* / *Square 1:1:
> one strong silhouette, 8% margin, sky above, simple ground below.* / *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no burning buildings in the foreground, no religious symbols used as a banner of
> one faith against another, no modern objects.

## Likeness and dignity rules (D-05, D-07, D-10, CLAUDE.md)

- **Inayat Khan**: no portrait is known to us. Paint a Mughal provincial governor of the 1660s: a mature
  official of rank, careful and anxious rather than cowardly or comic. He chose to hold the castle; the card
  shows a man weighing that choice, not a man running away.
- **The factory guard** is a type, not a named person (George Oxenden is *not* painted on this card).
- **Surat Castle** survives in a much-altered state. Paint a believable 16th–17th-century riverside castle
  of stone and brick with round bastions, not a copy of the restored building of today.

---

## A · Cards

### 1. `mg_inayat_khan`: Inayat Khan · rare · *Governor of Surat*
*Basis: HISTORY [C-1664-SURAT]. A unit for the Mughal side: Raksha, ranged, stays inside the castle.*
**Prompt:** A mature Mughal provincial governor in his fifties, in an ivory jama with a crimson sash and a
crimson-and-gold turban, a jewelled dagger at his waist, standing on the inner rampart of a stone riverside
castle in morning light. One hand rests on the parapet; behind him the brown river Tapti, a few moored ships'
masts, and far off over the town a thin line of smoke on the horizon. His face is grave and thoughtful, eyes
on the town below: a careful official deciding to hold the walls. A single attendant with a spear stands a
step behind him, small in the picture.

### 2. `ei_factory_guard`: Factory Guard · rare · *East India Company*
*Basis: HISTORY [C-1664-SURAT: the English factory armed itself and was not taken]. A neutral unit: it
strikes whoever attacks it.*
**Prompt:** A steady Englishman of the 1660s in a faded red coat over a buff leather jerkin, a dark
broad-brimmed felt hat and a plain falling collar, holding a long matchlock musket with its slow-match
glowing, standing at the flat roof parapet of a solid brick-and-timber warehouse. Beside him, bales of
cloth and a barrel stacked as a barricade; behind him the masts of ships on the river and the rooftops of a
great Indian merchant town in hazy morning light. Calm, watchful, unafraid: a man defending his warehouse,
not looking for a fight.

### 3. `mg_gad_surat_castle`: Surat Castle · rare · Gad (enemy-held) · *The Governor's Refuge*
*Basis: HISTORY [C-1664-SURAT: the castle on the Tapti where Inayat Khan shut himself in]. **1:1 square.***
**Prompt:** A 16th–17th-century riverside castle of grey stone and red-brown brick seen from across the
river: thick curtain walls, four squat round bastions with dark gun-ports, a heavy arched gate facing the
water with a small landing stage, crimson Mughal awnings over the gate, the brown river Tapti calm in front.
Pale gold morning sky with river mist. One strong square silhouette: an old, solid fortress that the town
around it has outgrown. No people on the walls, no flags with emblems.

### 4. `sw_lut`: Lut · rare · order · *The Wealth of Surat*
*Basis: HISTORY [C-1664-SURAT]. Order: gain plunder for the raid; draw a card. Object-centred. **No
figures.***
**Prompt:** Morning on an empty stone quay outside a merchant's warehouse: its tall carved door standing
open, bales of bright Gujarat cloth and indigo-dyed cotton spilled half out of their wrappings, a small iron-
bound chest with its lid thrown back (contents not shown, or only a glint), a set of brass scales knocked
over, a rolled ledger fallen on the stones. A string of pack-saddles waits at the edge of the picture,
empty. Far off over the rooftops, a thin line of smoke on the horizon. Still, abandoned, the moment just
after the raiders came and went. Objects and architecture only: no people anywhere in the picture, no
heaps of gold.

### 5. `mg_surat_sipahi`: Castle Musketeer · common · *The Governor's Garrison* — **optional**
*Basis: GENERIC (no chronology claim). A plain unit for the Mughal deck in this chapter; the chapter runs
without it (it will show the placeholder frame until painted). Paint it last, or skip it.*
**Prompt:** A Mughal garrison musketeer on a stone castle wall in a crimson quilted coat and plain turban,
a long matchlock resting in a gun-port, powder flask at his belt, the river and ships' masts hazy below him
in morning light. Steady, alert, an ordinary soldier doing his duty well.

---

## B · Battlefield

### B9. `surat`: Surat waterfront (chapter 10)
*Basis: HISTORY [C-1664-SURAT: January 1664; a port on the Tapti with a castle, merchants' houses and the
European factories]. The first port battlefield.*
**File:** `art/source/battlefields/surat.png`, 2560 × 1440.
**Prompt:** A great 17th-century Indian merchant port seen from a low rooftop on a hazy winter morning: on
the right in the distance, the old stone castle with round bastions at the river's edge; across the middle,
a wide open riverside ground of beaten earth between the wharves and the town, empty; on the left, solid
brick-and-timber warehouses with flat roofs, carved merchants' mansions and narrow lanes; beyond, the broad
brown river Tapti with ships and smaller boats at anchor, masts against a pale gold sky, and a thin line of
smoke far off on the horizon. Calm, bright, uneasy. **Leave the middle band calm** (the open riverside
ground) for the cards. No figures in the foreground, no flags with emblems.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/mg_inayat_khan` | [x] |
| 2 | `cards/ei_factory_guard` | [x] |
| 3 | `cards/mg_gad_surat_castle` (square) | [x] |
| 4 | `cards/sw_lut` | [x] |
| 5 | `cards/mg_surat_sipahi` (optional) | [x] |
| B9 | `battlefields/surat` | [x] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `mg_inayat_khan`,
`ei_factory_guard`, `mg_gad_surat_castle`, `sw_lut`, `mg_surat_sipahi`, `surat`.*

*Not in this batch (later chapters): the Purandar treaty scene (Jai Singh, Diler Khan, Murarbaji Deshpande),
batch 10.*
