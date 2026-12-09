# Resume ZABUZA

The implemented Chapter I is playable from the title through the final saved completion screen. The most recent feature pass added the three optional keepsakes, distinct aqueduct and waterfall art, scripted approach/block movement and improved dialogue staging. The development tracker records remaining validation. Git is initialized at the repository root. Preserve the existing work and inspect the current branch before changes.

## Entry points
- dist/main.js orchestrates input, travel, quest interactions, saves, retries and cinematics. Game.travel and Game.afterEnter own scene entry. Game.interact dispatches quest actions. Game.blockBeat and Game.bossWon own the Guardian story beats.
- dist/story.js stores the ordered scene graph, English scripts, objects, positions and current objectives.
- dist/movement.js owns Najwa's controller and Daffa's autonomous follow, catch-up, evade and assist states. dist/combat.js handles enemies and all Guardian attacks.
- dist/cinema.js controls letterboxing, staged movement, reveal speed and dialogue timing. dist/render.js and dist/scenery.js render the world.
- dist/ui.js, dist/keepsakes.js and dist/progression.js own menus, studies, inventory, journal and local saves. Only Najwa responds to player movement input.
- tools/package_game.py produces the source ZIP and self-contained single-file game. Edit dist/ first, then regenerate.
- tests/chapter.py, tests/mechanics.mjs and tests/display.py cover the integrated journey, action rules and standalone display respectively.

## Run and verify
From the repository root run the following commands. For browser tests install Python Playwright and a Chromium binary, then set CHROMIUM if it is not at /usr/bin/chromium.

    python -m http.server 3000 --directory dist
    node tests/mechanics.mjs
    python tests/chapter.py
    mkdir -p work
    python tools/package_game.py --offline work/standalone.html
    python tests/display.py work/standalone.html

The browser tests use the actual build and ordinary keyboard/pointer controls. The chapter test advances fixed simulation frames for repeatability, exposes the game instance only inside its test response fixture and captures the ten JPEGs in qa/. Its save/reload, failure recovery and completion assertions passed. The timing is unsuitable as a play-length measurement. For the managed browser's file-URL restriction, the standalone display test serves the single exported HTML in memory and observes asset requests.

## Next three actions
1. Record a first-time player's timed path through each scene including time spent with the optional keepsake studies.
2. Check touch interaction on a physical phone and review the audio balance with headphones and speakers.
3. Tune only the issues those sessions identify, rerun the commands above and update the recovery files. Preserve the chapter ending and the reference-based protagonists.

## Current release checkpoint
The feedback revision supersedes the earlier puzzle and ending descriptions. dist/encounter.js runs the timed mid-fight dodge, Daffa’s broken-sword scene and the tap/J core finisher. dist/sanctuary.js owns the three-input trial, interpolated mirrors, failure pulse and gate reveal. dist/progression.js migrates v1 saves into a counted satchel. The main camera applies zoom to the illustrated world and dynamic actors together. Text and progression for the three seals, ancient forest and final conversation are in dist/story.js. The revised direction is recorded at the end of GAME_DESIGN.md.

The release checks additionally include:

    python tests/scenery_registration.py
    python tests/feedback.py

Use the same private Site identity in .openai/hosting.json. The source ZIP and self-contained HTML are regenerated after the docs and screenshots are updated.

## Latest second-revision state
Menu, bedroom and shop illustrations were replaced with newly generated adaptations of the user's composition. Tsuraya/Raihan names are active. The optional keepsake studies have no game entry points. Movement uses terrain(level,x) for the Teluknaga bridge. Ability controls are at bottom right, backed by the same keyboard action path. Loading is drawn during Game.travel with a running Najwa sprite and progress bar. GuardianSequence now accepts clicks only on the current blinking body target. The fifth successful target starts the collapse. Scene story and all physical prop positions are in story.js. Tests/chapter.py reflects the removed studies and clickable finish.

Run tests/mechanics.mjs, tests/chapter.py, tests/scenery_registration.py and the generated standalone display test before a future release. The current balance is 72/112/80 health for slime/wolf/wisp, 1100 Guardian health, 35 health per tonic, 0.75 seconds between light attacks and 2 seconds between grounded dashes.

## Latest checkpoint — original menu and Guardian revision
Keep the creator's two original PNGs in dist/assets/title. Save schema 3 records the lifetime tonic count and three mirror positions; the localStorage key stays compatible. GuardianSequence owns the ten-point finisher, Renderer projects the active target with the same camera as the boss, and combat.js owns the retreat/stomp/rain sequence. For release validation, run the mechanics, chapter, feedback and scenery-registration suites, then regenerate the offline ZIP and exercise tests/display.py on the resulting single HTML file. The chapter test drives the boss with keyboard inputs from tests/guardian-controls.js.

The latest combat tuning uses basicAttackCooldown in movement.js. Guardian supplies are initialized on arena entry. guardianTonicStock stores the exact retry stock, and guardianGiftSeen tracks the conversation independently. The remaining inventory persists across ordinary Continue. Raihan's item anchors and the planting-frieze marker are defined in story.js.

### Current revision
Guardian supplies now use flags.guardianTonicsGiven, and a retry keeps the remaining inventory. Older five-tonic arena saves migrate on load. The separate cinematic flag tracks whether the gift dialogue has been heard. Companion movement and assists are in movement.js. UI.showLocation docks the scene banner, and Game.rest restores the party during a blackout. actors.js selects the ancient sword atlas based on equipped equipment.

The bedroom awakening uses the existing gameplay sprite. Renderer stages its turn from lying down to sitting, draws the falling tear at the eye, and returns to the walking pose. The opening dialogue uses captions only. The language module handles story text before the typewriter and translates UI labels in place. Slot 1 uses the previous storage key. Guardian retry eligibility and the pending gift amount are recorded by guardianRetryState, then granted once on completion of the companion's dialogue.

### Sanctuary and post-chapter walking
Sanctuary initializes the four quarter-turn mirrors on entry and saves the starting layout in mirrorStart for reset. linkedTurn determines which neighbor moves using the selected mirror’s orientation before the turn. lightPath traces the polished face and copper backing of each mirror during animation. The optics and all starting configurations are covered in tests/mechanics.mjs. Game.finish saves the completed chapter, shows the completion title, and returns control to Najwa. Game.start loads completed slots into the overlook through the normal travel path.

## Chapter II handoff

Read CHAPTER_II.md and the Chapter II reference solutions in GAME_DESIGN.md. The game continues from the east edge of the nighttime hill after Chapter I. Run node tests/mechanics.mjs, node tests/forest-rules.mjs, python tests/chapter.py, python tests/forest.py and python tests/forest-retry.py. Browser tests require Python Playwright and Chromium. Only test fixtures expose an observer. No chapter selection or debug skip is shipped.

Forest-story owns objectives and map data. Forest-lines stores the canonical bilingual conversations. Forest coordinates the shared inventory, milestones, workshop, training and ending. Forest-puzzles owns the deterministic boards and validators. Rootbound owns attack timing, regeneration and bindings. Production remains buildless in dist. Run python tools/package_game.py to refresh the downloadable offline edition after changes.

The release was exercised through both endings, save reloads and touch retries. First-time duration and difficulty on real players remain unmeasured. See PROGRESS.md for the verification boundary.

## Cross-agent handoff — 2026-12-07 audit (Claude Code)

Last completed task: a read-only audit of the whole project at commit `88579ff`, with no gameplay, code or asset changes. Added CLAUDE.md as the shared durable context for Claude Code and Codex. AGENTS.md now points Codex to it. Read CLAUDE.md §1 for the session-start order and the precedence rules between layered documents.

Current unfinished task: none in progress. The user is about to provide a new set of Chapter II revision instructions. Wait for them before changing gameplay or assets.

### Verified state
- `main`, `origin/main` and the working branch all pointed to `88579ff` at the time of the audit. `dist/downloads/ZABUZA.zip` matched the working tree byte for byte (167 entries).
- `node tests/mechanics.mjs`: PASS.
- `node tests/forest-rules.mjs`: PASS. Covers tonic counts 0/1/2/4/8 and 6 gate solutions out of 12,376 placements.
- `python tests/chapter.py`: PASS (78 s).
- `python tests/feedback.py`: PASS.
- `python tests/forest.py`: PASS (93 Chapter II objectives in order, then reload and free roam).
- `python tests/forest-retry.py`: PASS.
- `tests/display.py` on a freshly packaged standalone HTML: PASS.
- `python tests/scenery_registration.py`: **FAIL**. ferrybank 3.9 % and heartwood 4.1 % pixel mismatch while scrolling. The overlook failure (85 %) comes from intentional parallax the test doesn't exempt. All Chapter I scenes are 0 %. This suite was missing from the earlier Chapter II command list.
- The browser suites overwrite the tracked captures in `qa/`. The audit ran them in a scratch copy, so `qa/` is unchanged. In the cloud container, install Python Playwright and set `CHROMIUM=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.

### Findings awaiting the user's direction
Full detail is in CLAUDE.md §10.
- Chapter II panorama plates are 259 or 166–168 px tall and stretched to the 360 px stage, so they look upscaled.
- The chamber plate is drawn with a non-uniform aspect.
- Foreground elements in Arunika, Everwold and Heartwood are oversized next to the characters.
- Bark enemies are a tinted slime.
- Daffa's progressive hints are missing from six puzzles.
- The Chapter II completion overlay shows two lines, not three.
- Four place subtitles are untranslated, and every Chapter II map shows "Scene II".
- Chapter II has no new music cues.

Tooling hazards, detailed in CLAUDE.md §9:
- `tools/paint_actors.py` would drop the Chapter II portraits.
- `tools/package_game.py` always rewrites the release ZIP.

### Next three actions
1. Receive the user's Chapter II revision brief. Map each instruction to the files in CLAUDE.md §5 and to the open findings in §10, and record the plan in PROGRESS.md before implementing.
2. Implement in small, checkpointed units. Rerun the Node suites after each change, and the relevant browser suite in a scratch copy. Inspect fresh captures before marking anything `[x]`.
3. Before release, run every suite including scenery registration (fix or explicitly scope the panorama exemption), check both chapters' retry and saved free roam, update all handoff files, then regenerate the release ZIP.

## Chapter II major revision — 2026-12-07 (Claude Code)
The user sent a major Chapter II revision brief, stored verbatim in `CHAPTER_II_REVISION.md`. It overrides older specs where they conflict. An audit confirmed that none of it existed yet; the user asked Claude Code to implement it from the start. The live tracker is Part A of that file. Update it after every unit.

### Next three actions
1. Stage 2: build the procedural asset generator (`tools/paint_chapter2.py`) at native stage density, starting with the wide Campfire Hill morning plate. Inspect it in-game before moving on.
2. Stage 3: the opening wake-up cutscene by the fire, then the drag-and-drop pulley board and the Perahu Getek crossing.
3. Keep `node tests/mechanics.mjs` and `node tests/forest-rules.mjs` green after each change, and run the browser suites in a scratch copy.

## 2026-12-07 (Claude Code) — art direction settled: user supplies GPT backgrounds
- The pxl-skill remake of Campfire Hill was rejected by the user ("still ugly"). It was not committed. The user generates the Chapter II backgrounds and large elements with GPT from `ART_BRIEF_CHAPTER_II.md` (now marked ACTIVE) and uploads them to `art-inbox/`.
- The layered parallax renderer (`dist/scenery.js` `layered`, `drawForeground`) is ready to receive the art. `dist/assets/backgrounds/ch2/dawn-*.png` are interim procedural plates and must not ship.
- Next three steps: (1) engine work that doesn't depend on art: a global objective sequence across maps, map links, NPC persistence (the Nada fix), save migration; (2) caves, gates and the 10-mistake Daffa guide; (3) the 7×7 irrigation board and the drag-and-drop pulley board, plus their tests. When images arrive in `art-inbox/`, add `tools/integrate_art.py` and integrate kit A first.

## 2026-12-07 (Claude Code) — engine pass: global sequence, Arunika areas, caves
- Done and tested: see `CHAPTER_II_REVISION.md` A.7. Art scope: the user sends only backgrounds (`*-backdrop`, `*-ground`); the agent draws every element, NPC and monster in code.
- Next three steps: (1) new NPC atlases for Fatih, Nada, Bayu and Abiyan (80×56 cells, 10×14 rows, about 25 px, Najwa/Daffa proportions), plus portraits; (2) the drag-and-drop raft pulley board and the 7×7 irrigation board with their validators; (3) the wake-up cutscene and the raft crossing with water, once the hill and river backgrounds arrive.

## 2026-12-07 — Claude Code: river painting 4, pause before the raft pulley board

Pushed to `main` (Pages) at the user's request, commit `0dcb75e`: Chapter II backgrounds through Abandoned Royal Supplies (temporary GPT art, `tools/integrate_art.py`), the four redrawn NPCs, the Campfire Hill wake-up (`dist/camp.js`), the Perahu Getek crossing (`dist/getek.js`) re-laid to the user's fourth river painting (landing stage and pulley frame on the flat right bank). `node tests/mechanics.mjs`, `node tests/forest-rules.mjs` and `python3 tests/forest.py` pass.

Not finished: `dist/getek-board.js` (drag-and-drop raft pulley board, §7) is committed but not wired; the ferry still opens the old `Workshop` board. Its clue text is `MANUAL` in that file.

Next three steps:
1. Wire `GetekBoard` for `o.board==='ferry'` in `forest.js`, switch the notice board text in `forest-story.js` to `MANUAL`, add an exhaustive `getekCheck` solver test to `tests/forest-rules.mjs` (drop 'ferry' from the Workshop ids), and drive it with pointer events in `tests/forest-inputs.js` `board('ferry')`.
2. Capture and review the board (desktop and touch), then cave gates, lamps and tablets, and the Supplies props (task list in the summary of this session).
3. New Everwold monster atlases (wolf, insect, root creature) to replace the recolours and the sepia slime; then PROGRESS.md, CHANGELOG.md, ASSET_MANIFEST.md and CHAPTER_II_REVISION.md Part A.

### Review page (user request, same day)
`dist/review/river.html` is a review-only page the user asked for: Chapter II from Campfire Hill — Morning to the river crossing. It runs the released modules unchanged (main.js is fetched and imported with absolute specifiers), keeps its saves under the `zabuza.review.river:` localStorage prefix, seeds a finished Chapter I save, travels to `dawn` as Continue Journey does, and shows an end panel when the route reaches Everwold. It is not linked from the game and `tools/package_game.py` skips it. Remove it, or widen its end point, as the user decides.

## 2026-12-07 — Claude Code: Chapter II finished up to Abandoned Royal Supplies
All of the user's batch is done and tested (see `CHAPTER_II_REVISION.md` A.8). The work is committed on `claude/nice-babbage-5l0sq3` and pushed to that branch, **not** to `main`. Pages still shows `0dcb75e`. Push to `main` only when the user asks. The review page `dist/review/river.html` still ends at the river.

Next three steps:
1. If the user asks, push to `main`, and widen `dist/review/river.html` to end at Supplies (wrap `forest.go` at `arunika` instead of `everwold`).
2. Arunika to the same standard: its GPT backgrounds, the 7×7 pipe-irrigation board (drag/rotate, flow animation, exhaustive validator), and props drawn in `forest-art.js` with the `R` ramps.
3. Training and forge, the evidence board, then Heartwood, the Chamber and the Overlook (§19, §20), followed by a full regression and the docs.
- Update, same day: at the user's request (they'll review the whole game and send revisions), `bf970a2` was fast-forwarded to `main` and deployed to Pages. The push run hit a transient GitHub artifact error, and its re-run found two artifacts. A fresh `workflow_dispatch` run (47899348581) succeeded. Wait for the user's revision list before starting on Arunika.

### Chapter II page (user request, same day)
`dist/chapter2/index.html` (Pages: `/chapter2/`) is a copy of the river review page without its end point. It starts at Campfire Hill — Morning from a seeded, finished Chapter I and plays to the end of Chapter II, with saves under the `zabuza.chapter2:` localStorage prefix, apart from the main game's slots. It isn't linked from the game, and `tools/package_game.py` skips it.

## 2026-12-07 (late) — revision batch from the user's test notes (branch only, not on main)
Done, uncommitted until now:
- The Chapter II title card now fades in on black before the Campfire Hill wake cutscene; Everwold Entrance no longer shows it.
- Getek board: the tap-select ring is gone (it was the stray circle); parts are dragged only, with whole-cubby hit areas; press/drag state is cleared on pointer cancel and during animations.
- Najwa and Daffa walk (legs move) while boarding the raft.
- A new Everwold merchant NPC (kind `trader`, `trader.png`, the old caping design) replaces Fatih there and stays put. He asks their business and explains that only Arunika folk know the way through the caves.
- Fatih at Arunika Entrance is now a young man (`fatih.png` redrawn). He asks how they arrived, and explains the village. Nada gains the "why is the village hard to reach / the main road was closed" exchange. Abiyan's first talk is now only an introduction; the bracelet gift line stays, because the goodbye refers to it.
- Each cave rerolls its correct gate on every arrival (`cave-rules.js` `arrive`).
- The waterworks puzzle is `dist/irrigation-board.js`: an 8×6 rotate-the-pipe board with one tank, green pipes, blue water with bubbles, a rising tank level and SFX (`pipe-turn`, `pipe-fill`). The shortest route is 29 squares (seed 224). The "clean the channel" objectives are removed. New waterworks props are in `forest-art.js` `waterArt`.
- New backgrounds for Arunika Residential (1700×360) and Waterworks (1300×360) were built with the pixelcore engine at stage density. The sources are in `tools/pixelcore/`, and `scenery.js` draws them 1:1.

Tests in a scratch copy: mechanics, forest-rules, forest.py (full Chapter II plus free roam) and caves.py PASS. forest-retry.py FAILS only because it still looks for the old ferry-board sockets: update it to drag the getek parts.

Next steps:
1. The user wants the Arunika backgrounds split by puzzle. The open question is how far: the Abandoned District holds the records board together with the documents, the carving and the Heartwood gate. Wait for their choice of split and names.
2. Update `tests/forest-retry.py` for the drag-based getek board and re-run every suite. Then run chapter.py and feedback.py.
3. Update CHAPTER_II_REVISION.md Part A (A.9). Push to main and deploy only when the user asks.

## 2026-12-07 (night) — Arunika batch (branch `claude/nice-babbage-5l0sq3`, not on main)
Done: the user's four Arunika paintings; pixelcore Arunika objects; pixelcore art for the waterworks board; a new drag-and-drop Missing Records board (`records-board.js`); the five-stage Crescent lesson (`training.js`) with Daffa sitting it out; a pixelcore Crescent Break effect; the objective HUD with its place; Abiyan running in at the Heartwood gate; `arunika` and `abandoned` themes. See `CHAPTER_II_REVISION.md` A.9.
Notes for the next agent:
- Modules that load an image at import (`arunika-art.js`, `irrigation-board.js`, `records-board.js`) guard `typeof Image` so the Node suites can import them. Write asset URLs as `new URL('./assets/…',import.meta.url)` without `.href`: the offline packer rewrites that expression to a string.
- The irrigation canvas carries `data-turns` (its current turns), which `forest-retry.py` reads.
- The pixelcore board sources are in `tools/pixelcore/boards/main.js`. A point light made the records render blotchy, so it uses flat ambient light plus a painted lamp glow.
- "Every puzzle" in the brief was read as the Arunika puzzles (waterworks and records). The Workshop DOM boards (offerings, counterweight, gears) are unchanged.

Next three steps:
1. Wait for the user's review of this batch. Push to `main` only when asked.
2. If they want it, give the Heartwood boards (offerings, counterweight, gears) the same pixelcore canvas treatment.
3. A human playtest of the lesson's dodge timing and both Arunika boards on a phone.

## 2026-12-08 — Clues stay readable (branch)
The user asked that puzzle clues stay interactable once read and while their puzzle is under way. `forest.js` `reread(o)`: an objective with a `note` (`read()`/`clue()` in `forest-story.js`) whose flag is set stays eligible and replays its text without completing anything again. `render.js` gives it no amber "!". This covers the notice board, Supplies evidence, the diagram and reservoir, the five documents, the Heartwood riddles and the device. Interaction is still refused while creatures are near. Suites in a scratch copy: mechanics, forest-rules, forest.py, forest-retry.py, caves.py and chapter.py PASS.
Next three steps: unchanged from the section above.
- Update, 2026-12-08: at the user's request, `f589738` was fast-forwarded to `main` for the `/chapter2/` page. The push run hit the same transient artifact error as before; a `workflow_dispatch` run (47966117969) deployed it successfully.

## 2026-12-08 — Arunika dialogue batch (branch `claude/nice-babbage-5l0sq3`, not on main)
Done (see `CHAPTER_II_REVISION.md` A.10):
- The user's new Arunika Entrance painting.
- Reworked merchant, Abiyan and Bayu dialogue. Bayu's automatic sword swing is a `swing` ride in `forest.js`.
- Old Harun (`harun`) in the Abandoned District in place of Nada, and the royal register on the lectern for Teluknaga.
- The forge link is locked by `needs:'ii_buckets'`.
- Nine new Chapter II cues. `audio.js` no longer gives any Chapter II scene a Chapter I cue. The post-boss chamber uses scene key `sealed`.

Notes:
- The user said "grassroot gate". The game keeps the existing name, "Heartwood gate". Ask whether to rename it.
- `dist/assets/backgrounds/arunika.webp` is now orphaned (cleanup candidate; ask first).

Next three steps:
1. The user decides on the lore-review suggestions (sent in chat). Apply only those they approve, in both languages.
2. A listener review of the nine new cues. Re-render any cue with `python3 score.py <cue>` in `dist/assets/audio`.
3. Push to `main` and the `/chapter2/` page only when the user asks.
Tests in a scratch copy: mechanics, forest-rules, forest.py, forest-retry.py, caves.py, chapter.py, feedback.py and the offline display test all PASS.
- Update: lore suggestions 1, 2, 3, 5, 6 and 7 applied (A.10). Suggestions 4 and 8 are waiting for the user's answer. caves.py and forest.py PASS.
- Update: Bayu's seal guess and directions, Fatih→Nada, the records reaction and the cave oath lore are applied (A.10). Still open: whether to rename to "grassroot gate", and whether to delete the orphaned `backgrounds/arunika.webp`.
- Update: Arunika NPCs ask about the cave crossing. The gate name stays Heartwood (user decision). Still open: deleting the orphaned `backgrounds/arunika.webp`.

## 2026-12-08 — Heartwood dungeon batch (branch `claude/nice-babbage-5l0sq3`, not on main)
Done (see `CHAPTER_II_REVISION.md` A.11):
- Realism re-render of all four halls and the chamber.
- The halls have no painted gates. Each trial raises a portcullis gate (`hall-gate.js`). The rise waits until the board has closed; the camera then turns to the gate and Daffa comments.
- The chamber trunk is one banyan mass. `heart-core.js` animates the golden core and its veins.
- The Rootbound King uses the user's design, rigged in `rootbound.js`. New Stone Grasp; the reworked sweep. The bot in `tests/forest-inputs.js` steps out from under a grasp.
- The Gearworks nook left of the chamber door is the resting place (the `rest` objective, 1290). It is not a gate.

Next three steps:
1. The user reviews the boss in play (difficulty, grasp and sweep timing) and the new trunk.
2. Ask before deleting `bosses/rootbound.png`, `backgrounds/heartwood.webp` and `backgrounds/chamber.webp`.
3. Push to `main` only when the user asks. Regenerate the ZIP as the last release step.
Tests in a scratch copy: mechanics, forest-rules, forest.py and forest-retry.py PASS. Hall gate browser check PASS.

## 2026-12-08 — Boss hands, chest seal, portal arrival (branch `claude/nice-babbage-5l0sq3`, not on main)
Done (see `CHAPTER_II_REVISION.md` A.12):
- `tools/rootbound/hands.py` draws four new hand poses and the royal seal. `extract.py` builds the sheet and writes `dist/rootbound-rig.js` (generated; `rootbound.js` imports RECT from it).
- The seal sits on the chest; after the last binding it pops off and lands at the device pickup (x 800). Only then does `freeKing()` run.
- Portal sounds `portal-enter`, `portal-travel` and `otherworld` in `audio.js`, played from `portal.js`. The `fell` dialogue has 8 lines.

Next three steps:
1. The user plays the boss and the portal arrival (hand poses, the seal drop, the sounds).
2. Ask before deleting `bosses/rootbound.png`, `backgrounds/heartwood.webp` and `backgrounds/chamber.webp`.
3. Push to `main` only when the user asks. Regenerate the ZIP as the last release step.
- Update: new `underroot` cue for the four halls (score.py). At the user's request this batch goes to `main` for the `/chapter2/` page.
- Update: banner canon decided (sun on cream = Arunika, gold lily on maroon = kingdom, gold gear on brick red = Bayu's sign). Seal mark → gold lily. Abiyan's waterworks lines. If new art adds banners, follow this rule. Not yet on `main`.

## 2026-12-08 — The rift home and the gathering (branch `claude/nice-babbage-5l0sq3`)
Done (A.13): after the seal, `homeward()` opens a rift in the chamber; `Drop(…,BACK)` throws them out on `heartwoodPath`, which sets `ii_back`; the district's crowd (`CROWD` in forest-story.js) and the `gather` scene; `write` and `deliverLetter` (Ilham) on the district; link to the overlook at x 1050. `restore()` migrates the old return.
Next three steps:
1. The user's next revision list (same day): Najwa's swing animation, a 3-hit idle attack animation after training, Bayu's-workshop arrow only after Abiyan, objective markers over NPCs, Harun's lore, the gate still drawn sealed after unlocking, Heartwood arrows in front of open gates, gear pickups drawn as gears, the door shape in the Gearworks, boss HP, a seal cutscene, a dialogue review, bigger boss effects, a fade after title cards.
2. Push to `main` only when the user asks.
3. Ask before deleting the orphaned assets.

## 2026-12-08 — Revision batch: combo, markers, Heartwood gates, boss, seal (branch `claude/nice-babbage-5l0sq3`)
Done (A.14):
- `movement.js` `combo` + `crescent-fx.js` `comboPose`/`drawCombo`: a visual 3-step chain after `ii_training`. The swing ride keeps `p.action`.
- `questMark()` in `forest.js` draws gold markers over NPCs holding a pending objective. The waterworks→forge link `needs:'ii_abiyan'`.
- `eligible()` hides a hall's forward link until every gate in `HALL_GATES` for that scene is open and has stopped moving. Links sit at the gates (heartwood and shrine at 1000; scales keeps 1050 after its mid-hall gate). The Gearworks gate and the chamber link are at 1384. Arrows (`marks`) are drawn after `forest.draw` in `render.js`.
- The door is painted out of `heartwoodWorks.webp` (wall courses copied down, base band from x 600). `rooms.py` no longer has `door=1392`.
- `rootbound.js`: `max=1000`; larger telegraphs and effects (draw only; hitboxes unchanged).
- `seal-break.js`: `SealBreak` ride (`kind:'sealbreak'`) and `drawBrokenSeal`. `banner()` always dissolves.
Next three steps:
1. The user playtests the boss length and the seal cutscene.
2. Push to `main` only when the user asks; regenerate the ZIP as the last release step.
3. Ask before deleting the orphaned assets (`bosses/rootbound.png`, `backgrounds/heartwood.webp`, `backgrounds/chamber.webp`).

## 2026-12-08 — Heartwood fixes, Harun's key, Kingdom Overlook (branch `claude/nice-babbage-5l0sq3`)
Done (A.15):
- `forest-art.js` `balanceScale`, `flameBowl` (animated in `props.js`); `hall-gate.js` scales gate at 1000; root clamp in `forest.js` tick for every pending `root`; `rootbound.js` phase-2 roots at `mid±120`.
- `complete('gather')` removes the Heartwood key; `restore()` gives it back to saves between unlock and gather. `drawSeal` only before `ii_unlock`.
- Overlook: `scenes.overlook={layers:[['bg',.37],['ground',1]]}`; `forestMaps.overlook.start=1480`; `after()` starts the `arrive` ride (walk to the capital objective at 1690), which calls `interact()`. Bot: captures `ii_capital` during the walk-in's dialogue, `o.root` approach.
- `overlook-bg.png` is the user's painting (source zip `background_endbab2.zip`, "Kota Fantasi di Atas Awan.png", 2172×724): crop rows 124–600, LANCZOS to 1579×346, placed at y 14 with the top row stretched above. Treat as a user asset.
Next three steps:
1. Tell the user the Chapter I lore findings and wait for their decisions before editing.
2. Casual ("gaul") Indonesian pass across Chapters I–II for young speakers; elders stay warm. Then regression.
3. Ask before deleting the now-unused `backgrounds/overlook.webp` and `props/overlook-ledge.png`. Push to `main` only when asked.

Update (same day): casual Indonesian pass done for young speakers (id-story.js, forest-lines.js, forest.js). Chapter I lore findings were reported to the user, no edits; wait for their decisions.

## 2026-12-08 — Lore fixes, dusk Overlook, breeze; pushed to `main` at the user's request
- `story.js`/`id-story.js`: shop (piece → inscription, death → unseen binding, curse instead of the Teluknaga thread), inscription (open hand), lucky (worn stone).
- `overlook-bg.png` is now the user's dusk painting (zip `background_endbab2_2.zip`, crop rows 0–626, LANCZOS to 1247×360). `scenes.overlook` bg rate .25, `air:'breeze'` (`breeze`, `breezeFront`, `leaf` in scenery.js; `drawForeground` takes time and reduced). Overlook gust in `audio.js`.
Next three steps:
1. The user playtests Chapters I–II on Pages and sends revisions.
2. Finding 3 (Daffa's "change everything") was left as it is by the user's choice.
3. Ask before deleting the unused `backgrounds/overlook.webp` and `props/overlook-ledge.png`.

## 2026-12-08 — Pixelcore terrain overlays (branch `claude/nice-babbage-5l0sq3`)
- `scenery.js`: `TERRAIN` set, `loadTerrain`/`terrainOf`. Panoramas draw the overlay at `-scenicCamera`; Chapter I registered layers paint it onto the layer canvas (cache keyed by the terrain image). Missing file → the painting alone.
- Pipeline in `tools/pixelcore/terrain/`: `dump.py OUT` (terrain requests blocked) → `prep.py BASE MAPS` (`SPEC` per map: `top`, `use`, `keep`, `hard`, `force`, `water`, `greenTo/greenSat`, `tol`, `key`) → copy `maps/` and `main.js` into a pixelcore project (`new-project.mjs --kind still`), serve it, `render_all.sh WORK PORT OUT` → `compose.py BASE MAPS OUT dist`. About 1–1.5 min per map.
- Hazards: `main.js` fills holes from the row before baking (the bake otherwise eats or darkens px beside kept objects); marks must be ≥2 px (the join pass removes 1 px). Grass and dirt take the painted tone step; wood uses the zone with procedural planks. The Overlook ground was not replaced.
Next three steps:
1. The user looks at the terrain on Pages; tune per map in `SPEC` (a `keep`/`hard` box for anything wrongly covered).
2. Ask before deleting the unused `backgrounds/overlook.webp` and `props/overlook-ledge.png`.
3. Regenerate the ZIP at the next release.

## 2026-12-08 — Playtest fixes (sword, pipes, records text, boss HP, Overlook grass)
- `forest-story.js` `broken` has `claimed:true`; `forest.js visible()` hides a `claimed` object once its flag is set (it stays visible before).
- `tools/pixelcore/boards/iron_pipes.py SRC DST` recolours the pipes of `waterworks-board.png`; it was applied in place. If the board art is re-rendered with pixelcore, run it again.
- `records-board.js` draws at `S=4` with `setTransform`; `.records .getekCanvas{image-rendering:auto}`.
- `rootbound.js` `max=1600`. `paint_terrain.py` meadow tufts and shaded rim.
Next three steps:
1. The user looks at these on Pages.
2. Ask before deleting the unused `backgrounds/overlook.webp` and `props/overlook-ledge.png`.
3. Regenerate the ZIP at the next release.

## 2026-12-08 — Story outline (docs only)
- `STORY_OUTLINE.md` holds the lore beyond Chapter II from the discussion with the user: §1 agreed, §2 proposals awaiting the user's confirmation, §3 open questions. Nothing in it may reach player-facing Chapter I–II text.
Next three steps:
1. The user confirms or changes the proposals in `STORY_OUTLINE.md` §2; record the decisions in a new dated section there.
2. Decide the open questions in §3, first Daffa's goal for Zabuza.
3. Then draft the Chapter III brief (maps, NPCs, puzzles) from the outline.

## 2026-12-08 — Chapter III A2–A3 (Claude Code)
Chapter III is built on the branch only; `main` stays at Chapter II until Chapter III is playable end to end.
Next three steps:
1. A4 Sendang: the waystation letter from Suri, new NPCs (Mbok Sekar, Gendis, the waystation keeper) with new atlases, the 7-C plate and crate, the Spring Pools board with a validator in `tests/`.
2. Chapter III creature atlases (road and Sendang first), then enemies on the royal road so Dawn Rush gets used outside the lesson.
3. Keep `tests/capital.py` walking the whole chapter; run every suite in a scratch copy before any push to `main`.

## 2026-12-08 — Chapter III A4 Sendang (Claude Code)
Branch only; `main` stays at Chapter II. The user wants Chapter III finishable in about one hour; keep each map inside its budget in `CHAPTER_III.md` §3.
Next three steps:
1. A5 gate: guards turning back "anyone from 7-B", the Grain Yard sliding-cart board (BFS validator), the ride in on the empty cart.
2. A5 upper city and Hall of Healing: unaging portraits, townsfolk, the dispatch dial "7-B: SEVERED → rerouted 7-C", a healer NPC (new atlases).
3. Chapter III creatures for the road, then the Engine.

## 2026-12-08 — Paused at the start of A5 (Claude Code)
The user asked to stop here and resume later. A4 is committed (`af59f98`). A5 has no code yet; this is the design worked out so far, for whoever picks it up.

**capitalGate** (~6 min, ground 312; granary sheds on the left, the inner gate arch around x 940):
- First-arrival line: the walls, the aqueduct running full.
- Group 1: gate guards (new `guard` atlas: maroon tabard with a gold lily, steel cap, spear). One objective NPC at about x 905, a second guard drawn by `Capital.draw` at about x 990 facing left. They want a road pass and are looking for "two travellers from 7-B".
- Group 2: Pak Tarno the carter (new `carter` atlas: caping, rolled lurik sleeves, a towel round the neck). His grain cart is stuck in the jammed yard and he's late for the palace kitchens. The sacks are stencilled SENDANG: the grain still goes uphill.
- Group 3: the **Grain Yard** board (rush-hour style sliding carts, 6×6, his cart on row 2, exit to the right). The rules go in `capital-puzzles.js` (`YARD`, slide, moves, BFS `yardSearch`) and the validator in `capital-rules.mjs`. Aim for a 12–16-move minimum.
  - The random generator in the scratchpad was too slow (BFS ×40 000). Generate fewer candidates, or hand-author a layout and check it with BFS.
- The cart ride as a `Forest.ride`:
  - Hide Najwa and Daffa with `ride.warp={najwa:{alpha:0},daffa:{alpha:0}}` (`render.actor` skips alpha ≤ 0), and move `g.p.x` along with the cart so the camera follows.
  - Tarno walks between the shafts. A short guard check at the gate, then travel to `capitalSquare`.
- The cart itself is procedural (`capital-art.js`).

**capitalSquare** (market on the left, fountain at the centre, colonnade wall on the right):
- First-arrival line: they climb out of the cart; nobody's coughing.
- One group:
  - **Unaging portraits** on the colonnade wall, about x 960 (procedural triptych, promptHeight about 90);
  - **Ki Harsa** (new `harsa` atlas: an old gentleman with a cane and stoop like Harun, white hair, blangkon, cream beskap). He has aged normally, but the king looked the same when he was a boy;
  - **Bu Ratna** (new `ratna` atlas: fruit seller at the stall, about x 170). Proud of the harvests that "come up from the provinces every week".

**capitalHealing** (empty beds, a central alcove at about x 540):
- **Tabib Wisesa** (new `wisesa` atlas: white robe with a gold lily band, white cap). Sincere and knows nothing: "Come in sick, go home well… Where does it go? It goes away. That's what healing is."
- The **dispatch dial** in the alcove: a brass lily device with an animated needle and a red lamp. It opens a close-up viewer on the `CapitalBoard` base with these rows:
  - "7-A — SPENT" (no place named);
  - "7-B ARUNIKA · TELUKNAGA — SEVERED";
  - "→ rerouted 7-C SENDANG — ACTIVE".
- Then Najwa and Daffa talk, and the next objective is the archive.

**Wiring for each new NPC:**
- `PALETTES`, `HEADS`, torso branch, back and front sleeve dicts and hand pose in `tools/paint_chapter2_npcs.py`. Add Harsa to the stoop, cane and slow-step cases alongside nada and harun.
- `PEOPLE` (in both the tool and `actors.js`), then `--write --only guard,carter,harsa,ratna,wisesa`.
- `cinema.js` `portraitKind`, the `render.js` actor→speaker map, `audio.js` talk pitch, `MARK_LIFT`, `capitalNames`, `capitalAmbient`.
- Every string in EN plus casual ID.

Next three steps:
1. The Grain Yard rules, validator and board, plus the five NPC atlases.
2. The gate objectives, the cart ride, and the square and healing-hall objectives with the dial viewer.
3. Extend `tests/capital.py` through A5, run the regression with `reg.sh`, then docs, commit and push.

## 2026-12-08 — Chapter III A5 implemented (Claude Code)
A5 is in (see `CHAPTER_III.md` Part A). Everything in the "Paused at the start of A5" section above is now built as designed. Two differences: Tarno's cart carries Sendang grain in, rather than going out empty, and the dial viewer is read with a tap, not solved.
Next three steps:
1. A6 Royal Archive: Juru Tulis Pranata (new atlas), the Register Catalogue board (shelf-code deduction with an exhaustive validator), Daffa's admission about his mother's register, then the Erased Ink board (lenses and a lamp read *Empu Sangga*) and the service stair.
2. A7 Engine: Lily Warden and Ash Shade creature atlases, the Threads of the Flow board, the Second Seal evidence board (2/3).
3. Road creatures for Dawn Rush on the royal road; keep each map inside its time budget (`CHAPTER_III.md` §3).

## 2026-12-08 — Chapter III A6 implemented (Claude Code)
A6 is in (see `CHAPTER_III.md` Part A). The archive runs: Pranata (x 860) → the catalogue cabinet (x 640, three slips) → the files and Daffa's admission → the drafting lectern (x 290, Erased Ink) → the service stair at x 30 to the Engine.
- Catalogue rules: LINE is the village's dispatch line (Heartwood goes under Arunika); the year is the realm's count, 412 now. Answers: 7-B·survey·372, 7-C·designation·412, 7-B·givers·392.
- Daffa's admission follows `STORY_OUTLINE.md` 8h: his mother told him she was an Arunika giver and that the cave "knows our blood"; he knew since the cave; "no more halves". It does not reveal how she died; that stays for later.
- Pranata asks for no slip on the givers: Daffa does ("…Write that one too.").
Next three steps:
1. A7 Engine: Lily Warden and Ash Shade creature atlases and combat in `engineChannels`/`engineThreads`.
2. The Threads of the Flow board (unique solution, Inheritance revealed in full) and the Second Seal evidence board (2/3).
3. Road creatures for Dawn Rush on the royal road; keep each map inside its time budget (`CHAPTER_III.md` §3).

## 2026-12-09 — Chapter III A7 implemented (Claude Code)
A7 is in (see `CHAPTER_III.md` Part A). The Engine runs: `engineChannels` (two shades and a warden, then the outflow marks at x 488) → `engineThreads` (the loom board at x 300, then a warden and two shades before the way on) → `engineSeal` (a shade and a warden, the seal board at x 540, the cutscene, 2/3) → the conduit stair to `palaceThrone`.
- Lily Warden: 150 HP, slow; while shielded every cut and Dawn Rush rings off (`clang`, no damage) and Daffa's assist skips it; Crescent Break splits the shield (−20 HP, `shield-break`), after which it fights bare (`lilywardenbare` atlas). Ash Shade: 64 HP, quick.
- Threads of the Flow: the Crown → 7-C Sendang, the Hall of Healing → 8-A, the court mages → 6-D, the Upper City → 8-B; 7-A drawn as a spent, frayed line. Once it runs, each thread shows what it carries (years · death, fevers, spell-burn, aches · grief).
- Inheritance: named by Daffa ("My mother had a word for this"), as the givers' old way turned inside out. It still does not reveal how his mother died.
- Second Seal answers: the blueprint (who drew the Engine), the 7-C receiver (who carries it), the portraits (who lives on years not his), the givers' register (who was struck out). Distractors: the Heartwood survey and the dispatch dial.
Verified 2026-12-09: `capital-rules`, `mechanics`, `forest-rules`, `tests/capital.py` in EN and ID (12 maps to CHAPTER 3 COMPLETED), `forest.py`, `forest-retry.py`, `chapter.py` all PASS.
Next three steps:
1. A8: the Crown boss in `palaceThrone` (three phases: wounds drain to 7-C; cut the lily conduits; wounds stay and Najwa lands the decisive blow), the king chained.
2. A8: `palacePrison` (the givers' prison), the letter to Harun, the night outside the walls and the living map pointing to the ash lands.
3. A9: Chapter III music cues, road creatures for Dawn Rush, a full ID read-through, the regression, docs, then `main`.

## 2026-12-09 — Chapter III A8 implemented (Claude Code)
A8 is in (see `CHAPTER_III.md` Part A). `palaceThrone` → `palacePrison` → `capitalNight` → CHAPTER 3 COMPLETED.
- The Crown (`dist/crown.js`, `bosses/crown.png` from `tools/paint_crown.py`): 760 HP; phase 1 every wound streams to the nearest live conduit ("→ 7-C", heals after 1.3 s), three drains open `iiiCrownDrain`; phase 2 only Crescent Break cuts a conduit (plain cuts clang, a hint shows), all three open `iiiCrownBleeds` at full HP; phase 3 wounds stay, he staggers at 130 poise, kneels at 1 HP, and a J or L from Najwa is the decisive blow. Daffa assists only in phase 3 (`Forest.assist()`), never below 1 HP.
- Retry: death at the throne saves `crownRetry()` (flags kept, tonics `max(5,reserve,count)`), the fight resumes in the phase reached after `iiiCrownAgain`.
- Hooks: `Capital.front` (after actors), `Capital.over` (screen space), `ride.focus` steers the camera, `Capital.camp()` seats Daffa by the fire at night.
Verified 2026-12-09: `capital-rules`, `mechanics`, `forest-rules`, `tests/capital.py` in EN and ID (12 maps to CHAPTER 3 COMPLETED), `forest.py`, `forest-retry.py`, `chapter.py` all PASS.
Next three steps:
1. A9: Chapter III music cues (`palaceThrone` still uses the `rootbound` cue; prison and night reuse Chapter II cues), road creatures for Dawn Rush on the royal road.
2. A9: a full Indonesian read-through of Chapter III, the user's playtest of pacing (≈1 hour; throne ≈8 min), then balance.
3. A9: full regression (`capital.py` EN and ID, `forest.py`, `forest-retry.py`, `chapter.py`, `display.py` on the offline build), docs, the ZIP, then `main`.

## 2026-12-09 — Chapter III A9 in part (Claude Code)
- Score: `royalroad`, `sendang`, `capital`, `archive`, `engine`, `crown`, `givers` in `score.py`; mapped in `audio.js`.
- Road boars (`boar` kind, `roadboar` atlas) after the lesson; Daffa's `iiiBoars`.
- Lily Warden: a Dawn Rush begun in front that carries Najwa through it dazes it 1.5 s with its back bare (`combat.js` shield branch, `Capital.flanked`). Crescent Break still splits the shield. The shield hint has its own timer (`guardHinted`).
- The Royal Muster (`dist/muster.js`, a `stage` ride with `cinematic`, `hideNajwa`, `zoom`, `onK`): triggered from `Crown.wound` in phase 3 at ≤50 % HP, once per Crown instance (every attempt); words only the first time (`iii_muster`). Rise → close → raise → K → cut the five away from the Crown → they crumble while the other five charge, slowing to 0.04× as they close (ripple, blue dusk) → K → cut them toward the Crown → hold → shatter → Crown stagger 2.6 s, −18 % HP. Hooks: `main.js` K before the ride lock; `render.js` ride zoom (tight camera) and hidden Najwa; HUD and ability buttons hidden via `.cine` and `ride.cinematic`.
- The judgment-break idea was removed at the user's request.
Verified 2026-12-09: capital-rules, mechanics, forest-rules, `tests/capital.py` EN and ID PASS.
Next three steps:
1. Regression: `forest.py`, `forest-retry.py`, `chapter.py` (scratch copy), `display.py` on the offline build.
2. Docs final pass (CHAPTER_III Part A A9 to [~]), regenerate the ZIP last.
3. Merge to `main` (Pages) once all pass; ask the user to playtest the Muster and the Crown fight's length.

## 2026-12-09 — Chapter III released; Chapter III page (Claude Code)
- The user asked for a Pages release "khusus bab3" and chose a separate page: `dist/bab3/index.html` (generated by `tools/make_chapter3_page.py` from `index.html`; rerun it after any `index.html` change, `tests/chapter3_page.py` checks it). `data-edition="chapter3"` → `edition.js` `chapterThree()` on New Journey; saves `zabuza.chapter3.v1(.2/.3)` and `zabuza.chapter3.selectedSlot`, apart from the full journey's. The full game at the Pages root includes Chapter III after Chapter II.
- `tests/display.py` waits up to 60 s for the offline page (33 MB with Chapter III).
Verified 2026-12-09: mechanics, forest-rules, capital-rules, capital.py EN and ID, chapter3_page.py, chapter.py, forest.py, forest-retry.py, feedback.py, display.py on the offline build. Merged to `main`.
Next three steps:
1. The user's playtest of Chapter III on Pages (both entry points); collect pacing and balance notes.
2. Balance from the playtest (Crown HP 760, Muster −18 %, boar and warden numbers), each with `capital.py` EN and ID.
3. Chapter IV planning from `STORY_OUTLINE.md` once the user is ready.
- Fix 2026-12-09: `bab3/` opened in the bedroom for the user because the browser reused a cached pre-release `main.js`. The page now imports every module with `?v=<sha1>` via an import map (`make_chapter3_page.py`, also run in `pages.yml`). After any change to `dist/*.js`, `style.css` or `index.html`, rerun `python3 tools/make_chapter3_page.py` (the check fails otherwise).

## 2026-12-09 — Chapter III revision from the user's notes (Claude Code)
- Chapter III starts in Sendang: title card, then "Some weeks on the road later…" on the same black (`Forest.banner` option `after`), then `iiiOpen` (they ask Pak Wiryo; he names Sendang, the last village before Puspakencana). Route: sendang → sendangSpring → royalroad → capitalGate. Overlook arrow, `main.js` chapter switch (`key==='sendang'`), `edition.js` and `forest-rules.mjs` follow.
- Spring access: the link is on Sendang's stone stair (x 352) with an up arrow (`link(...,{up:true})`, `travelArrow` variant 2). The old arrow at x 30 sat on the stone pillar and was easy to miss.
- Royal road: `iiiRoadIn` on first arrival (Mbok Sekar's boar warning, why Daffa teaches now); `capital-lesson.js` rewritten: four stages (one sheaf; three in one rush; sheaves raised left/right with a timer bar, 4 cuts; Daffa charges from either end, rush through on his flash, 2 times). No enemies during the lesson: `map.enemiesAfter:'iii_rush'` in `spawnEnemies`, spawned when the lesson ends. `iiiBoars` triggers at x≥470 or a boar within 260 px.
- `RUSH` reach 84 px (was 48), cut .45, end .67.
- Boar herd: `combat.js` `herd()` keeps followers a length behind the leader and syncs their backhop/charge.
- Sendang text: benevolent pretext (fair sharing of the spring, sembako and reserve medicine "because the capital cares"); Najwa only wonders in Sendang; the realisation (what was put in Suri stays; Zabuza returns it) is in `iiiThreads`.
- Re-readable signs: an object with `reread:[en,id]` speaks those words again once its flag is set (7-C plate and crate).
- Pak Wiryo's missing portrait: not reproducible locally (all 28 portrait columns draw; captured in `02-sendang-ask`). Probably a stale cached `portraits.png`. `pages.yml` now stamps `data-rev` into both pages and `actors.js` appends it to atlas/portrait URLs.
- `tests/capital.py`: new opening, lesson and herd checks, plate re-read; warden steps wait on game state rather than wall time (the longer rush made them flaky).
Verified 2026-12-09: mechanics, forest-rules, capital-rules, `capital.py` EN and ID, `chapter3_page.py`, `chapter.py`, `forest.py`, `forest-retry.py` PASS. Captures in `qa/capital/01*–05*`.
Next three steps:
1. The user replays Chapter III's opening on Pages (both entry points) and confirms Pak Wiryo's portrait after the deploy.
2. Tune the lesson's timings (stand time 2.6 s, Daffa's charge 150 px/s, flash at 120 px) from the user's feel.
3. The user's playtest of the rest of Chapter III (pacing, Crown balance).

## 2026-12-09 — Second Seal route
- The user asked why a stair to the palace was behind a seal nobody had broken, and chose: no stair behind the seal. Dialogue `iiiSealOpen` and the `engineSeal` exit label changed (see `CHANGELOG.md`, `STORY_OUTLINE.md` "jalan dari segel 2 ke istana").
- Also explained to the user this session (not yet recorded as decisions, awaiting their yes): threads are invisible outside the Engine and visible where they are spun; light loads vs deaths (only a death causes Ashening); the machine can be broken by any blade but the bindings only by Zabuza.
- Next three steps:
  1. If the user wants it on Pages, fast-forward `main` to this branch (and regenerate the ZIP first if releasing).
  2. Ask/record the three lore points above in `STORY_OUTLINE.md` once the user confirms.
  3. Offer the clearer puzzle boards discussed (Spring Pools level numbers, Register Catalogue wording, village lines on the board).

- (later the same day) The user kept "the Crown cannot die" and approved the Zabuza rule: it never raises the dead; living carriers heal; every death the king moved, even ones whose carriers already died, comes back to him when the Engine is cut. Recorded in `STORY_OUTLINE.md`. Still a proposal: Empu Sangga carries the king's current death. The Lily Warden Dawn Rush test step now retries a lost K (passed EN and ID).

## 2026-12-09 — Teluknaga Ashening villagers (Claude Code)
- Chapter I: healer line plus Mak Sumi, Ayu and Pak Karta in `village` (see `CHANGELOG.md`). Chapter II: Nada's lines on Teluknaga and Suri. Chapters I–II lore read-through: nothing else conflicts.
- Captures in `qa/teluknaga/` (EN and ID).
Verified 2026-12-09: mechanics, forest-rules, `chapter3_page.py`, `chapter.py`, `forest.py` PASS (journeys in a scratch copy).
Next three steps:
1. The user reviews the three villagers on Pages (placement, look, lines).
2. If wanted, the Hall of Threads line about the king's thread (still open in `STORY_OUTLINE.md`).
3. Regenerate the ZIP at the next release.

## 2026-12-09 — Chapter III R6–R8 and the Crown cutscene (Claude Code)
- R6: the Seal Keeper boss replaces the Second Seal puzzle. R7: six throne guards; no teleport into the Crown intro or the Muster; Crown 1,500 HP with lower damage; conduits take 3 Crescent Breaks. R8: Chapter III balance (blade 1.3×, enemies rest 0.6 s after a strike, longer boss recoveries) and the open question of why the palace guards a seal. Crown cutscene polish. Details in `CHANGELOG.md`.
- Map gating, "!" marks and prompt placement were already done in R1 (`c933037`).
- Next three steps:
  1. The user replays the Engine → Seal Keeper → Throne Hall on Pages and judges the Keeper's look and difficulty, the Crown's length at 1,500 HP, and the 3-hit conduits.
  2. If the user wants the balance pass in Chapters I–II as well, widen `late` in `combat.js` `updateEnemies`.
  3. Regenerate the ZIP at the next release.
- (later) Seal Keeper redrawn with the pixelcore method after the user's reference (see `CHANGELOG.md`). Next: the user judges it on Pages; if they want it closer still, the open levers are a more frontal stance and a larger shield core.

## 2026-12-09 — Sendang lore: 7-C fitted decades ago (Claude Code)
- The user changed the lore: the crown fitted Sendang's devices decades ago. All Sendang dialogue that called them new is rewritten, plus Pak Tarno's line and the archive register; the plate and receiver art are aged. Details in `CHANGELOG.md` and `STORY_OUTLINE.md`.
- Next three steps:
  1. The user reads the new Sendang lines on Pages (EN and ID).
  2. If they want the same "fitted long ago" for Arunika's measures, that touches Chapter II (Nada's line in `forest.js`) and needs their say.
  3. Regenerate the ZIP at the next release.

## 2026-12-09 — Chapter II measures fitted decades ago; Najwa remembers Teluknaga's (Claude Code)
- Nada, Bayu, the 7-B register and the Missing Records papers now say the devices were fitted decades ago and reinspected (switched on) a few years ago. Najwa realises Teluknaga has the same measures. Details in `CHANGELOG.md` and `STORY_OUTLINE.md`.
- Next three steps:
  1. The user reads Nada, the register and the records board on Pages.
  2. Optional: draw the brass measure beside Teluknaga's doors in Chapter I, if the user wants to see it there (no art for it yet).
  3. Regenerate the ZIP at the next release.
