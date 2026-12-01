# Art batch 17: prompt sheet (Phase 4, chapter 20: Khanderi; chapter 20b: Sangamner; chapter 21: Raigad)

*For Pon. 5 card paintings, 2 optional, and 3 battlefields. Written 1 Dec 2026 (session 20). Same format and
rules as `art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area specs and likeness rules first.
Only what is new is written here. This is the last batch of the campaign's chapters. Painting ahead is fine.*

## The stories these chapters tell (context only, not for quoting in-game)

**Chapter 20, Khanderi (naval)** (`C-1679-KHANDERI`, `C-1654-NAVY`). From August 1679 Shivaji began fortifying
the island of Khanderi off the entrance to Bombay harbour. His captain Mai Nayak (Maynak) Bhandari held it with
a few small guns against the ships of the English East India Company and the Siddi fleet of Janjira; there was a
sea fight on 18 October 1679. The English and Siddi could not dislodge the Marathas; the Siddi then fortified the
neighbouring island of Underi. **In the game:** hold the island for a set number of turns (`survive`).

**Chapter 20b, Sangamner** (`C-1679-JALNA`). In November 1679, coming home from the raid on Jalna, Shivaji was
attacked at Sangamner by a Mughal force under Ranmast Khan. A rearguard under Sidhoji Nimbalkar fought for about
three days; Sidhoji was killed with many of his men, and Shivaji narrowly escaped. It was the last battle he
took part in. **In the game:** a rearguard escape, like Pavan Khind; the escape is the win.

**Chapter 21, Raigad (epilogue, no battle)** (`C-1680-DEATH`). Shivaji died at Raigad in April 1680. The
epilogue is the shahir's closing song over Raigad. **Nothing of his illness or death is painted.**

## What is different from batch 16

- **The sea, for the first time.** The Konkan coast in the last of the monsoon and after it: a heaving grey-green
  sea, wet black rocks, a low rocky island with fresh stone walls being built, small Maratha gallivats and
  galbats (low, fast, oared, one or two masts with lateen sails) against tall European ships and Siddi vessels.
  Spray, wind, broken cloud.
- **Three palettes at sea.** Swarajya: saffron, cream, basalt grey, laterite, weathered timber (never green or
  teal on the Maratha side, D-21). **English Company:** dark oak hulls, red and black paint, white canvas, men in
  dark coats and broad hats. **Siddi of Janjira:** white and deep blue, steel, dark timber. No national flags
  with emblems: plain-coloured pennants only.
- **November on the Deccan plateau** for Sangamner: dry brown fields after the harvest, dust, low hills, a
  hazy sky. Hard-pressed men, not a rout.
- **Raigad as a memorial.** Calm, wide, dawn or dusk, the fort on its great rock with no figures: the end of a
  life and the founding of something lasting.
- **Never shown:** a death, a body, a sinking ship with men in the water, blood, a captive.

## Format and safe-area specification

Same as batch 1, unchanged.
- Character and order cards: **5:7 portrait**, 1500 × 2100 minimum. The Gad card: **square 1:1**, 1536 × 1536.
- Battlefields: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/<id>.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani court miniatures and Company-period marine painting: opaque
> watercolour and gouache on aged paper, fine brush outlines, patterned textiles, delicate gold-leaf highlights,
> subtle shading; blended with a warm "living miniature" atmosphere (soft light, depth, a little haze).
> **Setting line (use the one that applies):** *The Konkan sea after the monsoon: grey-green waves, spray, wet
> black rocks, broken cloud, a low rocky island.* / *November on the Deccan plateau: dry brown fields, dust,
> low hills, hazy sky.* / *Raigad at dawn: a vast flat-topped rock with sheer scarps, ramparts and buildings on
> top, mist in the valleys below.* **Palette (use the one that applies): Swarajya:** saffron, cream, basalt grey,
> laterite, weathered timber; never green or teal (D-21). **English Company:** dark oak, red and black paint,
> white canvas, dark coats. **Siddi:** white, deep blue, steel, dark timber. **Mughal:** crimson, ivory, gold, a
> touch of lapis; never green, never saffron. Dignified, historically careful, painterly, no caricature, no gore.
> Paint to the edge of the picture (no deckled paper edge). **Format line (use the one that applies):**
> *Portrait 5:7: clear space above the head, head top about a quarter of the way down, 3/4-length figure, lower
> quarter simple.* / *Square 1:1: one strong silhouette, 8 % margin, sky above, simple ground below.* /
> *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no bodies, no injured horses, no burning buildings, no children, no religious
> symbols used as a banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-10, CLAUDE.md)

- **Mai Nayak Bhandari**: a Maratha sea captain; no portrait known. Weathered, steady, a man of the coast:
  dress him as a coastal sailor-soldier, not a court noble.
- **Sidhoji Nimbalkar**: a Maratha commander; no portrait known. Paint him **alive, holding the line**. His death
  is never shown or hinted (no halo, no falling light).
- **Ranmast Khan**: a Mughal commander; no portrait known. Serious and capable, the same dignity as the Maratha
  commanders.
- **The English and the Siddi** are shown as seamen and soldiers doing their work, never as villains. No caricature
  of Europeans or Africans: the Siddi admiral is a commander of a sea power with the same dignity as anyone.
- Shivaji does not appear in this batch.

---

## A · Cards

### 1. `sw_mainayak`: Mai Nayak Bhandari · epic · *Captain of Khanderi*
*Basis: HISTORY [C-1679-KHANDERI: held the island with a few small guns]. (Id already in
`data/cards.draft.json`.)*
**Prompt:** A Maratha sea captain standing on the half-built stone wall of a small rocky island in wind and spray,
one hand on the barrel of a small bronze swivel gun, the other pointing out to sea: a weathered bearded face, a
saffron head-cloth tied tight against the wind, a short cream jacket with a dark sash, a cutlass at his hip,
bare feet on wet stone. Below him, workmen with baskets of stone and two men loading a small gun; out on the
grey-green sea, the tall shapes of distant ships. Grit and calm under fire.

### 2. `sw_gad_khanderi`: Khanderi · rare · gad · *Island Fort*
*Basis: HISTORY [C-1679-KHANDERI: the island off the entrance to Bombay harbour, fortified from August 1679].
Gad card, **square 1:1**. **No figures close up.** (Id already in `data/cards.draft.json`.)*
**Prompt:** A small low rocky island seen from the sea in late-monsoon light: a ring of new, unfinished stone walls
following the rocks, a short squat bastion with two small guns, scaffolding of bamboo and rope, a plain saffron
pennant on a pole; waves breaking white on black rocks all round, a broken grey sky with one shaft of sunlight
on the walls. Small, stubborn and unafraid.

### 3. `ei_revenge`: Company Frigate · legendary · *English East India Company*
*Basis: HISTORY [C-1679-KHANDERI: the English East India Company's ships tried to dislodge the Marathas]. (Id
already in `data/cards.draft.json`.) **The card is named only "Company Frigate" until a ship's name is confirmed in two
sources (TASKS.md): paint the ship only, no name or lettering on it.***
**Prompt:** A tall English East India Company frigate under sail in a heavy grey-green sea, seen from low on the
water at three-quarter view: a dark oak hull with a red-and-black painted band and a row of open gun ports, white
canvas sails bellied with wind, a plain red pennant at the masthead, a puff of white gunsmoke drifting from one
port; small figures in dark coats and broad hats on deck and in the rigging. Spray over the bow, broken cloud,
a low rocky island far off. Power and weight.

### 4. `sd_siddi_admiral`: Siddi Admiral · epic · *Fleet of Janjira*
*Basis: HISTORY [C-1654-NAVY: the Siddis of Janjira; C-1679-KHANDERI: the Siddi fleet off Khanderi]. (Id
already in `data/cards.draft.json`.)*
**Prompt:** A commander of the Siddi fleet of Janjira standing on the raised stern deck of his ship, one hand on the
rail and the other on a sword hilt, looking out across the water: a strong dignified face with a short grey
beard, a white turban, a deep blue long coat with silver buttons over white, a steel gorget; behind him oarsmen and
sailors in white, a lateen sail and the low dark shape of a sea fort on the horizon. Experience and command at
sea.

### 5. `sw_sidhoji`: Sidhoji Nimbalkar · epic · *The Rearguard*
*Basis: HISTORY [C-1679-JALNA: led the rearguard at Sangamner for about three days]. (New id: added to
`data/cards.draft.json` this session.) Painted alive and holding.*
**Prompt:** A Maratha commander on foot at the head of a small band holding a low stone field wall in a dry brown
landscape, sword raised, shouting an order to the men beside him: a lean determined face with a moustache, a
maroon turban dusty from the road, a quilted cream jama with a saffron sash, a round shield on his arm; beside
him Mavla spearmen and matchlock men braced behind the wall; dust and haze rising on the plain beyond. Duty and
defiance: buying time for others.

### 6. `sw_galbat`: Galbat · common · *Galley* — **optional**
*Basis: GENERIC [C-1654-NAVY: the first Maratha warships]. (Id already in `data/cards.draft.json`.) Paint it
after the others, or skip it.*
**Prompt:** A low, fast Maratha galley racing across a choppy grey-green sea: a long narrow hull of weathered timber,
two rows of oars dipping together, one mast with a cream lateen sail, a small bronze gun in the bow, a plain
saffron pennant; sailors in saffron head-cloths and cream jackets at the oars and the gun; spray and wind, a
rocky coast behind. Speed and nerve.

### 7. `mg_ranmast_khan`: Ranmast Khan · epic · *Mughal Commander* — **optional**
*Basis: HISTORY [C-1679-JALNA: commanded the Mughal force that attacked at Sangamner]. (New id: added to
`data/cards.draft.json` this session.) Paint it last, or skip it.*
**Prompt:** A Mughal commander on a chestnut horse on a dusty rise, reining in as he directs his horsemen forward
with an outstretched arm: a firm bearded face, a crimson turban with a gold band, an ivory quilted coat with a
crimson sash, a steel breastplate, a long lance held by an attendant beside him; behind him, a column of
Mughal cavalry in crimson and ivory under a cloud of brown dust on a dry plain. Purpose and pursuit.

---

## B · Battlefields

### B20. `khanderi`: Khanderi (chapter 20)
*Basis: HISTORY [C-1679-KHANDERI: the island off the entrance to Bombay harbour, August–October 1679].*
**File:** `art/source/battlefields/khanderi.png`, 2560 × 1440.
**Prompt:** A wide sea view off the Konkan coast after the monsoon: on the left, the small low island of Khanderi
with its new unfinished walls and a thin saffron pennant; on the right, far off, the tall sails of two European
ships and a few lower Siddi vessels; a faint line of coast and hills on the horizon; across the middle, a broad
stretch of grey-green open sea with long rolling waves and white crests. A broken grey sky with patches of light.
**Leave the middle band calm** (the open water) for the cards. No close figures, no flags with emblems, no ship
on fire, no one in the water.

### B20b. `sangamner`: Sangamner (chapter 20b)
*Basis: HISTORY [C-1679-JALNA: the rearguard battle at Sangamner, November 1679].*
**File:** `art/source/battlefields/sangamner.png`, 2560 × 1440.
**Prompt:** A wide view of dry brown fields in November on the Deccan plateau: on the right, a long cloud of dust
on the horizon where cavalry is coming; on the left, low rocky hills and a track winding up into them, where the
road home lies; across the middle, a broad stretch of cut fields and dry earth crossed by a low stone field wall,
with a few babul trees. A pale hazy sky, the sun low. **Leave the middle band calm** (the open fields) for the
cards. No close figures, no flags with emblems, no burning.

### B21. `raigad`: Raigad (chapter 21, epilogue)
*Basis: HISTORY [C-1680-DEATH: Raigad, April 1680]. The backdrop for the closing song. **No figures at all.***
**File:** `art/source/battlefields/raigad.png`, 2560 × 1440.
**Prompt:** Raigad at first light in April: the vast flat-topped rock with sheer black scarps rising out of a sea
of soft white mist in the valleys, its ramparts, gateways and the buildings of the capital on the summit catching
the first gold of the sun; the long ridges of the Sahyadri fading away into blue layers behind; a few birds high
in a clear pale sky; on one bastion a small saffron pennant lifting in the morning wind. Stillness, honour,
continuity. **Leave the middle band calm** (the mist below the rock). No figures, no writing, no religious
images.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/sw_mainayak` | [x] |
| 2 | `cards/sw_gad_khanderi` (square) | [x] |
| 3 | `cards/ei_revenge` | [x] |
| 4 | `cards/sd_siddi_admiral` | [x] |
| 5 | `cards/sw_sidhoji` | [x] |
| 6 | `cards/sw_galbat` (optional) | [x] |
| 7 | `cards/mg_ranmast_khan` (optional) | [x] |
| B20 | `battlefields/khanderi` | [x] |
| B20b | `battlefields/sangamner` | [x] |
| B21 | `battlefields/raigad` | [x] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `sw_mainayak`,
`sw_gad_khanderi`, `ei_revenge`, `sd_siddi_admiral`, `sw_sidhoji`, `sw_galbat`, `mg_ranmast_khan`, `khanderi`,
`sangamner`, `raigad`.*
