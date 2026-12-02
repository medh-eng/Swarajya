# Art batch 22: prompt sheet (the Durgs, part 4: Khanderi and Sangamner)

*For Pon. 3 square paintings, no cards of people, no battlefields. Written 1 Dec 2026 (session 24). Same rules as
`art/PROMPTS-BATCH19.md`, `BATCH20.md` and `BATCH21.md`. Until these are painted, the game borrows other paintings
for these three tiles (`src/assets/card-art-alias.json`); after `npm run assets`, Claude removes the three aliases.*

| Durg id | Whose | Chapter |
|---|---|---|
| `durg_khanderi` | Swarajya | 20 · Khanderi |
| `durg_company_squadron` | Company and Siddi | 20 · Khanderi |
| `durg_sangamner_road` | Swarajya | 20b · Sangamner |

## How a Durg is shown (same as batch 19)

- An **arch**; the **top fifth** and **bottom quarter** are darkened. **One strong subject in the middle**, plain sky
  above, plain ground (or plain water) below. Keep the top of walls, masts and hills below the top fifth.
- Seen small: big clear shapes. **No people close up**; tiny figures, no faces.

## The stories (context only, not for quoting in-game)

- **Khanderi** (`C-1679-KHANDERI`): from August 1679 Shivaji's men fortified the island of Khanderi off the entrance
  to Bombay harbour. Mai Nayak Bhandari held it with a few small guns against the East India Company's ships and the
  Siddi's fleet; the English and the Siddi could not dislodge them. In the sea fight Daulat Khan's fleet came out from
  the shore north of Chaul at daybreak against the small English squadron, which included the frigate Revenge.
- **Sangamner** (`C-1679-JALNA`): in November 1679, coming home from the raid on Jalna, Shivaji's army was attacked
  at Sangamner by a Mughal force under Ranmast Khan. A rearguard under Sidhoji Nimbalkar held the road for about three
  days while the army got away. It was the last battle Shivaji took part in. (Do not paint the fight or any death.)

## Format

- **Square 1:1**, 1536 × 1536 (at least 1080 × 1080).
- Save to `art/source/cards/<id>.png`, then run `npm run assets`. Nothing else to change.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Maratha court miniatures: opaque watercolour and gouache on aged
> paper, fine brush outlines, delicate gold-leaf highlights, subtle shading; blended with a warm "living miniature"
> atmosphere (soft light, depth, a little haze). **Setting line (use the one that applies):** *The Sahyadri: black
> basalt hills, steep scarps, monsoon-green or dry gold slopes.* / *An open Deccan plain: dry grass, dust, low hills.*
> / *The Konkan sea: grey-green water, a low rocky island, a pale sky with haze.* **Palette (use the one that
> applies): Swarajya:** saffron, cream, basalt grey, laterite, weathered timber; never green or teal (D-21).
> **Mughal:** crimson, ivory, gold, red sandstone, a touch of lapis. **Adilshahi:** deep green lacquer, lavender-grey,
> gold, ivory. Dignified, historically careful, painterly. Paint to the edge of the picture (no deckled paper edge).
> **Format line:** *Square 1:1: one strong subject in the centre of the picture, 8 % margin, the top fifth plain sky,
> the bottom quarter plain ground.*

## AVOID block (paste after every prompt)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with emblems. No
> modern clothing, no film or television likeness of any real person, no faces, no blood or gore, no bodies, no
> injured horses, no burning buildings, no children, no religious symbols used as a banner of one faith against
> another, no modern objects.

---

## The paintings

### 1. `durg_khanderi`: Khanderi
*Basis: HISTORY [C-1679-KHANDERI: the island off the entrance to Bombay harbour, fortified from August 1679, held by
Mai Nayak with a few small guns]. The player's Durg in chapter 20. Swarajya palette, Konkan sea setting. (Different
from the `sw_gad_khanderi` card: that one shows the walls close; this one the whole island from the sea.)*
**Prompt:** A small low rocky island seen from the sea, centred: rough new basalt walls only part-built around its
crown, raw stone and timber scaffolding, two or three small guns at the embrasures, a plain saffron pennant on a short
pole (no emblem), a few tiny figures on the walls (no faces); surf breaking white on black rocks at its foot; calm
grey-green water filling the lower quarter; a hazy pale sky, the far mainland only a faint line. Small, unfinished,
and holding.

### 2. `durg_company_squadron`: The Squadron
*Basis: HISTORY [C-1679-KHANDERI: the English Company squadron with the frigate Revenge, and the Siddi's ships, at
anchor near Khanderi]. The enemy Durg in chapter 20. Neutral palette for the Company: weathered oak, dark tar, off-white
canvas, a touch of red ochre; the Siddi's galliots low and dark beside it. Konkan sea setting.*
**Prompt:** A three-masted English frigate of the 1670s at anchor, centred, broadside on, sails furled, gunports
along its side, a high carved stern; two long low oared galliots lying beside it; small boats between them; all tiny
figures, no faces; calm grey-green water with long reflections filling the lower quarter; a pale morning sky with sea
haze. **No flags with crosses or emblems** (plain pennants only). Watchful, at anchor, waiting.

### 3. `durg_sangamner_road`: The Road Home
*Basis: HISTORY [C-1679-JALNA: the army coming home from Jalna in November 1679; the rearguard held the road at
Sangamner]. The player's Durg in chapter 20b. Swarajya palette, Deccan plain setting in early winter (dry gold grass,
cool light). Different from `durg_vani_column`: that one is a laden column in an October evening; this one is the road
held, with the army already far away.*
**Prompt:** A dusty road crossing a dry plain towards low blue hills, centred; a small knot of Maratha horsemen and
foot soldiers drawn across the road in the middle distance, facing the viewer's side, lances upright, plain saffron
pennants (no emblems), all tiny (no faces); far beyond them, on the road into the hills, a long thin line of dust
where the army is getting away; a few bare thorn trees; cool, clear winter light, long shadows. Steady, standing
their ground. No fighting, no fallen men.
