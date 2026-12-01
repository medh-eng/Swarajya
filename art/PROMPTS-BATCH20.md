# Art batch 20: prompt sheet (the Durgs, part 2: Acts I and II, eleven tiles)

*For Pon. 11 square paintings, no cards of people, no battlefields. Written 1 Dec 2026 (session 23). Same rules as
`art/PROMPTS-BATCH19.md`: read its "How a Durg is shown" first. Batch 17 (Khanderi, Sangamner, Raigad) is still to
paint as well; paint in any order. Batch 21 has the last eight Durgs (Act III and IV).*

## What this batch is for

Batch 19 painted the eight Durgs used most often. These are the Durgs of the early chapters, from the tutorial to
Surat. When this batch and batch 21 are done, no battle shows the plain dark arch any more.

| Durg id | Whose | Chapter |
|---|---|---|
| `durg_pune_jagir` | Swarajya | 0 · The Mavlas of the Maval (tutorial) |
| `durg_border_post` | Bijapur | 0 · tutorial (the training foe) |
| `durg_bijapur` | Bijapur | 1 · Torna |
| `durg_jaoli` | The Mores of Jaoli | 3 · Jaoli |
| `durg_vishalgad` | Swarajya | 6 · Panhala and the Pass |
| `durg_chakan` | Swarajya | 7 · Fifty-six Days at Chakan |
| `durg_umberkhind` | Swarajya | 8 · Umberkhind |
| `durg_pune_lanes` | Swarajya | 9 · The Lal Mahal |
| `durg_lalmahal` | Mughal | 9 · The Lal Mahal |
| `durg_surat_camp` | Swarajya | 10 · Surat |
| `durg_surat_castle` | Mughal | 10 · Surat |

## How a Durg is shown (same as batch 19)

- The game cuts the painting into an **arch** and darkens the **top fifth** (under the name) and the **bottom
  quarter** (under the health number). **One strong subject in the middle**, simple sky above, simple ground below.
- Seen small, about the size of a playing card on a phone: big clear shapes.
- **No people close up.** Tiny figures are fine; no faces.
- **Small note from batch 19:** on Rajgad and Purandar the pennant reached into the top fifth. That is fine, but
  keep the top of the walls **below** the top fifth, so the fort is not hidden under the name.

## The stories (context only, not for quoting in-game)

- **Pune** (`C-1640-PUNE`): Shivaji grew up in the Pune jagir, where Dadoji Kondadeo ran the estate in his name; the
  family house in Pune was the Lal Mahal.
- **The border post**: invented for the tutorial (a small Bijapur post across the field). Not a real place.
- **Bijapur** (`C-1646-TORNA`): Shivaji took Torna while the Bijapur court was in confusion over the sultan's
  illness. In chapter 1 the enemy is the distant power of Bijapur itself.
- **Jaoli** (`C-1656-JAOLI`, `C-1647-JAVLI`): the forested valley held by Chandrarao More, a fellow Maratha
  feudatory of Bijapur.
- **Vishalgad** (`C-1660-PAVANKHIND`): on the night of 12–13 July 1660, in rain, Shivaji made for Vishalgad (Khelna)
  while Baji Prabhu held the pass, and reached it.
- **Chakan** (`C-1660-CHAKAN`): a ground fort on flat land (bhuikot): a square plan, bastions at the corners, high
  walls, a deep ditch (moat) and a single entrance on the east face. Firangoji Narsala held it for Shivaji.
- **Umberkhind** (`C-1661-UMBERKHIND`): a little-used pass going down towards Pen, so narrow the Mughal column came
  down one by one, while the Marathas waited on the heights.
- **The Lal Mahal** (`C-1663-LALMAHAL`): Shaista Khan lived in the Lal Mahal with his household, his guards and
  offices in the buildings round it; Shivaji's small band came into Pune at night.
- **Surat** (`C-1664-SURAT`): the Mughals' richest port, with a castle on the river Tapti but no strong defences
  for the town; the governor Inayat Khan shut himself in the castle.

## Format

- **Square 1:1**, 1536 × 1536 (at least 1080 × 1080).
- Save to `art/source/cards/<id>.png`, then run `npm run assets`. The game finds them by name: nothing else to
  change.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Maratha court miniatures: opaque watercolour and gouache on aged
> paper, fine brush outlines, delicate gold-leaf highlights, subtle shading; blended with a warm "living miniature"
> atmosphere (soft light, depth, a little haze). **Setting line (use the one that applies):** *The Sahyadri: black
> basalt hills, steep scarps, monsoon-green or dry gold slopes.* / *An open Deccan plain: dry grass, dust, low hills.*
> / *The Gujarat coast: a broad brown river, flat land, palms and mango orchards.* **Palette (use the one that
> applies): Swarajya:** saffron, cream, basalt grey, laterite, weathered timber; never green or teal (D-21).
> **Mughal:** crimson, ivory, gold, red sandstone, a touch of lapis. **Adilshahi:** deep green lacquer, lavender-grey,
> gold, ivory. **The Mores of Jaoli:** dark forest green, olive-brown, old brick red, undyed cotton cream (earthy
> hill-country colours). Dignified, historically careful, painterly. Paint to the edge of the picture (no deckled
> paper edge). **Format line:** *Square 1:1: one strong subject in the centre of the picture, 8 % margin, the top
> fifth plain sky, the bottom quarter plain ground.*

## AVOID block (paste after every prompt)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with emblems. No
> modern clothing, no film or television likeness of any real person, no faces, no blood or gore, no bodies, no
> injured horses, no burning buildings, no children, no religious symbols used as a banner of one faith against
> another, no modern objects.

---

## The paintings

### 1. `durg_pune_jagir`: The Pune Jagir
*Basis: HISTORY [C-1640-PUNE: the Pune jagir, run in Shivaji's name]. The player's Durg in the tutorial. Swarajya
palette, Sahyadri setting.*
**Prompt:** A Maratha country house (wada) of the Pune jagir in soft morning light, centred: thick stone lower
walls, a timber upper storey with a tiled roof and carved wooden brackets, a tall arched wooden gate with iron studs;
a few tiled village roofs and a well beside it, a banyan tree; the low green Maval hills behind with a thin line of
mist. One plain saffron pennant on the gate. Home and beginning.

### 2. `durg_border_post`: The Border Post
*Basis: GENERIC (invented for the tutorial: a small Bijapur post). Adilshahi palette, Deccan plain setting.*
**Prompt:** A small Bijapur border post on a dry rise, centred: a squat square tower of mud brick on a stone base,
a low mud wall around a little yard, a deep-green and ivory awning over the doorway, a single small bronze gun at the
wall, two horses tethered; open dry grass all around, a dusty road passing in front, a pale afternoon sky. Modest,
nothing like a great fort.

### 3. `durg_bijapur`: Bijapur
*Basis: HISTORY [C-1646-TORNA: the Bijapur court, the distant power behind Torna]. The enemy Durg in chapter 1.
Adilshahi palette, Deccan plain setting.*
**Prompt:** The walled capital of Bijapur on the open plain, seen from a little way off, centred: massive grey stone
city walls with great round bastions, a tall arched gateway with heavy doors, and above the walls the roofs of
palaces, arcades and several large domes rising into a hazy gold afternoon; a dry moat in front; the flat plain all
around. Far away, old and powerful. No flags.

### 4. `durg_jaoli`: Jaoli
*Basis: HISTORY [C-1656-JAOLI: the forested valley held by Chandrarao More]. The enemy Durg in chapter 3. Jaoli
palette (not Swarajya, not Bijapur), Sahyadri setting.*
**Prompt:** The Mores' stronghold deep in the Jaoli forest, centred: a large old wada of dark stone and brick-red
timber with a high tiled roof, inside a palisade of heavy logs with a timber gatehouse; huge dark trees crowding in
on every side, broken sunlight falling through the leaves, mist in the deep valley, steep forested ridges rising
behind. No flags. Hidden, old, proud.

### 5. `durg_vishalgad`: Vishalgad
*Basis: HISTORY [C-1660-PAVANKHIND: the fort Shivaji reached on the night of 12–13 July 1660, in rain]. The
player's Durg in chapter 6. Swarajya palette, Sahyadri setting.*
**Prompt:** A hill fort on a high, flat-topped ridge in the monsoon at dawn, centred: long dark basalt walls along
the cliff edge, a gateway with two round bastions, a few lamps still glowing in the gate; rain clouds lifting off the
ridge, sheets of soft rain in the valleys below, waterfalls running down the black scarps, dense wet forest at the
foot. One plain saffron pennant, wet and heavy. Refuge reached. (Do not paint gunfire or smoke.)

### 6. `durg_chakan`: Chakan (Sangramdurg)
*Basis: HISTORY [C-1660-CHAKAN: a ground fort on flat land: square, corner bastions, high walls, a deep ditch, a
single entrance on the east]. The player's Durg in chapter 7. Swarajya palette, Deccan plain setting. **Not a hill
fort.***
**Prompt:** The square ground fort of Chakan on flat land, seen from a little above, centred: high stone walls with a
round bastion at each corner, a deep water-filled moat all round, a single gateway with a small bridge across the
moat; a few roofs and a well inside the walls; flat fields and scattered trees around it, the low Pune hills far off
under a monsoon sky. One plain saffron pennant on the gate bastion. Small, stubborn, holding.

### 7. `durg_umberkhind`: The Heights of Umberkhind
*Basis: HISTORY [C-1661-UMBERKHIND: a narrow, little-used pass down towards Pen; the Marathas on the heights].
The player's Durg in chapter 8: not a fort but the ambush position. Swarajya palette, Sahyadri setting.*
**Prompt:** A deep, very narrow forested pass seen from the heights above it, centred: steep wooded slopes falling on
both sides into a thin ravine where a stony track winds down; on the near ridge, a rough lookout of piled stones
behind thick trees, with a plain saffron pennant tied to a bamboo pole and tiny watchers hidden among the leaves (no
faces); the Konkan lowlands hazy far below, February light, dry gold grass. Patient, waiting.

### 8. `durg_pune_lanes`: The Lanes of Pune
*Basis: HISTORY [C-1663-LALMAHAL: Shivaji's small band came into Pune at night]. The player's Durg in chapter 9.
Swarajya palette, night.*
**Prompt:** A narrow lane of old Pune at night, centred and running away into the picture: tall houses of stone and
timber with tiled roofs and carved balconies on both sides, closed wooden doors, a single oil lamp in a wall niche
casting warm light on the stones; at the end of the lane, dark, the tops of trees and a starry sky with thin cloud.
Empty, quiet, about to wake. No figures, or one tiny shadow far down the lane.

### 9. `durg_lalmahal`: The Lal Mahal, Held
*Basis: HISTORY [C-1663-LALMAHAL: Shaista Khan lived in the Lal Mahal, his guards and offices in the buildings round
it]. The enemy Durg in chapter 9. Mughal palette, night. (Different from the `mg_gad_lalmahal` card: see the whole
compound from outside.)*
**Prompt:** The Lal Mahal at night, seen from outside its walls, centred: a large red-walled mansion with a high
tiled roof and timber galleries, lamps lit behind its lattice windows; crimson and ivory awnings and a few small
crimson tents of the guard pressed against the outer wall; a gate with two lanterns; torches on poles; the dark roofs
of Pune around it and a starry sky. No flags. Guarded, but asleep.

### 10. `durg_surat_camp`: The Camp before Surat
*Basis: HISTORY [C-1664-SURAT: Shivaji appeared before Surat in January 1664]. The player's Durg in chapter 10.
Swarajya palette, Gujarat coast setting.*
**Prompt:** A Maratha camp in a mango orchard outside Surat in the winter morning, centred: a few plain cream tents
and one larger tent with a saffron awning among the dark-leaved mango trees, horses tethered in a row, lances stacked
with plain saffron pennants, cooking smoke; beyond the trees, low and far off, the flat roofs and warehouses of a
large trading town and the broad brown river with the masts of ships. Cool clear sky. Bold and close.

### 11. `durg_surat_castle`: Surat Castle
*Basis: HISTORY [C-1664-SURAT: the castle on the river Tapti, where Inayat Khan shut himself in]. The enemy Durg in
chapter 10. Mughal palette, Gujarat coast setting. (Different from the `mg_gad_surat_castle` card: see it from the
river.)*
**Prompt:** Surat Castle seen from across the river Tapti, centred: a squat, strong stone fortress with thick round
corner towers and a high curtain wall rising straight out of the brown water, gun ports along the top, a water gate
with a closed wooden door; small boats drawn up at its foot; the roofs of the town crowded behind it, palms along the
bank, a pale hazy sky. No flags. Shut tight.

---

## Checklist (Pon ticks when the PNG is in `art/source/cards/`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/durg_pune_jagir` | [x] |
| 2 | `cards/durg_border_post` | [x] |
| 3 | `cards/durg_bijapur` | [x] |
| 4 | `cards/durg_jaoli` | [x] |
| 5 | `cards/durg_vishalgad` | [x] |
| 6 | `cards/durg_chakan` | [x] |
| 7 | `cards/durg_umberkhind` | [x] |
| 8 | `cards/durg_pune_lanes` | [x] |
| 9 | `cards/durg_lalmahal` | [x] |
| 10 | `cards/durg_surat_camp` | [x] |
| 11 | `cards/durg_surat_castle` | [x] |

*Names to keep exactly as written (they are the ids the game looks for; a typo creates a dead entry):
`durg_pune_jagir`, `durg_border_post`, `durg_bijapur`, `durg_jaoli`, `durg_vishalgad`, `durg_chakan`,
`durg_umberkhind`, `durg_pune_lanes`, `durg_lalmahal`, `durg_surat_camp`, `durg_surat_castle`.*
