# YUDDH: Swarajya — design

*Title decided 24 Nov 2026 (D-14). What the game is, how it plays, and why.
Updated at the end of every session. History lives in `history/`; tasks in `TASKS.md`.*

## 1. Vision

A KARDS-style tactical card game of **one life**: Shivaji Maharaj, from the boy at Shivneri to the
Chhatrapati at Raigad. Built on the YUDDH engine (`medh-eng/Yuddh`), so it plays like YUDDH from the
first day, but every chapter is a different kind of fight, because his wars were: a first fort
taken by surprise, a parley that turned into a battle, a rearguard in a mountain pass, a night
raid on his own boyhood home, a treaty that cost him 23 forts, an escape in a basket, a navy built
from nothing.

**History, not mythology** (YUDDH's rule, kept). No gods as units, no superpowers. Tradition and
ballad have their place, clearly labelled.

**Three promises to the player**
1. *It really happened like this, or we tell you where it didn't.* Every chapter ends with a
   History note: what happened, what the game changed, what is disputed, which sources say so.
2. *Forts are the story.* You can watch Swarajya grow on the map, lose 23 forts at Purandar, and
   win them back.
3. *Every chapter is a new puzzle*, not the same battle with new art.

Platforms: web first (GitHub Pages), then Google Play (Capacitor, landscape), as YUDDH.
Languages: **English and Marathi from the start** (Marathi is not a Phase-5 extra for this game),
Hindi later.

## 2. What comes from YUDDH unchanged

Engine (`src/engine/`), renderer (`src/game/`), data-in-JSON convention, test tooling, e2e
playtests, Android wrapper, duel and two-phone modes. Specifically the rules:

- Board: your **Rajya line** (up to 4), the shared **Yudhbhumi** (up to 4, one owner), your **Durg** (capital).
- **Kosha** resource, +1 a turn up to 12; units have an order cost to move or attack.
- A unit moves **or** attacks in a turn, unless it charges (cavalry classes).
- Keywords: **Vega** (acts at once), **Raksha** (guard), **Dhuan** (hidden until it strikes).
- Card types: Units, Mantras (orders), Yantras (face-down traps), Shakti (power orders).
- Promotion (Veer, Mahaveer), trample, seasons (Ritu), Dharma–Kuta meter, morale and rout,
  the Standard/Veteran AI, the History panel with HISTORY / TRADITION / INVENTED tags.
- Objectives already in the engine: `destroy`, `survive` (hold N turns), `deadline` (win within N turns).

**Engine baseline:** YUDDH commit `6f1c852` (16 Nov 2026). New rules live behind a new ruleset
`'swarajya'` that extends `'yuddh'`, so YUDDH's tests still guard the shared core.

## 3. What is new (the innovations)

Each item lists its engine cost: **S** = data only, **M** = a few dozen lines in `rules.ts` + AI value,
**L** = new system or scene.

### 3.1 Gad: forts that change hands (signature mechanic) — L
A new card type, **Gad** (fort). You play a Gad onto your Rajya line; it takes a slot, has defence
(hp) and no attack, and gives a standing benefit while it stands, e.g. Torna: +1 Kosha each turn;
Rajgad: draw 1 extra every second turn; Pratapgad: your Raksha units +1 hp; a sea fort: your ships
+1 attack.
- **Capture:** when an enemy unit on the Yudhbhumi destroys your Gad, it does not vanish: it flips
  to the attacker's side at 1/3 of its defence and its benefit now works for them. Forts change
  hands, like the real ones did.
- A Gad cannot be targeted by orders that "destroy" (only damage), so captures are fought for.
- Some chapters start with Gads already on the board (enemy forts to take).

### 3.2 Khind: the mountain pass battlefield — S/M (built, session 11)
A scenario setting `frontSize` (default 4). In a **Khind** chapter the Yudhbhumi holds only **2**
units. Few defenders can hold many attackers (Pavan Khind), or a column can be trapped in a defile
(Umberkhind). The engine's "Yudhbhumi is full" check reads `frontSize` instead of the fixed 4.
Built: `frontCap(st)` returns `frontSize` in Swarajya games (4 otherwise), so classic and YUDDH games
and the golden test are unaffected. Pavan Khind is balanced by a small Swarajya deck: the enemy AI will
not trade into Baji Prabhu, so attrition on the Durg is what can make the pass fall.

### 3.3 Ganim: strike and fade (ganimi kava) — M
New keyword **Ganim**: after this unit attacks, you may pull it back to your Rajya line at no cost
(if there is room). It cannot be counter-charged on the Yudhbhumi because it is no longer there.
Mavla infantry and light horse have it; the Mughal and Adilshahi heavy units do not. The AI must
value withdrawing (search.ts already handles extra moves).

### 3.4 Ratra: night — M
A battle condition like a season. At night: every unit **deployed by the raider** gets Dhuan until it
first strikes; ranged units deal 1 less (you cannot see the target; not stacked on Grishma's haze);
Yantras cost 1 less. Used for the Lal Mahal, Kondhana (Sinhagad) and Panhala 1673. *Built 29 Nov 2026
(session 15): `night` + `nightRaider` on the scenario (`isNight()` in `ruleset.ts`). The raider is the
side moving under cover of dark; if no raider is set, both sides' units are hidden. D-27: with both sides
hidden, the defenders' units on the Yudhbhumi could not be struck and the raid was unwinnable (6% at
Standard), so a night chapter names its raider.*

### 3.5 Bhet: the parley before the battle — L (new pre-battle scene)
A short bluffing minigame before some battles. Each side secretly picks one of three stances:
**Trust** (come as agreed), **Guard** (armour under the robe), **Strike** (hidden blade). The pair of
choices sets the opening: e.g. Guard vs Strike, the striker's general starts wounded and the
guarding side starts with an extra unit on the Yudhbhumi; Strike vs Trust, the trusting side
starts with its commander damaged. The AI's stance odds are data (`bhet` in `rules.json`).
Used at **Pratapgad** (the History note then tells you what the sources say happened), and later
for **Purandar** (Jai Singh's terms: fight on or concede) and **Umberkhind** (Rai Bagan's offer of
surrender: accept and gain loot, or fight on). A chapter may tell the three stances in its own words
(`BhetConfig.stances`, `words`, `sideText`; session 17): at Purandar the player sends an envoy, holds the walls or
sorties, and Jai Singh waits on the talks, keeps the batteries firing or storms the walls (D-29). The Bhet never claims to show what really happened
in the tent; it is a game about the fear of treachery that both men had.

### 3.6 New objectives — M
Added to the engine's `Objective` type:
- `capture`: take the listed enemy Gad(s) (Torna, Kondhana, Panhala 1673).
- `raid`: gain N "plunder" (a counter fed by special cards and by every point of damage on the enemy
  Durg) before turn T ends (Surat, Vani). Reaching N wins at once; the Durg need not fall (D-28). A
  neutral structure (`neutralStructure`, Surat's factories) sits on a side's Rajya line, belongs to no
  side, never acts or guards the Durg, and strikes back at any attacker, ranged or not.
- `escape` (built, session 21, D-33): a puzzle objective (Agra). Nobody draws: the hand dealt is the puzzle. The
  player draws no blade (cannot attack units; no fight is played, D-07) and nobody routs. The guards' `watch`
  starts at the objective's value; an order with `lull` lowers it, a unit with `watch` raises it when it arrives
  (scripted reinforcements). The escaper unit leaves by the gate (strikes the enemy Durg, past any Raksha) when the
  watch is 0 and a `decoy` unit lies on the player's Rajya line: an instant win. It loses if the escaper is seized
  or the turns run out. Guards are `static` and only ever strike the Yudhbhumi. The enemy is the ordinary AI.
- `survive` (exists): Chakan (hold the turns that stand for the 56 days), Pavan Khind (hold until
  the signal from Vishalgad, labelled TRADITION), Khanderi.

### 3.7 The Swarajya map (campaign meta) — L
The campaign screen is a painted map of the Sahyadri and the Konkan coast with every fort named in
the chronology. Winning a chapter **lights** the forts that the history says were won then. At the
Treaty of Purandar **23 forts go dark** in a short, quiet scene; in Act IV they light again. The
count of lit forts is shown, and reaching milestones unlocks chronicles and regalia (cosmetic).
**YUDDH's rule stands: progress never changes a battle's balance.**

### 3.8 The Shahir: an original narrator — S (writing) + Pon (voice)
The story is told by an invented **shahir** (ballad singer) in the style of a **powada**, the
Marathi heroic ballad that already told these stories (the Afzal Khan and Tanaji powadas are
historical). Short verse lines open and close chapters; the History panel then speaks plainly.
The shahir is a fictional character, not an imitation of any real singer.

### 3.9 Two voices in the History panel — S
YUDDH's tags (HISTORY / TRADITION / INVENTED) plus **"The other side wrote…"**: where a Persian,
Bijapuri or English record tells a different story (Pratapgad, Jaoli, Surat), the panel gives it
in one or two lines. This is both honest and interesting.

### 3.10 Ashta Pradhan set (after the coronation) — M
Eight minister cards (Peshwa, Amatya, Sachiv, Mantri, Senapati, Sumant, Nyayadhish, Panditrao;
titles checked against the source before printing). Each has a small effect; having three
different ministers on your side at once grants **Rajmandal**: +1 Kosha a turn. Unlocked in Act V.

### 3.11 Mavla classes — S
New unit subtypes for the Swarajya army: **Mavla** (hill infantry: ignores Varsha mud; Ganim),
**Hetkari** (Konkan infantry), **Barkandaz** (matchlock men, ranged), **Bargir** (state cavalry),
**Shiledar** (cavalry with own horse), **Herkari** (scouts/spies: reveal enemy hand or Yantras).
The enemy: Mughal **mansabdar** cavalry, **topkhana** (artillery: ranged, cannot move),
Adilshahi **hasham** and war elephants, Siddi galleys, English ships.

### 3.12 Scripted reinforcements — S (built, session 18)
A scenario may name a side, a turn and a list of cards (`reinforce`). At the start of that side's turn on
that turn, the units join its Rajya line as far as there is room (a full line turns the rest away), once
only, and may act at once; the renderer shows them arriving like a deploy. Swarajya rules only. First use:
Vani, where Daud Khan comes up with his guns on turn 4. **Session 20:** `reinforce` takes one wave or a list
of waves (for either side), and a wave marked `wait` keeps the units that found no room and brings them at
the start of the side's next turn (the session 20 playtest showed Salher's relief turned away by a full line).
Salher: Moropant and Suryarao Kakade on turn 3, Prataprao Gujar on turn 5, both `wait`.

### 3.13 At sea — S (built, session 24)
A scenario may set `sea`. Then only cards marked `ship` may move onto the Yudhbhumi (the open water); soldiers and
guns stay on their line, where the island's shore guns and Raksha guards still fight. A ship at sea may advance and
strike in the same turn (galleys under oar). Swarajya rules only; on land and under YUDDH nothing changes.
New deploy `buffShips` (Daulat Khan: your other ships +1 attack), and the Gad effect `shipsAtk` is now live (a
fort such as Sindhudurg: while it stands, your ships strike 1 harder). First use: chapter 20 Khanderi, where Mai Nayak
holds the island against the Company frigate and the Siddi's galliots until Daulat Khan's galbats come out on turn 4.

## 4. Factions

| Faction id | Name | Frame (art) | Identity | Passive (draft) |
|---|---|---|---|---|
| `swarajya` | Swarajya (Maratha) | Black basalt with saffron | Fast, light, many cheap units, Ganim, forts, night | **Sahyadri**: the first Mavla you deploy each turn has Vega. |
| `adilshahi` | Adil Shahi of Bijapur | Deccani green lacquer and gold | Elephants, veteran generals, siege, grenades | **Bijapur's treasury**: start with +1 Kosha. |
| `mughal` | Mughal Empire | Red sandstone and white marble inlay | Huge Durg, heavy cavalry, artillery, mines, diplomacy | **Mansab**: your Durg starts with +4 defence; your units cost +0 but your orders cost 1 more (slow to react). |
| `jaoli` | The Mores of Jaoli | Dark teak | Forest ambushers, Raksha | none (neutral frame) |
| `siddi` | Siddis of Janjira | Sea-worn timber | Galleys, island fort | none |
| `english` | English East India Co. | Ship's oak and brass | Factory guards, a frigate | none |
| `golconda` | Qutb Shahi (ally) | Indigo, ivory and gold (as painted in batch 16) | Ally cards in Act V only | n/a |

Enemy factions use YUDDH's neutral empire with their own card prefixes (as YUDDH does for Nandas,
Seleucids, Ghurids): `as_`, `mg_`, `jm_`, `sd_`, `ei_`, `gk_`. Swarajya is a full empire (`sw_`).

## 5. The campaign: "Hindavi Swarajya", five acts

Machine-readable list: `data/chapters.json` (each with `refs` to the chronology). Summary:

| # | Chapter | Date | Kind | New idea it teaches |
|---|---|---|---|---|
| 0 | The Mavlas of the Maval (tutorial) | c. 1640s | coached | basics; Jijabai's counsel |
| 1 | Torna | 1646 | `capture` a Gad | Gad cards |
| 2 | Purandar, 1648 | 1648 | defend (`survive` 10) | holding a Gad under siege; Fateh Khan |
| 3 | Jaoli | 1656 | forest assault | Raksha walls in woods |
| 4 | Pratapgad | 10 Nov 1659 | **Bhet** + battle | parley, Wagh Nakh |
| 5 | Kolhapur | 28 Dec 1659 | open field | flanking cavalry |
| 6 | Panhala and Pavan Khind | Mar–Jul 1660 | `survive` in a **Khind** | narrow pass, rearguard |
| 7 | Chakan | Jun–Aug 1660 | `survive` | siege, mines vs Gad |
| 8 | Umberkhind | early 1661 | **Khind** ambush | Ganim, ambush Yantra, Rai Bagan's Bhet |
| 9 | The Lal Mahal | 5–6 Apr 1663 | **Ratra**, `deadline` (10 turns) | night raid |
| 10 | Surat | Jan 1664 | `raid` | plunder, neutral factories |
| 11 | Purandar | Mar–Jun 1665 | `survive` + Bhet (terms) | the treaty: map loses 23 forts |
| 12 | Agra | May–Aug 1666 | `escape` puzzle | fixed-hand puzzle |
| 13 | Kondhana | 4 Feb 1670 | **Ratra**, `capture` | escalade; forts relit |
| 14 | Surat and Vani | Oct 1670 | `raid` then pursuit | carry the plunder home |
| 15 | Salher | Feb 1672 | open battle, two armies converge | reinforcements from two sides |
| 16 | Panhala by night (bonus) | 6 Mar 1673 | **Ratra**, `capture` | short challenge |
| 17 | Umrani and Nesari | 1673–74 | battle, then a memorial last charge | mercy and its cost |
| 18 | Rajyabhishek (interlude) | 6 Jun 1674 | no battle | Chhatrapati card, Ashta Pradhan |
| 19 | Dakshin Digvijaya: Tiruvadi | 1677 | field battle with Golconda allies | ally cards |
| 20 | Khanderi | Sep–Oct 1679 | naval `survive` | ships, sea fort |
| 21 | Raigad (epilogue) | Apr 1680 | no battle | the shahir's last song |

Every chapter is replayable; nothing is locked (YUDDH's rule). "NEXT" marks the next unwon chapter.

**What we do not make playable** (decision D-07): a battle against Sambhaji (1678–79); the killing
of Chandrarao More; any massacre or reprisal. These are told in History notes, plainly.

## 6. Modes

- **Campaign** (above).
- **Duel**: pass-and-play and two-phone, reused from YUDDH: Swarajya, Adilshahi, Mughal, Jaoli,
  Siddi factions; balanced the YUDDH way (`duel.json` hq/kosha/add/trim, simulated).
- **Gadkot challenges** (later): short puzzles built from real moments (take Panhala with 3 cards,
  hold Ghod Khind for 4 turns), the "Chanakya's Puzzles" idea from YUDDH's plan.

## 7. Art and sound

Pon paints everything from Claude's prompt sheets (`art/PROMPTS-*.md`), as in YUDDH.
- **Style:** Deccani and Maratha-period miniature painting (17th-century Deccan, Bijapur school,
  Maratha court portraits) blended with YUDDH's "living miniature" look. Sahyadri basalt, monsoon
  cloud, red laterite of the Konkan, the sea.
- **Shivaji's likeness:** based on the period portraits (e.g. the 1680s portrait in the British
  Library): profile, beard, turban with jewel, jama. Dignified, never comic. **No film or TV
  likenesses**, no modern statues as models.
- **Enemies drawn with the same dignity** as heroes: Afzal Khan, Shaista Khan, Jai Singh, Siddi
  Jauhar are formidable generals, not cartoons.
- **Frames:** basalt-and-saffron (Swarajya), green lacquer (Adilshahi), sandstone-and-marble (Mughal),
  teak (neutrals).
- **Battlefields:** Torna ridge, Pratapgad forest, Kolhapur plain, Ghod Khind in rain, Chakan walls,
  Umberkhind forest, Lal Mahal courtyard at night, Surat waterfront, Purandar, Agra mansion,
  Kondhana cliffs by night, Salher, Khanderi island at sea, Raigad.
- **Sound:** dhol-tasha, tutari, halgi, nagara, shehnai; the shahir's daf. Music generated by Pon
  (as YUDDH). Sound effects: cannon, matchlock, horse, rain, sea.

## 8. Writing rules (the anti-hallucination rules, short form; full rules in CLAUDE.md)

- Every card text, briefing and History note that states a fact has `refs` to `CHRONOLOGY.md`.
- No troop or casualty numbers (CONTESTED #15).
- TRADITION is always labelled in the History panel; the shahir may sing it.
- Names follow `history/PEOPLE.md` exactly.
- Disputed points follow `history/CONTESTED.md`.

## 9. Balance targets

Same method as YUDDH: AI "normal" vs "normal", 200 seeded games per chapter.
- Ordinary battles: player 45–70%.
- Chapters that history lost (Pavan Khind's pass, Chakan, Purandar): `survive` objectives tuned to
  40–60%; the History note says what really happened.
- The harness also reports a skill ladder: the player-side AI at `easy` (beginner), `normal` (standard), `search`
  (careful). Standard must sit in band; a beginner is lower by design, so the briefing offers a Foe: Easy option.
- Pratapgad (27 Nov 2026): 58.7% before the Bhet, 49% averaged over the nine Bhet outcomes (Strike v Guard 26%).
- Puzzles (Agra): solvable by the scripted solution in a test; not simulated.

## 9b. Distribution: campaign packs (PROPOSAL, D-31, awaiting Pon)
Pon asked (30 Nov 2026) for a small first download, with later campaigns downloaded as the player
finishes the earlier ones, and a video ad offered around each download.
- **Packs by Act.** The first install carries the engine, the title, the tutorial and Act I (Torna to
  Pratapgad) with its art. Finishing the last chapter of an Act offers the next Act's pack. Each pack is
  only paintings and battlefields (and later music); all chapter rules and text stay in the app, so a
  pack never changes balance and an old pack never breaks a newer app.
- **Where packs live.** The game already loads every painting by URL from `public/assets/`. The app keeps
  Act I inside the APK and fetches the other Acts' files from the same GitHub Pages site (free, already
  live), storing them on the phone (Cache Storage / Capacitor Filesystem) with a version number per pack.
  Google Play Asset Delivery is the alternative; it needs a native plugin and is more work for the same result.
- **Never stuck.** A battle whose pack is missing still plays with the drawn placeholders (the engine
  already falls back), and a failed download can be retried; an ad that fails to load never blocks a
  download.
- **Ads.** The download itself is free. While it runs (it takes a few seconds), offer an optional
  rewarded video for a small cosmetic reward (regalia, renown). Forcing a video before story content is
  allowed by Play only as an opt-in reward and tends to cost reviews; ads stay between chapters as in
  Pon's model (Medhaneeka Games: free, cosmetic purchases, ads between levels). If the game is listed for
  children, only Families-certified ad networks may be used.
- **Size today:** card paintings 12 MB, battlefields 6 MB, code 0.7 MB for 14 chapters; the full game
  might reach 35–40 MB of art, plus music. The cheapest win comes first: re-export cards at a lower WebP
  quality (each is about 180 KB at 720×1008).
- **When:** Phase 5 (release), after Gate 4, so it is built once against the final art.

## 10. Decisions log

- 23 Nov 2026: project started; built on the YUDDH engine (commit 6f1c852); new ruleset
  `'swarajya'`; chronology-first workflow; English + Marathi from the start; working title SWARAJYA.
- 23 Nov 2026: Purandare's *Raja Shivachhatrapati* is the standard reference (D-12); repo `medh-eng/Swarajya` (D-13).
- 24 Nov 2026: title **YUDDH: Swarajya** (D-14); Dadoji Kondadeo shown as Shivaji's teacher, following Purandare,
  with the dispute noted (D-15); Pon's copy of the book is the English edition, latest printing; chapter
  `ch20b_sangamner` approved (D-16). D-19/D-20 (Torna, Rajgad per Purandare), D-21 (Shivaji never in teal or green), D-22 (online research, no whole-book check). Phase 0 engine copy done (ruleset `'swarajya'`, see STATE.md).
- 27 Nov 2026: balance pass. Easy foe option (D-23). Pratapgad rebuilt with Wagh Nakh (`powerVsLegendary`: 4, or 8
  against a legendary) and Gopinath Pant; all five built battles in band (D-24).
- 28 Nov 2026: siege mechanics (Swarajya only): `durgWard` Gads shield their owner's Durg by 1 per attack; `gadWard`
  (a killedar on the Rajya line makes blows on his Gads 1 weaker); `static` siege guns stay on the Rajya line;
  `vsGad` adds damage to Gads and may bombard a Gad from the Rajya line over a Raksha guard; orders may target an
  enemy Gad. Chakan is played as a 10-turn defence; the fort's fall is told in the History note (D-25).
- 28 Nov 2026: Yantra trigger `onEnemyAdvance` (Khind Ambush: 3 damage to the unit that advances). Umberkhind has no
  Bhet; Rai Bagan's advice is the win text (D-26).
- 29 Nov 2026: Ratra built (DESIGN 3.4) with a named raider (D-27); order effect `dhuanFront` and untargeted
  `hqDamage` (Ratri Halla); deploy `disarmDraw` (Bahirji Naik: the enemy's Yantras are spent without effect,
  then draw). Chapter 9, the Lal Mahal: a 10-turn deadline (the draft's 7 was 6% at Standard).
- 29 Nov 2026: `raid` objective built (DESIGN 3.6) with neutral structures and Lut's `plunder` (D-28); chapter 10 Surat built (57.7%).
- 30 Nov 2026: chapter 11 Purandar built (51.0%; 50% over the nine Bhet outcomes). Jai Singh's Bhet in the chapter's own
  words (envoy / walls / sortie against wait / batteries / storm) on the same 3×3 table; deploy `gadDamageAll`; the treaty
  scene follows the battle won or lost (`afterword`), 23 forts dimmed, only the chronology's named forts named (D-29).
- 30 Nov 2026: chapters 13 Kondhana (night `capture`, Tanaji on the rampart at the start, Udaybhan guarding the fort;
  60.7%) and 14 Surat and Vani (`raid` with Ikhlas Khan on the field and Daud Khan's scripted arrival on turn 4; 60.7%)
  built. Deploy `rallyAll` (Suryaji), orders `surgeAll` (Rope Ladders) and `plunderFront` (the Chauth Letter); scripted
  reinforcements (DESIGN 3.12). Prataprao Gujar is not shown at Vani until a second good source names him there; Purandar
  leads to Kondhana until Agra (ch12) is built (D-30). Campaign packs proposed, awaiting Pon (D-31, §9b).
- 1 Dec 2026: chapters 15 Salher (`destroy`; the garrison holds Salher, Ikhlas Khan on the field; two relief waves that
  wait for room; 66.3%), 16 Panhala by Night (night `capture` from Bijapur, Kondaji on the wall; 11 turns; 50.0%) and
  17 Umrani (`deadline` 13; Cut Off the Water = `damageFront`; 57.3%) built, with the **Nesari memorial** as an
  afterword shown won or lost (`afterword: 'nesari'`; seven pennants over the empty pass; no battle, D-07; the six
  names and the rebuke stay TRADITION in the History note) (D-32). The Mughal Bahlol Khan of Salher is not a card.
  Card effects mapped onto existing mechanics so no new keyword was needed: Prataprao `buffLine` (was a planned
  `buffCavalry`), Kondaji Ganim + Vega (the planned night-only Vega hook dropped), Cut Off the Water `damageFront`
  (the planned attack debuff dropped), Two Armies Meet `draw` + `buffAtk`, the Siege Lines `vsGad`.
- 1 Dec 2026 (session 21): chapter 12 Agra built as the `escape` puzzle (DESIGN 3.6), between Purandar and Kondhana
  (D-33): watch 4, two scripted guards (enemy turns 3 and 5), six baskets, Hiroji (`decoy`) and Madari (Raksha) in the
  hand; monsoon, so the Raje steps out one turn and leaves the next; out on turn 5 or 6. A card may borrow another's
  painting (`src/assets/card-art-alias.json`): `sw_raje_agra` shows `sw_shivaji` until batch 18 is painted.
- 1 Dec 2026 (session 22): chapter 18 Rajyabhishek built as an interlude scene (`rajyabhishek`), shown after the Nesari
  memorial: Umrani's `afterword` may now be a **list**, played in order (`['nesari', 'rajyabhishek']`), then Umrani's
  `nextId` leads on to Tiruvadi. Chapter 19 Tiruvadi built as a **night pursuit** (`deadline` 12, Ratra, raider =
  Swarajya; Sher Khan Lodi on the Bijapur Rajya line), following Sarkar (W-SARKAR-TIRUVADI: the night of 26 June, the
  chase, his flight when the moon set; Shivaji at Tiruvadi in mid-July). 64.3% at Standard. New empire `golconda`
  (ally cards only, indigo frame); deploys `buffAllBoth` (the Chhatrapati: other units +1/+1) and `buffCavalry`
  (Hambirrao: other horsemen +1 attack, `isCavalry`); order `withdraw` (Ganimi Kava: the most wounded unit on the
  Yudhbhumi falls back). Hambirrao kept out of Tiruvadi (CONTESTED #35) (D-34).
- 1 Dec 2026 (session 24): chapter 20 **Khanderi** built as a sea battle (DESIGN 3.13: `sea`, `ship`, `buffShips`,
  `shipsAtk`; survive 9 turns; Daulat Khan's fleet arrives on turn 4), 62.3% at Standard. The frigate is named
  **The Revenge** (two sources: Sarkar W-SARKAR-KHANDERI, and Apte/W-NAVY). Chapter **20b Sangamner** built as a
  rearguard (survive 8, Sidhoji Nimbalkar holds the road against Ranmast Khan), 51.3%. Chapter **21 Raigad** built as
  an epilogue scene (`raigad`) after Sangamner: his death on 3 April 1680 (some references give 5 April, printed as a
  note), Rajaram installed, Sambhaji at Raigad in June. Until Pon paints their Durgs, Khanderi and Sangamner borrow
  paintings through `card-art-alias.json` (D-35).
