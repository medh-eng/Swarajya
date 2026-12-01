# Art batch 18: prompt sheet (chapter 12 Agra, one card; the navy, five cards)

*For Pon. 6 card paintings, no battlefields. Written 1 Dec 2026 (session 21). Same format and rules as
`art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area specs and likeness rules first. Only what is
new is written here. Batches 16 and 17 (chapters 18–21) are still to paint as well; paint in any order.*

## What this batch is for

- **`sw_raje_agra`** is a card in the Agra chapter, which is now built. It is the Raje under guard in Agra, and
  until you paint it the game shows your `sw_shivaji` painting on it (a stand-in set in
  `src/assets/card-art-alias.json`; Claude removes the line once your painting is in).
- **The navy (Phase 4)**: the last cards in the draft that have no painting and no prompt yet. They are needed for
  chapter 20 (Khanderi) and for the Duel factions. Painting them now means the chapter can be built with real art.

## The stories (context only, not for quoting in-game)

**Agra, 1666** (`C-1666-AGRA`, `C-1666-ESCAPE`). At the emperor's darbar the Raje refused to stand among nobles of
lower rank and left the hall; he was then kept under guard in a house in Agra, in Ram Singh's charge. He feigned
illness and for weeks sent out large baskets of sweets as charity, and in August he and his son Sambhaji were
carried out past the guards in the baskets.

**The fleet** (`C-1654-NAVY`, `C-1664-SINDHUDURG`, `C-X-OFFICERS`). The first Maratha warships were built in a creek
near Kalyan in the late 1650s, mainly to check the Siddis of Janjira. Darya Sarang, Daulat Khan and Mai Nayak
Bhandari were among the first naval commanders. In November 1664 the Raje laid the foundations of the sea fort of
Sindhudurg at Malvan, later the headquarters of the navy. The fleet grew to dozens of ships.

## What is different from earlier batches

- **Indoors at Agra, in the monsoon.** A Mughal mansion's inner room: carved red sandstone, a pierced stone
  screen (jali), a low cot, lamplight, rain on the courtyard beyond. Quiet tension, not a prison cell: there are
  no chains and no bars.
- **The Konkan sea in fair weather** for the navy cards (batch 17 has the stormy late monsoon): bright blue-grey
  water, white surf on black laterite rock, a clear sky with high cloud, palm-fringed shore.
- **Never shown:** chains, a cell, a beaten or humiliated Raje, a sinking ship with men in the water, blood.

## Format and safe-area specification

Same as batch 1, unchanged.
- Character, unit and order cards: **5:7 portrait**, 1500 × 2100 minimum. The Gad card: **square 1:1**, 1536 × 1536.
- Save to `art/source/cards/<id>.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani court miniatures: opaque watercolour and gouache on aged paper,
> fine brush outlines, patterned textiles, delicate gold-leaf highlights, subtle shading; blended with a warm
> "living miniature" atmosphere (soft light, depth, a little haze).
> **Setting line (use the one that applies):** *An inner room of a Mughal mansion in Agra in the monsoon: carved
> red sandstone, a pierced stone screen, lamplight, rain beyond.* / *The Konkan coast in fair weather: blue-grey
> sea, white surf on black laterite rock, palms, high cloud.* / *A forested Sahyadri ravine: dark trees, mist,
> boulders, a narrow path.* **Palette (use the one that applies): Swarajya:** saffron, cream, basalt grey,
> laterite, weathered timber; never green or teal (D-21). **Mughal:** crimson, ivory, gold, red sandstone, a
> touch of lapis. **Siddi:** white, deep blue, steel, dark timber. Dignified, historically careful, painterly,
> no caricature, no gore. Paint to the edge of the picture (no deckled paper edge). **Format line (use the one
> that applies):** *Portrait 5:7: clear space above the head, head top about a quarter of the way down,
> 3/4-length figure, lower quarter simple.* / *Square 1:1: one strong silhouette, 8 % margin, sky above, simple
> ground below.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no bodies, no injured horses, no burning buildings, no children, no religious
> symbols used as a banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-10, CLAUDE.md)

- **Shivaji Raje** (card 1): from the period portraits made in his lifetime or soon after (the 1680s portrait in
  the British Library is the reference; if your tool takes a reference image, give it that portrait and your own
  `sw_shivaji` painting, nothing else). Never a film, TV, statue or calendar likeness. Clothes in cream, saffron,
  pale gold, maroon (**never teal or green**, D-21). Dignity, not deification (D-03): no halo, no divine light.
  He is shown **composed and alert**, never broken, frightened or in chains.
- **Sambhaji** is a boy of nine in 1666, and the AVOID block forbids children: **he is not painted**.
- **Daulat Khan**: a Muslim admiral in the Raje's service (`C-X-OFFICERS`); no portrait known to us. Paint him with
  the same dignity and the same Swarajya colours as any Maratha commander: a seasoned sea officer, not a court
  noble and not a stereotype.
- **The Siddi of Janjira** are a serious sea power, painted as skilled seamen: no caricature of Africans.

---

## A · Cards

### 1. `sw_raje_agra`: Shivaji Raje · legendary · *Under Watch at Agra*
*Basis: HISTORY [C-1666-AGRA: kept under guard in Agra after the darbar; C-1666-ESCAPE: the feigned illness and the
baskets]. (Id already in `src/data/cards.json`; it shows the `sw_shivaji` painting until this one is in.)*
**Prompt:** Shivaji Raje seated on a low cushioned cot in an inner room of a Mughal mansion at night, half turned
towards a carved red-sandstone jali screen; through its holes, lamplight and the outline of a guard's turban and
spear outside. He wears a plain cream robe with a pale saffron sash and a simple cream turban, a shawl over one
shoulder as a man said to be unwell, but he sits upright and alert, eyes on the screen, one hand resting on his
knee. Beside the cot, two large round woven baskets with lids, one with a cloth half lifted to show sweets, and an
oil lamp on the floor. Rain glints in the dark courtyard beyond the doorway. Stillness before a decision.

### 2. `sw_daulat_khan`: Daulat Khan · epic · *Admiral*
*Basis: HISTORY [C-X-OFFICERS; C-1654-NAVY (Purandare: among the first naval commanders)]. (Id already in
`data/cards.draft.json`.)*
**Prompt:** A seasoned Maratha admiral standing at the high stern of a gurab (a two-masted Konkan warship) in
fair weather: a trimmed dark beard with grey in it, a maroon turban, a long cream jama with a saffron sash, a
curved sword at his side and a brass spyglass in one hand, the other on the carved stern rail. Behind him the
lateen sails fill, sailors haul on ropes, and two more galleys follow in line across a bright blue-grey sea
towards a low rocky coast. Experienced, calm, in command.

### 3. `sw_gurab`: Gurab · rare · *Warship*
*Basis: GENERIC [C-1664-SINDHUDURG: the fleet grew to dozens of ships]. A ship card: **no named people**. (Id
already in `data/cards.draft.json`.)*
**Prompt:** A Maratha gurab under sail, seen from low on the water at three-quarters: a broad-beamed wooden hull
with a long projecting prow, two masts with square and lateen sails in cream canvas, a row of small guns run out
along the side, a plain saffron pennant at the masthead, men at the rail and in the rigging. White water at the
bow, a palm-fringed shore and a sea fort on the horizon. Solid and purposeful.

### 4. `sw_gad_sindhudurg`: Sindhudurg · epic · gad · *Sea Fort*
*Basis: HISTORY [C-1664-SINDHUDURG: founded at Malvan in November 1664; later the navy's headquarters]. Gad card,
**square 1:1**. **No figures close up.** (Id already in `data/cards.draft.json`.)*
**Prompt:** A great sea fort on a low rocky island just off a palm-fringed shore, seen from the sea: long
zig-zagging walls of dark laterite stone with rounded bastions rising straight from the rocks, surf breaking at
their foot, a small entrance hidden between two bastions; inside the walls, the tops of trees and a few roofs.
Small galleys lie at anchor in the calm water between the fort and the shore. Clear sky with high cloud, warm
afternoon light on the stone. Strong, permanent, belonging to the sea.

### 5. `sd_galiot`: Siddi Galliot · common · *Raiding Galley*
*Basis: GENERIC [the Siddis of Janjira, the fleet's first rival, C-1654-NAVY]. A ship card: **no named people**. (Id
already in `data/cards.draft.json`; empire neutral.)*
**Prompt:** A fast Siddi galliot from Janjira skimming over a blue-grey sea: a long low dark-timbered hull with a
single lateen sail in white canvas, banks of oars dipping in time, a small bow gun, seamen in white and deep blue
with steel helmets and round shields along the rail, a plain deep-blue pennant. Spray along the side, the dark
walls of an island fortress far behind. Lean, quick, dangerous.

### 6. `sw_ganimi_kava`: Ganimi Kava · common · order · *The Hill War*
*Basis: GENERIC [the hill war of ambush and withdrawal, as at Umberkhind, C-1661-UMBERKHIND]. An order card:
**no named people**. (Id already in `data/cards.draft.json`.)*
**Prompt:** A narrow forested ravine in the Sahyadri: Maratha foot soldiers in cream tunics and saffron head-cloths
rising from behind boulders and dark trees on both slopes, shields and swords ready, while far below on the path
a column of enemy horsemen in crimson halts in confusion in the mist. One soldier in the foreground signals with a
raised hand. The moment before the ambush: no blow struck yet, no fallen men.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/sw_raje_agra` | [ ] |
| 2 | `cards/sw_daulat_khan` | [ ] |
| 3 | `cards/sw_gurab` | [ ] |
| 4 | `cards/sw_gad_sindhudurg` (square) | [ ] |
| 5 | `cards/sd_galiot` | [ ] |
| 6 | `cards/sw_ganimi_kava` | [ ] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `sw_raje_agra`,
`sw_daulat_khan`, `sw_gurab`, `sw_gad_sindhudurg`, `sd_galiot`, `sw_ganimi_kava`.*
