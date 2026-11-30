# Art batch 16: prompt sheet (Phase 3–4, chapter 18: Rajyabhishek; chapter 19: Dakshin Digvijaya, Tiruvadi)

*For Pon. 5 card paintings, 1 optional sixth, and 2 battlefields. Written 1 Dec 2026 (session 20). Same
format and rules as `art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area specs and likeness
rules first. Only what is new is written here. Painting ahead is fine.*

## The stories these chapters tell (context only, not for quoting in-game)

**Chapter 18, Rajyabhishek (an interlude, no battle)** (`C-1674-CORONATION`, `C-X-ASHTAPRADHAN`). On 6 June
1674 Shivaji was crowned at Raigad by Gaga Bhatt of Varanasi with Vedic rites, and took the titles
Chhatrapati and Shakakarta. The council of eight ministers (the Ashta Pradhan) was formalised, new coins were
struck and a new era proclaimed. Hambirrao Mohite had become senapati after Nesari (`C-1674-NESARI`). Jijabai
died at Pachad less than two weeks later (`C-1674-JIJABAI`): told in the epilogue, not painted.

**Chapter 19, Dakshin Digvijaya: Tiruvadi** (`C-1677-GOLCONDA`, `C-1677-GINGEE`, `C-1677-TIRUVADI`). In early
1677 Shivaji agreed terms with Abul Hasan Qutb Shah of Golconda through his ministers Madanna and Akkanna,
was received in Hyderabad, and marched south with Golconda's support (money and artillery are mentioned).
Gingee was handed over in May 1677. On 26 June 1677 the Bijapur commander Sher Khan Lodi was defeated near
Tiruvadi and put to flight. **In the game:** a field battle with Golconda as an ally (ally cards).

## What is different from batch 15

- **A royal occasion.** For the coronation cards: lamplight and morning light in a great hall of a hill fort,
  rich cloth, gold, brass, flowers, a royal parasol (*chhatra*: the word in the title). Grand but not gaudy,
  and **calm**: this is a state founded, not a victory parade.
- **Shivaji older.** He is about forty-four here: the same face as `sw_shivaji` (batch 1), a little fuller,
  a few lines at the eyes, the beard a little longer. From the period portraits only (D-10).
- **The far south in June** for chapter 19: the Tamil country around Gingee and Tiruvadi, the hot season
  turning to the first monsoon clouds; red earth, palmyra palms, granite boulder hills (Gingee's hills are
  piled granite, not Sahyadri basalt), a dusty plain.
- **A new palette, Golconda (Qutb Shahi):** deep indigo, ivory, gold and rose, with fine white muslin. Never
  saffron, never green (green stays Bijapur's). **Adilshahi** (Sher Khan Lodi's side): deep green lacquer,
  lavender-grey, gold, ivory, as in batch 15.
- **Religious rites are not shown as a scene.** The coronation is shown through the throne, the parasol, the
  court and the council, not through a priest performing a ritual. No religious symbol used as a banner.
- **Never shown:** blood, a death, a body, a captive.

## Format and safe-area specification

Same as batch 1, unchanged.
- Character and order cards: **5:7 portrait**, 1500 × 2100 minimum.
- Battlefields: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/<id>.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Maratha court miniatures: opaque watercolour and gouache
> on aged paper, fine brush outlines, richly patterned textiles, delicate gold-leaf highlights, subtle shading;
> blended with a warm "living miniature" atmosphere (soft light, depth, a little haze). **Setting line (use the
> one that applies):** *A great hall of a Sahyadri hill fort on a June morning: carved wooden pillars, brass
> lamps, rich cloth, marigold garlands, soft gold light.* / *The far south in June: red earth, palmyra palms,
> piled granite boulder hills, a hot pale sky with the first monsoon clouds.* **Palette (use the one that
> applies): Swarajya:** saffron, cream, gold, maroon, basalt grey; never green or teal (D-21). **Golconda:**
> deep indigo, ivory, gold, rose, white muslin; never saffron, never green. **Adilshahi:** deep green lacquer,
> lavender-grey, gold, ivory; never saffron. Dignified, historically careful, painterly, no caricature, no
> gore. Paint to the edge of the picture (no deckled paper edge). **Format line (use the one that applies):**
> *Portrait 5:7: clear space above the head, head top about a quarter of the way down, 3/4-length figure,
> lower quarter simple.* / *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no bodies, no injured horses, no burning buildings, no children, no religious
> symbols used as a banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-10, CLAUDE.md)

- **Chhatrapati Shivaji Maharaj**: from the period portraits made in his lifetime or soon after (the 1680s
  portrait in the British Library is the reference; if your tool takes a reference image, give it that portrait
  and your own `sw_shivaji` painting, nothing else). Never a film, TV, statue or calendar likeness. Clothes in
  saffron, cream, gold, maroon (**never teal or green**, D-21). Dignity, not deification (D-03): no halo, no
  divine light, no worshippers.
- **The Ashta Pradhan**: eight ministers, **no individual likeness** (no authentic portraits are known to us).
  Show them as a council, faces partly turned, small in the picture.
- **Hambirrao Mohite**: the new senapati; no portrait known. A strong cavalry commander in his prime.
- **Madanna and Akkanna**: Golconda's ministers; no portraits known. Two statesmen, thoughtful and assured.
- **Sher Khan Lodi**: a Bijapur commander in the south; no portrait known. Serious and capable, the same
  dignity as the Swarajya commanders. No sneer, no villain lighting.

---

## A · Cards

### 1. `sw_chhatrapati`: Chhatrapati Shivaji Maharaj · legendary · *Chhatrapati*
*Basis: HISTORY [C-1674-CORONATION: crowned at Raigad on 6 June 1674, titles Chhatrapati and Shakakarta]. (Id
already in `data/cards.draft.json`.) The picture that defines the last act: paint it with the most care.*
**Prompt:** Chhatrapati Shivaji Maharaj seated on a low royal throne with a carved and gilded back, in three-quarter
view like a court portrait: the face of the young Raje of batch 1, now in his mid-forties, dark moustache and a
trimmed beard, calm, steady, watchful eyes; a cream and gold jama with a saffron sash, a jewelled turban with a
short plume and a string of pearls, a sword laid across his knees, one hand resting on its hilt. Above him a
round royal parasol of gold cloth with a fringe (the chhatra); behind him carved wooden pillars, brass lamps and
marigold garlands, and through an arch the morning ridges of the Sahyadri. Authority, care and quiet resolve:
a king who has built a state. No halo, no rays of light.

### 2. `sw_ashta_pradhan`: The Council of Eight · epic · order · *Ashta Pradhan*
*Basis: HISTORY [C-X-ASHTAPRADHAN: eight ministers formalised at the coronation, each over a department,
advisory in function]. Order card. **No individual faces close up.** (New id: added to `data/cards.draft.json`
this session.)*
**Prompt:** A wide view into a pillared council hall in morning light: eight ministers in cream and saffron and
maroon turbans seated in two rows on white cotton mattresses facing an empty raised seat with a cushion and a
small parasol above it; scrolls, pen-cases, ledgers bound in red cloth, a brass water vessel; one minister
reading from a paper (no readable writing), others listening; through the arches, the ramparts of a hill fort.
All figures small to middle-size, faces partly turned. Order and good government.

### 3. `sw_hambirrao`: Hambirrao Mohite · epic · *Senapati*
*Basis: HISTORY [C-1674-NESARI: became senapati after Prataprao Gujar; C-X-ASHTAPRADHAN: Senapati]. (Id already
in `data/cards.draft.json`.)*
**Prompt:** A Maratha cavalry commander in his prime on a bay horse at the head of a column, turning in the saddle
to look back along the line of riders: a strong face with a thick moustache, a maroon turban with a saffron end,
a quilted cream jama under a steel mail shirt, a long lance with a plain saffron pennant held upright, a round
shield at his back. Behind him, shiledars and bargirs riding out of a fort gate onto a dry plain under a morning
sky. Strength and steadiness: the man who takes up the command.

### 4. `gk_madanna`: Madanna and Akkanna · epic · order · *Ministers of Golconda*
*Basis: HISTORY [C-1677-GOLCONDA: Shivaji agreed terms with Golconda through its ministers Madanna and Akkanna].
Ally order card. (Id already in `data/cards.draft.json`.)*
**Prompt:** Two Deccani statesmen of the Golconda court standing together in a white marble arcade with lattice
screens: one older, one a little younger, both in fine white muslin jamas over deep indigo and rose sashes, gold
embroidered caps or small turbans, one holding a sealed letter (no readable writing), the other with a hand open
in welcome; behind them, through the arches, the granite hills and domes of a Deccan city in soft afternoon light.
Shrewd, assured, courteous: an alliance being offered.

### 5. `as_sher_khan_lodi`: Sher Khan Lodi · legendary · *Bijapur's Man in the South*
*Basis: HISTORY [C-1677-TIRUVADI: the Bijapur commander defeated near Tiruvadi, 26 June 1677]. (Id already in
`data/cards.draft.json`.) He is painted unhurt and in command, before the battle.*
**Prompt:** A Bijapur commander on a black horse on a low rise of red earth, his sword drawn and pointing forward
as he orders his line to advance: a lean serious face with a grey-streaked beard, a white turban wound with
green and gold, a deep green quilted coat with gold work, a steel breastplate and arm-guards; behind him, foot
soldiers with long spears and matchlocks in green and white, palmyra palms and a granite boulder hill under a
pale hot sky with the first dark monsoon clouds building. Experience and pride.

### 6. `gk_topkhana`: Golconda Guns · rare · *Allied Artillery* — **optional**
*Basis: HISTORY [C-1677-GOLCONDA: Golconda's support included artillery]. (Id already in
`data/cards.draft.json`.) Paint it last, or skip it.*
**Prompt:** A bronze field gun on a heavy wooden carriage being hauled forward across red earth by a team of white
bullocks, Golconda gunners in white muslin and indigo sashes walking beside it with rammers and a linstock, one
pointing ahead; beside them, a Maratha horseman in saffron and cream riding along as escort; palmyra palms and
a granite hill behind, dust in the air. Two allies on one road.

---

## B · Battlefields

### B18. `raigad_darbar`: The Coronation Hall (chapter 18 interlude)
*Basis: HISTORY [C-1674-CORONATION: the coronation at Raigad]. The backdrop for the coronation scene. **No
figures.***
**File:** `art/source/battlefields/raigad_darbar.png`, 2560 × 1440.
**Prompt:** A wide, empty royal hall in a hill fort on a June morning: rows of carved wooden pillars receding on
both sides, brass lamps on stands, marigold and jasmine garlands, rich red and gold carpets; at the far end a low
gilded throne on a raised step under a round gold parasol, empty and waiting; tall arches on the left opening onto
the ramparts and the misty Sahyadri ridges in soft gold light. **Leave the middle band calm** (the open floor of
the hall). No figures, no writing, no religious images.

### B19. `tiruvadi`: Tiruvadi (chapter 19)
*Basis: HISTORY [C-1677-TIRUVADI: the battle near Tiruvadi in the Tamil country, June 1677].*
**File:** `art/source/battlefields/tiruvadi.png`, 2560 × 1440.
**Prompt:** A wide view of a dusty red plain in the far south at the end of June: on the right, a low ridge with a
Bijapur camp of green-and-white tents, small in the distance; on the left, piled granite boulder hills and a
clump of tall palmyra palms; a dry river bed with a thin line of water winding across the far side; across the
middle, a broad open stretch of red earth with scattered thorn bushes. A hot pale sky with heavy dark monsoon
clouds building in the west. **Leave the middle band calm** (the open plain) for the cards. No close figures,
no flags with emblems, no temples or religious buildings.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/sw_chhatrapati` | [ ] |
| 2 | `cards/sw_ashta_pradhan` | [ ] |
| 3 | `cards/sw_hambirrao` | [ ] |
| 4 | `cards/gk_madanna` | [ ] |
| 5 | `cards/as_sher_khan_lodi` | [ ] |
| 6 | `cards/gk_topkhana` (optional) | [ ] |
| B18 | `battlefields/raigad_darbar` | [ ] |
| B19 | `battlefields/tiruvadi` | [ ] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `sw_chhatrapati`,
`sw_ashta_pradhan`, `sw_hambirrao`, `gk_madanna`, `as_sher_khan_lodi`, `gk_topkhana`, `raigad_darbar`,
`tiruvadi`.*
