# PROGRESS

*Tick boxes as work is done; never delete a line (strike it through and say why if dropped).
Status words: planned · in progress · built · balanced · approved (by Pon at a Gate).*

- [x] Generated and registered the nineteen square Durg tiles from Batches 20 and 21 for review.
- [x] Batch 17 artwork prepared for review (seven cards and three landscapes).
- [x] Batch 19 artwork delivered for review in PR #11 (eight square Durg tiles).

## Phase 0 · Foundation
- [x] Study YUDDH: engine, data, scenario format, History notes, working conventions (23 Nov 2026)
- [x] Research Shivaji's life; sourced chronology of 53 entries (23 Nov 2026)
- [x] Planning package: DESIGN, PLAN, STATE, PROGRESS, LOG, TASKS, README, CLAUDE, history/*, data/* (23 Nov 2026)
- [x] `scripts/check-refs.mjs` written and passing (23 Nov 2026)
- [x] Repo created (Pon) and planning package committed (23 Nov 2026)
- [x] Engine, renderer, tests copied from YUDDH @ 6f1c852 (24 Nov 2026; YUDDH content kept as scaffolding, D-17)
- [x] Ruleset `'swarajya'` (24 Nov 2026) · [x] empires `swarajya` and `adilshahi` in cards.json (25 Nov 2026, Phase 1 step 1)
- [x] Art batch 1 prompt sheet written (24 Nov 2026) · [x] Art batch 1 complete (20 of 20 cards + 2 of 2 battlefields, 25 Nov 2026 session 7)
- [x] First Purandare pages checked (Vol. I pp. 154-169); more recorded: pp. 207-284 (24 Nov 2026)
- [x] Decisions D-19 to D-22 (Torna and Rajgad per the book; Shivaji never in teal or green; online research workflow) (24 Nov 2026)
- [x] Art folders `art/source/cards|forts|battlefields` and the fort converter job (24 Nov 2026)
- [x] Phase 1 step 1 (data): 4 Swarajya + 3 Adilshahi cards playable; 71 draft cards wait on mechanics (Ganim, Gad, Bhet, reveal, static, vsLegendary)
- [x] check-refs in `npm test` (24 Nov 2026)
- [x] Placeholder title screen built and deploy workflow in place (24 Nov 2026) · [x] Pages switched on (Pon, 24 Nov 2026)
- [ ] Online research pass: Act I VERIFY items cleared (Claude, D-22)

## Phase 1 · Vertical slice "The Rebel"
- [x] Step 1 (data, partial — session 6): empires `swarajya`/`adilshahi`, 7 cards needing no new mechanic
- [x] Step 2 (Gad card type + capture, 25 Nov 2026 session 8): `type: 'gad'`, Rajya-line placement,
      capture-on-defeat at a third of defence, immune to destroy orders, `kosha1`/`drawEvery2`/`rakshaHp`
      upkeep, AI value, glossary entry, `tests/gad.test.ts` (17 tests). Square art window for Gads: not
      yet (deferred to step 5, when a Gad first appears in a battle scene).
- [x] Step 1 (data, cont. — session 8): the 4 vertical-slice Gad cards ported alongside step 2
      (`sw_gad_torna`, `sw_gad_rajgad`, `sw_gad_pratapgad`, `as_gad_torna_held`) — 11 cards playable now
- [x] Step 3 (`capture` objective, 25 Nov 2026 session 8): done alongside step 2
- [x] Step 4 (battle without art fallback, 25 Nov 2026 session 8): `loadBattlefield()` falls back to a
      drawn placeholder ground; Gad square art window also closed (deferred from step 2)
- [x] Step 5 (scenarios, 25 Nov 2026 session 8): `ch00_maval`, `ch01_torna` (`capture`), `ch04_pratapgad`
      (battle only, Bhet deferred); title → campaign → battle wired in `src/main.ts`;
      `tests/scenarios.test.ts` (5 tests) + a real e2e playtest (`tests/e2e/swarajyaPlaytest.cjs`)
- [x] Step 6 (Bhet scene + AI stance table, 25 Nov 2026 session 8): `src/engine/bhet.ts`
      (`chooseBhetStance` AI value, `resolveBhet` full 3×3 payoff table), generic
      `playerWoundFrac`/`enemyWoundFrac` on `Preset` + `newGame()`'s `woundSide()`, `src/game/scenes/bhet.ts`
      shown before battle via `Scenario.bhet`, `ch04_pratapgad` now opens on the meeting itself (no longer
      "happened offscreen"). `tests/bhet.test.ts` (11 tests). Explained in-scene, no glossary icon.
- [x] Step 8 (campaign map v1 confirmed on the existing shared `campaignScene`; Marathi strings for the
      slice via new `src/i18n.ts` + `localizeScenario`/`localizeCampaign`; `hasDevanagari`/`fontFor` font
      fix; 25 Nov 2026 session 8) — generic battle chrome stays English pending the later reviewed pass
- [~] Step 9 (remove YUDDH scaffolding Swarajya no longer needs) — partly done, 25 Nov 2026 session 8:
      `tests/swarajya.test.ts` no longer needs `src/campaign/duel.ts`'s YUDDH factions (rebuilt on the
      permanent "classic" 50 cards instead). The larger removal (19 chapter files, `CAMPAIGNS`, the
      `"yuddh"` card pool, `duel.json`'s YUDDH factions) is load-bearing for four other test files
      (`seleucid.test.ts`, `search.test.ts`, `standing.test.ts`, `duelBalance.test.ts`) and for Phase 4's
      planned Duel reuse — see `TASKS.md` step 9 for the full finding and a safer plan.
- [~] Step 10 (balance, playtests, Gate 1) — 27 Nov 2026 session 12: **all five built battles in band**
      (Torna 58.3, Jaoli 50.0, Pratapgad 58.7, Kolhapur 54.0, Pavan Khind 57.3). Pratapgad fixed (new deck,
      Wagh Nakh `powerVsLegendary`, Gopinath Pant); harness skill ladder; Foe: Easy option. Remaining: phone
      playtest of the new Pratapgad deck, Gate 1 with Pon. Mechanic added: `powerVsLegendary` (order damage
      that is higher against Legendary units).

## Phase 2 · Act I and II
- [x] Step 1 (Ganim keyword, 25 Nov 2026 session 8): `canFallback()` + a `fallback` Action (Swarajya
      rules only) — a Ganim unit may return to the Rajya line at no Kosha cost after attacking. AI value
      in both the search AI (`legalActions` offers it) and the heuristic AI (`ganimFallback()`, with a
      hold-the-ground exception for a lone defender facing a massed enemy). Glossary entry + icon.
      Unlocked `sw_shivaji`, `sw_mavla`, `sw_havaldar`, `sw_shiledar` (ported to `src/data/cards.json`).
      `tests/ganim.test.ts` (10 tests). No chapter uses these cards yet — no visible gameplay change this
      step, verified with a build/test/playtest regression check.
- [x] Step 2 (Khind, 26 Nov 2026 session 11): `frontSize` on a scenario (Swarajya rules only) caps the
      Yudhbhumi via `frontCap()`/`isKhind()` (`ruleset.ts`); AI advance limits and the search's
      front-holding value respect it; glossary entry, briefing line, lane label "KHIND · ONLY 2";
      `tests/khind.test.ts` (6). First used in ch06 Pavan Khind.
- [~] Step 3 (Ratra/night, `raid` objective, enemy Gads on the board) — siege session 13; **Ratra built 29 Nov 2026
      session 15** (named raider, D-27), first used in ch09. **`raid` objective and neutral structures built 29 Nov 2026
      session 16** (D-28), first used in ch10. Still open: `shipsAtk`.
- [~] Step 4 (chapters 3, 5-11, each with its own chronology check) — **ch03 Jaoli built 26 Nov 2026
      session 10** (new `jaoli` faction, 3 Jaoli cards ported, first chapter to deck Shivaji + the Ganim
      units; 50.0% player wins in the balance harness; real playtest clean). **ch05 Kolhapur** (54.0%) and
      **ch06 Panhala and the Pass / Pavan Khind** (57.3%, Khind + survive 8) built 26 Nov 2026 session 11.
      ch07 Chakan (session 13), ch08 Umberkhind (session 14), **ch09 The Lal Mahal (55.0%, session 15)**, **ch10 Surat (57.7%, session 16)**, **ch11 Purandar (51.0%, session 17; survive 10 + Bhet terms + treaty scene)**. Act II chapters done.
- [ ] Step 5 (Mughal faction cards)
- [~] Step 6 (art batches 2-4) — batch 2 (Jaoli, ch3) fully painted and registered. Batch 3 (Kolhapur,
      ch5) 3 of 4 painted 26 Nov 2026 session 9 (`sw_siddi_hilal` still outstanding); plus a bonus
      early painting of `sw_bajiprabhu` (chapter 6). Batch 4 (Pavan Khind, ch6) fully painted and
      registered 26 Nov 2026 session 10 (4 cards + `ghod_khind`). 30 card paintings total.

## Mechanics
| Mechanic | Engine | AI | Tests | Glossary/UI | Status |
|---|---|---|---|---|---|
| Gad (fort cards, capture) | [x] | [x] | [x] | [x] | built (Phase 1 step 2, session 8); `durgWard` applied session 13; `shipsAtk` not yet |
| Siege (`gadWard`, `static`, `vsGad` bombard, orders vs Gads) | [x] | [x] | [x] | [x] | built (Phase 2 step 3, session 13), first used in ch07 Chakan |
| Bhet (parley scene) | [x] | [x] | [x] | [x] | built (Phase 1 step 6, session 8) — explained in-scene, no glossary icon |
| New objective `capture` | [x] | [x] | [x] | [x] | built (Phase 1 step 3, session 8) |
| Swarajya map (forts light up) | n/a | n/a | n/a | [x] | v1 built on existing `campaignScene` (Phase 1 step 8, session 8); full painted map later |
| Marathi localization (vertical slice) | n/a | n/a | n/a | [x] | built (Phase 1 step 8, session 8) — `src/i18n.ts`; generic battle chrome still English, pending Q-05 |
| Khind (`frontSize`) | [x] | [x] | [x] | [x] | built (Phase 2 step 2, session 11) — first used in ch06 Pavan Khind |
| Ganim keyword | [x] | [x] | [x] | [x] | built (Phase 2 step 1, session 8) — first used in ch03 Jaoli (session 10) |
| Khind Ambush (`onEnemyAdvance` Yantra) | [x] | [x] | [x] | [x] | built (session 14), first used in ch08 Umberkhind |
| Ratra (night) | [x] | [x] | [x] | [x] | built (session 15, D-27: only the named raider's units get Dhuan), first used in ch09 The Lal Mahal |
| New objective `raid` | [x] | [x] | [x] | [x] | built (session 16, D-28: win at once on reaching the plunder; lose when the turns run out), first used in ch10 Surat |
| Neutral structures | [x] | [x] | [x] | [x] | built (session 16): `neutralStructure` — never acts, never guards, strikes back at any attacker; ch10's English factory |
| Treaty scene (23 forts go dark) | n/a | n/a | [x] | [x] | built (session 17): `src/game/scenes/treaty.ts`, `Scenario.afterword = 'treaty'`; shown after ch11 won or lost. The painted map (DESIGN 3.7) is still to come |
| Batteries (deploy `gadDamageAll`) | [x] | [x] | [x] | [x] | built (session 17): Jai Singh, 2 damage to every enemy Gad; capture applies |
| Bhet in a chapter's own words | [x] | n/a | [x] | [x] | built (session 17): `BhetConfig.title/stances/words/sideText`; Purandar's envoy / walls / sortie |
| Escape puzzle mode | [x] | [x] | [x] | [x] | built (session 21, D-33): `escape` objective, `lull`/`watch`/`decoy`; ch12 Agra; solutions proved in `tests/agra.test.ts` |
| Scripted reinforcements | [x] | [x] | [x] | [x] | built (session 18; several waves and `wait`, session 20) |
| Ashta Pradhan / Rajmandal | [ ] | [ ] | [ ] | [ ] | planned (Phase 3) |
| Ships and sea forts | [ ] | [ ] | [ ] | [ ] | planned (Phase 4) |

## Chapters
| # | Chapter | History note | Deck | Art | Balance | Status |
|---|---|---|---|---|---|---|
| 0 | The Mavlas of the Maval (tutorial) | [x] | [x] | [x] (placeholder ground) | n/a | built, unbalanced |
| 1 | Torna | [x] | [x] | [x] (painted) | [ ] | built, unbalanced |
| 2 | Purandar 1648 | [x] | [x] | [x] (painted, batch 23) | [x] 58.0% | built (session 25) |
| 3 | Jaoli | [x] | [x] | [x] | [x] 50.0% | built |
| 4 | Pratapgad | [x] | [x] | [x] (painted) | [ ] | built, unbalanced (battle only — Bhet minigame not yet built, step 6) |
| 5 | Kolhapur | [x] | [x] | [x] | [x] 54.0% | built |
| 6 | Panhala and the Pass | [x] | [x] | [x] | [x] 57.3% | built |
| 7 | Fifty-six Days at Chakan | [x] | [x] | [x] | [x] 56.7% | built (session 13) |
| 8 | Umberkhind | [x] | [x] | [x] | [x] 56.7% | built (session 14) |
| 9 | The Lal Mahal | [x] | [x] | [x] (batch 8, PR #3 merged) | [x] 55.0% | built (session 15) |
| 10 | Surat | [x] | [x] | [x] (batch 9, PR #4 merged) | [x] 57.7% | built (session 16) |
| 11 | Purandar | [x] | [x] | [x] (batch 10, PR #5 merged) | [x] 51.0% | built (session 17) |
| 12 | Agra | [x] | [x] | [x] (batch 11 merged; batch 18 Agra portrait reviewed session 22) | n/a (puzzle) | built (session 21; out on turn 5 or 6) |
| 13 | Kondhana | [x] | [x] | [x] (batch 12, reviewed session 18) | [x] 60.7% | built (session 18) |
| 14 | Surat and Vani | [x] | [x] | [x] (batch 13, reviewed session 18) | [x] 60.7% | built (session 18) |
| 15 | Salher | [x] | [x] | [x] (batch 14, reviewed session 20) | [x] 66.3% | built (session 20) |
| 16 | Panhala by Night (bonus) | [x] | [x] | [x] (batch 15, reviewed session 20) | [x] 50.0% | built (session 20) |
| 17 | Umrani and Nesari | [x] | [x] | [x] (batch 15, reviewed session 20) | [x] 57.3% | built (session 20; Nesari = memorial afterword) |
| 18 | Rajyabhishek (interlude) | [x] | n/a | [x] (batch 16, reviewed session 22) | n/a | built (session 22; scene after Nesari) |
| 19 | Dakshin Digvijaya: Tiruvadi | [x] | [x] | [x] (batch 16, reviewed session 22) | [x] 64.3% | built (session 22; night pursuit) |
| 20 | Khanderi | [x] | [x] | [x] (batch 17, reviewed session 24; Durgs borrowed) | [x] 62.3% | built (session 24; sea battle) |
| 20b | Sangamner | [x] | [x] | [x] (batch 17, reviewed session 24; Durg borrowed) | [x] 51.3% | built (session 24; rearguard) |
| 21 | Raigad (epilogue) | n/a | n/a | [x] (batch 17) | n/a | built (session 24; scene after Sangamner) |

## Gates
- [ ] Gate 1 — vertical slice (tutorial, Torna, Pratapgad)
- [ ] Gate 2 — Acts I–II
- [ ] Gate 3 — through the coronation
- [ ] Gate 4 — Act V, Duel, challenges
- [ ] Release — Google Play
- [x] Batch 19 Durg tiles reviewed (session 23); prompt sheets 20 and 21 written (the last nineteen Durgs).
- [x] Online research pass, Act I VERIFY items (session 23): Purandar 1648 unblocked; 6 dates upgraded; CONTESTED #36–#38 added, #27–#28 updated.
- [x] Art batches 17, 20, 21 reviewed and merged (session 24); chapters 20, 20b, 21 built: the campaign now runs to Raigad.
- [x] Gate 1 polish (session 27): Jijabai coaches the tutorial in Swarajya words; phone briefing no longer runs under History/Foe; the map's heading follows the act in view.
- [x] Tap a fort to see it large (session 28): Durg tiles open a big uncropped fort card; own Gads open their card on tap.
