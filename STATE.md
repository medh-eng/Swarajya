# STATE — where the project stands

*Read this first in every session. It is a snapshot, rewritten (not appended) at the end of each
session. History of changes lives in `LOG.md`.*

**Last updated:** 1 Dec 2026 (session 22) · **Phase:** 0 done → **Phase 1 nearly done (steps 9 and 10 partly done, of 10)** → **Phase 2 content done** → **Phase 3 done (chapters 12–18 built)** → **Phase 4 under way (chapter 19 built; 20, 21 to do)** · **Next gate:** Gate 1 (vertical slice), then Gate 2 (Act II)

## In one paragraph
Swarajya is a KARDS-style card game of Chhatrapati Shivaji Maharaj's life and wars, built on the YUDDH engine
(ruleset `'swarajya'`). **Session 22 (1 Dec 2026):** Pon's batches 16 (coronation, Tiruvadi) and 18 (Agra Raje, navy)
reviewed in PR #11: all twelve cards and both battlefields fit their sheets (Shivaji in cream, saffron and gold; no deaths;
the council and the Golconda ministers without close likenesses). **Chapter 18 Rajyabhishek built** as an interlude scene
(`src/game/scenes/rajyabhishek.ts`) over the `raigad_darbar` hall: Hambirrao, the Chhatrapati and the Council of Eight, the
titles, council, coins and era from C-1674-CORONATION, and Jijabai's death in one closing line. It plays after the Nesari
memorial: a scenario's `afterword` may now be a list (Umrani: `['nesari', 'rajyabhishek']`), and Umrani's `nextId` leads
on to **chapter 19 Tiruvadi**, a **night pursuit** (`deadline` 12, Ratra, Sher Khan Lodi on the Bijapur Rajya line) built
from Sarkar's account (W-SARKAR-TIRUVADI, new: the night of 26 June 1677, the chase, his flight when the moon set; Shivaji
there in mid-July). New empire **`golconda`** (ally cards: Madanna and Akkanna, the Golconda Guns; indigo frame); deploys
`buffAllBoth` (the Chhatrapati) and `buffCavalry` (Hambirrao, `isCavalry`); order `withdraw` (Ganimi Kava). Balance
**64.3%**. Hambirrao is kept out of Tiruvadi (CONTESTED #35: Gujarat raid or the south?). **Art batch 19** supplies the first eight **Durg** paintings. Needs Pon: merge PR #11; play Umrani → Nesari →
coronation → Tiruvadi; review Batch 17 and paint Batches 20 and 21 (Batch 19 reviewed, session 23); **Session 23 research:** the Act I VERIFY pass is done; the 1648 Purandar fight against Fateh Khan is now HISTORY (Vaidya 1931, Sardesai), so `ch02_purandar1648` is unblocked (planned); new CONTESTED #36–#38; decide D-31; Gate 1 phone playtest.

Map order: Maval → Torna → Jaoli → Pratapgad → Kolhapur → Pavan Khind → Chakan → Umberkhind → The Lal Mahal →
Surat → Purandar (→ treaty) → Agra → Kondhana → Surat and Vani → Salher → Panhala by Night → Umrani (→ Nesari →
Rajyabhishek) → Tiruvadi. All battles in band at Standard (Torna 58.3, Jaoli 50.0, Pratapgad 58.7, Kolhapur 54.0, Pavan
Khind 57.3, Chakan 56.7, Umberkhind 56.7, Lal Mahal 55.0, Surat 57.7, Purandar 51.0 in its 40–60 lost-chapter band,
Kondhana 60.7, Surat and Vani 60.7, Salher 66.3, Panhala 50.0, Umrani 57.3, Tiruvadi 64.3). Agra is a puzzle, not
simulated (DESIGN 9).

## Start here (next session)
1. Read this file, `TASKS.md` ("Phase 2" and "Phase 3"), the last three `LOG.md` entries, then `CLAUDE.md`.
2. `npm ci`, then `npm test`, `npx tsc --noEmit`, `npm run build`: all must pass before you change anything.
3. Next Claude work: **ch20 Khanderi** once Batch 17 artwork is approved (the batch 18 navy is painted; ships need the planned
   `ship` rules, `buffShips` and the Gad `shipsAtk`). Without new art: the VERIFY research pass (TASKS.md, Research) and
   CONTESTED #35.
4. Before adding a scenario: `heroCard`, `defeatCard` and a campaign node's `face` must be ids in
   `src/data/cards.json` (not only the draft), or `cardFace()` throws when the screen opens. A card ported from the
   draft must be removed from `data/cards.draft.json` (check-refs fails on a duplicate id).
5. The real playtest is mandatory. Seed the save through `localStorage['yuddh.meta.v2'] = {done: {...ids: true}}`,
   then `window.__yuddhCampaignReveal(id)` and `window.__yuddhCampaign()` for the node's screen position (LOG.md
   sessions 16–18; script pattern in `/tmp/pt/ch.cjs` (LOG session 18) style, playwright-core + system Chrome). A full chapter
   takes 15–25 minutes under swiftshader; run it in the background.
6. Loose ends: the tutorial coach shows Chanakya's portrait (YUDDH scaffolding); the rest of Phase 1 step 9
   (YUDDH scaffolding removal; read TASKS.md first); the briefing's place line overlaps the History/Foe buttons at
   phone width. YUDDH reference clone: `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/medh-eng/yuddh`.

## What exists
| Thing | Where | State |
|---|---|---|
| Design | `docs/DESIGN.md` | v1 + decisions log to D-17 |
| Roadmap | `docs/PLAN.md` | v1 (Phase 0 done) |
| Chronology (single source of truth) | `history/CHRONOLOGY.md` | 73 entries; Purandare pp. 154-169, 207-284 recorded (Torna to the Pratapgad meeting); VERIFY items below |
| Sources | `history/SOURCES.md` | P/S/W lists; primary texts still to obtain |
| Contested points | `history/CONTESTED.md` | 34 items (#34 Surat dates and the wound; #31 Chakan dates; #32 Rai Bagan and where the Umberkhind trap closed; #33 Shaista Khan's wound and the wedding procession); #27-#29 open (Baji More's fate; elder Sambhaji and Afzal; Siddi Hilal's side in 1659) |
| People and spellings | `history/PEOPLE.md` | v1 |
| AI reports review | `history/AI-REPORTS-REVIEW.md` | ChatGPT and Gemini reports checked claim by claim |
| Purandare check list | `history/PURANDARE-CHECK.md` | Rows checked from the pages Pon sent (not a gate, D-22); no more pages needed unless a point is disputed |
| Chapters (design data) | `data/chapters.json` | 23 (1 blocked: `ch02_purandar1648`) |
| Cards (design data) | `data/cards.draft.json` | draft roster (ported cards removed; session 22 ported seven: `sw_chhatrapati`, `sw_ashta_pradhan`, `sw_hambirrao`, `gk_madanna`, `gk_topkhana`, `as_sher_khan_lodi`, `sw_ganimi_kava`), unbalanced, not loaded |
| Ref checker | `scripts/check-refs.mjs` | in `npm test`; passes (1 warning: `jm_hanmantrao` VERIFY) |
| Engine (rules, AI, search) | `src/engine/` | YUDDH baseline + `ruleset.ts` (`isYuddhRules`, `isSwarajyaRules`); **Gad card type + `capture` objective** (DESIGN 3.1, 3.6; session 8); **Bhet mechanic** (`bhet.ts`: `chooseBhetStance`, `resolveBhet`; DESIGN 3.5; session 8); **Ganim keyword** (`canFallback` + `fallback` Action, `ganimFallback` AI heuristic; DESIGN 3.3; Phase 2 step 1, session 8) |
| Renderer, scenes, UI | `src/game/` | YUDDH baseline + `scenes/swarajyaTitle.ts` (real buttons + language toggle, session 8); `scenes/bhet.ts` (parley scene, session 8); square art window for Gad; `loadBattlefield` falls back to a drawn ground; History panel supports `CONTESTED`/`otherSide`; `theme.ts`'s `hasDevanagari`/`fontFor` pick a safe font for Marathi text (session 8 step 8) |
| Localization | `src/i18n.ts` | `Lang`/`pick`/`getLang`/`setLang`/`toggleLang` (session 8 step 8); vertical-slice-only Marathi (title, chapter text, Bhet scene) — unreviewed, pending Q-05; generic battle chrome still English |
| Game data | `src/data/*.json` | YUDDH's (scaffolding, D-17) + `swarajya` list: 13 cards (9 Swarajya, 3 Adilshahi, 1 neutral — 4 of them Gads); decks + History notes for `ch00_maval`/`ch01_torna`/`ch03_jaoli`/`ch04_pratapgad`/`ch05_kolhapur`/`ch06_pavankhind`; empire `jaoli` + 3 `jm_` cards (session 10); `rules.json`'s `"bhet"` (AI odds, wound fraction) |
| Campaign code | `src/campaign/` | YUDDH's kept as scaffolding (D-17) + `mavalTutorial.ts`/`torna.ts`/`jaoli.ts`/`pratapgad.ts` (with `bhet` config)/`kolhapur.ts`/`pavankhind.ts` and `SWARAJYA`/`SWARAJYA_CAMPAIGN` (kept out of the global `CAMPAIGNS` array — see LOG.md session 8); `missions.ts` must stay (golden test) |
| Main / wiring | `src/main.ts` | title → campaign (Swarajya-only pool) → [Bhet scene when `sc.bhet` is set] → battle → next chapter, fully wired (session 8; was a placeholder) |
| Tests | `tests/` | golden, rules, morale, search, duel, net, standing, rewards, seleucid, duelBalance, `swarajya.test.ts`, `gad.test.ts`, `scenarios.test.ts`, `bhet.test.ts`, `ganim.test.ts`, `khind.test.ts`, `survive-attrition.test.ts`, `balance.harness.test.ts` (BALANCE=1); `tests/e2e/swarajyaPlaytest.cjs` for the mandatory real playtest |
| Deploy | `.github/workflows/deploy.yml` | test + build + publish to `gh-pages` on every push to main; live at https://medh-eng.github.io/Swarajya/ (was 7 commits stale — pushed and confirmed live, session 8) |
| Art prompts | `art/PROMPTS-BATCH1.md` through `BATCH21.md` (20 and 21 the last nineteen Durgs: session 23; 16 coronation + Tiruvadi, 17 Khanderi, Sangamner, Raigad: session 20; 18 Agra Raje + navy: session 21; 19 the first eight Durgs: session 22) | Batches 1–16 and 18 painted (14–16 and 18 reviewed, in PR #11). Batch 19 painted and reviewed (session 23). Batches 20 and 21 painted and registered, awaiting review. Batch 17 awaits painting |
| Art prompts | `art/PROMPTS-BATCH1.md` through `BATCH21.md` (20 and 21 the last nineteen Durgs: session 23; 16 coronation + Tiruvadi, 17 Khanderi, Sangamner, Raigad: session 20; 18 Agra Raje + navy: session 21; 19 the first eight Durgs: session 22) | Batches 1–16 and 18 painted (14–16 and 18 reviewed, in PR #11). Batch 19 painted and reviewed (session 23). Batch 17 has seven cards and three landscapes ready for review. Batches 20 and 21 await painting |
| Art (painted) | `art/source/cards/`, `art/source/battlefields/` | Batch 1 complete: 20 of 20 cards, 3 of 3 battlefields (`torna`, `pratapgad`, `maval` — Pon painted `maval` 25 Nov 2026, same session) |
| Sound | — | none yet (icons and favicon drawn in code) |

## Engine baseline and how the ruleset works
YUDDH `medh-eng/Yuddh` commit `6f1c852ee493ef03d104efd5535c1ed81bc737ae` (file `ENGINE_BASELINE`).
- `Ruleset = 'classic' | 'yuddh' | 'swarajya'`. Every YUDDH rule is gated with `isYuddhRules(st.rules)`
  (true for 'yuddh' and 'swarajya'); a Swarajya-only rule must use `isSwarajyaRules(st.rules)`.
  Never write `st.rules === 'yuddh'` again (it would switch the rule off for Swarajya).
- `tests/swarajya.test.ts` proves a 'swarajya' game plays exactly like the same 'yuddh' game. When a
  Swarajya mechanic lands, keep that test for games that do not use the mechanic.
- Useful facts: objectives `survive`, `deadline` and (since session 8) `capture` exist (`Objective` in
  `types.ts`, checked in `rules.ts` at turn start, plus `capture` the instant it's achieved via
  `checkCapture`); the Yudhbhumi size comes from `frontCap(st)` (`ruleset.ts`): `frontSize` in a Swarajya
  Khind chapter, otherwise 4 — never compare against a bare 4 again; Dhuan (hidden until it strikes) is the basis for Ratra.
- Without art, `hasArt()` is false for every card, so cards draw their placeholder frame. Battle
  backgrounds (`loadBattlefield`) still expect files in `public/assets/battlefields/`; Phase 1 needs a
  fallback or Pon's first painting before a battle scene can open.
- **Gad (session 8, DESIGN 3.1):** `type: 'gad'` in `types.ts`, `isGadCard()` in `rules.ts`/exported
  from `src/engine`. A Gad lives only ever in `support` (the Rajya line); `canMove`/`canAttack` refuse
  it by type, not by `canAct` (which `startTurn` also always keeps `false` for it). It is never routed
  and never exposed to a deploy trap. Capture (beaten to 0 hp) is `captureGad()`, called from the combat
  path in `applyActionCore` and from `damageUnit` (which now takes an optional `attacker` — every order
  that can hit a unit threads it through, so a future "deal N damage to an enemy Gad" card captures
  correctly too). `GadEffect` (`CardDef.gad`) holds the standing benefit; `kosha1`/`drawEvery2` fire in
  `startTurn`, `rakshaHp` at unit creation (`makeUnit`) and on capture (added/removed from the relevant
  side's Raksha units); `durgWard`/`shipsAtk` are typed but not yet wired (no Phase 1 chapter needs them).
- **Bhet (session 8, DESIGN 3.5):** `src/engine/bhet.ts`, pure. `chooseBhetStance(rng, odds)` is the AI
  value (weighted pick, default-even odds in `RULES.bhet.aiOdds`); `resolveBhet(player, enemy)` is the
  full 3×3 Trust/Guard/Strike payoff table — symmetric by design (DESIGN 3.5: "a game about the fear of
  treachery that both men had"), never asserting which side actually struck first. The wound/reinforce
  effect is generic, not Bhet-only: `Preset.playerWoundFrac`/`enemyWoundFrac` (`types.ts`), applied by
  `newGame()`'s `woundSide()` helper, which damages a side's preset front unit or, if it has none, that
  side's own Durg/HQ. `Scenario.bhet` (`src/campaign/scenario.ts`) carries a chapter's intro text and
  optional AI-odds override; `src/game/scenes/bhet.ts` is shown before battle whenever it's set, called
  from `main.ts`'s `enterBattle`. No glossary icon — explained by the scene's own text, same as `capture`.
- **Ganim (Phase 2 step 1, DESIGN 3.3):** `canFallback()` + a `fallback` Action (`rules.ts`/`types.ts`) —
  after a unit with the new `'ganim'` keyword attacks, its owner may move it from the Yudhbhumi back to
  the Rajya line at no Kosha cost, if there's room; Swarajya rules only. `front.owner` resets to `null`
  if that empties the front, same as `destroyUnit` does. AI value at both levels: the search AI's
  `legalActions` (`search.ts`) just offers it as another action for the beam search to judge; the
  heuristic AI's `ganimFallback()` (`ai.ts`, called after every combat phase) folds a Ganim unit back
  automatically unless it's the lone defender facing a massed enemy (2+ units in the enemy's support),
  in which case it holds the ground instead. Glossary entry + a drawn `ganim` icon (unlike Bhet/`capture`,
  this is a card keyword). Cards: `sw_shivaji`, `sw_mavla`, `sw_havaldar`, `sw_shiledar` — none in a
  vertical-slice deck yet, so no visible gameplay change until a Phase 2 chapter uses them.
- **Khind (Phase 2 step 2, session 11, DESIGN 3.2):** `Scenario` → `newGame({ frontSize })`, stored on
  `GameState` only under Swarajya rules. `frontCap`/`isKhind` gate `canMove` ("The pass is full"), ferry
  room, preset fronts, the AI's two advance limits and `search.ts`'s front value (weighted 4/frontCap).
- **Siege (session 13, Phase 2 step 3):** `durgWardOf` (each `durgWard` Gad its owner holds takes 1 off every
  attack on that owner's Durg; it flips with the fort on capture); `gadWardOf` (non-Gad cards with `gadWard` on
  the Rajya line take that much off each blow on their owner's Gads, in `damageUnit` and `strikeDamage`);
  `static` (`canMove` refuses); `vsGad` adds damage against a Gad and lets the attacker bombard a Gad from the
  Rajya line, ignoring the Raksha guard (`canAttack`); order `target: 'enemyGad'` (`canPlay`, `playableCards`,
  `legalActions`). AI: `attackScore` uses `strikeDamage` against Gads; `gadPlayScore` values durgWard Gads.
  All Swarajya-only; `tests/siege.test.ts`.
- **Ratra (session 15, DESIGN 3.4, D-27):** `night` and `nightRaider` on `NewGameOptions`/`GameState` (Swarajya
  only; `isNight()` in `ruleset.ts`). A unit played by the raider (or by either side if no raider is set) gets
  `dhuan` in the `play` action; `strikeDamage` takes 1 off ranged units unless Grishma already did; `koshaCost`
  takes 1 off Yantras. Order fields `dhuanFront` (your front units regain Dhuan) and an untargeted `hqDamage`
  (hits the enemy Durg directly, Swarajya only). Deploy `disarmDraw` (Bahirji). AI: `orderValue` for
  `sw_ratri_halla`, `unitPlayScore` bonus for `disarmDraw` per enemy Yantra. Glossary: RATRA, DHUAN (now also
  for unit keywords), SCOUT; a `dhuan` icon. `tests/ratra.test.ts`.
- **Raid (session 16, DESIGN 3.6, D-28):** `Objective` `{ type: 'raid', plunder, turns }`, `GameState.plunder`,
  `WinReason` 'raid'. `addPlunder()` (exported; Swarajya only): `damageHQ` adds every point dealt to player 1's
  Durg, an order's `plunder` field adds its value (player 0 only); reaching the target wins at once; the
  turn-start clock loses the raid after `turns`. `objectiveStatus` reports it. Card field `neutralStructure`:
  `canAttack` refuses it as attacker, `hasGuard` ignores it, it strikes back at any attacker (ranged too);
  give it `static` too. AI: `attackScore` -5 on a neutral target and a raid bonus on Durg blows; `orderValue`
  for `plunder` orders; `evaluate` skips neutral units and counts plunder (×2, for player 0). UI: a
  "PLUNDER n / N · TURN t / T" tag above the season chip, a RAID line in the briefing, glossary NEUTRAL,
  STAYS BEHIND THE WALLS (static without vsGad), PLUNDER. `tests/raid.test.ts` (12).
- **Ambush (session 14):** Yantra trigger `onEnemyAdvance` (`types.ts`): in the `move` action, under Swarajya
  rules, an enemy Khind Ambush springs and deals its `power` to the unit that just advanced (`damageUnit`, then
  `checkDeath`). AI: `orderValue` sets it while the enemy has units to send. `tests/ambush.test.ts`.
- **Clock objectives:** `startTurn` returns before the survive/deadline/capture clock if attrition already
  ended the game that turn (Swarajya/YUDDH only; classic keeps its order for the golden traces).
- **Marathi (Phase 1 step 8, session 8):** `src/i18n.ts` is a from-scratch `pick(en, mr)` overlay system
  (no DOM i18n library applies to a Pixi-rendered game) — `Scenario`/`Campaign` carry an optional `mr`
  field and `localizeScenario`/`localizeCampaign` apply it once at the top of `main.ts`, so `battle.ts`
  and `bhet.ts` never need to know a language exists; they just read `sc.title` etc. as always. Scope is
  deliberately narrow: only the vertical slice's own authored text (title, chapter briefing/objective/
  labels, Bhet scene) — not YUDDH's generic battle chrome, which PLAN.md puts in a separate, later,
  Pon-reviewed "Full Marathi pass" (Q-05). `enemyName` is excluded from the overlay on purpose: `battle.ts`
  splices it into two untranslated English sentences, so translating the noun alone would look broken.
  Every Marathi string carries an inline "unreviewed" comment. Font gap: `FONT_TITLE`/`FONT_STORY`/
  `FONT_BODY` have no Devanagari glyphs, so `theme.ts`'s `hasDevanagari`/`fontFor` pick `FONT_DEVA`
  instead wherever a string might be Marathi (applied in `button.ts`, `swarajyaTitle.ts`, `campaign.ts`,
  `bhet.ts`, `battle.ts`'s briefing/pause screens, `historyPanel.ts`).

## Decisions locked
| ID | Decision | Date |
|---|---|---|
| D-01 | Built on the YUDDH engine at the commit above; new ruleset `'swarajya'` extends `'yuddh'`; YUDDH's golden test kept. | 23 Nov 2026 |
| D-02 | Chronology first: no historical claim in the game without a `CHRONOLOGY.md` ID; `check-refs` runs in `npm test`. | 23 Nov 2026 |
| D-03 | History, not mythology: no divine units or powers. Tradition is labelled. | 23 Nov 2026 |
| D-04 | No troop or casualty numbers anywhere (CONTESTED #15). | 23 Nov 2026 |
| D-05 | Show who really fought on each side (Muslim officers in Shivaji's service; Marathas and Rajputs among his enemies). Dignity for every historical figure. No slurs, no communal framing. | 23 Nov 2026 |
| D-06 | Disputed points follow `CONTESTED.md`. | 23 Nov 2026 |
| D-07 | Not playable: a battle against Sambhaji; executions, massacres, reprisals. These are told in History notes. | 23 Nov 2026 |
| D-08 | Progress (forts on the map, ranks) never changes a battle's balance. | 23 Nov 2026 |
| D-09 | English and Marathi from the start. | 23 Nov 2026 |
| D-10 | Shivaji's likeness from period portraits; no film or TV likeness. | 23 Nov 2026 |
| D-11 | Every chapter replayable; nothing locked. | 23 Nov 2026 |
| D-13 | **Repo: `medh-eng/Swarajya`** (created by Pon). All planning files live there from now on; the zip is retired. | 23 Nov 2026 |
| D-12 | **Standard reference: Babasaheb Purandare, *Raja Shivachhatrapati*.** Every chronology entry is checked against it (`history/PURANDARE-CHECK.md`); where it differs from the period sources, both go into CONTESTED.md and Pon decides. | 23 Nov 2026 |
| D-14 | **Title: YUDDH: Swarajya.** | 24 Nov 2026 |
| D-15 | **Dadoji Kondadeo is shown as Shivaji's teacher**, following Purandare; the History panel notes that historians dispute it (CONTESTED #6). Samarth Ramdas does not appear. | 24 Nov 2026 |
| D-16 | Chapter `ch20b_sangamner` (Shivaji's last battle, 1679) is in the campaign. Pon's copy of the standard reference: *Raja Shivachhatrapati*, English edition, latest printing. | 24 Nov 2026 |
| D-18 | **S-PURANDARE edition recorded:** Vol. I, English, Edition 2 (April 2022), trans. Dr. Hema Hirlekar. The book's sketches are never used as art references; its wording is never quoted. | 24 Nov 2026 |
| D-19 | **Torna as in Purandare:** an unguarded fort taken without a fight. Chapter 1 becomes a race to take, hold and fortify it; no enemy hero (CONTESTED #25). | 24 Nov 2026 |
| D-20 | **Rajgad named at once** (Purandare), no year printed for the renaming (CONTESTED #21). | 24 Nov 2026 |
| D-21 | **Shivaji's clothes are never teal or green** (green is Bijapur's colour): saffron, yellow, cream, orange, red or maroon. Pon chose the yellow jama. | 24 Nov 2026 |
| D-22 | **Research workflow:** Claude researches online (period sources, scholarship, reputable references; two independent sources per fact) and does not wait for the whole book. Pon is not asked to photograph Purandare; specific pages only for a specific disputed or single-source point. Purandare stays the standard where Pon supplied pages. `PURANDARE-CHECK.md` is no longer a gate. | 24 Nov 2026 |
| D-23 | **Easy foe option.** The briefing's Foe button cycles Easy / Standard / Veteran (`src/campaign/difficulty.ts`). The balance band (45–70%) stays an AI-vs-AI measure at Standard; Easy exists because a beginner wins far less than the harness says. | 27 Nov 2026 |
| D-24 | **Pratapgad fix:** a new Ganim deck plus Wagh Nakh (`powerVsLegendary`) and Gopinath Pant, rather than delaying Afzal or weakening his buff. Netaji Palkar and Moropant Pingle not added there (single-source). | 27 Nov 2026 |
| D-25 | **Chakan as a defence:** you hold the fort for 10 turns as Firangoji; winning means holding the turns, and the History note and epilogue say the fort fell. The Mughal deck gets siege guns and the Surang mine; Rajput officers are shown but not named on cards (their names are single-source, VERIFY). | 28 Nov 2026 |
| D-27 | **Ratra names its raider:** in a night chapter only the raider's deployed units get Dhuan (both sides if no raider is set). With both sides hidden, defenders on the Yudhbhumi could not be struck and the Lal Mahal was unwinnable (6%). The Lal Mahal gets 10 turns, not the draft's 7. | 29 Nov 2026 |
| D-28 | **Raid wins at once:** reaching the plunder target ends the game in the raider's favour; there is no "then survive to turn T" phase (that would reward turtling). Losing = the turns run out. Every point of damage on the enemy Durg is plunder. Surat: plunder 14 in 10 turns (12 gave 68%). | 29 Nov 2026 |
| D-29 | **Purandar's Bhet is Jai Singh's terms, in its own words:** send an envoy / hold the walls / sortie, against wait on the talks / keep the batteries firing / storm the walls, on the unchanged 3×3 table (storming during talks is what Sarkar reports on 11 June). The treaty screen follows the battle whether it is won or lost; it names only the forts the chronology names and shows no money (CONTESTED #19). | 30 Nov 2026 |
| D-30 | **Kondhana and Vani (session 18):** Tanaji starts on the Yudhbhumi (with him in the deck, Udaybhan's Raksha wall made it 1–15%); Vani's Prataprao stays out until a second good source; Ikhlas Khan opens on the field and Daud Khan arrives on turn 4 by script; Purandar leads to Kondhana until Agra exists. | 30 Nov 2026 |
| D-33 | **Agra as a puzzle of the watch (session 21):** the escape is won by wearing down the guards' searching with the baskets (the sources' feigned illness and baskets), not by moving a token across the board; no fight is played and nobody is shown killed (guards "seize"). Hiroji (`decoy`) and Madari (Raksha) are TRADITION cards and the History note says so. Two solutions, proved in a test; not balance-simulated. | 1 Dec 2026 |
| D-26 | **Umberkhind without the Bhet:** the draft's Rai Bagan Bhet is not built. Her advice to ask for terms comes at the end, so it is the win text and the History note. The column starts in a Khind of 2 and the player's Khind Ambush strikes each unit that advances. | 28 Nov 2026 |
| D-17 | Phase 0 keeps YUDDH's content code (`src/campaign/*`, YUDDH cards and duel factions in `src/data/*.json`) as **scaffolding** so the battle screen, duel and tests keep compiling. It is not reachable from the game (the title is a placeholder). Phase 1 replaces it piece by piece with Swarajya content and deletes what is left. YUDDH's art is not copied (`src/assets/card-art.json` is empty, so cards draw their placeholder frame). | 24 Nov 2026 |


## Open decisions (Pon)
| ID | Question | Options | Recommendation |
|---|---|---|---|
| Q-03 | Narrator voice | Text only · Pon records the shahir · generated voice | Text first; voice at Phase 5 |
| Q-04 | Vertical slice chapters | Tutorial + Torna + Pratapgad (plan) · or Pavan Khind instead of Torna | Plan as written |
| Q-05 | Who reviews the Marathi | — | Someone Pon trusts, before Gate 1 |
| Q-07 | **Baji More's fate** (#27); **elder Sambhaji and Afzal** (#28); **Siddi Hilal on which side in 1659** (#29: now seen twice on Afzal's side, pp. 257 and 284) | Purandare vs earlier retellings | Follow Purandare; History notes say "Purandare tells it so" and print no year for #28 |
| Q-06 | Swarajya passive | Sahyadri (first Mavla has Vega) · Gadkot (forts heal the Durg) | Sahyadri, test in Phase 1 |
| Q-09 | **Campaign packs (D-31, DESIGN §9b):** small first install, later Acts downloaded on finishing the previous one | Packs by Act from GitHub Pages · Play Asset Delivery · one full download | Packs by Act from Pages; download free, optional rewarded video while it runs; build in Phase 5 |
(Q-01 and Q-02 resolved: D-14, D-13; the old Q-07 and Q-08 became D-15 and D-16.)

## Known gaps (VERIFY before use)
- C-1648-SHAHAJI: the Fateh Khan battle at Purandar (blocks `ch02_purandar1648`).
- C-1647-EXPANSION: order and dates of individual forts.
- C-1670-RECAPTURE: which forts, when.
- C-1677-VENKOJI (battle).
- C-1672-JAWHAR: months.
- C-1674-CORONATION: Henry Oxenden's attendance (check Factory Records).
- CONTESTED #27, #28 (Baji More's fate; Afzal and the elder Sambhaji). Dates in C-1656-SUPA, C-1657-KONDHANA-RETAKEN, C-1657-NORTH-KONKAN are single-source (Purandare).
- Card `jm_hanmantrao` (only one secondary source).
- "Bahlol Khan" at Salher (Mughal) vs the Bijapuri Bahlol Khan: assumed two people.

## Next three things
1. Pon: merge PR #11 (art batches 14–16 and 18, chapters 12 and 15–19, prompt sheets 16–19); play Umrani → Nesari →
   the coronation → Tiruvadi from the campaign map; answer Q-09 (campaign packs and ads).
2. Pon: review batches 20 and 21 (Durgs) and paint batch 17 (Khanderi, Sangamner, Raigad); then Claude builds ch20 Khanderi
2. Pon: paint batches 20 and 21 (Durgs) and review batch 17 (Khanderi, Sangamner, Raigad); then Claude builds ch20 Khanderi
   and ch21 Raigad.
3. Claude: the VERIFY research pass (Prataprao at Vani; Suryaji and the Kalyan gate; Purandar 1648; CONTESTED #27-#29,
   #35; a second source for Hiroji in the bed; Sher Khan's surrender date).
