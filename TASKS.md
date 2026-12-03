# TASKS

*What is next, in order. Updated at the end of every session. Done items move to PROGRESS.md.*

## For Pon (now)
- [ ] Review the five Batch 10 Purandar cards and the battlefield against `art/PROMPTS-BATCH10.md`.
- [x] GitHub Pages switched on (Pon, 24 Nov 2026): open https://medh-eng.github.io/Swarajya/ on your phone, sideways, to look.
- [x] Purandare pages for the vertical slice (Torna to the Pratapgad meeting) sent and recorded. **No more pages needed** (D-22).
- [ ] Read `history/CONTESTED.md` and `docs/DESIGN.md` §5 (chapter list) and §3 (new mechanics).
- [ ] Find a Marathi reader to review strings before Gate 1 (Q-05).
- [x] `art/PROMPTS-BATCH1.md` fully painted (20 of 20 cards, 3 of 3 battlefields; confirmed 25 Nov 2026).
- [x] `art/PROMPTS-BATCH2.md` fully painted (3 of 3 cards — `jm_chandrarao`, `jm_hanmantrao`,
      `jm_jaoli_foot` — and the `jaoli` battlefield; registered via `npm run assets` 25 Nov 2026 session 8
      (cont.), 23 card paintings now in `src/assets/card-art.json`). `jm_hanmantrao` is still VERIFY (see
      the open research item below) but is painted and ready if the research confirms him.
- [x] `art/PROMPTS-BATCH3.md` **fully painted and registered** (4 of 4: `as_rustam_zaman`, `as_fazl_khan`,
      `sw_siddi_hilal` (27 Nov 2026, session 12), the `kolhapur` battlefield). `art/PROMPTS-BATCH5.md` (the
      one-card reprint of the Siddi Hilal prompt) is done too. Pon also painted `sw_bajiprabhu` a batch
      early. 31 card paintings in `card-art.json`.
- [x] `art/PROMPTS-BATCH4.md` **fully painted and registered 26 Nov 2026, session 10** (all 4 cards +
      `ghod_khind`; 30 card paintings now in `card-art.json`). Written 26 Nov 2026, session 9 — the rest of chapter 6 (Panhala
      and the Pass / Pavan Khind): `as_siddi_jauhar`, `as_siddi_masud`, `sw_shiva_kashid` (TRADITION),
      `as_angrezi_gola` (order card) + the `ghod_khind` battlefield. `sw_bajiprabhu` (the hero) is already
      painted, not repeated on this sheet.
- [x] **`art/PROMPTS-BATCH6.md` (all eight painted, merged 28 Nov from PR #1): chapter 7, Fifty-six Days at Chakan.**
      6 cards + 1 optional + the `chakan` battlefield, the first Mughal art: `sw_firangoji`,
      `sw_gad_chakan` (square), `mg_shaista_khan`, `mg_rajput_officer`, `mg_surang`, `mg_topkhana`,
      optional `mg_mansabdar_sawar`. Chakan is a flat ground fort with a moat (not a hill fort).
- [x] **`art/PROMPTS-BATCH7.md` (all five painted, merged 28 Nov from PR #2): chapter 8, Umberkhind.**
- [ ] **Review the five Lal Mahal paintings from `art/PROMPTS-BATCH8.md`.** 3 cards + 1
      optional + the `lalmahal` battlefield: `sw_ratri_halla` (order, no figures), `mg_gad_lalmahal` (square),
      `sw_bahirji`, optional `mg_ahadi`. The first night chapter; nothing of the killings is shown.
- [ ] **Pon: please play Umberkhind** (Campaign -> after Chakan). The Mughal column is already in the pass;
      set a Khind Ambush before they send more.
- [ ] **Pon: please play Chakan** (Campaign -> after Pavan Khind). Hold the fort for 10 turns; the walls are
      meant to come under real pressure. Try **Foe: Easy** if it is too hard.
- [ ] **Pon: please play Pratapgad again** (Campaign -> Pratapgad). It was a wall (0.7%); it is now 59% before
      the Bhet and 49% averaged over the nine Bhet outcomes. Try the new **Foe: Easy** button on the briefing
      if it still feels hard, and tell me which chapters still feel too hard.
- [x] Torna and Rajgad as per the book (D-19, D-20), 24 Nov 2026.
- [x] Claude: online research pass on the **Act I** VERIFY items (D-22), session 23: see "Session 23 research" below. Acts II–IV VERIFY items still to do.
- [x] Rewrite `ch01_torna` objective as a take-hold-fortify race now that the Gad mechanic and `capture` objective exist (25 Nov 2026, Phase 1 step 5).
- [x] Name: YUDDH: Swarajya (D-14). Dadoji as teacher (D-15). English edition; Sangamner kept (D-16).
- [x] Repo `medh-eng/Swarajya` created; Gemini report re-sent and reviewed.

## For Claude: Phase 2 · Act I and II (next; the vertical slice is not yet Gate-1-approved — see Phase 1
## step 10 below, which still needs Pon's own playtest. Phase 2 content work can proceed alongside it.)
Read `docs/PLAN.md`'s Phase 2 section, `docs/DESIGN.md` §3 (new mechanics: Khind, Ganim, Ratra) and §5
(chapters 3, 5-11) first. Same rule as Phase 1: every mechanic ships with engine code behind
`isSwarajyaRules`, an AI value, a rules test, a glossary entry; then `npm test`, `npx tsc --noEmit`,
`npm run build`, a real playtest, and the end-of-session documentation cycle, before the next mechanic.
1. [x] **Ganim** (DESIGN 3.3, "strike and fade") — first increment (25 Nov 2026, session 8).
       `src/engine/rules.ts`'s `canFallback()` + a new `fallback` Action: after a Ganim unit attacks, its
       owner may move it from the Yudhbhumi back to the Rajya line at no Kosha cost (Swarajya rules only;
       front resets to unheld if that was the last unit there). AI value: `search.ts`'s `legalActions`
       offers `fallback` to the beam search like any other action (no new scoring needed — the search
       already judges the position it reaches); the heuristic AI (`ai.ts`'s new `ganimFallback()`, called
       at the end of `aiCombatPhase`/`hardCombatPhase`) always folds a Ganim unit back after it attacks,
       except when it is the lone defender of the Yudhbhumi and the enemy has massed a second wave (2+
       units in support) — then it holds the ground a turn longer. Glossary entry + a new `ganim` icon
       (`src/game/ui/glossary.ts`, `src/game/ui/inspect.ts`). Unlocked `sw_shivaji` (Shivaji's own
       playable card, legendary, 7-cost, buffAll on deploy), `sw_mavla`, `sw_havaldar`, `sw_shiledar` —
       ported from `data/cards.draft.json` to `src/data/cards.json`'s `swarajya` list. `tests/ganim.test.ts`
       (10 cases, incl. both AI-value branches). None of the four cards are in a vertical-slice deck yet
       (no Phase 2 chapter built), so this ships with no visible gameplay change — a build/test/playtest
       regression check only, confirming `ganimFallback()` no-ops harmlessly for every existing scenario.
2. [x] **Khind (`frontSize`) built 26 Nov 2026, session 11.** `frontCap(st)`/`isKhind(st)` in `ruleset.ts`
       (Swarajya rules only; classic/YUDDH always 4); used by `canMove`, ferry room, preset fronts, both AI
       advance limits and the search's front-holding value. Glossary + briefing + lane label. `tests/khind.test.ts`.
       Also fixed the same session: on the last turn of a `survive` chapter a Durg killed by attrition was
       declared a win (`startTurn`, gated by `isYuddhRules`; `tests/survive-attrition.test.ts`).
3. [~] **Siege part done 28 Nov 2026, session 13:** `durgWard` applied; `gadWard`, `static`, `vsGad` bombard and
       orders that target an enemy Gad (`tests/siege.test.ts`). Still open: Ratra (night) and the `raid`
       objective (ch09 Lal Mahal), and `shipsAtk` (Sindhudurg/Khanderi).
4. [~] **Chapter 3 (Jaoli) built 26 Nov 2026, session 10** — `src/campaign/jaoli.ts`, between Torna and
       Pratapgad on the map. New empire `jaoli` (types.ts, cards.json, theme.ts frame), `jm_chandrarao`,
       `jm_hanmantrao` (now HISTORY, 3 sources), `jm_jaoli_foot` ported. Balance harness: 50.0% player wins
       (enemy Durg 22; a free pre-placed Jaoli Foot made it 1% and was removed). History note with both
       accounts (CONTESTED #4, #27, new #30). **Pon: please play it** (Campaign → Jaoli).
       **Chapters 5 (Kolhapur, 54.0%) and 6 (Panhala and the Pass, 57.3%) built 26 Nov 2026, session 11.**
       Pon: please play both (Campaign → Kolhapur, then Pavan Khind).
       Loose ends from session 11:
       - (done 27 Nov) `sw_siddi_hilal` is painted and registered.
       - `as_siddi_jauhar` and `as_angrezi_gola` are painted but not in the game: they need a Panhala-siege
         part of ch06 or the grenade effect. Kept in `data/cards.draft.json`.
       - Pavan Khind's balance is a cliff (player deck of 7 gives 0%, 8 gives 57%, 9 gives 97%): recheck at Gate.
       - The map's Act header still says "ACT I" for the Act II chapters (5, 6).
       - Phone width: the briefing's place/year line runs under the History button (all chapters).
       **Chapter 7 (Fifty-six Days at Chakan, 56.7%) built 28 Nov 2026, session 13.** Skill ladder: beginner 6%,
       standard 57%, careful 83%. VERIFY: the Rajput officers' names; Firangoji at Bhupalgad.
       **Chapter 8 (Umberkhind, 56.7%) built 28 Nov 2026, session 14** (Khind Ambush `onEnemyAdvance`; no Bhet, D-26).
       Skill ladder: beginner 18%, standard 55%, careful 100%.
       **Chapter 9 (The Lal Mahal, 55.0%) built 29 Nov 2026, session 15** (Ratra with a named raider, D-27;
       `dhuanFront`, untargeted `hqDamage`, `disarmDraw`). Skill ladder: beginner 13%, standard 55%, careful 77%.
       **Chapter 10 (Surat, 57.7%) built 29 Nov 2026, session 16** (`raid` objective, D-28; `neutralStructure`;
       Lut's `plunder`). Skill ladder: beginner 1%, standard 58%, careful 87%. The beginner figure is low (the
       easy AI plays a raid badly); the Easy foe option (D-23) is the remedy; recheck at the Gate.
       **Chapter 11 (Purandar, 51.0%) built 30 Nov 2026, session 17**: `survive` 10 (Grishma), Purandar Gad preset,
       Vajragad's Topkhana on the Mughal line; Jai Singh's terms as a Bhet in its own words (D-29; 50% over the nine
       outcomes, sortie vs batteries 18%: recheck at the Gate); deploy `gadDamageAll` (`tests/batteries.test.ts`);
       the treaty scene after the battle, won or lost (`src/game/scenes/treaty.ts`). Ladder 7 / 52 / 90. History on
       Sarkar ch. V (W-SARKAR-PURANDAR). **Pon: please play it** (Campaign → Purandar, after Surat).
       Treaty-scene follow-ups: when the painted Swarajya map exists (DESIGN 3.7), dim the same 23 forts there too;
       the treaty scene's text is English and unreviewed Marathi like the rest (Q-05).
       Cosmetic: a unit hidden by Dhuan looks the same as any other on the board (only the help panel says
       so); add a smoke veil or a dimmed frame.
       Act II chapters are all built.
5. [~] Mughal faction: empire `mughal` and 5 cards built session 13 (`mg_shaista_khan`, `mg_rajput_officer`,
       `mg_surang`, `mg_topkhana`, `mg_mansabdar_sawar`); session 14 added `mg_kartalab_khan`, `mg_rai_bagan`;
       session 16 the Surat cards; session 17 `mg_jai_singh`, `mg_diler_khan`, `mg_siege_gunner` (+ `sw_murarbaji`,
       `sw_gad_purandar`).
6. [x] Art batches 2-6 (prompt sheets after batch 1's pattern in `art/PROMPTS-BATCH1.md`). Batches 2-5 fully
       painted and registered. Batch 6 painted and merged; batch 7 (Umberkhind) painted and awaiting review;
       the later chapters (Umberkhind, Lal Mahal, Surat, Purandar) follow the same way.

## For Claude: Phase 0 — done (24 Nov 2026, session 5)
Engine copied at YUDDH 6f1c852; ruleset `'swarajya'`; check-refs in `npm test`; placeholder title; deploy
workflow; new app id `com.medheng.swarajya`. Deviation from PLAN: YUDDH content kept as scaffolding (D-17).
Still open from Phase 0: research item 6 (Act I VERIFY gaps) — moved to the research list below.

## Session 24 (1 Dec 2026): art batches 17, 20, 21 reviewed; chapters 20, 20b, 21 built
- [ ] **Pon: merge PR #11** (now also carries batches 17, 20 and 21 and chapters 20, 20b, 21; PRs #12 and #13 are merged into it).
- [ ] **Pon: play Tiruvadi → Khanderi → Sangamner → Raigad** (Campaign → after Tiruvadi).
- [x] **Pon painted `art/PROMPTS-BATCH22.md`** (PR #14, reviewed and merged into PR #11, session 25; aliases removed).
      Until then they borrow paintings through `src/assets/card-art-alias.json`; remove those three aliases when painted.
- [ ] Optional art touch (not blocking): Umrani's ring (`durg_umrani_ring`) reads soft at card size; a crisper repaint is welcome.
- [ ] Sangamner's and Khanderi's beginner rates: recheck with the Easy foe at the Gate.
- [ ] Research: Sarkar pp. 316 and 318 (Khanderi, the 18 October fight) were not fetched (needed approval); the exact
      date stays unprinted until two sources give it.
- [x] `ch02_purandar1648` built (session 25).

## Session 26 (2 Dec 2026): cleanup slice, Gate 1 checklist, research pass
- [x] Tutorial coach now speaks as the scenario's hero card (Jijau) with Hetkari/Bargir wording; `scenes/standing.ts` and `scenes/gallery.ts` deleted (unreferenced).
- [x] `docs/GATE1.md` written: Pon's checklist for the vertical slice.
- [x] Research: Jawhar/Ramnagar (June 1672, Sarkar only: print the year), 1670 forts (Purandar, Kalyan-Bhiwandi dated), Venkoji's attack (CONTESTED #39), Vani/Prataprao (still VERIFY).
- [ ] Pon: work through `docs/GATE1.md` on phone and desktop; say go or fix.
- [x] Claude: step 9 chapter removal done 3 Dec (session 27): see LOG. Only the YUDDH card pool, decks and duel code remain (the duel needs them). Two WebFetch pages (Sarkar djvu/227, /371) were blocked while Pon was away: re-fetch for Vani and the Venkoji year.

## Session 25 (1 Dec 2026): batch 22 merged; chapter 2 Purandar 1648 built; art batch 23 written
- [x] **Pon painted `art/PROMPTS-BATCH23.md`** (PR #15, session 26): Fateh Khan, battlefield `purandar1648`, camp tile; all registered.
- [x] Chapter switched to `purandar1648` and `durg_fateh_khan_camp` (session 26).
- [ ] Pon: play Torna → **Purandar, 1648** → Jaoli from the campaign map.
- [ ] Claude next: CONTESTED #35; Acts II–IV VERIFY research pass (Mahuli 1670 date, Prataprao at Vani still open).

## Session 22 (1 Dec 2026): batches 16 and 18 reviewed; chapters 18 and 19 built; art batch 19 written
- [x] Batches 16 and 18 reviewed: all 12 cards and both battlefields fit their sheets and the dignity rules.
- [x] Chapter 18 Rajyabhishek (scene after Nesari) and chapter 19 Tiruvadi (night pursuit, 64.3%) built.
- [x] `art/PROMPTS-BATCH19.md` written: the first eight Durg paintings.
- [ ] **Pon: merge PR #11.** Then play Umrani → Nesari → the coronation → Tiruvadi (Campaign → after Panhala).
- [x] Painted all eight headquarters tiles in `art/PROMPTS-BATCH19.md` (Durgs: `durg_mughal_camp`, `durg_bijapur_camp`, `durg_rajgad`,
      `durg_pratapgad`, `durg_panhala`, `durg_purandar`, `durg_maratha_horse`, `durg_tiruvadi_camp`).
- [x] Batch 19 tiles reviewed (session 23): all eight fit the sheet.

## Session 23 (1 Dec 2026): batch 19 reviewed; art batches 20 and 21 written
- [x] **Painted `art/PROMPTS-BATCH20.md`** (11 Durgs, Acts I–II: tutorial, Torna, Jaoli, Vishalgad, Chakan,
      Umberkhind, Lal Mahal, Surat) **and `art/PROMPTS-BATCH21.md`** (8 Durgs, Acts III–IV: Agra, Kondhana, Vani,
      Salher, Panhala, Umrani).
- [x] Durg paintings from batches 20 and 21 reviewed and merged (session 24).
- [x] Batch 17 painted (Khanderi, Sangamner, Raigad).
      Salher, Panhala, Umrani). After both, every built chapter has its two Durgs painted.
- [x] Batch 17 reviewed and merged (session 24).
- [x] Durgs for Khanderi and Sangamner: prompt sheet `art/PROMPTS-BATCH22.md` (session 24).
- [x] Claude: **chapter 20 Khanderi** (built session 24) once batch 17 is in (the navy cards of batch 18 are painted: `sw_daulat_khan`,
      `sw_gurab`, `sw_gad_sindhudurg`, `sd_galiot`; ships need the planned `ship` rules and `buffShips`/`shipsAtk`).
- [ ] Claude: CONTESTED #35 (Hambirrao in June 1677: Mehendale or Sarkar on the Gujarat raid); Sher Khan's surrender
      on 5 July (W-SOUTH only, VERIFY).

## Session 20 (1 Dec 2026): chapters 15, 16, 17 built; art batches 16 and 17 written
- [ ] **Pon: merge PR #11** (now carries the batch 14/15 art and chapters 15–17).
- [ ] **Pon: please play Salher, Panhala by Night and Umrani** (Campaign → after Surat and Vani). After Umrani, win or
      lose, the Nesari memorial follows.
- [x] Painted `art/PROMPTS-BATCH16.md` (coronation + Tiruvadi: `sw_chhatrapati`, `sw_ashta_pradhan`,
      `sw_hambirrao`, `gk_madanna`, `as_sher_khan_lodi`, optional `gk_topkhana`; battlefields `raigad_darbar`, `tiruvadi`).
- [x] **Paint `art/PROMPTS-BATCH17.md`** (Khanderi, Sangamner, Raigad: `sw_mainayak`, `sw_gad_khanderi`,
      `ei_revenge`, `sd_siddi_admiral`, `sw_sidhoji`, optional `sw_galbat`, `mg_ranmast_khan`; battlefields `khanderi`,
      `sangamner`, `raigad`).
- [x] Research (session 24: "The Revenge", Sarkar + Apte/W-NAVY): the English frigate's name at Khanderi (the draft called it "The Revenge"; not in the chronology).
      Until two sources agree, `ei_revenge` is named "Company Frigate".
- [x] Chapter 12 Agra built (session 21).
- [ ] Claude next: ch18 Rajyabhishek interlude once batch 16 is in.
- [ ] Salher's beginner rate is 9%, Umrani 38%, Panhala 30%; recheck with the Easy foe at the Gate.

## Session 21 (1 Dec 2026): Agra and art batch 18
- [x] PR #11 merge conflict with main resolved (LOG.md, `card-art.json`).
- [x] Chapter 12 Agra (escape puzzle) built and wired between Purandar and Kondhana; won in the real browser.
- [x] `art/PROMPTS-BATCH18.md` written (`sw_raje_agra`; navy: `sw_daulat_khan`, `sw_gurab`, `sw_gad_sindhudurg`,
      `sd_galiot`, `sw_ganimi_kava`).
- [ ] **Pon: play Agra** (Campaign → after Purandar's treaty). It is a puzzle: if it is too easy or too hard, say so.
- [x] Painted all six Batch 18 cards and removed the Agra Raje art alias.
- [x] Batch 16 and 18 paintings reviewed (session 22).
- [ ] Durg tokens `durg_agra_house` and `durg_agra_gate` draw the plain frame (no Durg is painted yet in any chapter).

## Session 18 (30 Nov 2026): chapters 13 and 14 built
- [x] Batch 14 (Salher) and 15 (Panhala, Umrani, Nesari) art reviewed by Claude, session 20: all fourteen fit.
- [x] Art batches 12 (Kondhana) and 13 (Surat and Vani) reviewed and merged into branch `ch13-14-kondhana-vani`.
- [x] Chapter 13 Kondhana (60.7%) and chapter 14 Surat and Vani (60.7%) built; `rallyAll`, `surgeAll`, `plunderFront`,
      scripted reinforcements (DESIGN 3.12). **Pon: please play both** (Campaign → after Purandar's treaty).
- [x] PR #6 (batch 11 Agra art) merged; PR #11's conflict with it resolved (session 21).
- [ ] Pon: decide Q-09, campaign packs and rewarded video during downloads (DESIGN §9b, D-31). Claude builds it in Phase 5.
- [x] Claude: chapter 12 Agra, slotted between Purandar and Kondhana (session 21).
- [x] `reinforce` takes a list of waves, with `wait` (session 20).
- [ ] Kondhana's beginner rate is 1% (Easy foe is the remedy, as for Surat); recheck at the Gate.
- [x] `sw_prataprao` arrives at Salher (wave 2) and leads at Umrani (session 20).

## For Claude: research (before the chapters that need it)
- [ ] **Prataprao Gujar's command at Vani (1670)**: only weak sources so far (W-VANI-BHARATPEDIA, W-ESAM-PRATAP-VANI,
      the mdwiki infobox). Session 18: Sarkar p. 205 names only Shivaji (the army split, half towards Nashik, half at the
      Kanchana-Manchana pass); p. 206 not yet read (the fetch needed approval). The chapter is built without him.
- [ ] Suryaji and the Kalyan gate at Kondhana (popular accounts only): VERIFY in C-1670-SINHAGAD.
- [ ] Ikhlas Khan's men charging before putting on their armour (one weak source).
- [ ] Run `history/PURANDARE-CHECK.md` chapter by chapter as Pon's page photos arrive (first batch done: Vol. I pp. 154-169); add S-PURANDARE
      (with chapter) to each entry's Refs; send every disagreement to CONTESTED.md for Pon.
- [ ] Obtain S. N. Sen, *Siva Chhatrapati* (1920, translation of Sabhasad; public domain) and check:
      Torna, Pratapgad, Agra, the coronation.
- [ ] Mehendale (2011) for every CONTESTED date.
- [ ] C-1648-SHAHAJI: find the Fateh Khan fight in a primary source, or drop chapter 2.
- [ ] Ashta Pradhan: confirm the eight titles and their 1674 holders (W-ASHTA, W-MSB7, Sen).
- [ ] Bahlol Khan at Salher vs Bahlol Khan of Bijapur: one person or two?
- [x] Hanmantrao More: confirmed in three independent sources (Purandare, Jedhe via W-JAOLI, Takakhav) 26 Nov 2026, session 10; card ships as HISTORY. How he died is CONTESTED #30.
- [x] Siddi Hilal's side in 1659 (CONTESTED #29) — RESOLVED same session: he served Afzal Khan at
      Pratapgad, switched to Shivaji's side after the defeat (confirmed in W-PRATAPGAD + W-GOODREADS-HILAL,
      two independent sources — see `history/AI-REPORTS-REVIEW.md` and `CONTESTED.md` #29). `sw_siddi_hilal`
      is cleared to paint; added to `art/PROMPTS-BATCH3.md`.
- [x] Vellore's fall: August 1678 (Sarkar; Indian Culture portal gives 21 Aug).
- [ ] The Venkoji battle (Nov 1677?).
- [x] Agra baskets: Sarkar pp. 166–167 (W-SARKAR-AGRA) gives them; CONTESTED #20 settled (session 21).
- [ ] Hiroji Farzand in the bed: Sarkar tells it; a second independent source would make it HISTORY (now TRADITION).
- [ ] Agra, single-source details kept out of game text (C-1666-ESCAPE): the men sent home first, the searched-then-passed baskets, the escape found next afternoon.

## Phase 1 — vertical slice "The Rebel" (next; do in this order) → Gate 1
Read `docs/DESIGN.md` §3.1 (Gad), §3 (Bhet), §5 (chapters 0, 1, 4) and `data/cards.draft.json` first.
Every step: engine code behind `isSwarajyaRules`, an AI value, a rules test, a glossary entry; then
`npm test`, `npx tsc --noEmit`, `npm run build`, commit.
1. [~] **Data (partly done, 24 Nov 2026 session 6; the 4 Gads ported 25 Nov 2026 session 8; the 4 Ganim units ported 25 Nov 2026 session 8, Phase 2 step 1).** Done: empires, `swarajya` card list, 15 cards that need no further mechanic (`sw_hetkari`, `sw_bargir`, `sw_jijau_counsel`, `sw_torna_hoard`, `as_afzal_khan`, `as_hasham`, `as_gaja`, `sw_gad_torna`, `sw_gad_rajgad`, `sw_gad_pratapgad`, `as_gad_torna_held`, `sw_shivaji`, `sw_mavla`, `sw_havaldar`, `sw_shiledar`). Left in `data/cards.draft.json` until their mechanic exists: `sw_herkari` (revealHand), `sw_dadoji` (cost cut), `sw_wagh_nakh` (vsLegendary), `sw_gopinath` (Bhet — note: the Bhet *mechanic* shipped in Phase 1 step 6, but this specific card wasn't needed for `ch04_pratapgad` and hasn't been re-checked against it), `as_topkhana` (static), and the Phase 2+ Gads (`sw_gad_chakan`, `sw_gad_sindhudurg`, `sw_gad_khanderi`, `as_gad_panhala` — their `durgWard`/`shipsAtk` benefits are recorded in `GadEffect` but not yet applied by the engine). Each moves to `src/data/cards.json` in the step that adds its mechanic.
2. [x] **Gad card type + capture (25 Nov 2026, session 8).** `type: 'gad'` in `types.ts`; played to the Rajya line, takes a slot, cannot move or attack; beaten to 0 health in combat (or by a direct-damage order) it flips to the attacker's side at a third of its defence (`Math.ceil(maxHp/3)`), its standing benefit now working for them; never exposed to a deploy trap (Vighna Yantra), so it is immune to a "destroy" order by construction, not by a special case. `kosha1` and `drawEvery2` upkeep, and `rakshaHp` (applied at creation and moved on capture), are wired in `rules.ts`; `durgWard`/`shipsAtk` are recorded but not yet applied (no chapter needs them yet). AI value: `gadPlayScore` in `ai.ts` (worth playing early; a sharp jump when the scenario's `capture` objective names it), and `attackScore` now rates finishing a Gad as a capture, not a kill; `search.ts`'s `evaluate` needed no change (a captured Gad's hp already moves from one side's sum to the other's, and a finished `capture` objective ends the game, which the search already takes). Tests: `tests/gad.test.ts` (17 cases). Glossary entry in `src/game/ui/glossary.ts` + a new `gad` icon in `inspect.ts`. **Still open:** the square art window for Gad cards (the renderer still shows them through the arched window sized for 5:7 art) — left for step 5, when a Gad first appears in a real battle scene.
3. [x] **`capture` objective (25 Nov 2026, session 8, alongside step 2).** `{ type: 'capture', forts: string[], turns?: number }` in `types.ts`; `checkCapture` in `rules.ts` fires the instant every listed fort is held (called from `captureGad` and, as a backstop, every `startTurn`), and — mirroring `survive`/`deadline` — a `turns` deadline hands the defender the win if it's missed. `objectiveStatus` reports it for the UI.
4. [x] **Battle without art (25 Nov 2026, session 8).** `loadBattlefield()` falls back to a drawn,
       hue-shifted ridge-and-sky placeholder (`src/assets/manifest.ts`) when the real painting fails to
       load, so a battle opens before Pon's paintings arrive. Also closed the Gad square-art-window gap
       left open since step 2 (`artWindowPath()` in `src/game/cards/paint.ts`).
5. [x] **Scenarios (25 Nov 2026, session 8).** `ch00_maval` (coached tutorial), `ch01_torna` (`capture`,
       `as_gad_torna_held` preset on the board), `ch04_pratapgad` (battle only — Bhet deferred to step 6,
       Afzal Khan preset on the front), each `rules: 'swarajya'`; decks in `src/data/decks.json`, History
       notes in `src/data/history.json` from CHRONOLOGY only. Title → campaign → battle wired in
       `src/main.ts`; `campaignScene()` gained a `pool` parameter so the Swarajya-only flow doesn't expose
       YUDDH's scaffolding campaigns. Real playtest run (mandatory step) caught and fixed a crash:
       `heroCard`/`face` must be a card id that's actually loaded in `src/data/cards.json`, not just in
       `data/cards.draft.json` — see LOG.md for the full story. Known loose end: the tutorial's coach
       callout still shows Chanakya's portrait (YUDDH scaffolding) instead of Jijabai; cosmetic, not a
       crash; candidate for step 9's cleanup.
6. [x] **Bhet scene** (Trust / Guard / Strike) + AI stance table in `rules.json` ("bhet") (25 Nov 2026,
       session 8). `src/engine/bhet.ts`: `chooseBhetStance` (AI value, weighted over `RULES.bhet.aiOdds`,
       even by default) and `resolveBhet` (full 3×3 payoff table, extended symmetrically from DESIGN
       3.5's two examples — Strike/Strike wounds both sides equally, nothing calm resolves asymmetrically).
       Generic `playerWoundFrac`/`enemyWoundFrac` on `Preset`, applied by `newGame()`'s `woundSide()`
       helper (damages a side's preset unit, or its own Durg/HQ if it has none) — reusable by any later
       Bhet chapter. `src/game/scenes/bhet.ts` shown before battle when `Scenario.bhet` is set;
       `ch04_pratapgad` now opens on the meeting itself (the "happened offscreen" framing from step 5 is
       gone). `tests/bhet.test.ts` (11 cases). No glossary icon (not a card keyword) — explained in-scene,
       same as `capture`. Real playtest: zero console/page errors, both a Strike/Guard and a Strike/Strike
       outcome verified correct.
7. [x] **Art batch 1 prompt sheet** `art/PROMPTS-BATCH1.md` (24 Nov 2026; 20 cards + 2 battlefields).
8. [x] **Campaign map v1 + Marathi strings for the slice (25 Nov 2026, session 8).** Campaign map v1: the
       existing shared `campaignScene` (YUDDH scaffolding) already shows a "✦ WON" tag + desaturated tint
       on a completed node and a "NEXT" tag on the next one, wired to `battlesWon()`/`markBattleWon()` —
       confirmed as satisfying this step; the full painted geographic map (DESIGN 3.7) needs art that
       doesn't exist yet and is later-phase scope. Marathi: new `src/i18n.ts` (`pick()`/`getLang`/
       `toggleLang`, persisted to `localStorage`); `Scenario`/`Campaign` gained an optional `mr` overlay
       and `localizeScenario`/`localizeCampaign` (applied once in `main.ts`); title screen, the three
       vertical-slice chapters' briefing/objective/labels, and the Bhet scene are translated — generic
       YUDDH battle-screen chrome is deliberately left English, per PLAN.md's separate later "Full
       Marathi pass" gate (Q-05). `enemyName` is deliberately not translated (would break two English
       sentences it's spliced into in `battle.ts`). Added `hasDevanagari`/`fontFor` (`src/game/theme.ts`)
       and applied them everywhere newly-localizable text renders, since the Latin display fonts have no
       Devanagari glyphs. Every Marathi string is flagged `unreviewed — see src/i18n.ts` pending Q-05.
       Real playtest: title, campaign map, and tutorial briefing verified correct in Marathi (no missing
       glyphs, correct word-wrap); the Bhet scene uses the identical pattern but wasn't reached live.
9. [x] Remove the YUDDH scaffolding that Swarajya no longer needs (D-17) — **done 3 Dec 2026, session 27:** the 19 YUDDH chapter
       files, `tutorial.ts`, `firstThrone.ts`, the old `scenes/title.ts` and the five YUDDH campaigns are deleted; `CAMPAIGNS` is now
       `[SWARAJYA]`; `empireOfBattle` returns undefined; `seleucid`, `search`, `standing` tests rewritten on Swarajya chapters.
       **Kept on purpose:** the YUDDH card pool, `decks.json` entries and `duel.json`/`duel.ts` (the pass-and-play Duel and
       `duelBalance.test.ts` use them; Phase 4 decides). Earlier notes follow.
       **Done:** `tests/swarajya.test.ts`'s ruleset-equivalence test no longer depends on
       `src/campaign/duel.ts`'s `FACTIONS`/`duelGame` — it now builds its own decks straight from the
       "classic" 50 cards (`src/data/cards.json`'s `_about`: "the golden test replays them; do not
       touch"), so it no longer needs updating again if the duel scaffolding below ever moves.
       **Found, not yet done — this needs its own session, not a quick follow-on:** the other three
       pieces named in this step (the 19 YUDDH chapter scenario files in `src/campaign/` — `badami.ts`
       through `vikramReturn.ts` plus `tutorial.ts`; `campaign.ts`'s `CAMPAIGNS`/`MAURYA_CAMPAIGN`/etc./
       `currentCampaign`/`empireOfBattle`; the ~2300-line `"yuddh"` card list in `src/data/cards.json`;
       and the YUDDH duel factions in `src/data/duel.json`) turn out to be load-bearing for **four other
       test files**, not just `swarajya.test.ts`:
       - `tests/seleucid.test.ts` imports `INDUS_LINE_SCENARIO` and `CAMPAIGNS`/`MAURYA_CAMPAIGN` directly.
       - `tests/search.test.ts` imports `firstThroneGame`/`indusLineGame` from `firstThrone.ts`/
         `indusLine.ts` to build its search-AI sample games.
       - `tests/standing.test.ts` imports `CAMPAIGNS`/`empireOfBattle` to test the Yash/rank system.
       - `tests/duelBalance.test.ts` exercises every faction in `duel.json` via `duel.ts`'s `FACTIONS`.
       Removing the chapter files / `CAMPAIGNS` / the `"yuddh"` card pool without first rewriting (not
       just patching) all four of those tests would silently cut real engine-test coverage (search AI,
       Seleucid card interactions, the rank system) — a bigger and more careful job than this step
       originally described. It's also in tension with `docs/DESIGN.md`'s own Duel section, which plans
       to **reuse** this exact Duel infrastructure in Phase 4 with new factions (Swarajya, Adilshahi,
       Mughal, Jaoli, Siddi) rather than delete it now and rebuild it later. **Recommendation:** do this
       properly as its own step, either right before Phase 4 swaps in the new duel factions (so the old
       ones are replaced, not just deleted) or as a dedicated cleanup session that rewrites all four test
       files deliberately, not as a Phase-1-closing afterthought. `src/game/scenes/standing.ts` and
       `src/game/scenes/gallery.ts` (unreachable from the Swarajya title, confirmed not imported from
       `main.ts` or any test) are zero-risk to delete whenever someone gets to this — just not yet done.
10. [~] Balance: every built chapter in band (45–70%); playtests desktop and phone; Gate 1 with Pon.
    **27 Nov 2026 session 12: all five built battles are in band** (Torna 58.3, Jaoli 50.0, Pratapgad 58.7 and 49
    averaged over the nine Bhet outcomes, Kolhapur 54.0, Pavan Khind 57.3; 300 games each). History of this step:
    25 Nov (session 8, cont.): Pon played the live site and lost every battle; built `tests/balance.harness.test.ts`
    (an AI-vs-AI win-rate checker: `BALANCE=1 npx vitest run tests/balance.harness.test.ts --reporter=verbose`,
    skipped by default so `npm test` is unaffected) and fixed Torna (10.7% -> 58.3%, a deck-list edit).
    - **Pratapgad: FIXED 27 Nov (session 12).** It was a wall: Afzal Khan starts deployed with his buff, and the
      player deck was Maval-era (2/2 units against 2/3 Hasham and 4/6 Gaja). Fix = a 24-card Ganim deck with two
      **Wagh Nakh** (new `powerVsLegendary` field: 4 damage, 8 to a legendary) and two **Gopinath Pant** (draw a
      card); Afzal and the enemy deck unchanged. See LOG.md session 12 for the numbers and the options not taken
      (delay Afzal, weaken his buff).
    - **Skill ladder (new in the harness):** beginner (`easy` AI as the player) / standard / careful (`search` AI).
      In-band chapters give a careful player 97-100% but a beginner only 4-23% (Pavan Khind 83%). Hence the new
      **Foe: Easy** button. If Pon still finds a chapter too hard, the lever is that chapter's deck list in
      `decks.json`, checked with the harness.
    - Known: Pratapgad's Strike-versus-Guard Bhet outcome is 26% by design (you struck into a guarded man).
    - Still to do: phone playtest of the new Pratapgad deck (desktop only so far), then Gate 1 with Pon.

## Session 23 research (1 Dec 2026): Act I VERIFY pass
- [x] **Purandar 1648 (Fateh Khan) settled as HISTORY** (Vaidya 1931 + Sardesai; Shirwal parwana of 10 Aug 1649).
      `ch02_purandar1648` is now **planned** (was blocked). Officer who fell: CONTESTED #37; Baji Pasalkar's death: VERIFY.
- [x] Shahaji's release: 16 May 1649 (Jedhe, Sardesai, Vaidya) vs Sarkar's Dec 1649: CONTESTED #36; print "1649".
- [x] Kalyan and Bhiwandi **October 1657** and Mahuli **January 1658**: HISTORY (month only; days single-source).
- [x] Kondhana retaken **August 1657**: HISTORY. Saibai died **5 Sep 1659**: HISTORY.
- [x] Supa: three different dates (1647 / 1649–52 / 1656): CONTESTED #38, not printed.
- [x] Javli 1647 succession: Sardesai says 1648; year stays unprinted. Pratapgad: print "1656" only.
- [x] CONTESTED #28: Sambhaji fell at Kanakgiri with Afzal in command (HISTORY); year 1655/1656 and intent contested.
- [x] CONTESTED #27: still split on Baji More; note added that the "More who escaped to Bijapur" may be Prataprao More.
- [ ] Claude (later): build `ch02_purandar1648` (survive at Purandar; foe Fateh Khan); it needs an art prompt for
      Fateh Khan and a Purandar 1648 battlefield (the Purandar Durg `durg_purandar` already exists).
- [ ] Claude: same research pass for Acts II–IV VERIFY items (Chakan Rajput officers, Suryaji at the Kalyan gate,
      Prataprao at Vani, Hiroji's decoy, Hambirrao in 1677).
