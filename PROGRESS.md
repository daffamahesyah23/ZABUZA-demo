# Chapter I development tracker
## Playable and verified
- [x] A Morning in Teluknaga. Wake, inspect the bedroom and letter, exit into the village.
- [x] The Boy Beneath the Tree. Explore the village, meet Daffa and recruit him as the autonomous companion. The blue shell can be carried forward for Suri.
- [x] Something Is Wrong. Talk with the healer, gather silverleaf, return it and optionally give Suri the shell. Save, reload and continue this quest.
- [x] The Merchant’s Tale. Meet Edrin, inspect the tablet, obtain the main objective and depart together.
- [x] Beyond the Village. Fight three enemy families across the meadow, aqueduct and waterfall trail. Jump to the optional satchel and collect tonics.
- [x] The Forgotten Sanctuary. Read the inscription, solve the seed sequence, redirect both mirrors and reveal the passage. Wrong selections can be retried.
- [x] The Hollow Guardian. Defeat/retry checkpoint, all three phases, five telegraph patterns, timed companion block, player finisher, reward presentation and equipment selection.
- [x] A Promise Beneath the Stars. Watch the fireside conversation, complete the chapter, return to the menu and continue the completed save.
- [x] Three optional keepsake studies. Solve the counted-thread loom, restore Edrin’s sliding tiles, divide the water equally. Browser-tested solutions produce the corresponding inventory entries.
- [x] Sprite atlas integration, local fonts, 15 environment plates, 18 prop kinds and eight distinct music cues. Full asset credits in ASSET_MANIFEST.md and LICENSES.md.
- [x] Captured and inspected title, bedroom, village, old tree, shop, meadow, sanctuary entrance, boss, campfire and completion. Corrected dialogue staging and a reversed hitbox found during the playthrough.
## Validation still open
- [~] Chapter duration. The intended first-play target is 30–45 minutes. Automated progression accelerates dialogue and simulation, so it cannot validate a first-time player's reading, discovery and combat pace.
- [~] Mobile and browser compatibility. Responsive layout and touch controls are implemented. Physical iOS/Android, Safari and Firefox need device playtests.
- [~] Original audio is implemented and electronically verified. A headphone/speaker mix review by listeners remains.
## Next action
Run a timed, unassisted first playthrough and record scene-by-scene pacing, deaths, missed interactions and optional study participation before tuning the chapter duration.
- [x] Single-document release test. Loaded the embedded game with zero external asset requests, exercised keyboard navigation and save/Continue, checked portrait bounds, and entered/exited fullscreen in Chromium.

## Player feedback revision
- [x] New Mina, Rani and Suri sprites and portraits, winged wisp, visible unanswered letters and objective UI.
- [x] World-registered scrolling and object-attached prompts. Chromium verified the registered overlap at three camera positions for each gameplay location. The prompt remains attached on portrait and desktop viewports.
- [x] Bottom satchel, old-save migration, persistent item pickup, removal on giving, counted tonics and equipment. Browser checks exercised use to depletion and reload.
- [x] Stone seal slides, delayed three-stone evaluation, visible animated stone gate, rotating mirrors and beams and opening sun door. Original synthesis and interactive states are integrated.
- [x] Wolf charge and backhop, butterfly glide and hover, three Guardian phases and a timed dodge. Tested the fatal interception, exact dialogue, interactive core break, vanishing Guardian, behind-throne map and inscription, extended campfire and single-line ending.
- [x] Ten chapter screenshots plus five revision captures. Standalone build and regression runs verified. Physical device playtests and human pacing validation remain open as above.

## Second player revision
- [x] Replaced title, room and shop with original adaptations and visually inspected their compositions.
- [x] Rename Tsuraya and Raihan, extend the morning conversation, remove optional studies and keepsake rewards.
- [x] Grounded-only dash, 0.75-second light attack, 2-second dash cooldown, 35-health tonic, slower movement, bridge slope.
- [x] Expanded creature encounters, 1100-health Guardian, red attack telegraphs, falling-debris warnings and five sequential clickable weak points.
- [x] Physical roadside and sanctuary props, ground-level sliding relic cover, full black loading screen and running sprite.
- Final progression and standalone verification are recorded in work/final3.log and work/final3-display.log. Human difficulty and play-duration calibration remains open.

## Original menu and combat revision
- [x] Byte-verified both supplied menu images against the ZIP. Viewed the real menu, Teluknaga bridge and Waterfall Trail bridge in Chromium.
- [x] Verified zero initial tonics, a five-tonic lifetime cap across consumption and saves, all three linked mirrors, offering input lock, stronger Guardian phases, right-edge stomp and five-second rockfall.
- [x] Finished a fresh journey using keyboard and pointer controls, including defeat/retry, ten separate aimed core strikes, the throne, campfire and continued completed save.

## Shop targets and arena supplies
- Verified each shop prompt against its object's screen coordinates and activated the ledger, road map and bell. Inspected the amber exclamation mark in the Seed Gallery.
- Verified two successive basic attacks at 0.25 seconds. Confirmed that 3 carried tonics become 8 on entering the Guardian scene, 7 remain after one drink and Continue, and the death checkpoint and Retry both restore 8.

## Companion, environment and travel revision
- Verified all 14 scenery registrations after replacing four landscapes, including the Waterfall Trail bridge.
- Browser-tested the location title at upper center and docked at the upper left, the shelter blackout before full healing, the old carving mark, and a three-tonic gift that stays consumed across death/retry.
- Verified the equipped blade selects distinct artwork in idle, walking, seated and attack poses. The exposed Guardian shoulder uses stone shading beneath the red interactive targets.

## Bedroom opening, language and save slots
- [x] Inspected the bedroom awakening in Chromium. Najwa sits up on the bed in her gameplay sprite, a tear runs down her cheek, and the nightmare dialogue uses captions.
- [x] Checked independent saves in three slots, migration of the original save into slot 1, Indonesian dialogue and the selected slot after reload.
- [x] Checked 0.35-second attacks and Guardian retry supplies. A second reload after a retry preserves the granted count.
- [x] Checked scrolling and ground registration in the simplified Riverside, Old Tree and campfire scenery. Edge travel markers use left and right arrows.

## Sanctuary and post-chapter walking
- [x] Verified the three-stone order still evaluates only after the full attempt.
- [x] Solved 100 generated mirror layouts in the mechanics suite and completed the randomized chamber in Chromium.
- [x] Completed the chapter, walked at the overlook without an objective, then reloaded and continued walking from the saved position.
- [x] The Seed Gallery retains the wall mural and written clue. The stone gate slab uses a plain face. Verified reset, order-dependent gear turns, all 29 starting layouts, all 256 optical states and the full chapter route with the four-mirror puzzle.

## Chapter II release verification

- [x] Continue Journey from a completed Chapter I slot, equipment carry-forward, seven environments, eight mandatory puzzles, new villagers, companion repair and all five training stages.
- [x] Rootbound King, both regenerative roots, three bindings, guardian liberation, device inspection, first seal, village return, Suri’s letter, ending and free roam after reload.
- [x] Chest grant and retry rules for 0, 1, 2, 4 and 8 carried tonics. Three actual boss defeats on emulated mobile, including reload at the defeat screen. Every attempt started with the guaranteed supply and a fresh boss.
- [x] Both water destinations, valve configurations, deterministic gate solver, failed puzzle feedback and reset. Touch rotation and reset exercised in landscape and portrait Chromium.
- [x] Integration playthroughs of both chapters in Chromium. Screenshot evidence in qa/forest. Desktop controls, touch layout, letterboxing, scene registration and chapter overlays reviewed.
- [~] Target first-time duration of 60–90 minutes. Accelerated automated runs verify progression. A blind, real-time human playtest is still needed to measure duration and perceived difficulty.

## Cross-agent audit — 2026-12-07
- [x] Read-only audit of documentation, source, assets, captures, tests and history at `88579ff`. The shared context is recorded in CLAUDE.md, and AGENTS.md points Codex to it.
- [x] Re-verified: mechanics, forest rules, the Chapter I journey, feedback, the Chapter II journey, Chapter II boss retry, and the standalone display suites all pass.
- [!] `tests/scenery_registration.py` fails on ferrybank (3.9 %) and heartwood (4.1 %) because of scroll shimmer. The overlook needs a parallax exemption.
- [!] Chapter II plates are below the stage resolution (259 px tall, and 166–168 px for chamber and overlook), stretched with nearest-neighbour scaling. The chamber aspect is distorted.
- [!] Oversized foreground architecture and roots in Arunika, Everwold and Heartwood, relative to the characters.
- [!] Bark-armored enemies reuse a tinted slime sprite. The spec calls for forest-specific creatures.
- [!] Daffa's progressive hints: the trail has 2 tiers and offerings 1. Ferry, lift, waterworks, records, counterweight and gears have none.
- [!] Minor: the Chapter II completion overlay uses two lines instead of three; four untranslated place subtitles; "Scene II" labels; no Chapter II music cues.
- [~] Still open from earlier sessions: real-time human pacing for both chapters, physical device and browser testing, and an audio mix review.
## Next action
Wait for the user's Chapter II revision instructions, then plan them against the open items above.

## Chapter II major revision — started 2026-12-07
Spec: `CHAPTER_II_REVISION.md` (verbatim brief in Part B; the detailed tracker in Part A is authoritative for this revision).
- [x] Confirmed that no revision work existed in the repository or on any remote branch before this session.
- [x] Stored the brief and the work breakdown. Added precedence pointers to CLAUDE.md and AGENTS.md.
- [ ] Stage 2 — visual foundations (Campfire Hill plate, NPC atlases, enemies, objects).
- [ ] Stage 3 — opening wake-up cutscene, drag-and-drop pulley, Perahu Getek and river.
- [ ] Stage 4 — Everwold, caves with three gates, Daffa's guidance, Abandoned Royal Supplies, removal of trail and lift.
- [ ] Stage 5 — Arunika split, Nada fix, pipe irrigation, villager aid, forge, training, evidence board.
- [ ] Stage 6 — remaining backgrounds, transitions, combat, ending.
- [ ] Stage 7 — full regression and captures.

## Chapter II revision — up to Abandoned Royal Supplies (2026-12-07, Claude Code)
Details: `CHAPTER_II_REVISION.md` A.8.
- [x] Redrawn Campfire Hill and River Crossing objects, the drag-and-drop Perahu Getek board with animation and an exhaustive validator, and a jetty ramp to the bank.
- [x] Claim sound; Fatih cowers until Everwold's monsters are cleared.
- [x] Clueless caves, a guide after ten mistakes in total, ambushes cleared in place without a reload, Daffa's walk during the guide.
- [x] Root-born monster atlases (thornhound, sporemoth, rootling) for Chapter II.
- [x] Cave archways and hanging lamps; Supplies evidence props.
- [x] Regression in a scratch copy: all seven suites pass.
- [ ] Arunika onward (split areas, irrigation board, forge, evidence board) to the same standard.
- [~] Real-time human playtest of the new boards and caves.

### 2026-12-07 revision batch (branch)
- [~] Title fade before the campfire, getek drag fixes, raft boarding walk: implemented; not yet checked by a person in real time.
- [~] Everwold merchant, young Fatih, the Nada/Abiyan dialogue changes: implemented; forest.py passes through them.
- [x] Cave gate reroll on arrival (rules test plus caves.py).
- [~] Irrigation board (rules test passes; forest.py solves it through pointer taps). Needs a real-time playtest.
- [~] Pixelcore Arunika Residential and Waterworks backgrounds: integrated and seen in game captures.
- [!] tests/forest-retry.py is outdated for the drag-based getek board.
- [ ] Split the Arunika backgrounds per puzzle: waiting for the user's choice.

### 2026-12-07 Arunika batch (branch, Claude Code)
Details: `CHAPTER_II_REVISION.md` A.9.
- [x] tests/forest-retry.py updated: it now checks the pipe board by touch (this resolves the `[!]` above).
- [~] The user's four Arunika paintings with re-laid maps: integrated and seen in game captures.
- [~] Pixelcore Arunika objects, waterworks board art, the new Missing Records board: forest.py solves both boards by pointer input; seen in captures.
- [~] Crescent lesson (five interactive stages, Daffa sits out and rejoins) and the pixelcore Crescent Break effect: forest.py plays the lesson by keys; seen in captures.
- [~] Objective HUD with place, Abiyan's run-in at the Heartwood gate, `arunika`/`abandoned` themes: implemented and passed through by forest.py.
- [x] Regression in a scratch copy: mechanics, forest-rules, forest.py, forest-retry.py, caves.py, chapter.py, feedback.py and the offline display test all pass.
- [ ] A real-time human playtest of the lesson's timing (dodge window) and both boards. A listener check of the two new themes.
- [x] 2026-12-08: read clues stay interactable (`forest.js` `reread`), verified in browser at the Abandoned District with the records board pending; regression PASS.

### 2026-12-08 Arunika dialogue batch (branch, Claude Code)
Details: `CHAPTER_II_REVISION.md` A.10.
- [~] New Arunika Entrance painting: integrated and seen in a game capture.
- [~] Dialogue rework (merchant, Abiyan, Bayu with the automatic sword swing, "genius"), Old Harun in the Abandoned District, the register on the lectern: forest.py plays through them all; seen in captures.
- [x] Bayu's workshop is locked until `ii_buckets` (browser check before and after).
- [~] Nine new Chapter II music cues: all decode in Chromium, and every cue mapping has a file. A listener review is still needed.
- [ ] Lore review: suggestions are waiting for the user's decision.
- [ ] Cleanup candidate: `dist/assets/backgrounds/arunika.webp` (the old legacy Arunika plate) is no longer referenced. Delete it only with the user's approval.
- [x] Regression in a scratch copy (2026-12-08): mechanics, forest-rules, forest.py, forest-retry.py, caves.py, chapter.py, feedback.py and the offline display test all PASS.
- [x] Lore review: suggestions 1, 2, 3, 5, 6 and 7 applied; 4 and 8 are waiting for the user (2026-12-08). caves.py and forest.py PASS.
- [x] 2026-12-08: Bayu's seal guess, his directions to the old district, Fatih→Nada, records reaction, and the cave oath lore (merchant). forest.py and caves.py PASS.
- [x] 2026-12-08: Arunika NPCs ask about the cave crossing; the gate name stays Heartwood. forest.py PASS.

### 2026-12-08 Heartwood dungeon batch (branch, Claude Code)
Details: `CHAPTER_II_REVISION.md` A.11.
- [~] Four Heartwood halls plus the chamber, re-rendered for realism; the halls have no painted gates. Seen in renders and captures.
- [x] Hall gates: each stays shut until its trial is done, then rises with the camera on it. Browser check in all four halls (blocked before, passed after); forest.py PASS.
- [~] Chamber trunk as one banyan mass with buttress roots; animated golden core and veins. Seen in renders and captures.
- [~] Rootbound King from the user's design: rig, outer glow, Stone Grasp, the new sweep. Every move captured (boss.py, phase 1–3, no JS errors); forest.py's bot defeats it; forest-retry.py PASS (three deaths).
- [ ] A human playtest of the boss's difficulty and of the grasp and sweep timing. Cleanup of the three unreferenced old images (ask first).

### 2026-12-08 Boss hands, chest seal, portal arrival (branch, Claude Code)
Details: `CHAPTER_II_REVISION.md` A.12.
- [~] Boss hand poses (open/fist/claw/grip/palm) and the chest seal that drops as the Royal Binding Device. Captured in every move and through the release; no JS errors.
- [~] Portal entry, crossing and arrival sounds; extended `fell` dialogue (EN/ID). A listener review is pending.
- [ ] A human playtest of the boss and the seal drop.
- [~] `underroot` music cue for the Heartwood halls: loads and decodes in Chromium, measured loudness matches the other cues. A listener review is pending.
- [x] Banner canon and the seal's lily mark; Abiyan's royal-waterworks lines (EN/ID). Seal checked in boss.py captures; forest.py PASS.

### 2026-12-08 The rift home and the gathering at the gate (branch, Claude Code)
Details: `CHAPTER_II_REVISION.md` A.13.
- [~] Guardian bow, `device` dialogue, chamber rift and the path drop, the gathering with 4 new NPCs, the letter via Ilham, the capital arrow at the district's right. All suites PASS; captures checked.
- [ ] Human playtest.

### 2026-12-08 Revision batch: combo, markers, gates, boss, seal (branch, Claude Code)
Details: `CHAPTER_II_REVISION.md` A.14.
- [~] Swing in Bayu's request restored; three-step visual combo after training (animation only). Captured.
- [~] Bayu arrow after Abiyan; gold markers over objective NPCs; Harun/lesson/Ilham/road lore lines (EN/ID). Captured.
- [~] Heartwood: no seal during "unsealed"; hall arrows at the open gates; Gearworks gate at the far end, door painted out; gears drawn as gears. Captured.
- [~] Rootbound King 1,000 HP with bigger, brighter telegraphs; First Seal cutscene; title cards dissolve. Captured.
- [ ] Human playtest of the longer boss fight and the new cutscene.

### 2026-12-08 Heartwood fixes, Harun's key, new Kingdom Overlook (branch, Claude Code)
Details: `CHAPTER_II_REVISION.md` A.15.
- [~] Balance-scale and flame props, the scales arrow at the open gate, roots block the Gearworks, boss roots closer, no seal on the district gate after the gathering, the key returned to Harun, "BAB 2 SELESAI" card. Captured.
- [~] Kingdom Overlook: user's painting + generated terrain, slow parallax, entry cutscene. Captured; mechanics, forest-rules, forest.py, forest-retry.py PASS.
- [ ] Human playtest of the overlook walk-in and the new dialogue.
- [ ] Chapter I dialogue lore review reported to the user (no edits yet); casual Indonesian pass pending.

- [~] Casual Indonesian pass for young speakers in both chapters (EN unchanged). Read-through by a native speaker pending.

### 2026-12-08 Lore fixes, dusk Overlook, breeze (Claude Code)
- [~] Chapter I lore findings 1, 2, 4, 5 revised (EN/ID).
- [~] Dusk Overlook painting (user), dusk terrain, falling leaves and breeze. Captured.
- [ ] The user's own playtest of Chapters I–II on Pages.

### 2026-12-08 Pixelcore terrain overlays (Claude Code)
- [~] The walkable ground of all 27 painted maps (14 Chapter I, 13 Chapter II) repainted with pixelcore and drawn over the paintings (`assets/backgrounds/terrain/`). Paintings unchanged; objects on the ground, water and every painted interactive object left as painted. Compared before/after on every map. mechanics, forest-rules, chapter.py, forest.py, forest-retry.py, feedback.py, caves.py PASS; scenery_registration 0 on every map except the known Overlook parallax; offline build PASS (display.py). Pushed to `main`.
- [ ] The user's look on Pages (healer and night grass read busier than the painting; the Light chamber ledge top gained moss).

### 2026-12-08 Playtest fixes (Claude Code)
- [~] Broken sword gone after it is claimed (probed: visible before, hidden after).
- [~] Iron-grey irrigation pipes; crisp records-board text; Rootbound King 1,600 HP; Overlook meadow tufts blend into the painting. Captured; suites PASS.
- [ ] The user's look on Pages.

### 2026-12-08 Chapter III, phases A2–A3 (branch, Claude Code)
Details: `CHAPTER_III.md` Part A.
- [~] A2 plumbing: 13 Chapter III maps on the user's paintings (no terrain overlay), the Overlook's Continue Journey arrow, chapter 3 state, the "BAB III · Mahkota yang Tak Layu" title, completion and saved free roam. `tests/capital.py` PASS (EN and ID).
- [~] A3 Dawn Rush (K): one press, wind-up inside the animation, ~48 px dash with i-frames, area cut on both sides (1.8×), 20 stamina, 5 s cooldown. Sunrise VFX, afterimages, touch button "Terjang", two SFX. Daffa's lesson on the royal road (one sheaf, two in one rush, through his swing on the flash). mechanics, forest-rules, capital.py, chapter.py, forest.py, forest-retry.py PASS. Captured.
- [ ] A4–A9 (Sendang to the night outside the walls), Chapter III creatures and music, the user's playtest.
- [~] A4 Sendang (2026-12-08): Suri's reply at the waystation (Pak Wiryo), Gendis and Mbok Sekar, the 7-C plate and crate, the Spring Pools board (7-pour minimum, BFS validator), the 7-C receiver and Daffa's "they're the ones paying". New NPC atlases and props. capital-rules, capital.py (EN, ID), mechanics, forest-rules, chapter.py, forest.py, forest-retry.py PASS. Captured.
- [>] A5 gate, upper city, healing hall (2026-12-08): design only, in SESSION_HANDOFF.md; no code yet.
- [~] A5 Puspakencana (2026-12-08): gate guards ("two travellers out of 7-B"), Pak Tarno, the Grain Yard board (6×6 sliding carts, 13-move minimum, 4,657 states, BFS validator), the cart ride past the guard into the Upper City; Bu Ratna, Ki Harsa, the unaging portraits; Tabib Wisesa and the dispatch dial ("7-B severed → 7-C"). Five NPC atlases. capital-rules, capital.py (EN, ID), mechanics, forest-rules, chapter.py, forest.py, forest-retry.py PASS. Captured.
- [~] A6 Royal Archive (2026-12-08): Archivist Pranata (new atlas, portrait column 27), the Register Catalogue board (shelf codes from the catalogue rules; each slip fits one of 168 shelves; brass tabs after two wrong pulls, Daffa's hint after three), the three files and Daffa's admission (he walks to Najwa's side first), the Erased Ink board (one route of light out of 320 desk settings, 7 changes from the start) revealing Empu Sangga, the drafting lectern and the catalogue cabinet as procedural props. `capital-rules`, `capital.py` EN and ID, `forest.py`, `forest-retry.py`, `chapter.py` PASS. Not yet: the user's playtest of the archive's pacing (budget ≈10 min).
- [~] A7 the Engine (2026-12-09): Lily Warden and Ash Shade (new atlases, shield and Crescent Break, SFX, Daffa's hint, Dawn Rush kills saved), enemies on the three Engine maps, the outflow marks, the Threads of the Flow board (one way to fill the 7×5 loom) with Inheritance named and explained, the Second Seal board (one true answer of 360) and its breaking cutscene, banner 2/3, `s.secondSeal`. capital-rules, capital.py EN and ID, mechanics, forest-rules, forest.py, forest-retry.py, chapter.py PASS. Captured in `qa/capital/07*`. Not yet: the user's playtest of the Engine's pacing (budget ≈13 min) and creature balance.
- [~] A8 the Crown, the prison and the night (2026-12-09): the Crown boss (new atlas from `tools/paint_crown.py`; slash, seal waves, register stamps, summoned wardens), a cinematic intro (descent from the throne, threads to the three lily conduits, title banner), three phases (wounds drain to 7-C and he heals; Crescent Break cuts the conduits; wounds stay, he kneels at 1 HP, Najwa's decisive blow), retry at the throne keeping the phase and refilling tonics to 5; the givers' prison and the cell door; the night outside the walls with Daffa by the fire, the letter to Harun, the living Ancient Map pointing to the ash lands, CHAPTER 3 COMPLETED. capital-rules, capital.py EN and ID, mechanics, forest-rules, forest.py, forest-retry.py, chapter.py PASS. Captured in `qa/capital/08*`–`09*`. Not yet: the user's playtest of the fight's length (budget ≈8 min) and balance.
- [~] A9 in part (2026-12-09): seven Chapter III score cues; road boars; Dawn Rush through a Lily Warden's shield edge (reeling, back bare); flowing white-gold threads from the Crown's staff; the Royal Muster (`muster.js`, two K beats with slow motion between). ID read-through of `capital-lines.js` done (one fix). capital-rules, mechanics, forest-rules, `capital.py` EN and ID PASS. Captured in `qa/capital/02g–02i`, `07*-warden-through`, `08m1–08m10`.
- [ ] A9 rest: regression (`forest.py`, `forest-retry.py`, `chapter.py`), `display.py` on the offline build, the ZIP, `main`; the user's playtest of the Muster and the fight's length.
- [~] Chapter III release (2026-12-09): the full journey with Chapter III on Pages, and the Chapter III page `…/ZABUZA-demo/bab3/` (New Journey starts on the royal road, own save slots). capital.py EN and ID, chapter3_page.py, chapter.py, forest.py, forest-retry.py, feedback.py, display.py (offline) PASS. ZIP regenerated.
- [ ] The user's playtest of Chapter III on Pages (≈1 hour budget; the Muster; the Crown fight's length).
- [~] Chapter III revision from the user's playtest notes (2026-12-09): starts in Sendang (title, "some weeks later" card, Pak Wiryo names the village); route sendang → spring → royal road → gate; spring arrow on the stone stair (up arrow); the road's lead-in and a four-stage Dawn Rush lesson with no boars until it ends; Dawn Rush reach 84 px; the boars move as one herd; benevolent pretext in Sendang; Najwa's realisation moved to the Threads of the Flow; re-readable 7-C plate and crate; atlas URLs carry the deploy revision (Pak Wiryo's missing portrait could not be reproduced locally; most likely a cached older portrait strip). Verification in SESSION_HANDOFF.md.
- [~] Chapter III R6–R8 (2026-12-09): Seal Keeper boss (Second Seal puzzle removed), six throne guards, no teleports, Crown 1,500 HP with lighter blows, 3-hit conduits, Crown cutscene effects, Chapter III balance pass, the seal question. `capital.py` EN/ID; the user's playtest pending.
