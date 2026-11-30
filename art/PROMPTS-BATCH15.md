# Art batch 15: prompt sheet (Phase 3, chapters 16 and 17: Panhala by Night; Umrani and Nesari)

*For Pon. 4 card paintings, 1 optional fifth, and 2 battlefields (1 optional third). Written 1 Dec 2026
(session 19). Same format and rules as `art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area
specs and likeness rules first. Only what is new is written here. Prataprao Gujar (batch 13) is already
painted and leads chapter 17. Painting ahead is fine.*

## The stories these chapters tell (context only, not for quoting in-game)

**Chapter 16, Panhala by Night (bonus, short)** (`C-1673-PANHALA`). On the night of 6 March 1673 a small
Maratha party under Kondaji Farzand, sent by Annaji Datto, climbed the walls of Panhala in the dark and took
the fort from Bijapur. In the game: a few dozen men (never a number on screen), darkness, a race to the
gate before the garrison wakes.

**Chapter 17, Umrani and Nesari** (`C-1673-UMRANI`, `C-1674-NESARI`). In spring 1673 the Bijapur general
Bahlol Khan marched to answer the loss of Panhala. Prataprao Gujar surrounded him at Umrani, west of Bijapur,
and cut him off from water; Bahlol Khan asked for terms and Prataprao let him go on his promise not to attack
again. Shivaji was displeased. In February 1674 Bahlol Khan came back. At Nesari Prataprao, with only six
horsemen, charged his army in a narrow pass, and all seven were killed. **In the game:** part 1 (Umrani) is a
battle; part 2 (Nesari) is a short memorial scene, not a battle you can win. Why Prataprao charged, and the
names of the six, are tradition, and the History panel says so.

## What is different from batch 14

- **Night for chapter 16.** Moonless or thin-moon dark, deep blue-black, a few torches on the walls, the
  basalt and laterite of Panhala's long walls seen only by starlight and small fires. Figures as dark
  shapes with the glint of steel. Same feeling as Kondhana (batch 12), but quieter and smaller.
- **Dry heat for chapter 17.** April on the Deccan plateau west of Bijapur: cracked earth, dust, a white-hot
  sky, a dry stream bed, thorn scrub. Water is the whole story at Umrani.
- **Two palettes.** Swarajya (basalt grey, laterite, saffron, cream; never green); **Adilshahi
  (Bijapur): deep green lacquer, lavender-grey, gold, ivory** (batch 1's Bijapur line); Mughal not used in this batch.
- **Nesari is a memorial, not a battle picture.** No fighting, no fallen men, no horses down, no weapons
  in anyone's body, no blood. An empty pass at the end of the day. The loss is felt, not shown.
- **Never shown:** the Bijapur commander's death at Panhala; any death at Nesari.
- **No flags or banners with emblems.** Plain-coloured pennants are fine.

## Format and safe-area specification

Same as batch 1, unchanged.
- Character and order cards: **5:7 portrait**, 1500 × 2100 minimum.
- Battlefields: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/<id>.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani court miniatures: opaque watercolour and gouache on aged
> paper, fine brush outlines, richly patterned textiles, delicate gold-leaf highlights, subtle shading;
> blended with a warm "living miniature" atmosphere (soft light, depth, a little haze). **Setting line (use
> the one that applies):** *Night at a Sahyadri hill fort: deep blue-black sky, starlight, a few small
> torches, long laterite and basalt walls.* / *April on the dry Deccan plateau: cracked earth, dust, a
> white-hot sky, thorn scrub, a dry stream bed.* **Palette (use the one that applies): Swarajya:** basalt
> grey, laterite, saffron and cream; never green (D-21). **Adilshahi:** deep green lacquer, lavender-grey,
> gold, ivory, polished steel; never saffron. Dignified, historically careful, painterly, no caricature, no gore. Paint to the edge
> of the picture (no deckled paper edge). **Format line (use the one that applies):** *Portrait 5:7: clear
> space above the head, head top about a quarter of the way down, 3/4-length figure, lower quarter simple.*
> / *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no bodies, no injured horses, no burning buildings, no children, no religious
> symbols used as a banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-10, CLAUDE.md)

- **Kondaji Farzand**: a Maratha officer; no portrait known. Lean, quick, quiet: a night climber, not a
  giant. Paint him alive and intent.
- **Annaji Datto**: a Brahmin official and planner (later the Sachiv of the council of eight); no portrait
  known. Thoughtful, exact, middle-aged. He plans; he does not climb.
- **Bahlol Khan (Abdul Karim)**: a Bijapur general. **Not** the Mughal Bahlol Khan of Salher (batch 14 does
  not paint him). A serious, proud commander in the Adilshahi palette, drawn with the same dignity as
  Prataprao. No sneer, no villain lighting.
- Shivaji does not appear in this batch.

---

## A · Cards

### 1. `sw_kondaji`: Kondaji Farzand · rare · *Escalader*
*Basis: HISTORY [C-1673-PANHALA: led the party that scaled Panhala at night]. Night raider.*
**Prompt:** A lean Maratha officer halfway up a dark laterite wall at night, one hand gripping a knotted rope,
the other holding a short sword flat against his forearm so it will not catch the light, looking up toward the
parapet above: a sharp alert face, a dark maroon turban tied close, a short dark jacket over a cream dhoti
tucked up for climbing, a saffron sash. Below him, two or three more dark figures climbing; above, the faint
orange glow of one sentry's torch on the wall. Deep blue-black sky, starlight. Silence and nerve.

### 2. `sw_annaji`: Annaji Datto · rare · *The Planner*
*Basis: HISTORY [C-1673-PANHALA: sent the party; C-X-ASHTAPRADHAN: Sachiv]. Deploy: draw a card and gain 1 Kosha. (New id: added to `data/cards.draft.json` this session.)*
**Prompt:** A Maratha official in his middle years seated cross-legged on a low cotton mattress in a lamplit
room at night, a sketched plan of a hill fort's walls on a cloth before him (lines only, no writing), one
finger resting on a point of the wall; he looks up at someone just out of the picture, giving an order
quietly: a calm clever face, a short beard, a cream angarkha and a saffron turban, a string of beads at his
wrist, a brass oil lamp casting warm light, a pen-case and inkpot beside him. Thought before action.

### 3. `as_gad_panhala`: Panhala (held for Bijapur) · rare · gad · *Hill Fort*
*Basis: HISTORY [C-1673-PANHALA: Panhala held by Bijapur until the night of 6 March 1673]. Gad card (the
fort to be taken, as the enemy's Gad). **No figures close up.** (Id already in `data/cards.draft.json`.)*
**Prompt:** The long walls of Panhala at night, seen from below on the hillside: dark laterite ramparts and
round bastions following the edge of the plateau, a great double gateway with heavy studded doors shut, two
small torches burning above the gate and a sentry's silhouette in green and white on the parapet; a thin
crescent moon, deep blue-black sky full of stars, the dark slope in the foreground with rocks and dry grass.
Asleep and unaware.

### 4. `as_bahlol_khan`: Bahlol Khan · legendary · *General of Bijapur*
*Basis: HISTORY [C-1673-UMRANI, C-1674-NESARI: the Bijapur general Bahlol Khan (Abdul Karim)]. (Id already in
`data/cards.draft.json`; painted for the first time here.)*
**Prompt:** A Bijapur general on a tall grey horse on a dusty rise under a white-hot sky, reining in to look
across the plain, one gloved hand raised to halt the column behind him: a strong proud face with a
well-kept dark beard, a white turban wound with a gold band, a deep green quilted coat with gold
embroidery, a steel breastplate and arm-guards, a curved sword at his side; behind him, horsemen and foot
in green and white with long spears, half hidden in dust. Dignity and command.

### 5. `sw_pani_band`: Cut Off the Water · rare · order · *Umrani* — **optional**
*Basis: HISTORY [C-1673-UMRANI: Prataprao surrounded Bahlol Khan and cut him off from water]. Order card.
**No close faces, nobody suffering.** (New id: added to `data/cards.draft.json` this session.) Paint it last,
or skip it.*
**Prompt:** A high view of a dry stream bed winding across a cracked brown plain under a white-hot sky: on
the near bank, Maratha horsemen in saffron and cream sitting their horses in a line along the only pool of
water, their lances upright with plain saffron pennants; far across the plain, the green-and-white tents of a
camp shimmering in the heat. All figures small. Patience, heat and pressure.

---

## B · Battlefields

### B15. `panhala_night`: Panhala by Night (chapter 16)
*Basis: HISTORY [C-1673-PANHALA].*
**File:** `art/source/battlefields/panhala_night.png`, 2560 × 1440.
**Prompt:** A wide night view along the walls of Panhala on its plateau edge: on the right, the long dark
laterite rampart with round bastions and a shut gateway, two or three torches burning far apart; on the left,
the steep dark hillside falling away with rocks and scrub; across the middle, a broad shadowy strip of open
ground between the slope and the wall. A thin crescent moon, a deep blue-black sky full of stars, a faint mist
low on the slope. **Leave the middle band calm** (the dark open ground) for the cards. No close figures, no
fire beyond the torches, no flags with emblems.

### B16. `umrani`: Umrani (chapter 17, part 1)
*Basis: HISTORY [C-1673-UMRANI: west of Bijapur, spring 1673].*
**File:** `art/source/battlefields/umrani.png`, 2560 × 1440.
**Prompt:** A wide view of the dry Deccan plateau in April: on the right, a green-and-white Bijapur camp of
tents on a low rise, small in the distance, heat shimmer above it; on the left, a dry stream bed with one
shrinking pool of water under a few thorn trees, faint dust of riders beyond; across the middle, a broad flat
stretch of cracked brown earth with scattered stones. A white-hot, almost colourless sky. **Leave the middle
band calm** (the cracked plain) for the cards. No close figures, no flags with emblems.

### B17. `nesari`: Nesari (chapter 17, part 2) — **optional**
*Basis: HISTORY [C-1674-NESARI: the narrow pass at Nesari, February 1674]. The memorial scene. **No figures
at all.***
**File:** `art/source/battlefields/nesari.png`, 2560 × 1440.
**Prompt:** A narrow pass between two steep rocky hillsides at the end of a February day: a dusty track
running through it, empty; the low sun behind the hills casting the pass into soft shadow while the rims of
the rocks glow gold and saffron; a single dry tree on one slope; a few birds high in a pale amber sky; the dust
on the track still settling. Stillness, grief and honour. **Leave the middle band calm** (the empty track).
No figures, no weapons, no horses, no flags.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/sw_kondaji` | [ ] |
| 2 | `cards/sw_annaji` | [ ] |
| 3 | `cards/as_gad_panhala` | [ ] |
| 4 | `cards/as_bahlol_khan` | [ ] |
| 5 | `cards/sw_pani_band` (optional) | [ ] |
| B15 | `battlefields/panhala_night` | [ ] |
| B16 | `battlefields/umrani` | [ ] |
| B17 | `battlefields/nesari` (optional) | [ ] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `sw_kondaji`,
`sw_annaji`, `as_gad_panhala`, `as_bahlol_khan`, `sw_pani_band`, `panhala_night`, `umrani`, `nesari`.*
