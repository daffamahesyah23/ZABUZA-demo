# Development history
## 2026-12-05
- Established the project, source specification and recovery process. Chose buildless Canvas 2D with ES modules for a self-contained playable browser release.
- Added the original title, night hill, meadow, five sanctuary chambers and all five Teluknaga interiors/exteriors. Implemented the full narrative scene graph including optional village interactions, the shell gift and three meadow locations.
- Connected movement, companion following and combat, objectives, optional interactions, herb delivery and the tablet cinematic.
- Added light and heavy attacks, stamina, dodge invulnerability, accessible telegraphs, three sanctuary puzzles, the three-phase Guardian and Daffa's rescue beat.
- Added checkpoint saves, inventory and equipment, quest journal, audiovisual settings, menu flow, campfire conversation and saved completion.
- The first continuous playtest reached the meadow and exposed a reversed directional hit check. Corrected the facing test and applied the equipped sword damage modifier.
- Integrated separate aqueduct and waterfall plates. Reframed dialogue above the lower band and improved location legibility in bright landscapes.
- Added three optional, persistent field studies with keepsakes: Rani’s counted-thread loom, Edrin’s sliding seal and the pilgrims’ two equal water offerings.
- Ran the browser journey from New Journey to the persisted Chapter I Complete screen, including the rooftop satchel approach, boss defeat/retry, Daffa’s rescue, and equipping the Ancient Iron Sword. Checked ten captures from the actual game.
- Added browser-tested optional studies, the original full offline export and source packaging. Added regression coverage for coyote time, input buffering, invulnerability, directional weapon frames, the companion victory limit and all five boss telegraphs.
- The final continuous run passed all three local studies and sanctuary puzzles, death/retry, the Guardian rescue and saved completion. Verified the embedded single-document export, zero external asset requests, local saves and fullscreen transitions in Chromium.
- Opened the player-feedback revision from the verified Chapter I release, including camera registration, distinct supporting actors, puzzle feedback, inventory behavior and combat pacing.
- Added unique Mina, Rani and Suri sprites and portraits, a visible bundle of the healer’s unanswered letters, bottom-center satchel and object-attached prompts. Added migration for existing saves, consumable quantities and readable top-right objectives.
- Registered foreground art and actors to one camera transform, extended four panoramas and cleared the sun-door bay. Pixel overlap tests cover 14 gameplay environments.
- Added a carved stone sliding map with scrape audio, three-input seed trials, mechanical gates, rotating mirrors and animated beams. Wolves now backhop and countercharge. Butterfly wisps alternate lateral glides with vulnerable pauses.
- Reworked the Guardian fight with a mid-fight dodge, fatal-block choreography, broken sword, Daffa’s “Najwa! Finish it!” line, five direct player inputs to break the magic core and a fragmenting collapse. Added the three-seal inscription, the forest map, a longer fireside conversation and the single animated completion title.
- Verified old saves through the normal Continue menu, thumbnail captures of the revised seal and sun door, no tonic row after the last drink, full black scene swaps, and the revised collapse followed by the throne reveal. The score ducks during Daffa’s interception and the core strikes, then returns to the sanctuary theme.
- Implemented the second feedback pass with grounded dash and combat cooldowns, quantity-aware 35-health potions, bridge terrain, Tsuraya/Raihan dialogue, removed optional studies, loading presentation, physical clues and stronger enemies.
- Replaced the five generic final clicks with sequential body targets, added a deliberate charging attack and red terrain warnings, and moved the relic compartment to ground level.
- Installed and inspected the new black portrait menu and character-scale room/shop artwork. Updated object positions to match the furniture, and added original pixel icons for attack, dash and tonic.
- Completed New Journey through the heavier Guardian fight, sequential body targets and persisted ending. Validated the new cooldown and bridge rules and regenerated the self-contained release.
- Installed both supplied main-menu PNGs without converting or redrawing them. Changed the composition, directional light and game typography. Registered two flat bridge surfaces and revised five sanctuary plates.
- Moved ordinary enemies directly into forward lunges, limited the chapter to five earned tonics, coupled three mirrors and locked solved offering carvings. Improved the Guardian walk, anonymous controls guide, five-second rockfall, close-up sword sounds and ten-point core finisher.
- Anchored Raihan's bell, ledger and road map prompts to their physical objects, added a Seed Gallery clue marker and shortened the basic attack cooldown to 0.25 seconds.
- Added Daffa's pre-boss tonic gift, a separate anonymous controls guide and an arena-specific supply checkpoint that restores the original starting stock after defeat.
- Repainted the garden, meadow, aqueduct and waterfall. Added animated location titles, exclamation marks for unrepresented interactions and a full blackout before shelter healing.
- Smoothed Daffa's walking and added active low-damage assists. Revised his Guardian gift to three one-time tonics and retained consumption through defeat. Increased finisher zoom, switched to red circular targets and added Najwa’s equipped sword sprite set.
- Introduced the tearful in-room sprite awakening, 0.35-second attacks, directional scene-edge arrows, Indonesian text and three independently selectable save slots. Updated the Guardian's respawn dialogue and supply rules and simplified Teluknaga Riverside, the Old Tree and the campfire.

- Matched Riverside walking, shadows and shell pickup to the top face of the timber bridge, with short approaches on both banks.

## 2026-12-07 — The Forest That Remembers

- Continued the completed Chapter I campsite into Chapter II within existing saves.
- Added seven environments, a return to Arunika, four villagers, eight mandatory puzzles, Bayu’s training and the permanent Crescent Break sword art.
- Added the three-phase Rootbound King, a one-time supply chest and a retry checkpoint. The guardian can be freed and the first seal broken.
- Added Najwa’s letter to Suri, the capital reveal, and saved free roam after Chapter II.
- Added bilingual story and puzzle interfaces, original landscape and creature art, matching sprite atlases and new synthesized sounds.

## 2026-12-07 — Cross-agent documentation
- Audited the full project at `88579ff` without changing gameplay, code or assets. Re-ran every suite. Seven pass; the scenery registration suite fails on two Chapter II panoramas.
- Added CLAUDE.md as the shared durable context for Claude Code and Codex, and pointed AGENTS.md to it. Appended the audit's verified state, findings and next actions to SESSION_HANDOFF.md and PROGRESS.md. Earlier sections are preserved unchanged.

## 2026-12-07 — Chapter II major revision begins
- Stored the user's revision brief verbatim in CHAPTER_II_REVISION.md, with a status tracker. Pointed CLAUDE.md, AGENTS.md, PROGRESS.md and SESSION_HANDOFF.md to it.

## 2026-12-07 — Chapter II NPC sprites redrawn
- Replaced the fatih, nada, bayu and abiyan atlases and portrait columns 9–12 with sprites drawn by `tools/paint_chapter2_npcs.py` on the frozen 80×56 rig. Fatih has a caping and rattan pack, Nada a kebaya, shawl and cane, Bayu a leather apron, beard and hammer, and Abiyan is now a barefoot boy. The user approved the preview. Other portrait columns are unchanged byte for byte.

## 2026-12-07 — Chapter II up to Abandoned Royal Supplies
- Drag-and-drop Perahu Getek repair board with animation; redrawn camp and river objects; a jetty ramp to the bank.
- Root-born Everwold monsters replace the reused Chapter I creatures in Chapter II.
- Clueless caves; Daffa guides after ten mistakes in total; ambushes no longer reload the cave; Daffa walks while guiding.
- Stone archway gates and hanging lamps in the caves; new evidence props at Abandoned Royal Supplies; a claim sound; Fatih cowers until the forest monsters are cleared.

## 2026-12-07 — revision batch (branch)
- The Chapter II title fades in before the campfire cutscene. Getek board drag fixes. Walking legs while boarding the raft.
- New Everwold merchant (`trader`) replaces Fatih there. Fatih is redrawn as a young man at Arunika Entrance. New merchant, Fatih and Nada dialogue. Abiyan's first talk is now an introduction.
- Cave gates reroll on every arrival.
- `irrigation-board.js`: an 8×6 pipe-rotation waterworks board with one tank, animation and SFX. Channel-cleaning objectives removed.
- New pixelcore backgrounds for Arunika Residential and Waterworks (`tools/pixelcore/`).

## 2026-12-07 — Arunika batch (branch)
- The user's four Arunika paintings, with the maps re-laid to them.
- Pixelcore Arunika object atlas; pixelcore art for the waterworks board; a new drag-and-drop Missing Records board with a pixelcore archive, a wax seal and parchment conclusions.
- New Crescent lesson with animated dummies and five interactive stages; Daffa sits it out and rejoins. Pixelcore Crescent Break effect.
- Objective HUD names the task and its place. Abiyan runs in for the goodbye at the Heartwood gate.
- New `arunika` and `abandoned` themes; new paper, pin and stamp SFX.

## 2026-12-08 — Readable clues (branch)
- Clue objects (notice board, evidence, diagram, documents, riddle carvings, the device) can be read again after their first reading, including while their puzzle is the current objective.

## 2026-12-08 — Arunika dialogue batch (branch)
- New Arunika Entrance painting (one screen).
- Dialogue reworked: merchant, Abiyan (asks for help, then thanks and points to Bayu), Bayu (the gate warning, an automatic sword swing, the Crescent Break lesson, "you're a genius").
- New NPC Old Harun replaces Nada in the Abandoned District. The Teluknaga entry is read in the royal register on the lectern.
- Bayu's workshop is closed until the buckets are filled.
- Nine new Chapter II music cues. No Chapter II scene plays a Chapter I cue any more.

## 2026-12-08 — Heartwood dungeon batch (branch)
- Heartwood is four pixelcore dungeon halls (`heartwood`, `heartwoodShrine`, `heartwoodScales`, `heartwoodWorks`) plus the chamber. Realism pass on every hall: weathered walls, water stains, moss, one continuous ceiling root, roots with long fibre strands, no painted gates.
- Drag-and-drop trial boards for offerings, balance and gears (`heartwood-boards.js`).
- Each hall's trial raises a big portcullis gate (`hall-gate.js`, `props/hall-gate.png`). The camera turns to the gate and Daffa remarks on it while it rises.
- Chamber: a banyan-style trunk drawn as one mass, flaring into buttress roots with deep hollows. An animated golden core (`heart-core.js`): bead ring, sparks, pulsing heart and gold veins with light running out along them.
- The Rootbound King is the user's design (`tools/rootbound/boss-design.png`), cut into body and two limbs and rigged in `rootbound.js`. It has a black outer glow, a lit seam and eye, and eased poses with anticipation and follow-through. New Stone Grasp: a limb hunts Najwa, drops and stays stuck, open to her blade. Low Sweep now runs out along the floor and comes home overhead. It keeps poise and stagger, phase roots and bindings.

## 2026-12-08 — Boss hands, chest seal and portal arrival (branch)
- The Rootbound King's hands change pose with the move: open at rest, fist for strikes, slams and the guard, claw for Thorn Burst, the roar, Seed Rain's wind-up and a hunting Stone Grasp, grip once the grasp lands, and an open palm for Low Sweep and the seed clap. Every pose shares the wrist, so the arm stays put while the hand changes (`tools/rootbound/hands.py`, generated `dist/rootbound-rig.js`).
- A royal seal is clamped to its chest. It smoulders through the fight and burns in the last phase, where the three bindings wrap it. When the last binding breaks, the seal cracks, springs off the chest and lands on the floor at the pickup spot. It is the Royal Binding Device that Najwa recovers. The guardian speaks only after it lands.
- Portal: new `portal-enter` (each traveller swallowed), `portal-travel` (the crossing) and `otherworld` (arrival) sounds. The arrival dialogue (`fell`) is longer: Najwa and Daffa notice that the halls feel like another world (iron air, breathing roots, light with no sun, late echoes).
- New `underroot` cue for the four Heartwood halls behind the portal: a breathy flute in D over bells, chromatic-mediant harmony, a low pedal that swells like breathing, sunless high glints, and each phrase echoed back a beat and a half late. The forest path before the portal keeps `heartwood`.
- Banner lore (user decision 2026-12-08): the cream cloth with the sun is Arunika's; the maroon banner with the gold lily is the kingdom's (aqueduct, royal wagon); the brick-red banner with the gold gear is Bayu's workshop sign (the painting stays as it is). The Royal Binding Device on the boss now carries the gold lily instead of a crown. Abiyan explains that the waterworks was a royal project, built by the king's people and then left to break (`abiyanAsk`, four new lines, EN/ID).

## 2026-12-08 — After the First Seal: the rift home and the gathering at the gate (branch)
- The freed guardian bows low (palms on the floor) before anyone speaks, and holds the bow through the warmer `peace` lines. `freeKing()` runs 1.6 s after the seal lands.
- The Royal Binding Device is examined right after it is picked up (`device` dialogue: still warm, the kingdom's lily as on the waterworks flags and the royal wagon, the 7-B stamp as in the register). The separate "Examine the device" tablet is gone.
- After the FIRST SEAL BROKEN banner a rift opens in the chamber (`PathRift` with `start:'open'`, `riftHome`), pulls them in, and throws them out on the path beyond the gate (`Drop` with `BACK`, `backOut`). They walk left back to the gate. The chamber's road to Arunika is gone.
- At the gate all of Arunika has gathered after the tremor: Harun, Nada, Bayu, Fatih, Abiyan and three new villagers (Bu Sari, Pak Danu, Nisa). One `gather` scene: why everyone's there, "so it was you", what happened inside, Harun asks after Darma, Bayu recognises the royal lily, Abiyan on the guardian, the farewells and the bracelet, and Ilham, a new merchant bound for Teluknaga, offers to carry the letter to Suri. Then "Write to Suri" and "Give Ilham the letter", where Harun tells them the capital is straight on.
- The roots close over the gate again; it can't be entered. The way to the Kingdom Overlook is a new arrow at the district's right edge (x 1050). The old ridge road from the village entrance and the old return objectives (returnNada, returnBayu, letterRoad, goodbye) are removed. Saves part-way along the old return rejoin at the gathering (`restore()`).
- Four new NPC atlases and portraits: `ilham`, `sari`, `danu`, `nisa`. `paint_chapter2_npcs.py --write --only a,b` writes only the named ones.

## 2026-12-08 — Revision batch: combo, markers, Heartwood gates, boss and seal (branch)
- Najwa's swing in Bayu's "show me a swing" moment plays again (the ride no longer overwrites her action with idle).
- After the training, light attacks chain into a three-step visual combo (down cut, rising cut, thrust) with pixel arc trails. It changes the animation only: damage, reach and timing are unchanged (`movement.js` `combo`, `crescent-fx.js` `comboPose`/`drawCombo`).
- The waterworks arrow to Bayu's workshop appears only after Abiyan's objective (`needs:'ii_abiyan'`). NPCs who hold the current objective carry a small gold marker over their heads (`questMark`).
- Lore: Harun no longer knows where the First Seal is or what lies beyond the gate. He backs Najwa because of her resolve, and the map shows the seal. The Crescent Break lesson describes a crescent cut from over the shoulder. Ilham carries Arunika's woven cloth through the caves. Harun's directions to the capital explain the closed royal road.
- Heartwood gate: the seal no longer reappears during the "unsealed" lines (the objective completes before they speak).
- Heartwood halls: each hall's way on stands in front of its last portcullis and shows only once that gate has fully risen. Exit arrows are drawn over the gates. The Gearworks gate moved to the far end (x 1384), where the painted door was; the door is painted out of `heartwoodWorks.webp`. Gear pickups are drawn as gears (no chests or winches), and their labels were updated (EN/ID).
- Rootbound King: 1,000 HP (was 650; the phase thresholds scale with it). Telegraphs and skill effects are larger and brighter: red danger bands and target brackets, thicker glowing cracks with embers and a light column before roots erupt, taller roots with a flash, double-ring slam, taller shock waves, broad sweep trails, bigger thorns with streaks, bigger falling seeds and rocks.
- New cutscene when the First Seal breaks (`seal-break.js`): Najwa drives Crescent Break into the pedestal, the light climbs the wall to the carved disc, its three sockets kindle, it cracks and bursts in a white flash. The disc then stays cracked and dark.
- Every Chapter II title card (chapter title, new sword art, the boss, First Seal broken, Chapter 2 completed) now dissolves into the scene instead of cutting.
- Fix (user, same day): the map only says the first seal is somewhere in Everwold. At the gate Najwa now says so, and that Bayu named this gate as the only place anyone ever locked; it is their only lead (`legend`, EN/ID).
- Pak Harun now calls himself "aku" in every Indonesian line (user, same day).
- Deleted the unreferenced old `bosses/rootbound.png`, `backgrounds/heartwood.webp` and `backgrounds/chamber.webp` (user approval).

## 2026-12-08 — Heartwood fixes, the gate's key, and the new Kingdom Overlook (branch)
- Hall of Scales: the puzzle object is drawn as a balance scale (plinth, post, beam, chains, two pans); the way on stands at the open gate (x 1000). Hall of Offerings: the offering bowl holds an animated flame; the board's flame cell is repainted as a flame.
- Gearworks: a root that is not yet split blocks Najwa, walking or jumping (any `root` objective clamps her position in `forest.js` tick).
- Rootbound King phase 2: the two regenerating roots stand 240 px apart around Najwa instead of at the arena's ends.
- After the gathering the district gate is drawn without its seal. Najwa returns Harun's key in the `gather` scene (new lines, EN/ID); she carries it from the gate until then (`restore()` adds it to old saves at that point).
- Chapter II ending card: only "CHAPTER 2 COMPLETED" / "BAB 2 SELESAI".
- Kingdom Overlook: the user's new painting of the capital above the clouds (`backgrounds/ch2/overlook-bg.png`, cropped from its white border and fitted to 360 px) slides at .37 of the camera (was 1.79), so the great dome is centred where the cutscene stops. New walkable terrain in front of it (`overlook-ground.png`, `tools/overlook/paint_terrain.py`): a yellow-green flowering meadow over a stone bank, colours sampled from the painting. `scenery.js` layers accept images of any height (drawn at stage height). The old panorama and its ledge are no longer drawn.
- The Overlook opens on its cutscene: Najwa and Daffa arrive at x 1480 and walk on their own to the edge (x 1690), then the capital dialogue plays and the chapter ends. The binoculars prop is gone; the capital objective is virtual. The overlook camera no longer zooms in (it cropped the dome).

## 2026-12-08 — Casual Indonesian pass (branch)
- Indonesian dialogue for the young speakers is rewritten in everyday casual Jakarta Indonesian where it read stiff: Chapter I Najwa, Daffa and Suri (82 lines in `id-story.js`); Chapter II Najwa, Daffa, Abiyan, Fatih and Nisa (47 rewritten lines plus `sudah/saja/seperti/begitu/tidak` → `udah/aja/kayak/gitu/nggak` in `forest-lines.js`), and the inline lines and the letter to Suri in `forest.js`. Najwa calls herself "Kakak" to Abiyan. Elders (Harun, Nada, Bayu, Healer, Tsuraya, Raihan) and the stranger Ilham keep their warmer, politer register. Puzzle rule text keeps its exact meaning. English is unchanged.

## 2026-12-08 — Chapter I lore fixes, the dusk Overlook, breeze (branch → main)
- Chapter I lore (user's choice of findings 1, 2, 4, 5), EN/ID:
  - Raihan no longer says another *piece* lies in the sanctuary: "The rest of the inscription lies in the old sanctuary" (Zabuza is whole, hidden by three seals).
  - "even death itself" → "even a binding no one can see" (Zabuza cuts the intangible: curses, contracts, bindings).
  - Daffa explains the notch: "The stone's worn smooth right there. Everyone before us pressed the same spot." (no "Lucky guess").
  - Najwa: "If the Ashening is some kind of curse…" instead of "a thread tying this sickness to Teluknaga"; the sanctuary inscription reads "What is given freely must be received with an open hand." (both hinted Inheritance too early).
  - These override the matching lines in the original brief (GAME_DESIGN.md 543, 648, 666).
- Kingdom Overlook background replaced by the user's dusk painting ("Benteng Fantasi di Atas Awan Senja"), fitted to 1247×360, sliding at .25 of the camera. The terrain is repainted in dusk colours sampled from it.
- Overlook air `breeze`: a few rust and gold leaves drift on a westerly breeze behind the walkers, three larger leaves pass in front of them (`drawForeground`), faint gust streaks cross the sky, and the outdoor ambience adds a soft wind gust. Reduced motion turns the visuals off.
- Release: the offline packer rewrites the Heartwood board images (`heartwood-boards.js`), which had stopped the build; `dist/downloads/ZABUZA.zip` regenerated; `tests/display.py` PASS on the standalone build. Pushed to `main` (Pages).

## 2026-12-08 — Pixelcore terrain over every painted map (branch)
- The walkable ground of every painted Chapter I map (14) and Chapter II map (13) is repainted with the pixelcore engine and drawn 1:1 over the painting (`dist/assets/backgrounds/terrain/<key>.png`, RGBA, transparent above the ground and wherever the painting holds an object). The paintings themselves are unchanged. The Heartwood halls and chamber were already pixelcore and are not touched.
- The terrain keeps the painting's shapes and colours: each map's ground is sorted into grass, dirt, stone, wood and moss by colour, every ramp is sampled from the painting, and each px keeps the painting's own tone, gathered into crisp clusters (its light patches and shadows stay where they were painted). On top of that: two-px grass blades with a lit lip, pebbles and a shaded band under the grass in the dirt, sharp stone edges, and planked wooden floors.
- Left as painted: water, bridges, rocks, plants, posts, stairs and every other object on the ground, including all painted interactive objects (books, carving, ledger, arch, shelter, light clues, pack, noticeboard, wagon, training ground, district gate).
- Kingdom Overlook: left as it is. Its ground is already generated pixel art (`paint_terrain.py`); the pixelcore version (`compose.py` can write it) came out flatter, with fewer flowers.
- `scenery.js` loads the overlay with the plate (optional: a missing file draws the painting alone). `package_game.py` inlines it in the offline build.
- Tools: `tools/pixelcore/terrain/` (`dump.py` → `prep.py` → `render_all.sh` with `main.js` → `compose.py`).

## 2026-12-08 — Fix: "A game asset could not load" stuck until reload (branch → main)
- Reported at the Fallen Aqueduct. A background that failed to download once (a dropped connection, or Pages mid-deploy) stayed cached as failed, so every retry failed until the page was reloaded. `scenery.js` now forgets a failed plate, and `travel()` retries the download twice (0.7 s apart) before showing the message. Verified by aborting `ridge.webp` 2× (recovers on its own) and 4× (the message, then the next attempt loads).

## 2026-12-08 — Playtest fixes: sword, iron pipes, records text, boss HP, Overlook grass (branch → main)
- Campfire Hill: the broken sword lies at the camp from the start and is gone once Najwa has claimed it (`claimed:true` in `forest-story.js`, `visible()` in `forest.js`).
- Irrigation board: the pipes are grey iron. `waterworks-board.png` recoloured by `tools/pixelcore/boards/iron_pipes.py` (green px on the board half → neutral iron greys at the same lightness); `irrigation-board.js` `PIPE` colours to match.
- Abandoned District records board: the canvas draws at 4× (1280×816) with smooth scaling, so the card and month text are crisp instead of a blurry 320 px upscale.
- Rootbound King: 1,600 HP (was 1,000). Phase thresholds stay at 65 % and 20 %.
- Kingdom Overlook: the meadow's top edge grows up into the painting in clumps of tufts (2 px roots, lit tips, leaning, taller where the clump noise is high) instead of a straight line with lone 1 px blades; the rim is shaded, no bright line. `paint_terrain.py`, `overlook-ground.png` regenerated.
- Tests: mechanics, forest-rules, chapter.py, forest.py, forest-retry.py PASS.

## 2026-12-08 — Story outline beyond Chapter II (docs only)
- New `STORY_OUTLINE.md`: the user's Chapter III outline (the Inheritance Engine beneath the capital), the agreed Heartwood timeline (the Binding Device installed 40+ years ago by a royal "survey" before the gate was locked, a dormant 7-B anchor switched on from the capital), and proposals not yet confirmed (seals as trials, the forger as the third seal, the living map, Teluknaga on the same 7-B line, why Daffa needs Najwa). `CLAUDE.md` §2 points to it. No game files changed.

## 2026-12-08 — Chapter II dialogue aligned with the story outline (branch → main)
- Bayu: the men who turn back in the caves are now "from outside", not "from this village" (the cave knows Arunika's own people).
- Cave-mouth merchant: the elders' oath dates from the road's closure ("since the road was closed").
- `CLAUDE.md`: Nada lives with the Ashening (it never heals without Zabuza). `STORY_OUTLINE.md` lore v3 and its analysis.
- Tests: forest-rules, forest.py PASS.

## 2026-12-08 — Chapter III: plumbing and Dawn Rush (branch only)
- Chapter III maps (`capital-story.js`), lines (`capital-lines.js`) and runtime (`capital.js`) continue Chapter II's objective sequence; the Overlook gets a Continue Journey arrow once Chapter II is complete.
- Dawn Rush (K, after the lesson): `Player.rush` and `RUSH` timing in `movement.js`, the area hit in `combat.js`, the pose and procedural sunrise VFX in `dawn-rush.js`, the `#rush` touch button, `rush-charge`/`rush` SFX.
- Daffa's sparring lesson on the old royal road (`capital-lesson.js`, reed-sheaf props in `capital-art.js`); the lily milestone objective uses the pillar painted in the royal road background.
- Tests: `mechanics.mjs` covers the rush; `tests/capital.py` plays the lesson. All Chapter I–II suites PASS.

## 2026-12-08 — Chapter III: Sendang (branch only)
- Sendang objective groups in `capital-story.js`; lines in `capital-lines.js` (Suri's reply, Gendis, Mbok Sekar, the 7-C plate, the crate, the spring, the receiver), ambient lines once each part is done.
- New NPCs Pak Wiryo, Mbok Sekar and Gendis (atlases, portraits, voices, quest markers).
- Spring Pools board (`capital-boards.js`, rules in `capital-puzzles.js`, `tests/capital-rules.mjs`).
- `tests/capital.py` solves the board by tapping the canvas and hardens the Dawn Rush lesson steps.

## 2026-12-08 — Chapter III: Puspakencana gate, Upper City, Hall of Healing (branch only)
- Objective groups for `capitalGate`, `capitalSquare`, `capitalHealing`; their lines and ambient lines in `capital-lines.js`.
- Grain Yard board (`YardBoard`, drag carts along their shafts) with rules and `yardSearch` in `capital-puzzles.js`; validator in `tests/capital-rules.mjs`.
- The cart ride (`Capital.startCart`, a `cart` ride in `forest.js`): they climb under the tarp, Pak Tarno pulls the cart to the gate, the guard waves him on, and the fade carries them into the Upper City.
- Dispatch dial viewer (`DialBoard`), the Crown's portraits, the dial device and the handcart as procedural props.
- New NPCs: gate guard (two at the gate), Pak Tarno, Ki Harsa, Bu Ratna, Tabib Wisesa (atlases, portraits, voices, markers, Indonesian speaker name for the guard).
- `tests/capital.py` drags the yard's carts, rides the cart, reads the dial, and stands beside NPCs for its captures.

## 2026-12-08 — Chapter III: the Royal Archive (branch only)
- `capitalArchive` objective groups: Archivist Pranata, the Register Catalogue, the scraped blueprint; lines `iiiArchive`, `iiiPranata`, `iiiFiles` (Darma, 7-C, the givers' register, Daffa's admission), `iiiInk` (Empu Sangga), Pranata's ambient line.
- `CatalogueBoard` and `InkBoard` in `capital-boards.js`; rules `CATALOGUE`/`shelfFor`/`catalogueFits` and `INK`/`inkLight`/`inkSearch` in `capital-puzzles.js`; validators in `tests/capital-rules.mjs`.
- `Capital.beside()`: a short `stage` ride that walks Daffa to Najwa's side before a close conversation.
- New NPC Pranata (atlas, portrait, voice, marker, Indonesian speaker name); catalogue cabinet and drafting lectern props.
- `tests/capital.py` pulls two wrong drawers, solves the three slips, checks Daffa's staging, and lights the blueprint.

## 2026-12-09 — Chapter III: the Engine (branch only)
- New creatures: the Lily Warden (marble and brass, lily shield; a plain cut or Dawn Rush rings off the shield, Crescent Break splits it; Daffa calls for it) and the Ash Shade (low and quick, crumbles to ash). Atlases from the new `tools/paint_chapter3_creatures.py`; `clang` and `shield-break` SFX; Daffa's assist skips a shielded warden. Kills made with Dawn Rush are now saved (`combat.js`).
- Enemies on `engineChannels`, `engineThreads` and `engineSeal`; arrival lines `iiiChannels`, `iiiHall`, `iiiHeart`.
- `engineChannels`: the outflow marks (`iiiSluice`: the lines stamped over the outflows, 7-B bricked up, water and roots carry it).
- `engineThreads`: the Threads of the Flow board (`ThreadsBoard`; 7×5 loom, four threads, one way to fill it, drag or tap) and `iiiThreads`, where Inheritance is named and explained through Daffa's mother's word for it.
- `engineSeal`: the Second Seal board (`SealBoard`; four questions, six things seen, one true answer; the seal tells how many ring true) and the breaking cutscene (`second-seal.js`: hand, ring, four runes, Crescent Break, the stone face falls away as ash); banner "SECOND SEAL BROKEN · 2 / 3 SEALS", `s.secondSeal`, `iiiSealOpen`, the open door drawn afterwards.
- Rules `THREADS`/`threadsSearch` and `SEAL`/`sealSearch` in `capital-puzzles.js`, validators in `tests/capital-rules.mjs`. Boards gain pointer drag (`stroke`) in the shared `CapitalBoard`.
- `tests/capital.py` fights through the three Engine maps (clang, shield break, shade), lays the threads (dragged and tapped), answers the seal wrongly once and then truly, and captures the cutscene.

## 2026-12-09 — Chapter III: the Crown, the prison and the night (branch only)
- The Crown boss in `palaceThrone` (`dist/crown.js`, atlas `bosses/crown.png` from the new `tools/paint_crown.py`): black jaw-length hair, ageless pale face, gold crown, maroon robe, ermine mantle with the lily collar, lily staff. Moves: staff slash, seal waves along the floor, register stamps that fall where Najwa stands, summoned Lily Wardens.
- Intro: Najwa and Daffa walk in, `iiiCrownMeet`, he descends the steps, raises the staff and threads of light run to the three lily conduits; banner "THE CROWN · He Who Does Not Wilt". The camera follows `ride.focus`.
- Phase 1: every wound streams to the nearest live conduit, labelled "→ 7-C", and he heals; after three, `iiiCrownDrain` (Daffa sees it). Phase 2: plain cuts clang off the conduits; Crescent Break cuts them; `iiiCrownBleeds`. Phase 3: wounds stay; at 1 HP he kneels and Najwa lands the decisive blow (J or L); the staff shatters, `iiiCrownFall`. Daffa assists only in phase 3 and never takes him below 1 HP.
- Death at the throne retries there with the phase reached kept and tonics refilled to 5 (`crownRetry`). The HUD shows the Crown's bar.
- `palacePrison`: the king chained in the givers' cell (`iiiPrison`), Najwa slides the door shut (`iiiLocked`). `capitalNight`: the campfire outside the walls, the letter to Pak Harun (`iiiLetter`), the Ancient Map comes alive and points to the ash lands (`iiiMap`), then `iiiEnd` and CHAPTER 3 COMPLETED. +400 EXP for the Crown.
- New render hooks `Capital.front` (after the actors) and `Capital.over` (screen space); the Crown's portrait in dialogue; objective counter shows conduits cut.
- `tests/capital.py` plays the whole fight (drains, warning, clang, stamps, a death and retry, the three cuts, phase 3, the kneel and the decisive blow), the prison, the letter and the map.

## 2026-12-09 — Chapter III A9: score, road boars, Dawn Rush mechanics (branch only)
- Seven new cues in `score.py`: `royalroad`, `sendang`, `capital` (a waltz in E flat that keeps turning to C flat), `archive` (with a ticking clock, new `tick` voice), `engine`, `crown`, `givers`. `audio.js` maps every Chapter III map to them; `capitalNight` keeps `promise` on purpose.
- The road's wild boars (`roadboar` atlas, new painter in `tools/paint_chapter3_creatures.py`; combat kind `boar`: 96 HP, backs off and charges like the wolf). Three on `royalroad` after the lesson; Daffa's `iiiBoars` tells her to rush through two at once.
- Dawn Rush now has its own work, different from Crescent Break (which breaks things: shields, conduits):
  - Lily Warden: its shield guards only the side it faces and it is slow to turn (0.85 s). A Dawn Rush begun in front that carries Najwa through it cuts past the shield's edge (half rush damage) and leaves it reeling 1.5 s with her at its bare back; cuts from behind land normally. Gold sparks circle a reeling warden. Daffa's hints: the shield only faces front; you're behind it.
  - The Royal Muster (new `dist/muster.js`): in the third phase, at half his strength, the Crown raises the staff and ten Lily Wardens rise out of the marble round Najwa (light columns, letterbox, camera close-up, the hall darkens to her own light). The scene waits on K (or a tap on the canvas): a big "K · DAWN RUSH" plaque. First K: she cuts through the five on the side away from the Crown (white-gold zig-zag slashes, afterimages, a diagonal cut on each) and they split and crumble behind her. The other five charge her; as they close, time slows almost to a stop (blue dusk, a ring of light from her, stretched strides) and a second K waits. Second K: she cuts back through all five toward the Crown, stands past the last, and they break together with flash and shake. The Crown reels (2.6 s stagger) and loses 18 % of his strength. It plays every attempt; its words (`iiiMuster`, `iiiMusterAfter`) only the first time (`iii_muster`). The earlier judgment-break idea was dropped at the user's request; the Judgment stays a phase-3 dodge.
- The Crown's threads of light are yellow-white with a white glow, leave from the staff's lily (`STAFF_TIP`, measured from `paint_crown.py` for every frame) and flow: bright beads run along them toward each lily. While he is whole (phases 1–2) a thread binds him to every live conduit; a cut conduit loses its thread.

## 2026-12-09 — Chapter III page on Pages; release
- `dist/bab3/` (generated from `index.html` by `tools/make_chapter3_page.py`): the Chapter III page. New Journey starts on the royal road with Chapters I–II done (`edition.js` `chapterThree()`: Ancient Iron Sword, Ancient Map, the inscription, the Royal Binding Device, 5 tonics, every `ii_` flag so Crescent Break and Daffa's repaired sword are in). Its saves are apart from the full journey's (`zabuza.chapter3.v1`, `zabuza.chapter3.selectedSlot`). `tests/chapter3_page.py` serves `dist/` over HTTP and checks the start, the saves and the full journey.
- `render.js` loads the Hollow Guardian image with `import.meta.url` (it was page-relative and would break under `bab3/`).
- README: Chapters I–III, the K key, the Chapter III page.
- `package_game.py`: the source ZIP leaves out `art-inbox/` and `qa/` (raw paintings and test captures; 123 MB with them, over GitHub's 100 MB file limit). ZIP regenerated (47 MB).

- Fix (user report: `/bab3` still opened in Najwa's room): a browser that had cached the full journey's older `main.js` (Pages caches modules for 10 minutes) started the Chapter III page on it. `bab3/index.html` now loads every module and the style sheet as `?v=<hash>` through an import map, so a stale copy can never run there; the Pages workflow regenerates the page before each deploy. `tests/chapter3_page.py` checks that every module the page loads carries its version.

## 2026-12-09 — Chapter III revision from the user's playtest notes
- Chapter III starts in Sendang (Overlook arrow, `main.js` chapter switch, `edition.js`): the title card, then "Some weeks on the road later…" on the same black (`Forest.banner` `after`), then `iiiOpen` with Pak Wiryo naming the village. Route: sendang → sendangSpring → royalroad → capitalGate.
- The spring's arrow is on Sendang's stone stair (x 352), pointing up (`travelArrow` variant 2, link `up`). It was at x 30 against the stone pillar and hard to see.
- Royal road: `iiiRoadIn` lead-in before the lesson; the lesson (`capital-lesson.js`) is four stages: one sheaf, three in one rush, sheaves raised left and right with a timer bar (4), Daffa's charge on his flash from both ends (2). No boars until it ends (`enemiesAfter`). Milestone reads "one league".
- Dawn Rush reach 48 → 84 px (`RUSH`), `mechanics.mjs` updated.
- Boar herd cohesion (`combat.js` `herd`).
- Sendang dialogue: benevolent pretext (measures for fair sharing, sembako and reserve medicine "because the capital cares"); Najwa only wonders why Suri's ash stopped; she realises at the Threads of the Flow that what was put in Suri stays until something cuts it back out (Zabuza). Mbok Sekar warns of the boars.
- The 7-C plate and crate are re-readable.
- `actors.js` appends the deploy revision (`data-rev`, stamped in `pages.yml`) to atlas and portrait URLs.

## 2026-12-09 — Route from the Second Seal to the palace
- User decision: there is no stair behind the Second Seal. `iiiSealOpen` no longer says "The stair behind it climbs"; Najwa sees the Crown's thread coming down the conduits and they follow it back up the keepers' way, knowing the palace felt the seal break. The `engineSeal` exit reads "Follow the Crown’s thread up" / "Ikuti benang Sang Mahkota ke atas" (was "Climb the conduit stair"). Recorded in `STORY_OUTLINE.md`. `dist/bab3/index.html` regenerated.
- Lore correction (user): Ashening is other people's sickness poured into a body past what it can hold, not someone's death; only the king is deathless. `iiiThreads`: Najwa's line now reads "And all the other threads… that's the Ashening… Other people's sickness was poured into her, more than one body can hold." Recorded in `STORY_OUTLINE.md`; `dist/bab3/index.html` regenerated.

## 2026-12-09 — Teluknaga's other Ashening villagers (Chapter I) and Nada (Chapter II)
- User decision: many in Teluknaga already have Ashening (Suri among them); in Arunika only Nada does. Chapter I now shows it:
  - The healer (`sick`): "And she isn't the only one. Mak Sumi, Pak Karta, Ayu… every few weeks another house along the river."
  - Three new villagers in `village` (Teluknaga, the first map after Najwa's room): Mak Sumi (x 452, sits; ash on her hand and cheek), Ayu (x 790, by the loom; ash past the elbow; she carries water for Mak Sumi), Pak Karta (x 1086, fisherman; grey forearms, "It's all down here, along the water"). Scripts `sumi`, `karta`, `ayu` (EN in `story.js`, ID in `id-story.js`, labels in `id-ui.js`). Ayu first stood in the healer's garden; the user moved her to the village and asked for new lines.
  - Atlases `karta.png`, `sumi.png`, `ayu.png` and portrait columns 28–30 (`portraits.png` now 775 px wide) from `tools/paint_chapter2_npcs.py --write --only karta,sumi,ayu`; `actors.js`, `render.js` (names, Sumi sits), `cinema.js` (portraits), `audio.js` (voices).
- Chapter II `nada`: Najwa says that back home a lot of people have it, Suri among them; Nada didn't think it had reached that far or that many, and says she's the only one in Arunika like this, the others just tire easily and their fevers stay too long.
- Lore read-through of Chapters I–II against the new canon (Ashening = others' sickness, not death; Teluknaga first and downstream): only Nada's two English lines needed a change ("taken" read like death). Everything else agrees (healer, Tsuraya, shop, classification, records, device, gather).

## 2026-12-09 — Dispatch lines take turns; Threads of the Flow removed
- User decision: only one dispatch line runs at a time. `iiiSluice` now shows 6-D dry with ash and 8-A/8-B still sealed, with only 7-C running. In `iiiThreads`, Daffa says almost every thread runs down 7-C to Sendang. The dispatch dial greys 6-D and pales 8-A/8-B.
- The Threads of the Flow board is removed at the user's request (`capital-boards.js`, `capital-puzzles.js`, `capital.js`, `tests/capital-rules.mjs`, `tests/capital.py`; captures 07c/07d deleted). The loom in the Hall of Threads is a reading point, "Follow the threads" / "Telusuri benang-benangnya", that plays `iiiThreads`. `dist/bab3/index.html` regenerated.
- `STORY_OUTLINE.md`: the Teluknaga–Arunika difference is position downstream, not install order (the install-order reason is withdrawn).

## 2026-12-09 — Chapter III revision R1–R8 (the user's long list): Engine, Seal Keeper, Throne Hall, balance
- R1–R5 landed in earlier commits (`c933037`…`f8a1ab7`): Sendang and the road; the gate pan and Pak Tarno; the Upper City; the Hall of Healing with the guard disguise (`tools/paint_armour.py`); the archive with guards and three shelves in turn. Maps are gated by objectives (`forest-story.js` `ahead()`), and every objective with no art shows the amber "!".
- R5 follow-up: the archive has eight guards (x 190, 280, 470, 560, 660, 740, 900, 1010).
- R6, the Engine:
  - more enemies on all three Engine maps (soldiers with the shades and wardens);
  - the Second Seal puzzle is gone (`SealBoard`, `SEAL`, `sealRight`, its rules test and its captures removed);
  - in its place, the **Seal Keeper** (`dist/seal-keeper.js`), a robot guard forged by Empu Sangga to keep the second seal. It's procedural and original, inspired by the user's reference (a horned knight with a greatsword, a kite shield with a glowing core, seams and an aura) but recoloured to the kingdom's white, gold and maroon. Not traced, because the reference carries a stock watermark.
  - 900 HP. Moves: Shield Bash, Sword Slam (shockwaves, then it vents and opens its chest core), Light Shards, and in phase 2 the Lamp Sweep.
  - Plain cuts barely mark it; Crescent Break, Dawn Rush and the open core do.
  - It wakes when Najwa walks in (`iii_sealwake`), turns red at half HP (`iii_sealrage`), kneels at zero, steps aside and bows, and then the Second Seal breaks as before.
  - A death retries at the map's door, full HP and the tonic guarantee, phase kept.
  - New lines: `iiiKeeperWake`, `iiiKeeperAgain`, `iiiKeeperRage`, `iiiKeeperDown`. `iiiHeart` and `iiiSealOpen` revised.
- R7, the Throne Hall:
  - Six palace guards stand before the throne (`iiiThroneGuards`). The Crown's intro starts once they're down, and Najwa and Daffa walk up from where they stand (no teleport).
  - The Royal Muster no longer moves Najwa: the warden ring forms around where she is, squeezed near the walls (`muster.js` `room()`).
  - The Crown: 1,500 HP (was 760). Damage: slash 10, stamp 9, wave 7, big wave 9 (was 15/14/11/14).
  - Each lily conduit takes three Crescent Breaks. Each hit cracks a line of light down the column with a "1 / 3" mark, and the third cuts it.
- Crown cutscene polish (#93, pixelcore approach: light with a cause, motion in held steps). In `crown.js`:
  - `cfx` layer, aged by `cineTick()` during stage rides;
  - he rises off the throne into a light column from the dome and glides down over the steps, leaving held afterimages, with motes in the column;
  - the marble rings where he lands, and a sigil turns under the raised staff;
  - a burst on each conduit's lily as its thread arrives;
  - at the decisive blow, the cut line, rays, a ring and the column, and then his light rises off him in motes.
- R8 balance (Chapter III only, `s.chapter>=3`):
  - Najwa's blade does 1.3× damage to ordinary enemies;
  - every ordinary enemy rests 0.6 s after a strike (was 0.21);
  - the Crown's and the Seal Keeper's recoveries are longer.
  - Chapters I–II are unchanged.
- R8 lore: after the Second Seal, Najwa asks why the palace guards a seal at all; Daffa says nothing in the archive told them. It stays open for Chapter IV. The archive's registers already carry the Engine, Inheritance, invisible-but-visible-here threads, 7-A/7-B/7-C, "lucky we cut it in time", and the guardian as Arunika's wellspring bound to carry 7-B and to stand against the First Seal's trial.
- `tests/capital.py`: `play_seal()` for the Keeper; the six throne guards; the conduit's first L only cracks it. `tests/capital-rules.mjs` drops the seal rules. Captures in `qa/capital/07g–07j`, `08-throne-guards`, `08k-conduit-crack`.

## 2026-12-09 — Seal Keeper redrawn after the user's reference (pixelcore method)
- The user asked for the Second Seal's guardian to look much more like their reference, using pixelcore. `seal-keeper.js` `paint()` is rewritten:
  - Every part is a shape, a form (per-px normals: capsules for limbs, domes for pauldrons and knees, barrels for the cuirass and helm, flat planes for the face plate and sabatons) and a material ramp (white plate, gold, maroon, dark under-suit).
  - The light is computed: a key from the upper left, plus the shield's core, the blade, the open chest and the visor landing on nearby plate. Each part's border drops one step.
  - Emitters: seams cut into the plate with a groove; a crackling greatsword of light with sparks in held steps; a kite shield with a glowing rim, stars and a turning spiral core; a T visor.
  - A flame aura round the feet and off the shoulders, after the reference's.
  - Proportions follow the reference: long legs (hips at about half height), a two-horned great helm, spiked pauldrons, the sword held low and back, the tall shield in front.
  - The kingdom's white, gold and maroon replace the reference's navy and cyan; red in phase 2.
- It is not traced: the reference is a watermarked stock piece by another artist. Pose list, hit boxes and mechanics are unchanged; idle-family sword angles are lowered (128°).

## 2026-12-09 — Sendang: the crown fitted 7-C decades ago
- The user's lore change: the kingdom fitted Sendang's measures and spring receiver decades ago, and only switched the line on after 7-B was cut. Rewritten in `capital-lines.js`:
  - Gendis: it began a little after the royal cart came.
  - Mbok Sekar: the measures have hung by the doors for forty years and never did a thing. The same coats went up to the spring once before, when she was young. The EN line now says "Nduk" like the rest.
  - The plate: dark brass and rusted nails. Daffa says Arunika's plates were new and this one is older than both of them.
  - The crate: the measures are decades old, the medicine weeks.
  - The receiver: moss-grown, its lily wiped clean, humming. The men who came to "check the flow" only had to wake it.
  - Pak Tarno: "wherever one of those wakes".
  - The archive register: "7-C: Sendang. Fitted forty-one years ago, held in reserve", then in new ink "7-C opened the ninth day after".
- `capital-art.js`: the 7-C plate is tarnished, with verdigris and rusted nails; the receiver carries moss.
- `STORY_OUTLINE.md` records the decision.

## 2026-12-09 — Chapter II: Arunika's and Teluknaga's measures fitted decades ago
- The user extended the Sendang change to Chapter II:
  - Nada: the king's men fitted the measures when she was young, and they did nothing for decades. A few years ago royal workers came back to "inspect" them, and months later the ash began.
  - Bayu: the clerks' office belonged to the workers who came to "inspect" the old devices.
  - The 7-B register: Arunika and Teluknaga, devices fitted forty-two years ago; Arunika's reinspected this year.
- The Missing Records puzzle: the first paper is now the "Inspection order" (inspect and recalibrate the old measures). The board tag reads Inspect/Periksa, Daffa's hint and conclusion 2 follow it. Months, solution and validator are unchanged.
- At the user's request, Najwa realises Teluknaga has the same brass measure beside every door, older than she is. She used to tap the glass to make the needle shake and never knew what it was for. Daffa: everyone just called it the water measure.
- Sendang lines brought in line: Najwa compares the plate with Arunika's and Teluknaga's; Daffa says this one is just as old as Nek Nada's; Najwa's comparison with Arunika in Mbok Sekar's talk names the inspection and the medicine.
- (later) At the user's request, Nada's "Now even the well is dry" / "Sekarang sumur pun kering" is removed.

## 2026-12-09 — The river joins Arunika and Teluknaga; the Heartwood is near nowhere
- Chapter II crossing (`cross`): Najwa realises the river runs down to the sea at Teluknaga; Daffa offers to send Suri a leaf.
- Chapter III sluice (`iiiSluice`): Najwa asks why Teluknaga was struck first and worst when the "reservoir" sits in a guardian beside Arunika. Daffa reminds her that they reached the Heartwood through a portal, so it is close to nowhere. Najwa concludes that the roots only break into the water, every river ends at the sea, and Teluknaga is where it settles. Daffa: "Our village is the bottom of the bowl."
- `STORY_OUTLINE.md` records the user's decision that the Heartwood lies in another dimension.

## 2026-12-09 — The Ashening strikes at random along 7-B
- The user withdrew the "why Teluknaga first" exchange: a line is switched on all at once and the sickness falls on anyone along it. The six lines in `iiiSluice` are removed; the river line on the raft stays.
- Arunika has more than Nada now:
  - Fatih shows the grey on his wrist when they arrive.
  - Nada names Fatih, Bayu, Bu Sari and Pak Danu, "and me worst of all".
  - `tools/paint_chapter2_npcs.py` gives Fatih a wrist band, Bayu two grey fingertips, Danu a forearm patch with a lifting fleck, and Sari a grey hand. The atlases and Danu's portrait column are regenerated; the tool reproduced the old atlases exactly before the change.
- After Nada's "inspect" line, Najwa: in Teluknaga too the Ashening came in the last few years; did it start at the same time as Arunika? Daffa: it feels like it, but they need more than a feeling.
- Chapter III archive: Daffa, "Teluknaga’s on 7-B too. We could have been the next ones it took. Lucky we cut it in time." Najwa: "Lucky for us. Not for Sendang."
