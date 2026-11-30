# Art batch 13: prompt sheet (Phase 3, chapter 14: Surat and Vani)

*For Pon. 4 card paintings, 1 optional fifth, and 1 battlefield. Written 30 Nov 2026 (session 17). This
sheet is for chapter 14: the second raid on Surat in October 1670 and the fight on the way home between
Vani and Dindori. Same format and rules as `art/PROMPTS-BATCH1.md`: read its "How to use this sheet",
safe-area specs and likeness rules first. Only what is new is written here. Surat itself is already
painted (batch 9, `surat`); this batch paints the road home. Painting ahead is fine.*

## The story this chapter tells (context only, not for quoting in-game)

From 3 October 1670 Shivaji struck Surat a second time; the defenders fell back under the castle's guns
and the town was plundered for about three days (`C-1670-SURAT2`). Afterwards he demanded *chauth*, a
quarter of the revenue, from Surat under threat of further raids. Prince Muazzam sent Daud Khan to cut off
the Maratha army on its way home with the plunder. They met between Vani and Dindori, in the hills of
Nashik, late in October (`C-1670-VANI`). Ikhlas Khan charged ahead without waiting for Daud Khan and was
wounded; Daud Khan came up, drove the Marathas back with his artillery and rescued him. The Marathas got
away with the plunder, and Daud Khan's force fell back to Nashik.

**Prataprao Gujar** is painted here because he leads the Swarajya cavalry in this chapter and is needed
again for Salher (1672) and Umrani (1673), where his command is well recorded. His part at Vani is still
**VERIFY** (TASKS.md): nothing about Vani goes on his card until it is checked.

## What is different from batch 12

- **Daylight after the monsoon.** October in the Nashik hills: the rains are over, the grass is tall and
  turning gold, the sky is clear and high with a few white clouds, dust kicked up by horses, long low
  afternoon light. Open rolling country with flat-topped hills, not cliffs.
- **Cavalry and guns.** This is a running fight on horseback, and Daud Khan's artillery decides one moment
  of it. Horses must be painted well: Deccani horses for the Marathas (smaller, wiry, light saddles), heavy
  armoured horses for the Mughals.
- **Same two palettes**: Swarajya (basalt grey, laterite, saffron, cream; never green) and Mughal (crimson,
  ivory, gold, lapis; no green, no saffron).
- **Never shown:** blood, a wound being dealt, a body, a horse in agony. Ikhlas Khan's wound is told, not
  painted. No burning town (Surat burning is told in the History note only).
- **No flags or banners with emblems.** Plain-coloured pennants on lances are fine.

## Format and safe-area specification

Same as batch 1, unchanged.
- Character and order cards: **5:7 portrait**, 1500 × 2100 minimum.
- Battlefield: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/vani.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Mughal court miniatures: opaque watercolour and
> gouache on aged paper, fine brush outlines, richly patterned textiles, delicate gold-leaf highlights,
> subtle shading; blended with a warm "living miniature" atmosphere (soft light, depth, a little haze).
> **October in the hills of Nashik, just after the monsoon:** tall golden grass, rolling country and
> flat-topped hills, a clear high sky with a few white clouds, dust in the low afternoon sun.
> **Palette (use the one that applies): Swarajya** (the Maratha horse): basalt grey, laterite, saffron and
> cream; never green (D-21). **Mughal** (Daud Khan's army): crimson and vermilion, ivory, gold, a touch of
> lapis, polished steel; never green, never saffron. Dignified, historically careful, painterly, no
> caricature, no gore. Paint to the edge of the picture (no deckled paper edge). **Format line (use the one
> that applies):** *Portrait 5:7: clear space above the head, head top about a quarter of the way down,
> 3/4-length figure, lower quarter simple.* / *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no bodies, no injured horses, no burning buildings, no children, no religious
> symbols used as a banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-10, CLAUDE.md)

- **Prataprao Gujar**: Sarnaubat (commander of the cavalry). No authentic portrait is known to us; paint a
  seasoned Maratha cavalry commander, lean and hard, with a moustache, in the saddle. No film or statue
  likeness (D-10): do not copy the statue at Nesari or any modern painting.
- **Daud Khan** and **Ikhlas Khan**: Mughal generals; no portraits known to us. Daud Khan older, steady, a
  careful commander; Ikhlas Khan younger and bold, a man who charges first. Both dignified (D-05).
- **The matchlock men** are a type, not a community: imperial infantry with matchlocks, dressed in the
  Mughal palette, without marking where they came from.
- Shivaji does not appear in this batch.

---

## A · Cards

### 1. `sw_prataprao`: Prataprao Gujar · legendary · *Sarnaubat*
*Basis: HISTORY [C-1672-SALHER, C-1673-UMRANI, C-1674-NESARI; Vani: VERIFY]. Vega; leads the cavalry.*
**Prompt:** A seasoned Maratha cavalry commander on a wiry bay Deccani horse, reining in at the crest of a
grassy rise and looking back over his shoulder at riders coming up behind him: lean weathered face, a
strong moustache, a saffron turban, a quilted cream riding coat with a dark sash, a long spear with a plain
saffron pennant held upright, a shield and sword at his side, light saddle and simple bridle. Golden grass,
dust in the low sun, flat-topped hills behind. Authority and speed, a man the horsemen follow.

### 2. `mg_daud_khan`: Daud Khan · legendary · *General*
*Basis: HISTORY [C-1670-VANI: sent by Prince Muazzam to cut off the raiders; drove them back with his
artillery and rescued Ikhlas Khan].*
**Prompt:** A Mughal general in his middle years on a heavy grey war-horse with a crimson and gold
caparison, pointing ahead with a gloved hand to direct his guns: a steel helmet with a plume over a white
turban cloth, a crimson coat over mail, a gold sash, a long curved sword; beside him, slightly behind, a
light field gun on a wooden carriage with gunners in crimson at work and a puff of white smoke drifting
away. Golden grass, dusty air, hills behind. Steady, experienced, in command.

### 3. `mg_ikhlas_khan`: Ikhlas Khan · epic · *Commander*
*Basis: HISTORY [C-1670-VANI: he charged ahead without waiting for Daud Khan]. Vega.*
**Prompt:** A young Mughal commander galloping forward at the head of a few horsemen, sword raised, his
horse at full stretch across tall golden grass: a white turban with a red band, a crimson riding coat with
gold trim, no helmet, the riders behind him strung out and struggling to keep up; dust flying, a clear high
sky. Bold, eager, ahead of everyone: the charge that went in too soon. He is unhurt in the picture.

### 4. `mg_toradar`: Matchlock Infantry · common · *Toradar*
*Basis: GENERIC (imperial infantry with matchlocks). (New id: added to `data/cards.draft.json` this
session.)*
**Prompt:** An imperial infantryman kneeling in tall grass to fire a long matchlock musket resting on a
forked stick, the slow match glowing at the lock, a thin curl of smoke; red coat, white turban, a powder
flask and bandolier across his chest, a curved sword at his hip. Behind him, a short line of men doing the
same, and a light field gun on a rise. Steady, disciplined, a soldier at his trade.

### 5. `sw_chauth`: The Chauth Letter · epic · order · *A Quarter, or Another Visit* — **optional**
*Basis: HISTORY [C-1670-SURAT2: afterwards he demanded chauth, a quarter of the revenue, from Surat under
threat of further raids]. Order card. Object-centred. **No figures, no readable writing.** (New id: added
to `data/cards.draft.json` this session.) Paint it last, or skip it.*
**Prompt:** On a low wooden writing table in a tent with its flap open to a golden grassy plain: a folded
letter of thick cream paper tied with a red cord and closed with a plain round seal of red wax (no design on
the seal), a reed pen and a brass inkpot beside it, a small cloth bag of coins half open with a few gold
coins spilled out, and a plain riding glove. Warm afternoon light through the tent flap. The writing on the
letter is not visible. Quiet, deliberate, a threat in polite form.

---

## B · Battlefield

### B13. `vani`: Between Vani and Dindori (chapter 14)
*Basis: HISTORY [C-1670-VANI: the fight in the Vani-Dindori country, Nashik, late October 1670].*
**File:** `art/source/battlefields/vani.png`, 2560 × 1440.
**Prompt:** A wide view of open rolling country in the hills of Nashik in late October, just after the
monsoon: on the left, a low ridge with a dusty track winding down from it, a long thin line of laden pack
bullocks and horses small in the distance on the track; on the right, far off, a dark mass of cavalry under
a cloud of dust and a few puffs of white gun-smoke on a rise; behind, flat-topped blue hills and a clear
high sky with a few white clouds; across the middle, a broad shallow valley of tall golden grass with a dry
stream bed and scattered dark rocks, empty. Wind in the grass, long afternoon light. **Leave the middle band
calm** (the empty grassy valley) for the cards. No close figures, no flags with emblems, no burning.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/sw_prataprao` | [x] |
| 2 | `cards/mg_daud_khan` | [x] |
| 3 | `cards/mg_ikhlas_khan` | [x] |
| 4 | `cards/mg_toradar` | [x] |
| 5 | `cards/sw_chauth` (optional) | [x] |
| B13 | `battlefields/vani` | [x] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `sw_prataprao`,
`mg_daud_khan`, `mg_ikhlas_khan`, `mg_toradar`, `sw_chauth`, `vani`.*
