# Art batch 19: prompt sheet (the Durgs: the headquarters tiles, first eight)

*For Pon. 8 square paintings, no cards of people, no battlefields. Written 1 Dec 2026 (session 22). Same rules as
`art/PROMPTS-BATCH1.md`: read its "How to use this sheet" and likeness rules first. Only what is new is written here.
Batch 17 (Khanderi, Sangamner, Raigad) is still to paint as well; paint in any order.*

## What this batch is for

Every battle has two **Durgs**: the big tiles at the left edge of the board that hold each side's health (the 20
you see on the battle screen). **None has a painting yet.** All eighteen chapters still show a plain dark arch
there, which is the emptiest thing on the battle screen. This batch paints the eight that appear most often, or
that the newest chapter needs:

| Durg id | Whose | Used in |
|---|---|---|
| `durg_mughal_camp` | Mughal | Chakan, Umberkhind, Purandar, Surat and Vani, Salher (5 chapters) |
| `durg_bijapur_camp` | Bijapur | Pratapgad, Kolhapur, Pavan Khind, Umrani (4 chapters) |
| `durg_rajgad` | Swarajya | Torna, Jaoli |
| `durg_panhala` | Swarajya, then Bijapur | Kolhapur (yours), Panhala by Night (theirs) |
| `durg_pratapgad` | Swarajya | Pratapgad |
| `durg_purandar` | Swarajya | Purandar |
| `durg_maratha_horse` | Swarajya | Tiruvadi (chapter 19, new) |
| `durg_tiruvadi_camp` | Bijapur | Tiruvadi (chapter 19, new) |

The other nineteen Durgs come in a later batch. Until then they keep the plain arch.

## How a Durg is shown (read this before painting)

- The game cuts the painting into an **arch** (rounded top, straight sides) and darkens the **top fifth** (under the
  name) and the **bottom quarter** (under the health number). So: **one strong subject in the middle**, simple sky
  above, simple ground below. Nothing important in the top 20 % or the bottom 25 %.
- It is seen small (about the size of a playing card on a phone). Big, clear shapes; no fine detail that matters.
- **No people close up.** A Durg is a place: walls, gates, tents, a camp, a line of horsemen far off. Tiny figures
  are fine; no faces.

## The stories (context only, not for quoting in-game)

- **Rajgad** (`C-1647-RAJGAD`): the hill fort of Murumbdev near Torna, rebuilt and renamed Rajgad; Shivaji's seat of
  government until Raigad became the capital.
- **Pratapgad** (`C-1656-PRATAPGAD-BUILT`): raised in 1656 above the Jaoli valley: sheer drops north and south, the
  Mahabaleshwar range to the east, dense forest below.
- **Panhala** (`C-1660-PANHALA-SIEGE`, `C-1673-PANHALA`): the great fort above Kolhapur; Siddi Jauhar besieged it in
  1660, and Kondaji Farzand took it back by night in 1673.
- **Purandar** (`C-1665-PURANDAR`): the fort Jai Singh besieged in 1665, with its lower fort under the higher one, and
  the hill of Vajragad beside it.
- **The Mughal and Bijapur camps**: the field armies of the two sultanates, as in every chapter since Pratapgad.
- **Tiruvadi** (`C-1677-TIRUVADI`): in June 1677 Sher Khan Lodi held the fort of Tiruvadi in the Tamil country and tried
  to slip away by night; the Maratha horse gave chase.

## Format

- **Square 1:1**, 1536 × 1536 (at least 1080 × 1080), the same as the fort (Gad) cards.
- Save to `art/source/cards/<id>.png` (the same folder as the cards), then run `npm run assets`. The game finds them
  by name: nothing else to change.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Maratha court miniatures: opaque watercolour and gouache on aged
> paper, fine brush outlines, delicate gold-leaf highlights, subtle shading; blended with a warm "living miniature"
> atmosphere (soft light, depth, a little haze). **Setting line (use the one that applies):** *The Sahyadri: black
> basalt hills, steep scarps, monsoon-green or dry gold slopes.* / *An open Deccan plain: dry grass, dust, low hills.*
> / *The far south in June: red earth, palmyra palms, piled granite boulders, a pale hot sky with monsoon clouds.*
> **Palette (use the one that applies): Swarajya:** saffron, cream, basalt grey, laterite, weathered timber; never
> green or teal (D-21). **Mughal:** crimson, ivory, gold, red sandstone, a touch of lapis. **Adilshahi:** deep green
> lacquer, lavender-grey, gold, ivory. Dignified, historically careful, painterly. Paint to the edge of the picture
> (no deckled paper edge). **Format line:** *Square 1:1: one strong subject in the centre of the picture, 8 % margin,
> the top fifth plain sky, the bottom quarter plain ground.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with emblems. No
> modern clothing, no film or television likeness of any real person, no faces, no blood or gore, no bodies, no
> injured horses, no burning buildings, no children, no religious symbols used as a banner of one faith against
> another, no modern objects.

---

## The paintings

### 1. `durg_mughal_camp`: The Mughal Camp
*Basis: GENERIC (the imperial field army; used in five chapters, so no single place).*
**Prompt:** A great Mughal field camp seen from a little above, centred in the picture: a large crimson and ivory
command tent with a gilded finial at the middle, smaller red tents around it in rows, a low wall of red cloth screens
(qanats) enclosing the centre, two bronze cannon on carriages at the front, a war elephant with a red caparison
standing beside the main tent; dust and cooking smoke drifting on a pale morning sky. Plain dry ground at the bottom.
Order and power.

### 2. `durg_bijapur_camp`: The Bijapur Camp
*Basis: GENERIC (the Adilshahi field army; used in four chapters).*
**Prompt:** An Adilshahi field camp centred in the picture: a large deep-green and ivory tent with gold borders and a
domed top, smaller green-and-white tents around it, a palisade of sharpened stakes in front, a bronze gun pointing
out, horses tethered in a line; the low dry hills of the Deccan behind under a hazy afternoon sky. Plain earth at the
bottom. Strength and long experience.

### 3. `durg_rajgad`: Rajgad
*Basis: HISTORY [C-1647-RAJGAD: Murumbdev rebuilt and renamed Rajgad; the seat of government].*
**Prompt:** The hill fort of Rajgad on its high basalt mountain, centred: a long black stone rampart following the
ridge, with a higher citadel on the summit and walled spurs running out from it, a great gate with a timber door
and two round bastions in front; one plain saffron pennant on the citadel; clouds below the walls, the Sahyadri
ridges fading behind in gold morning light. The first capital: quiet strength.

### 4. `durg_pratapgad`: Pratapgad
*Basis: HISTORY [C-1656-PRATAPGAD-BUILT: built in 1656 above the Jaoli valley; sheer drops, dense forest].*
**Prompt:** The fort of Pratapgad on a forested summit, centred: two rings of black stone walls with round bastions,
the upper fort above the lower, sheer cliffs dropping away on two sides into deep green valleys; dense dark forest on
the slopes below; mist in the valleys, the long Mahabaleshwar range blue behind. A plain saffron pennant on the upper
wall. Hidden, watchful.

### 5. `durg_panhala`: Panhala
*Basis: HISTORY [C-1660-PANHALA-SIEGE, C-1673-PANHALA: the great fort above Kolhapur]. Shown in two chapters on
different sides, so: **no flag** on this one.*
**Prompt:** The broad hill fort of Panhala, centred: long laterite and basalt walls running along the edge of a wide
flat-topped plateau, a massive double gateway with arched doors in the middle, round bastions at the corners, the
scarp falling steeply below; the plain of Kolhapur far beneath, hazy, under a high sky with a few clouds. **No flags.**
Size and endurance.

### 6. `durg_purandar`: Purandar
*Basis: HISTORY [C-1665-PURANDAR: the lower fort under the higher one; the hill of Vajragad beside it].*
**Prompt:** The fort of Purandar on its tall mountain, centred: an upper fort on the summit and a lower fort (machi)
on a broad shoulder below it, both walled in black stone with round bastions; beside it, on the right, a second
smaller hill with its own walls (Vajragad); a steep path climbing to a gate; a plain saffron pennant on the upper
fort; the dry plain below in late-spring heat haze. Stern and ready for a siege.

### 7. `durg_maratha_horse`: The Maratha Horse (Tiruvadi)
*Basis: HISTORY [C-1677-TIRUVADI: on the night of 26 June 1677 the Maratha horse found out Sher Khan's plan and gave
chase]. The player's Durg in chapter 19: not a fort but the cavalry camp ready to ride.*
**Prompt:** A Maratha cavalry camp at dusk on red earth in the far south, centred: a few plain cream tents and a
larger one with a saffron awning, horses saddled and waiting in a line, lances stacked upright with plain saffron
pennants, a small campfire glowing; palmyra palms and a granite boulder hill behind, a rising moon in a deepening
blue sky with dark monsoon clouds at the edge. Tiny riders mounting in the distance, no faces. Ready to ride.

### 8. `durg_tiruvadi_camp`: Sher Khan's Camp (Tiruvadi)
*Basis: HISTORY [C-1677-TIRUVADI: Sher Khan Lodi held the fort of Tiruvadi in the Tamil country]. The enemy Durg in
chapter 19.*
**Prompt:** A small fort of the far south at night, centred: square granite and brick walls with low round towers and
a gateway, a camp of green-and-white Bijapur tents gathered against its walls, lamps glowing in the tents, horses and
two elephants half-seen by lamplight as if being readied to move; palmyra palms black against a moonlit sky with
heavy clouds. No flags with emblems. A camp about to slip away in the dark.

---

## Checklist (Pon ticks when the PNG is in `art/source/cards/`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/durg_mughal_camp` | [x] |
| 2 | `cards/durg_bijapur_camp` | [x] |
| 3 | `cards/durg_rajgad` | [x] |
| 4 | `cards/durg_pratapgad` | [x] |
| 5 | `cards/durg_panhala` | [x] |
| 6 | `cards/durg_purandar` | [x] |
| 7 | `cards/durg_maratha_horse` | [x] |
| 8 | `cards/durg_tiruvadi_camp` | [x] |

*Names to keep exactly as written (they are the ids the game looks for; a typo creates a dead entry):
`durg_mughal_camp`, `durg_bijapur_camp`, `durg_rajgad`, `durg_pratapgad`, `durg_panhala`, `durg_purandar`,
`durg_maratha_horse`, `durg_tiruvadi_camp`.*
