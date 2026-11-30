# Art batch 12: prompt sheet (Phase 3, chapter 13: Kondhana)

*For Pon. 4 card paintings, 1 optional fifth, and 1 battlefield. Written 30 Nov 2026 (session 17). This
sheet is for chapter 13, the night assault on Kondhana in February 1670. Same format and rules as
`art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area specs and likeness rules first. Only
what is new is written here. Chapter 13 is built after Agra (chapter 12); painting ahead is fine.*

## The story this chapter tells (context only, not for quoting in-game)

Kondhana was one of the 23 forts given up at Purandar (`C-1665-TREATY`). On the night of 4 February 1670,
a dark night in the month of Magh before the moon rose, Tanaji Malusare led his Mavlas up the cliff
(`C-1670-SINHAGAD`). He divided his men: half climbed with him by a rope ladder made fast on the rock, and
each man lay flat on the rampart as he came up; the other half waited below under his brother Suryaji. The
fort was held for the emperor by the Rajput killedar Udaybhan Rathod. In the fighting inside, Tanaji and
Udaybhan both fell; Suryaji brought up the rest of the men and the fort was taken.
**Tradition, not shown in this batch:** the monitor lizard (*ghorpad*) that carried the rope up, and the
famous line "the fort is won, but the lion is gone" (CONTESTED #11). No lizard in any painting.

## What is different from batch 11

- **Night, and cold.** A dark winter night in the Sahyadri before moonrise: deep indigo and blue-black sky,
  a field of stars, the black mass of the cliff, a few torches and lamps on the walls far above, cold
  breath, men wrapped in dark blankets. Light comes from small sources only: a shaded lamp, a torch on the
  rampart, starlight on steel. Keep faces readable (warm lamplight from one side), never muddy.
- **The fort is high and sheer.** Kondhana sits on a great flat-topped hill with black basalt cliffs and a
  long wall along the top edge. Seen from below, it should feel impossible.
- **Same two palettes**, but darkened for night: Swarajya (basalt grey, laterite, saffron, cream; dark
  woollen *ghongadi* blankets; never green) and Mughal (crimson, ivory, gold, lapis; no green, no saffron).
- **Never shown:** blood, a death, a severed limb, a man falling from the cliff, a body. Tanaji's death and
  Udaybhan's are told in the History note only (D-07 spirit). The duel between them is not painted.
- **No flags or banners with emblems.**

## Format and safe-area specification

Same as batch 1, unchanged.
- Character and order cards: **5:7 portrait**, 1500 × 2100 minimum.
- Gad card: **1:1 square**, 1536 × 1536 minimum (like Purandar in batch 10).
- Battlefield: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/kondhana.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Mughal court miniatures: opaque watercolour and
> gouache on aged paper, fine brush outlines, richly patterned textiles, delicate gold-leaf highlights,
> subtle shading; blended with a warm "living miniature" atmosphere (soft light, depth, a little haze).
> **A dark winter night in the Sahyadri hills before moonrise:** deep indigo sky full of stars, black basalt
> cliffs, small warm lights only (a shaded oil lamp, a torch on a far rampart), faces lit warmly from one
> side and clearly readable. **Palette (use the one that applies): Swarajya** (Tanaji's men): basalt grey,
> laterite, saffron, cream, dark woollen blankets; never green (D-21). **Mughal** (the garrison): crimson
> and vermilion, ivory, gold, a touch of lapis; never green, never saffron. Dignified, historically careful,
> painterly, no caricature, no gore. Paint to the edge of the picture (no deckled paper edge). **Format line
> (use the one that applies):** *Portrait 5:7: clear space above the head, head top about a quarter of the
> way down, 3/4-length figure, lower quarter simple.* / *Square 1:1: the subject centred, simple top and
> bottom edges.* / *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no dead or falling bodies, no lizard or reptile, no children, no religious
> symbols used as a banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-10, CLAUDE.md)

- **Tanaji Malusare**: no authentic portrait survives. Paint a believable Maratha commander in his prime,
  broad-shouldered and weathered, with a full moustache, in the dress of a Mavla subhedar. **Do not copy
  any film or poster likeness** (D-10), especially from recent films: no famous actor's face, no film
  costume, no film poster pose.
- **Suryaji Malusare**: Tanaji's younger brother; no portrait. A little younger and leaner than Tanaji;
  steady, a man taking on a burden.
- **Udaybhan Rathod**: a Rajput officer in imperial service, a capable, proud killedar. Dignified, not a
  villain (D-05). No portrait is known; dress him as a Rajput noble of the 1660s in the Mughal palette.
- Shivaji does not appear in this batch.

---

## A · Cards

### 1. `sw_tanaji`: Tanaji Malusare · legendary · *Subhedar*
*Basis: HISTORY [C-1670-SINHAGAD]. Vega; a night fighter.*
**Prompt:** A Maratha commander in his prime crouched on one knee at the top of a basalt rampart at night,
just come over the wall: broad shoulders, weathered face, full dark moustache, a saffron turban bound
tight for climbing, a dark woollen blanket knotted across his chest, a plain cream tunic, a curved sword
drawn and held low, a round shield on his back. Behind and below him the cliff drops away into darkness
and a starry indigo sky; the end of a rope ladder is lashed to a rock beside his knee. A lamp on the wall
farther along lights his face warmly from one side. Calm, alert, utterly fearless: the moment before he
stands up.

### 2. `sw_suryaji`: Suryaji Malusare · epic · *Tanaji's Brother*
*Basis: HISTORY [C-1670-SINHAGAD: he held back half the men, then brought them up and took command].*
**Prompt:** A Maratha warrior, leaner and younger than his brother, standing at the head
of a dark line of men climbing a steep path below a black cliff at night, turning to wave them forward with
his sword raised high; saffron turban, dark blanket over one shoulder, cream tunic, a shield on his arm.
High above him on the cliff top, a few torches move along the wall. Starlight, cold air, urgency and
resolve on his face: the man who carries the fight on.

### 3. `mg_udaybhan`: Udaybhan Rathod · legendary · *Killedar of Kondhana*
*Basis: HISTORY [C-1670-SINHAGAD: the Rajput killedar who held the fort for the emperor]. Raksha.*
**Prompt:** A Rajput nobleman in his prime standing on the lamplit terrace of a hill fort at night, in a
crimson jama with gold embroidery, a white turban with a pearl string, a long straight sword at his hip and
a round shield with gold bosses, one hand on the parapet, looking out into the darkness below as if he has
heard something. A brass lamp on the parapet lights him from the side; behind him, a guardroom door with
two spears leaning on it. Proud, watchful, experienced: a commander who takes his charge seriously.

### 4. `mg_gad_kondhana`: Kondhana (held for the emperor) · epic · Gad · *Hill Fort*
*Basis: HISTORY [C-1670-SINHAGAD, C-1665-TREATY]. **Square 1:1.***
**Prompt:** The great flat-topped hill fort of Kondhana seen from below at night: a huge dark mass of
basalt rising from the plain, sheer black cliffs crowned by a long wall with towers along the top edge; a
handful of small torches and lamp-lit windows glowing along the wall far above; a deep indigo sky thick
with stars, no moon yet. At the foot, dark scrub and a faint path. Silent, immense, impossible to climb.
No people visible.

### 5. `sw_dor_shidi`: Rope Ladders · rare · order · *Up the Cliff in the Dark* — **optional**
*Basis: HISTORY [C-1670-SINHAGAD: the climbers came up a rope ladder made fast on the rock]. Order card.
(New id: added to `data/cards.draft.json` this session.) **No lizard.** Paint it last, or skip it.*
**Prompt:** Close on the face of a black basalt cliff at night: a rope ladder of thick coir rope and short
wooden rungs hangs down the rock, made fast above to a jutting boulder with several turns of rope; two
Maratha climbers are on it, seen from behind and below, dark blankets tied on their backs, swords slung,
bare feet on the rungs, climbing in silence; above them the lip of a wall against the stars, one faint
torchlight far along. Tension, concentration, the drop below lost in darkness.

---

## B · Battlefield

### B12. `kondhana`: Below Kondhana, the night of the assault (chapter 13)
*Basis: HISTORY [C-1670-SINHAGAD]. The night board.*
**File:** `art/source/battlefields/kondhana.png`, 2560 × 1440.
**Prompt:** A wide night view of the Sahyadri hills: on the right, the great flat-topped hill of Kondhana
with sheer black cliffs and a long wall along its crest, a few torches glowing tiny on the rampart; on the
left, lower ridges falling away into a dark valley; across the middle, a broad, gently sloping shoulder of
rough grass and scattered black rocks, empty, faintly silvered by starlight; above, a deep indigo sky thick
with stars and the Milky Way, no moon. Cold, still, enormous. **Leave the middle band calm** (the empty
grassy shoulder) for the cards. No figures, no flags with emblems.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/sw_tanaji` | [x] |
| 2 | `cards/sw_suryaji` | [x] |
| 3 | `cards/mg_udaybhan` | [x] |
| 4 | `cards/mg_gad_kondhana` (square) | [x] |
| 5 | `cards/sw_dor_shidi` (optional) | [x] |
| B12 | `battlefields/kondhana` | [x] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `sw_tanaji`,
`sw_suryaji`, `mg_udaybhan`, `mg_gad_kondhana`, `sw_dor_shidi`, `kondhana`.*
