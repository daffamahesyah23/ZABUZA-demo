# Art and sound manifest
The runtime resolves all game art, type and music locally. Generated landscape illustrations were art-directed for this project. Character sprites were hand-authored from the two canonical reference images supplied inline by the user. Their original binary uploads were unavailable in the workspace. Sprite masters and the generator are included.

| Assets | Files in dist/ | Production and verification |
| --- | --- | --- |
| Title, meadow, aqueduct, waterfall trail, night hill | assets/backgrounds/title.webp, meadow.webp, ridge.webp, trail.webp, night.webp | Original purpose-generated wide illustrations. The title includes the seated pair, and the night scene places the runtime sprites and fire on a separate hill. Inspected plates and integrated captures. |
| Teluknaga | assets/backgrounds/bedroom.webp, village.webp, tree.webp, healer.webp, shop.webp | Five original 960×540 plates. Runtime places actors, props, interaction targets, particles and foliage above each composition. |
| Sanctuary | assets/backgrounds/exterior.webp, sequence.webp, light.webp, passage.webp, arena.webp | Five original 640×360 plates. Runtime adds the inscription, actionable stones, mirrors, beams, murals, boss and hazards. |
| Najwa and Daffa | assets/characters/najwa.png, daffa.png | Transparent 80×56 cells with 96 frames per person. Idle and blink, walk, run, ascent, fall, landing, sitting, speaking, hurt, light, heavy, guard, dodge and defeat. Renderer and source at actors.js and tools/paint_actors.py. |
| Inhabitants and portraits | assets/characters/healer.png, edrin.png, girl.png, villager.png, portraits.png | Matching original transparent atlases, six portrait identities with open and blink cells. Some background villagers share one atlas. |
| Meadow creatures | assets/enemies/slime.png, wolf.png, wisp.png | Three transparent 36-frame sheets. Idle, locomotion, strike, hurt and defeat poses. |
| Hollow Guardian | assets/bosses/guardian.png | Original 768×160 sheet with four left-facing 192×160 frames. Guard, raised sword, attack and fractured armor. Runtime mirrors orientation and adds dust, impact and light. |
| Interactive objects | props.js | Hand-drawn indexed pixel illustrations for tablet, herb, chest, stones, mirror, mural, pedestal, lantern, fragment, map, fire, ledge, sword, letter, shell, basket, satchel and flower. |
| Atmosphere and combat effects | scenery.js, render.js | Authored pixel overlays and animated clouds, birds, leaves, grass, water, butterflies, dust, stars, fireflies, embers, shadow, rubble and shockwaves. Environment plates contain baked distant and middle architecture. |
| Menu, HUD and studies | index.html, style.css, favicon.svg, ui.js, keepsakes.js | Original title treatment, menus, ornamentation, indicators and interactive study boards. |
| Typefaces | assets/fonts/pixel.ttf, display.ttf, symbols.woff2 | Locally hosted Pixelify Sans and Cinzel, SIL OFL. Original UI symbols CC0. Coverage and license documents in LICENSES.md. |
| Original scores | assets/audio/morning.ogg, lonely-minutes.ogg, ash.ogg, legend.ogg, meadow.ogg, sanctuary.ogg, guardian.ogg, promise.ogg | Eight original stereo scores. Editable synthesis and notation in assets/audio/score.py. LICENSES.md lists duration, instrumentation and rights for each. |
| Ambience, sound and dialogue | audio.js | Web Audio synthesis with separate music, ambience, effect and dialogue buses. No external sound downloads. |
| QA captures | qa/01-main-menu.jpg through qa/10-completion.jpg | Captured from the integrated Chromium playthrough. Source for validating composition, light, sprite consistency, text and HUD placement. |

Art except the licensed fonts and project-dedicated audio/symbols is original project work developed for ZABUZA. The user's original character references remain their source material. No commercial third-party game art or music was bundled.

## Player-feedback revisions
- dist/assets/characters/mina.png, rani.png and suri.png add distinct original people and portrait columns. Updated the original actor generator in tools/paint_actors.py. Najwa and Daffa were preserved. The revised wisp sheet has a recognizable winged butterfly silhouette.
- dist/assets/backgrounds/village.webp, meadow.webp, ridge.webp and trail.webp are extended original panoramas. The revised light.webp contains a cleared architectural bay. Scenery and interactive objects share a camera transform. tests/scenery_registration.py checks overlapping rendered pixels at multiple world coordinates.
- dist/assets/props/cartographers-seal.webp is an original square relief map, divided into movable tiles using CSS. dist/props.js draws the letter stack, counterweighted stone gate, sun door, rotating mirror and failing stones.
- dist/encounter.js draws the exposed core, sword tip and broken hilt. dist/render.js animates the collapse by separating and dissolving strips of the Guardian’s fractured armor sheet. dist/audio.js synthesizes stone slides, failure pulses, mirror clicks, both doors, a sword break, action cues and the final dissolution.
- qa/11-broken-sword.jpg and qa/12-core-strike.jpg capture the interactive finale. Additional captures cover the unanswered letters, seal study and sun door.

## Second revision assets
The title, bedroom and shop plates are new original adaptations of the supplied compositions. The title has empty right-side space for live menu text and ten slowly drifting dust motes. The bedroom and Raihan’s shop have clear floor paths and smaller furniture. props.js adds milestone, floating binoculars, offeringSign, unknownSword and slidingStone. The black unknown sword has a restrained back glow. All new props use world coordinates. The ability icons are drawn on local canvases in ui.js. The body target is a blinking button attached to a projected world position. Old optional study assets remain source material but have no gameplay interaction.

### Original main menu and revised environments
- dist/assets/title/logo.png and travelers.png are the unmodified RGBA PNGs supplied by the creator in assets_mainmenu.zip, respectively the white sword wordmark and the illustrated Najwa–Daffa pair. Their layout and animated lighting are rendered separately. They supersede the older title plate.
- exterior.webp, sequence.webp, light.webp, passage.webp and arena.webp: revised sanctuary plates with clearer silhouettes and space for interactive mechanisms. The passage door is drawn once by the foreground gate renderer. The village near plane registers the deck center across the span; Waterfall Trail registers its deck at source row 269 on a 360-pixel stage.
- dist/audio.js synthesizes blade-clash and blade-fracture at their respective animation cues. The Guardian walk articulates both legs from the existing guardian.png atlas as a function of distance traveled.
- shopBell, roadMap and friezeMark in dist/props.js are pixel props. The handbell and map register to the real counters on shop.webp. The existing painted open ledger is the ledger interaction.

- healer.webp, meadow.webp, ridge.webp and trail.webp are revised original side-view landscapes. The healer cottage occupies about a fifth of the world width. The aqueduct and waterfall silhouettes and walkable bridge retain their scene registration.
- najwa-ancient.png matches the original Najwa atlas layout. It carries the Ancient Iron Sword through 96 frames with a dark teal scabbard, brass fittings and a wider silver-edged blade.
- guardian.png keeps its original four-cell layout. The exposed frame replaces the gold square glyph on the Guardian's arm with sampled stone armor texture so the interactive red circle is legible.
- The opening uses the seated frames in najwa.png, animated against the bedroom plate, with a two-pixel tear drawn on her cheek. tree.webp and night.webp are simplified Old Tree and campfire plates. village.webp depicts the riverside and its timber bridge.
- id-story.js and id-ui.js supply the bundled Indonesian dialogue and interface. Slot keys, item identifiers and story triggers retain their original values in either language.

## Everwold and Heartwood

Seven Chapter II world plates are in dist/assets/backgrounds. Dawn is a morning variation based on the Chapter I hill. Ferrybank, everwold, arunika and heartwood combine adjoining painted sections aligned to the walkable ground. Chamber and overlook provide the arena and capital reveal. The front ledge scrolls independently at the overlook. The ferry travels with both actors.

Original generated landscape and Rootbound King artwork was prepared for this game. The three poses in dist/assets/bosses/rootbound.png show the active, attacking and peaceful guardian. Four character atlases in dist/assets/characters reuse the Chapter I sprite proportions and timing with distinct costumes and new portrait cells. The names are fatih, nada, bayu and abiyan. Forest machinery, pickups, training posts, roots, signs and diagrams use the logical pixel grid. Additional foreground plates are dist/assets/props/forest-ferry.png and overlook-ledge.png.

Chapter II reuses the existing original score. New synthesized foley covers valve turns, flowing water, gears, lift starts, Crescent Break, splitting roots and breaking bindings. The friendship theme accompanies Kingdom Overlook.

### 2026-12-07 — Chapter II NPC redraw (supersedes the fatih/nada/bayu/abiyan note above)
- `dist/assets/characters/fatih.png`, `nada.png`, `bayu.png` and `abiyan.png`, plus portrait columns 9–12 of `portraits.png`, are generated by `tools/paint_chapter2_npcs.py --write`. The tool reuses the `paint_actors.py` rig, states and frame counts, and leaves the other portrait columns untouched. Unlike `paint_actors.py`, it is safe to rerun.

### 2026-12-07 — Chapter II creatures, objects, cave and supplies art (Claude Code)
- `dist/assets/enemies/thornhound.png`, `sporemoth.png` and `rootling.png` (640×280, CREATURE rows on 80×56 cells, feet at 39,51) are generated by `tools/paint_chapter2_creatures.py --write`. Original, code-drawn, and safe to rerun. `slime`, `wolf` and `wisp` are unchanged, and Chapter I still uses them.
- `dist/assets/characters/fatih.png` is now 800×840: a 15th `cower` row from `tools/paint_chapter2_npcs.py`.
- Procedural, with no image files: the Chapter II object art in `dist/forest-art.js` (`objectArt`, `supplyArt`); the Perahu Getek board in `dist/getek-board.js`; the cave archways and lamps in `dist/caves.js`.

### 2026-12-07 additions
- `dist/assets/backgrounds/ch2/arunikaHomes.webp` (1700×360) and `arunikaWater.webp` (1300×360), lossless. Rendered with the pixelcore skill's WebGL2 engine from `tools/pixelcore/arunika-*/main.js` + `plan.json`, as 480×360 tiles joined by `tools/pixelcore/stitch.sh`. Original, code-generated.
- `dist/assets/characters/trader.png` (800×840): the Everwold merchant (the former Fatih design, with the cower row). `fatih.png` (800×784) is redrawn as a young man. `portraits.png` is widened to 350×50 (column 13 = trader; columns 0–8 unchanged). All three come from `tools/paint_chapter2_npcs.py --write`.
- `dist/irrigation-board.js`: the waterworks board, drawn procedurally. No image files.

### 2026-12-07 — Arunika batch (Claude Code)
- `dist/assets/backgrounds/ch2/arunikaHomes.webp`, `arunikaWater.webp`, `arunikaForge.webp`, `arunikaDistrict.webp`: the user's own paintings (supplied as `arunika.zip`), fitted to 360 px stage height by `tools/integrate_art.py`. They supersede the pixelcore Homes/Water plates listed above (`tools/pixelcore/arunika-*` remains as their source, unused).
- `dist/assets/props/arunika.png` (512×78) with `dist/arunika-sprites.js`: Arunika objects and the training dummy set, rendered in pixelcore from `tools/pixelcore/arunika-props/` and cut by its `slice.py`. Original, code-generated.
- `dist/assets/props/crescent.png` (480×320, 16 frames of 120×80): the Crescent Break effect, pixelcore `tools/pixelcore/crescent/`, made straight-alpha by `alpha.py`.
- `dist/assets/props/waterworks-board.png` (480×204) and `records-board.png` (480×360): puzzle board art, pixelcore `tools/pixelcore/boards/main.js` (`?part=water`, `?part=records`); outside the opaque backdrop the alpha comes from the depth view. Original, code-generated.
- `dist/assets/audio/arunika.ogg` and `abandoned.ogg`: new cues from `dist/assets/audio/score.py` (`python3 score.py arunika abandoned`). Original, synthesized.

### 2026-12-08 — Arunika dialogue batch (Claude Code)
- `dist/assets/backgrounds/ch2/arunika.webp` (640×360): the user's new Arunika Entrance painting (supplied as `arunika_2.zip`), fitted by `tools/integrate_art.py`. It replaces the old legacy-panorama Arunika plate.
- `dist/assets/characters/harun.png` (800×784): Old Harun, from `tools/paint_chapter2_npcs.py --write`. `portraits.png` is widened to 375×50 (new last column = Harun; the earlier columns are unchanged). Original, code-drawn.
- `dist/assets/audio/hillside.ogg`, `everwold.ogg`, `caves.ogg`, `supplies.ogg`, `forge.ogg`, `heartwood.ogg`, `rootbound.ogg`, `first-seal.ogg`, `overlook.ogg`: new Chapter II cues from `dist/assets/audio/score.py` (`python3 score.py <cue…>`). Original, synthesized. The Chapter I cues are not re-rendered.

### 2026-12-08 — Heartwood dungeon batch (Claude Code)
- `dist/assets/backgrounds/ch2/heartwood.webp`, `heartwoodShrine.webp`, `heartwoodScales.webp` (1080×360), `heartwoodWorks.webp` (1440×360) and `chamber.webp` (1350×360), lossless. Rendered with the pixelcore engine from `tools/pixelcore/heartwood/main.js` and `rooms.py` (one room per `room=` parameter), as 480×360 tiles joined by `tools/pixelcore/stitch.sh`. Original, code-generated. The chamber plate no longer bakes the core's veins: `dist/heart-core.js` draws and animates the core and its veins. 2026-12-08 (user request): the arched door in `heartwoodWorks.webp` (around x 1346–1426) was painted out by copying the wall courses above it downward plus the base band from x 600 (a pixel patch, not a re-render); `rooms.py` no longer sets `door`, so a re-render matches. The Gearworks portcullis now stands there.
- `dist/assets/props/hall-gate.png` (200×154): stone arch and iron portcullis, pixelcore `tools/pixelcore/boards/main.js?part=gate`, keyed by `boards/keyout.py`. Original.
- `dist/assets/bosses/rootbound-golem.png` (88×72): the Rootbound King's body and two limbs. They are sampled from the user's own design (`tools/rootbound/boss-design.png`, supplied as `boss.zip`, 2026-12-08) by `tools/rootbound/extract.py`. Each art pixel is taken from its block's median; the backdrop is dropped and the cuts are edged with the design's dark line. Nothing is redrawn. The game shows it at 2× and adds the outer glow and the seam light.
- Deleted 2026-12-08 with the user's approval (unreferenced): `dist/assets/bosses/rootbound.png` (the old painted boss), `dist/assets/backgrounds/heartwood.webp` and `dist/assets/backgrounds/chamber.webp` (the old plates). The note on rootbound.png above is historical.

### 2026-12-08 — Boss hands and chest seal (Claude Code)
- `dist/assets/bosses/rootbound-golem.png` regenerated: body, each arm with five hand poses (`open` is the user's design unchanged; `fist`, `claw`, `grip`, `palm` are new) and the 17×17 royal seal. The new hands and the seal are drawn in code by `tools/rootbound/hands.py`, in the design's stone palette and cream outline. `tools/rootbound/extract.py` pastes each hand at the wrist (the right one mirrored) and writes the sheet. Original.
- `dist/rootbound-rig.js`: GENERATED by `tools/rootbound/extract.py` (the RECT table of the sheet). Don't edit it by hand; re-run the extractor.
- `dist/assets/audio/underroot.ogg` (71 s loop): new cue from `dist/assets/audio/score.py` (`python3 score.py underroot`), for `heartwood`, `heartwoodShrine`, `heartwoodScales` and `heartwoodWorks`. Original, synthesized. −15.8 LUFS, like the other cues.
- `dist/assets/bosses/rootbound-golem.png`: only the seal changed (its mark is now the kingdom's gold lily), via `tools/rootbound/hands.py` and `extract.py`. `rootbound-rig.js` is unchanged.

### 2026-12-08 — Gathering NPCs (Claude Code)
- `dist/assets/characters/ilham.png`, `sari.png`, `danu.png`, `nisa.png`: new 80×56-cell atlases from `tools/paint_chapter2_npcs.py --write --only ilham,sari,danu,nisa` (same construction as the other Chapter II NPCs; Nisa at child scale like Abiyan). Original.
- `dist/assets/characters/portraits.png`: four new columns (15–18) for those four. Columns 0–14 are byte-identical to before.

## 2026-12-08 additions
- `dist/assets/backgrounds/ch2/overlook-bg.png` (1579×360): the user's painting "Kota Fantasi di Atas Awan" (supplied 2026-12-08 as `background_endbab2.zip`). White border cropped, fitted to 346 px with LANCZOS, placed 14 px down with the sky's top row stretched above. User asset: don't redraw.
- `dist/assets/backgrounds/ch2/overlook-ground.png` (2122×360, RGBA): walkable terrain, generated by `tools/overlook/paint_terrain.py` (deterministic).
- `dist/assets/props/offerings-board.png`: the flame cell (24×14 at 56,214) repainted by hand as a pixel flame; `tools/pixelcore/boards/main.js` still draws the old cell, so re-apply after regenerating.
- Procedural props `balanceScale` and `flameBowl` in `forest-art.js` (no files).
- No longer drawn: `backgrounds/overlook.webp` (old panorama) and `props/overlook-ledge.png`. Delete only with the user's approval.
- 2026-12-08 (later): `overlook-bg.png` replaced by the user's dusk painting "Benteng Fantasi di Atas Awan Senja" (`background_endbab2_2.zip`, 2172×724; rows 0–626 kept, LANCZOS to 1247×360). User asset: don't redraw. `overlook-ground.png` regenerated with dusk ramps.

## 2026-12-08 — Pixelcore terrain overlays (Claude Code)
- `dist/assets/backgrounds/terrain/<key>.png` (27 files, RGBA, map width × 360): the walkable ground of each painted map, repainted with the pixelcore engine. Transparent above the ground and wherever the painting holds an object; drawn 1:1 over the painting by `scenery.js`. Keys: `bedroom`, `village`, `tree`, `healer`, `shop`, `meadow`, `ridge`, `trail`, `exterior`, `sequence`, `light`, `passage`, `arena`, `night`, `dawn`, `ferrybank`, `everwold`, `cave1`–`cave3`, `supplies`, `arunika`, `arunikaHomes`, `arunikaWater`, `arunikaForge`, `arunikaDistrict`, `heartwoodPath`. Generated (deterministic): `tools/pixelcore/terrain/dump.py` (the paintings as drawn) → `prep.py` (masks, materials, ramps from the painting) → `render_all.sh` with the page `main.js` (pixelcore project made with `new-project.mjs --kind still`, `maps/` from prep) → `compose.py`. Original; colours sampled from the user's paintings, which stay unchanged.
- `dist/assets/backgrounds/ch2/overlook-ground.png`: unchanged (the pixelcore version was rendered but not kept).
- 2026-12-08 (playtest): `waterworks-board.png` pipes recoloured to iron grey by `tools/pixelcore/boards/iron_pipes.py` (applied after the pixelcore render). `overlook-ground.png` regenerated by `paint_terrain.py` with clumped meadow tufts.

## 2026-12-08 — Chapter III backgrounds (user)
- `art-inbox/latar_bab3/*.png` (13 files, 2172×724, RGB): the user's Chapter III paintings, generated from `ART_BRIEF_CHAPTER_III.md`. Kept unmodified as sources (not shipped): `royalroad`, `sendang`, `sendang-spring`, `capital-gate`, `capital-square`, `capital-healing`, `capital-archive`, `engine-channels`, `engine-threads`, `engine-seal`, `palace-throne`, `palace-prison`, `capital-night`.
- `dist/assets/backgrounds/ch3/<key>.webp` (13 files, 1080×360): the same paintings fitted to stage density by `tools/integrate_art.py art-inbox/latar_bab3` (`PLAN3`). Keys: `royalroad`, `sendang`, `sendangSpring`, `capitalGate`, `capitalSquare`, `capitalHealing`, `capitalArchive`, `engineChannels`, `engineThreads`, `engineSeal`, `palaceThrone`, `palacePrison`, `capitalNight`. Never redraw them; ground fixes go in a terrain overlay.

## 2026-12-08 — Chapter III (Claude Code)
- `dist/assets/characters/sekar.png`, `gendis.png`, `wiryo.png` (800×784): Sendang's jamu healer Mbok Sekar, the girl Gendis (child scale, first Ashening marks) and the waystation keeper Pak Wiryo, from `tools/paint_chapter2_npcs.py --write --only sekar,gendis,wiryo` (same construction as the Chapter II NPCs). `portraits.png` widened to 550×50 (three new last columns; earlier columns unchanged). Original, code-drawn.
- Procedural Chapter III props in `dist/capital-art.js` (no image files): reed practice sheaves, the 7-C registry plate with its water-measure, the royal medicine crate, the 7-C receiver. Original.
- Dawn Rush VFX (`dist/dawn-rush.js`) and the Spring Pools board (`dist/capital-boards.js`) are drawn in code each frame. Original.
- The lily milestone on the royal road and Sendang's pools are the user's paintings (`backgrounds/ch3/`), used as they are.
- `dist/assets/characters/guard.png`, `tarno.png`, `harsa.png`, `ratna.png`, `wisesa.png` (800×784): Puspakencana's gate guard, Pak Tarno the carter, Ki Harsa, Bu Ratna and Tabib Wisesa, from `tools/paint_chapter2_npcs.py --write --only guard,tarno,harsa,ratna,wisesa`. `portraits.png` widened to 675×50 (five new last columns; earlier columns checked unchanged). Original, code-drawn.
- `dist/assets/characters/pranata.png` (800×784): Archivist Pranata of the Royal Archive, from `tools/paint_chapter2_npcs.py --write --only pranata`. `portraits.png` widened to 700×50 (one new last column; earlier columns checked unchanged). Original, code-drawn.
- Chapter III archive props `catalogue` and `lectern` (`dist/capital-art.js`) and the Register Catalogue and Erased Ink boards (`dist/capital-boards.js`): procedural, no image files.
- More procedural props in `dist/capital-art.js`: the Crown's three portraits, the dispatch dial device, Pak Tarno's handcart (its wheel drawn live in `capital.js`). The Grain Yard and dispatch dial boards in `dist/capital-boards.js` and the `cart-roll` SFX in `audio.js` are drawn or synthesised in code. Original.
- `dist/assets/enemies/lilywarden.png`, `lilywardenbare.png`, `ashshade.png` (80×56 cells, idle/walk/attack/hurt/defeat rows like the Chapter II creatures): the Lily Warden with and without its shield, and the Ash Shade, from `tools/paint_chapter3_creatures.py --write` (built on `paint_chapter2_creatures.py`'s canvas and helpers). Original, code-drawn.
- The Threads of the Flow and Second Seal boards (`dist/capital-boards.js`), the Second Seal cutscene and the open door (`dist/second-seal.js`), and the `clang`/`shield-break` SFX (`audio.js`) are drawn or synthesised in code. The seal door, the loom hall and the waterworks are the user's paintings (`backgrounds/ch3/engine*.webp`), used as they are.
- `dist/assets/bosses/crown.png` (896×1008, 112×112 cells, 8 columns; rows idle/glide/slash/cast/drain/hurt/kneel/chained/fallen): the Crown, from `tools/paint_crown.py --write`. The lily conduits, streams, stamps, seal waves, the cell door, the campfire and the living map are drawn in code (`dist/crown.js`, `dist/capital.js`). The throne hall, prison and night are the user's paintings (`backgrounds/ch3/`), used as they are. Original, code-drawn.
- `dist/assets/audio/royalroad.ogg`, `sendang.ogg`, `capital.ogg`, `archive.ogg`, `engine.ogg`, `crown.ogg`, `givers.ogg`: the Chapter III cues from `dist/assets/audio/score.py` (`python3 score.py royalroad sendang capital archive engine crown givers`; a new `tick` percussion voice). −13.5 to −15.5 LUFS, like the Chapter II cues. `capitalNight` keeps `promise` on purpose (the campfire theme of the first night). Original, synthesized, CC0.
- `dist/assets/enemies/roadboar.png` (80×56 cells, idle/walk/attack/hurt/defeat): the royal road's wild boar (celeng), from `tools/paint_chapter3_creatures.py --write`. Original, code-drawn.

### 2026-12-09 — Teluknaga villagers
- `dist/assets/characters/karta.png`, `sumi.png`, `ayu.png` (800×784) and portrait columns 28–30 of `portraits.png` (now 775×50; earlier columns unchanged) are generated by `tools/paint_chapter2_npcs.py --write --only karta,sumi,ayu` on the Chapter I rig.

### 2026-12-09 — Seal Keeper; Second Seal board removed
- The Seal Keeper (`dist/seal-keeper.js`) is drawn procedurally at runtime into a 190×156 offscreen canvas: white plate, gold trim and horns, maroon tabard and shield field, glowing seams and core. It has no image file. It is an original design after the user's reference (colours changed to the kingdom's), not traced.
- The Second Seal board's art in `capital-boards.js` is removed with the puzzle.
- Crown cutscene effects (`crown.js` `cfx`: column, afterimages, rings, sigil, bursts, rays) are code-drawn. No new files.
- (later 2026-12-09) The Seal Keeper's painter is rewritten by the pixelcore method (lit parts, computed light, emitters, held-step flicker), still procedural and with no image file. The look follows the user's reference closely in proportion and elements, in the kingdom's colours. Not traced.
- 2026-12-09: `fatih.png`, `bayu.png`, `sari.png`, `danu.png` and Danu's portrait column in `portraits.png` regenerated by `tools/paint_chapter2_npcs.py --write --only fatih,bayu,sari,danu` with Ashening marks (wrist, fingertips, forearm, hand). Before the edit the tool reproduced the committed atlases pixel for pixel.
