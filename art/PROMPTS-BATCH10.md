# Art batch 10: prompt sheet (Phase 2, chapter 11: Purandar)

*For Pon. 4 card paintings, 1 optional fifth, and 1 battlefield. Written 29 Nov 2026 (session 16). Batch 9
(Surat) is painted and merged (PR #4). This sheet is for chapter 11, the siege of Purandar and the treaty that
followed it. Same format and rules as `art/PROMPTS-BATCH1.md`: read its "How to use this sheet", safe-area
specs and likeness rules first. Only what is new is written here.*

## The story this chapter tells (context only, not for quoting in-game)

After Surat, Aurangzeb sent Mirza Raja Jai Singh of Amber, with Diler Khan, at the head of a large army
(`C-1665-PURANDAR`). Diler Khan took Vajragad, the hill beside Purandar, and pressed Purandar itself. Its
defender, Murarbaji Deshpande, was killed in a sortie. The country around was laid waste. On 11 June 1665
Shivaji came to terms (`C-1665-TREATY`): 23 forts were given up and 12 kept. In the game the player holds
Purandar for ten turns, and whatever happens the treaty follows and 23 forts go dark on the map. (Tradition
says Diler Khan offered Murarbaji service and shot him with an arrow when he refused. The game labels that as
tradition and does not paint his death.)

## What is the same as batch 9, what is different

- **Same two main palettes**: Mughal (crimson, sandstone, ivory, gold, lapis; no green, no saffron) and
  Swarajya (basalt grey, laterite, saffron, deep teal, cream; never green).
- **New: the Rajput commander.** Jai Singh is a Kachhwaha Rajput prince serving the emperor. Use the Mughal
  palette, with a little more white and pale gold: he is the most senior figure in the batch. D-05 matters
  here: Rajputs and Afghans served the emperor, Marathas and Muslims served Shivaji. No painting suggests a
  war of one faith against another.
- **Back in the hills, early summer.** Late April to early June on the Sahyadri: hard white heat, dry gold
  grass, bare black basalt, heat-haze in the valleys, the first tall pre-monsoon clouds building in the
  west. The light is harsh and bright, the mood grave: a siege the defenders cannot win.
- **The guns.** This is the first chapter where a Mughal battery stands on a hill facing a Maratha fort.
  Guns may be shown at a distance as low dark shapes with a little white smoke. **No shot striking a person,
  no wounded, no bodies** (D-07).
- **Murarbaji's death is never painted.** His card shows him alive and leading, at the moment he goes out.
- The Gad card (`sw_gad_purandar`) is **1:1 square**, same safe area as the earlier Gads.
- **No flags or banners with emblems**: plain pennants or none (Shivaji's saffron *bhagwa* as a plain
  pennant, no symbol, is allowed on Purandar as in earlier batches).

## Format and safe-area specification

Same as batch 1, unchanged.
- Character cards: **5:7 portrait**, 1500 × 2100 minimum.
- Gad: **1:1 square**, 1536 × 1536 (minimum 1080 × 1080): main structure in the middle three-fifths, about
  8% margin, top 12% sky, bottom 15% simple.
- Battlefield: **16:9**, 2560 × 1440.
- Save to `art/source/cards/<id>.png` and `art/source/battlefields/purandar.png`, then run `npm run assets`.

## STYLE block (paste before every prompt)

> Painting in the manner of 17th-century Deccani and Mughal court miniatures: opaque watercolour and
> gouache on aged paper, fine brush outlines, richly patterned textiles, delicate gold-leaf highlights,
> subtle shading; blended with a warm "living miniature" atmosphere (soft light, depth, a little haze).
> **Early summer on the Sahyadri hills:** hard bright sunlight, dry golden grass, black basalt, heat-haze,
> tall pre-monsoon clouds far off in the west. **Palette (use the one that applies): Mughal** (Jai Singh,
> Diler Khan): imperial crimson and vermilion, sandstone buff, ivory, white, gold, a touch of lapis blue;
> never green, never saffron. **Swarajya** (Murarbaji, Purandar): basalt grey, red laterite earth, saffron,
> deep teal and cream, never green (D-21). Dignified, historically careful, painterly, no caricature, no
> gore. Paint to the edge of the picture (no deckled paper edge). **Format line (use the one that applies):**
> *Portrait 5:7: clear sky above the head, head top about a quarter of the way down, 3/4-length figure,
> lower quarter simple.* / *Square 1:1: one strong silhouette, 8% margin, sky above, simple ground below.* /
> *Landscape 16:9: calm middle band.*

## AVOID block (paste after every prompt, same as every batch)

> No text, letters, numerals, logos, watermarks, borders, frames or signatures. No flags or banners with
> emblems. No modern clothing, no film or television likeness of any real person, no statue-like or cartoon
> faces, no blood or gore, no wounded or dead, no burning buildings in the foreground, no religious symbols
> used as a banner of one faith against another, no modern objects.

## Likeness and dignity rules (D-03, D-05, D-07, D-10, CLAUDE.md)

- **Mirza Raja Jai Singh**: 17th-century Rajput and Mughal portraits of him exist. Follow that period type
  (a stately grey-bearded Rajput noble in Mughal court dress), never a film or TV face. He is the ablest
  general Shivaji ever faced: calm, patient, in full command. Not a villain.
- **Diler Khan**: no portrait is known to us. An Afghan general of the imperial army: tall, forceful,
  experienced, a soldier's face, a full dark beard. Bold, not cruel. The arrow story is tradition: **he
  carries no bow on this card**, so the painting does not quietly confirm it.
- **Murarbaji Deshpande**: no portrait is known. A Maratha fort commander in his prime, from a writer
  (Deshpande) family turned soldier: lean, resolute, a man who knows the odds. Alive, leading, unhurt.
- Shivaji does not appear in this batch (the treaty meeting is told by the map, not a painting).

---

## A · Cards

### 1. `mg_jai_singh`: Mirza Raja Jai Singh · legendary · *Of Amber*
*Basis: HISTORY [C-1665-PURANDAR, C-1665-TREATY]. The enemy hero. Deploy: damages every enemy Gad (his
siege).*
**Prompt:** A stately Rajput prince and imperial general in his later years, grey-bearded with a curled
moustache, in a white muslin jama over a pale-gold patterned under-robe, a crimson sash with a jewelled
katar, a crimson-and-gold Rajput turban with a pearl string, a pearl necklace, standing at the open front of
a large crimson-and-ivory campaign tent on a dry hillside. In one hand he holds a folded letter; the other
rests on the hilt of a sheathed sword. Behind him, small and far off across a hot valley, a black basalt
hill fort with walls along its crest and a thin drift of white gun-smoke in front of it. His face is calm and
patient, eyes on the fort: a general who wins by waiting.

### 2. `mg_diler_khan`: Diler Khan · legendary · *General*
*Basis: HISTORY [C-1665-PURANDAR]. A Vega unit.*
**Prompt:** A tall, powerfully built Afghan general of the imperial army in his forties, full dark beard,
in a crimson quilted battle coat over light mail, a steel helmet wrapped in a crimson turban cloth, a curved
sword at his hip and a round steel shield with brass bosses on his back, striding forward up a rocky slope
of dry gold grass, one arm raised to wave his men on. Behind him, below, a battery of three dark bronze
guns on a bare hilltop with a little white smoke, and across a deep gap a black basalt fort wall. Forceful,
decisive, a soldier at the front of his men. **No bow, no arrows.**

### 3. `sw_murarbaji`: Murarbaji Deshpande · epic · *Defender of Purandar*
*Basis: HISTORY [C-1665-PURANDAR]. A Vega unit that strikes out from the walls.*
**Prompt:** A lean, resolute Maratha fort commander in his thirties in a cream angarkha with a saffron
waist-sash, a maroon-red turban (never green), a straight *patta* gauntlet-sword in his right hand and a
small round shield on his left arm, stepping out through a narrow stone gateway in a black basalt fort wall,
looking back over his shoulder as if to call his men after him. Beyond the gate, a steep dry slope and, on
the next hill, the far-off low shapes of guns with white smoke. Hard summer light. His face is calm and
fierce together: a man going out because he has decided to, not because he must. Only Murarbaji is in
focus; one or two Mavle may be suggested behind him in the shadow of the gate.

### 4. `sw_gad_purandar`: Purandar · epic · Gad (Swarajya-held) · *The Twin-Hill Fort*
*Basis: HISTORY [C-1665-PURANDAR, C-1665-TREATY: the fort Jai Singh besieged; given up under the treaty].
**1:1 square.** (New id: added to `data/cards.draft.json` this session.)*
**Prompt:** A great Sahyadri hill fort seen from below on a hot early-summer day: a broad flat-topped hill of
black basalt cliffs, its crest ringed with dark stone walls and round bastions, a second line of walls on a
lower shoulder of the hill, a winding stair-path and a heavy gate in the cliff; to one side, slightly lower
and separate, a second smaller fortified hill joined to it by a saddle of rock. Dry golden grass on the
slopes, heat-haze, a single plain saffron pennant on the highest bastion, tall white pre-monsoon clouds
behind. One strong square silhouette: a fort that has never fallen, now under a siege. No people, no smoke
on this card.

### 5. `mg_siege_gunner`: Siege Gunner · common · *Jai Singh's Battery* — **optional**
*Basis: GENERIC (no chronology claim). A plain unit for the Mughal deck in this chapter; the chapter runs
without it. Paint it last, or skip it. (New id: added to `data/cards.draft.json` this session.)*
**Prompt:** A gunner of the imperial army in a crimson tunic and white turban, sleeves rolled, standing
beside a dark bronze siege gun on a wooden carriage on a bare rocky hilltop, holding a long linstock, a
pile of stone shot and a powder keg beside him. Across a deep gap behind him, the black walls of a hill fort
in the heat-haze. Steady, skilled, at his work.

---

## B · Battlefield

### B10. `purandar`: Before Purandar (chapter 11)
*Basis: HISTORY [C-1665-PURANDAR: Diler Khan took Vajragad, beside Purandar, and pressed Purandar itself].*
**File:** `art/source/battlefields/purandar.png`, 2560 × 1440.
**Prompt:** A wide early-summer view across the Sahyadri: on the right, rising high, the black basalt cliffs
and walled crest of a great hill fort with a lower line of walls on its shoulder; on the left, a lower
neighbouring hilltop with a small fortification and, at its edge, a row of dark siege guns with a little
white smoke drifting toward the big fort; between them, a broad saddle of dry golden grass and scattered
rock, empty; far below, a hazy valley with the crimson and white tents of a great camp. Tall pre-monsoon
clouds in the west, hard bright light. Grave, still, the moment before an assault. **Leave the middle band
calm** (the grassy saddle) for the cards. No figures in the foreground, no flags with emblems.

---

## Checklist (Pon ticks when the PNG is in `art/source/…`)

| # | File | Painted |
|---|---|---|
| 1 | `cards/mg_jai_singh` | [ ] |
| 2 | `cards/mg_diler_khan` | [ ] |
| 3 | `cards/sw_murarbaji` | [ ] |
| 4 | `cards/sw_gad_purandar` (square) | [ ] |
| 5 | `cards/mg_siege_gunner` (optional) | [ ] |
| B10 | `battlefields/purandar` | [ ] |

*Names to keep exactly as written (they are the card ids; a typo creates a dead entry): `mg_jai_singh`,
`mg_diler_khan`, `sw_murarbaji`, `sw_gad_purandar`, `mg_siege_gunner`, `purandar`.*

*Next: batch 11, chapter 12 Agra (`art/PROMPTS-BATCH11.md`).*
