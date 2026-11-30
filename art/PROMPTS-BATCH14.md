# Art batch 14: prompt sheet (Phase 3, chapter 15: Salher)

*For Pon. 4 card paintings, 1 optional fifth, and 1 battlefield. Written 1 Dec 2026 (session 19). This
sheet is for chapter 15, the open-field battle at Salher in February 1672. Same format and rules as
`art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area specs and likeness rules first. Only
what is new is written here. Prataprao Gujar (batch 13) and Ikhlas Khan (batch 13) are already painted and
return in this chapter. Painting ahead is fine.*

## The story this chapter tells (context only, not for quoting in-game)

In January 1671 Moropant Pingle took the Mughal forts of Aundha, Patta and Trimbak and attacked Salher and
Mulher (`C-1672-SALHER`). From October 1671 a Mughal army under Ikhlas Khan and Bahlol Khan besieged
Salher. Shivaji sent his Peshwa, Moropant Pingle, up from the Konkan, and his Sarnaubat, Prataprao Gujar,
from Khandesh. The two armies came together and beat the Mughal field army in open battle in February
1672. Ikhlas Khan and Bahlol Khan were captured with many officers; Suryarao Kakade fell; Mulher was taken
too. It was the first great victory of the Swarajya army in open country, not from a fort or an ambush.
**In the game:** the Swarajya side holds Salher under siege; on a set turn the second army arrives (the
scripted reinforcement first used at Vani). No army sizes, ever (D-04).

## What is different from batch 13

- **Winter daylight in the far north of the Sahyadri.** February in Baglan: dry, clear, cool mornings,
  pale gold and brown grass, leafless and half-leafed trees, a clean blue sky, long shadows. Brighter and
  drier than Vani's October.
- **The fort is a giant.** Salher is a huge flat-topped basalt mountain with sheer black scarps all round
  and a wall along the top. The Mughal siege camp sits at its foot. In every picture where it appears it
  should dominate the sky.
- **Two Swarajya armies, one Mughal.** Moropant's men are mostly foot (Mavlas, archers, matchlocks) out of
  the Konkan hills; Prataprao's are cavalry out of the plains. Both in the Swarajya palette.
- **Same two palettes**: Swarajya (basalt grey, laterite, saffron, cream; never green) and Mughal (crimson,
  ivory, gold, lapis; no green, no saffron).
- **Never shown:** blood, a death, a body, a captive in chains or kneeling. Suryarao Kakade's death and the
  capture of the Mughal generals are told in the History note, not painted.
- **No flags or banners with emblems.** Plain-coloured pennants are fine.

## Format and safe-area specification

Same as batch 1, unchanged.
- Character and order cards: **5:7 portrait**, 1500 × 2100 minimum.
- Battlefield: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/salher.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Mughal court miniatures: opaque watercolour and
> gouache on aged paper, fine brush outlines, richly patterned textiles, delicate gold-leaf highlights,
> subtle shading; blended with a warm "living miniature" atmosphere (soft light, depth, a little haze).
> **February in the northern Sahyadri:** dry pale-gold grass, half-bare trees, a clean blue winter sky,
> long morning shadows, huge flat-topped basalt mountains with sheer black scarps.
> **Palette (use the one that applies): Swarajya:** basalt grey, laterite, saffron and cream; never green
> (D-21). **Mughal:** crimson and vermilion, ivory, gold, a touch of lapis, polished steel; never green,
> never saffron. Dignified, historically careful, painterly, no caricature, no gore. Paint to the edge of
> the picture (no deckled paper edge). **Format line (use the one that applies):** *Portrait 5:7: clear
> space above the head, head top about a quarter of the way down, 3/4-length figure, lower quarter simple.*
> / *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no bodies, no injured horses, no burning buildings, no children, no religious
> symbols used as a banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-10, CLAUDE.md)

- **Moropant Pingle**: the Peshwa (first minister) and a general. No authentic portrait is known to us;
  paint a Brahmin statesman-soldier in his prime: intelligent, composed, a man who plans. A cream angarkha
  and saffron turban; armour over it here, because he leads an army. No film or statue likeness (D-10).
- **Suryarao Kakade**: a Maratha commander; no portrait known. Paint him alive, leading, brave. His death is
  never shown or hinted (no halo, no falling light).
- **The Mughal siege lines** are a type, not a community.
- Shivaji does not appear in this batch.

---

## A · Cards

### 1. `sw_moropant`: Moropant Pingle · epic · *Peshwa*
*Basis: HISTORY [C-1672-SALHER: Shivaji's Peshwa, sent from the Konkan; C-X-ASHTAPRADHAN]. Deploy: draw a
card and gain 1 Kosha.*
**Prompt:** A Maratha statesman-general standing on a rocky spur at dawn, one hand resting on a sheathed
sword, the other holding a folded paper (no readable writing) as he looks out over a wide valley: a calm,
intelligent face with a short moustache, a saffron turban, a quilted cream coat under a light mail shirt and
steel arm-guards, a dark sash. Behind and below him, a column of Mavla foot with spears and matchlocks
winding up out of wooded Konkan hills; far off, the giant flat-topped mountain of Salher in pale winter
light. Thought and resolve: the man who brings the army.

### 2. `sw_suryarao_kakade`: Suryarao Kakade · rare · *Commander*
*Basis: HISTORY [C-1672-SALHER]. Vega.*
**Prompt:** A Maratha commander on foot leading a rush forward across dry golden grass, sword raised, turning
his head to call the men on behind him: a strong bearded face, a maroon turban, a padded cream jama with a
saffron sash, a round dark shield with brass bosses, light leather boots. Behind him, Mavlas with spears and
shields running forward; dust and morning sun; the dark scarps of Salher high behind. Courage and
momentum. He is unhurt in the picture.

### 3. `sw_gad_salher`: Salher · epic · gad · *Under Siege*
*Basis: HISTORY [C-1672-SALHER: the Mughals besieged Salher from October 1671]. Gad card (the fort the
Swarajya side must hold until the relief comes). **No figures close up.** (New id: added to
`data/cards.draft.json` this session.)*
**Prompt:** The giant flat-topped basalt mountain of Salher seen from its foot in early morning: sheer black
scarps rising to a long wall and bastions along the summit, a thin plume of smoke from a cooking fire on
top, a tiny saffron pennant on one bastion; around the foot of the mountain, the white and crimson tents of
a siege camp, trenches and a few small field guns pointed upward, all small in the scale of the rock. Clean
blue sky, long shadows. Defiant: the fort still stands.

### 4. `mg_salher_morcha`: The Siege Lines · common · *Morcha*
*Basis: GENERIC (Mughal siege works before a hill fort). (New id: added to `data/cards.draft.json` this
session.)*
**Prompt:** A Mughal siege battery behind a low earth-and-timber breastwork at the foot of a great dark
cliff: two crimson-coated gunners ramming a charge into a short bronze cannon, a third with a smouldering
linstock, wicker gabions filled with earth, a pile of stone shot, a striped awning against the sun; behind
them the rock wall rises out of the picture. Hard work, discipline, a long patient siege.

### 5. `sw_do_fauja`: Two Armies Meet · rare · order · *From the Konkan and from Khandesh* — **optional**
*Basis: HISTORY [C-1672-SALHER: Moropant from the Konkan and Prataprao from Khandesh converged]. Order
card. **No close faces.** (New id: added to `data/cards.draft.json` this session.) Paint it last, or skip
it.*
**Prompt:** A high view over a wide dry valley in winter morning light: from the left, a long column of foot
soldiers with spears and matchlocks coming down out of wooded hills; from the right, a body of cavalry with
saffron pennants on their lances riding in across the open plain under a cloud of pale dust; the two
columns about to join in the middle of the valley; far beyond, the flat-topped mountain of Salher with a
camp of crimson tents at its foot. All figures small. The moment the trap closes.

---

## B · Battlefield

### B14. `salher`: Before Salher (chapter 15)
*Basis: HISTORY [C-1672-SALHER: the open-field battle near Salher, Baglan, February 1672].*
**File:** `art/source/battlefields/salher.png`, 2560 × 1440.
**Prompt:** A wide view of the open valley below Salher on a clear February morning: on the right, the
enormous flat-topped basalt mountain with sheer black scarps and a wall along its summit; at its foot, a
Mughal siege camp of crimson and white tents with thin smoke rising; on the left, low wooded hills with a
faint line of riders' dust beyond them; across the middle, a broad empty plain of dry pale-gold grass with
a few half-bare trees and scattered black rocks. Clean blue sky, long shadows, cool air. **Leave the middle
band calm** (the empty plain) for the cards. No close figures, no flags with emblems, no burning.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/sw_moropant` | [ ] |
| 2 | `cards/sw_suryarao_kakade` | [ ] |
| 3 | `cards/sw_gad_salher` | [ ] |
| 4 | `cards/mg_salher_morcha` | [ ] |
| 5 | `cards/sw_do_fauja` (optional) | [ ] |
| B14 | `battlefields/salher` | [ ] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `sw_moropant`,
`sw_suryarao_kakade`, `sw_gad_salher`, `mg_salher_morcha`, `sw_do_fauja`, `salher`.*
