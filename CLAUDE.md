# CLAUDE.md — ZABUZA project context

@AGENTS.md

This file is the shared project context for every coding agent. Claude Code loads it automatically. Codex is directed here by `AGENTS.md`. It doesn't replace the Codex documentation: `AGENTS.md`, `GAME_DESIGN.md`, `CHAPTER_II.md`, `RECOVERY.md`, `PROGRESS.md`, `SESSION_HANDOFF.md`, `ASSET_MANIFEST.md` and `CHANGELOG.md` remain authoritative and must be kept up to date.

The repository, not the conversation, is the source of truth. Volatile status (what's verified, what's open, the next action) belongs in `PROGRESS.md` and `SESSION_HANDOFF.md`. This file holds durable understanding: canon, architecture, conventions, commands and hazards.

Audited 2026-12-07 at commit `88579ff`.

---

## 1. Session start (any agent)

1. Read, in order:
   - `AGENTS.md`
   - this file
   - `GAME_DESIGN.md` (the Chapter II section and the appended revisions especially)
   - `CHAPTER_II.md`
   - `CHAPTER_II_REVISION.md` (latest; overrides the two above where they conflict)
   - `PROGRESS.md`
   - `SESSION_HANDOFF.md` (its newest section is at the bottom)
   - `ASSET_MANIFEST.md`
   - `RECOVERY.md`
   - recent `CHANGELOG.md` entries
2. Run `git status` and `git log --oneline -15`. Preserve unrelated edits.
3. Run the tests in §8 before editing.
4. Track verified and pending work separately. Never mark `[x]` without implementation, integration, tests, and visual inspection of real captures.
5. "continue", "lanjut" and "resume" all mean: recover the state from these files and keep implementing. Don't ask the user to restate requirements.

### Precedence when documents disagree
1. The user's latest instruction in the session.
2. **`CHAPTER_II_REVISION.md`** (2026-12-07 major Chapter II revision). It overrides `CHAPTER_II.md` and `GAME_DESIGN.md` wherever they conflict: no seven-map limit, the trail and lift puzzles are removed, caves with three gates, Perahu Getek, 7×7+ pipe irrigation, split Arunika. Its Part A tracks the revision's status.
3. The latest appended revision sections. `GAME_DESIGN.md` is layered: the original master brief comes first, followed by "Approved revisions…", "Second approved player revision", "Main menu and encounter revision" and so on. The same layering applies to the top-to-bottom sections of `SESSION_HANDOFF.md` and `PROGRESS.md`.
4. The actual implementation, if a document is stale. Fix the document.
5. The original brief.

Superseded and **not to be reintroduced**:
- Phaser/TypeScript/Vite
- the heavy attack (the K key). As of 2026-12-08 the user reassigned K to a different, Chapter III ability, Dawn Rush (a single press: a short wind-up inside the attack animation, then a short dash-slash with an area hit; see `STORY_OUTLINE.md` lanjutan 15). Don't bring back the old heavy attack.
- optional keepsake studies
- the names Edrin and Mina in player-facing text
- Daffa's five-tonic gift
- the line "Najwa! Now!"
- the sunset title plate
- "CHAPTER I COMPLETE" with a next-chapter teaser
- the draft names Bima, Raras and Lintang

---

## 2. Identity and non-negotiable canon

- **Game.** ZABUZA, a story-driven fantasy action RPG set in Elaris. Strictly side-on 2D. 640×360 logical Canvas 2D with nearest-neighbour scaling.
- **Playable character.** Najwa only. She must personally achieve every major victory and objective.
- **Daffa.** An autonomous companion, never player-controlled. He helps, jokes and protects, but never completes an essential objective and never lands a boss's decisive blow.
  - **Secret, long-term:** Daffa betrays Najwa after Zabuza is found and becomes the final boss (Chapter IV).
  - Never foreshadow this openly: no sinister music, expressions, lines or "secret" scenes. The friendship is genuine. `GAME_DESIGN.md` §7 forbids only *excessively obvious* foreshadowing; small, deniable clues are allowed **only where the user approved them** (2026-12-08: the cave guidance in `caves.js`, where Daffa "lucks" into three right gates). Don't add new ones on your own; they are listed in `STORY_OUTLINE.md`.
- **Lore.**
  - *Inheritance* magic moves suffering from one person to another. The kingdom secretly pushes it onto remote villages.
  - *The Ashening* slowly turns bodies to ash.
  - Zabuza is a sword that can cut intangible things such as curses, contracts and bindings. Three seals hide it.
  - Inheritance itself is revealed only in Chapter III. Chapter II establishes suspicious royal timing, not proof.
  - Banners: the sun on cream cloth is Arunika's; the gold lily on maroon is the kingdom's insignia (also on the Royal Binding Device); the gold gear on brick red is Bayu's workshop sign. The Arunika waterworks was a royal project, left to break.
  - The story beyond Chapter II (Chapter III outline, seals, the forger, the 7-B line, why Daffa needs Najwa) is in `STORY_OUTLINE.md`, marked agreed / proposed / open. It is a design secret: none of it goes into player-facing Chapter I–II text.
- **Leads.**
  - Najwa: long wavy brown hair, cream blouse, diagonal dark strap, charcoal skirt, brown shoes.
  - Daffa: tousled short chestnut hair, brown jacket, cream top, charcoal trousers.
  - Atlases are 80×56 cells, 10 columns × 14 rows. The figures are about 25 px tall chibis. **Their proportions are frozen.**
- **Scale.** Every door, prop, NPC and landmark is sized against those sprites. "Oversized furniture and props" was corrected repeatedly in Chapter I, and `CHAPTER_II.md` forbids repeating it.
- **Assets supplied by the user** must never be redrawn, converted or replaced: `dist/assets/title/logo.png` and `travelers.png`, both unmodified RGBA PNGs. Don't regenerate approved assets unless asked.
- **UI.**
  - Restrained gold, ivory, charcoal and green (`--ivory #eee2c6`, `--gold #c8a568`, `--pale #e6c78e`, `--dark #191c1b`).
  - Local Pixelify Sans (`pixel.ttf`), Cinzel (`display.ttf`) and the CC0 `symbols.woff2` only.
  - No generic web, card, rounded-panel or glassmorphism UI.
- **Language.** English plus conversational Indonesian, switched in Settings. Every new player-facing string needs both.
- **Never ship** debug controls, chapter select, skips, or anything that reveals a later chapter during gameplay.

---

## 3. Approved revision trail (final state)

| Topic | Final approved behaviour |
|---|---|
| Title | The user's two PNGs on black, with a slow amber light and dust. Menu: New Journey / Continue / Settings / Credits. Slot switcher shows "Slot n / 3". |
| Names | Raihan (code id `edrin`), Tsuraya (code id `mina`), Rani, Suri, Toma, Healer. |
| Opening | Bedroom playfield. The gameplay sprite sits up and sheds a tear. Captions only. She remembers fear, not the nightmare. |
| Controls | A/D or ←/→ move. Space jumps. Shift is a grounded dash (2 s cooldown, i-frames). J attacks (0.35 s). E interacts and advances dialogue. Q drinks a tonic. I opens the inventory, R the journal, Esc pauses. L is Crescent Break (Chapter II, after training). There's a touch layout plus ability buttons. |
| Tonics (Chapter I) | Start with 0. Lifetime maximum of 5 found (healer 1, meadow chest 2, aqueduct satchel 1, shelter 1). Each heals 35. Retries cannot create rations. |
| Hollow Guardian | 1,460 HP with red telegraphs. Retreats to the east edge to stomp, then five seconds of marked rockfall. Mid-fight dodge prompt. At the fatal blow Daffa intercepts, his sword snaps, and he says "Najwa! Finish it!". Then ten deep-red tap/J targets on the armour, ending on the core. The knight fragments and disappears. |
| Guardian supplies | Daffa gives 3 tonics once on arena entry. A death retains exactly the undrunk count. Retry gift is 3/3/2/1/0 for 0/1/2/3/4+ remaining, granted once after his line. |
| Sanctuary | The seed stones are judged only after all three presses (order: seed, rain, sun). Four linked quarter-turn mirrors with wraparound links; every start needs at least 5 moves. Reset restores the saved start. The "Hall of the Givers": the open hand. Plain gate slab. Circular reset arrow. |
| Rewards | 250 EXP, Ancient Iron Sword (equipping it changes Najwa's atlas to `najwa-ancient.png`), Ancient Map, Three-Seal Inscription, all from behind the throne. |
| Chapter I ending | A long fireside conversation, then only the animated "CHAPTER 1 COMPLETED". It fades, and Najwa free-roams the night camp while Daffa sits by the fire. Completed saves resume there. |
| Navigation | Exits use small directional arrows. Objectless interactions use an amber "!". Prompts attach to their objects. The location name appears at upper centre, then docks at upper left. Scenes change with a full fade to black and a loading bar with Najwa running. |
| Saves | Schema v3. Three slots: slot 1 is `zabuza.chapter1.v1`, slots 2 and 3 append `.2` and `.3`. Settings are in `zabuza.settings.v1`. Older saves migrate. |
| Chapter II link | The east-edge "Continue Journey" arrow appears only after Chapter I completion. It continues in the same slot to Campfire Hill — Morning. |

---

## 4. Chapter II canon (The Forest That Remembers)

The full spec is in `CHAPTER_II.md`. The reference solutions are in `GAME_DESIGN.md` under "Workshop reference solutions".

- **Maps, in order** (exactly seven plates):

  | Map | Plate | World width (px) |
  |---|---|---|
  | Campfire Hill — Morning | `dawn` | 640 |
  | Everwold Entrance | `ferrybank` | 3450 |
  | Everwold Forest | `everwold` | 5890 |
  | Arunika Village | `arunika` | 5240 |
  | Heartwood | `heartwood` | 6500 |
  | Heartwood Chamber | `chamber` | 1350 |
  | Kingdom Overlook | `overlook` | 2120 |

  The route returns to Arunika after the boss, reusing that map.
- **NPCs:** Fatih (merchant), Nada (elder who lives with the Ashening; it never heals without Zabuza), Bayu (former royal knight, blacksmith), Abiyan (child).
- **Restrictions:** no optional objectives or side quests, no Echo mechanics, no dream sequences, no map screen or map minigame, no complex cutscene animation.
- **Eight mandatory puzzles** (validators in `forest-puzzles.js`):

  | Puzzle | Solution |
  |---|---|
  | Ferry | Large→small gear, outside pulleys, brake on, pin in, brake off, haul toward the bank. |
  | Woodcutters' trail | Upper, lower, lower, upper. |
  | Logging lift | Brake on, weights 2+3+5, release lock, release brake. |
  | Waterworks | 5×5 pipes, 4 valves. Restore the cells in the reference list; valves 1–3 open, 4 closed. |
  | Missing records | Months 1, 2, 4, 5, 7, then conclusion 2. |
  | Three offerings | Seed, water, flame, in that order. |
  | Counterweight | Left 2/5/11, right 3/7/8. |
  | Mechanical gate | Source (1,1), relay (3,2), output (5,5). Blocked (1,3), (2,3), (3,4), (4,2), (5,3). 6 valid solutions out of 12,376 placements. |
- **Crescent Break** (L or touch):
  - Costs 25 stamina, 6 s cooldown, 2.2× damage, longer reach. Breaks guards and hardened roots.
  - Reuses the `heavy` atlas row.
  - Learned through Bayu's 5 training stages and permanently unlocked by `ii_training`.
- **Daffa's sword:** a dagger-like state (slower assists) until Bayu repairs it (`ii_repaired`).
- **"Relic" means the existing Field tonic.** There is no parallel inventory field.
  - The Heartwood chest gives +3 once (`ii_stock`) and sets `forestReserve = max(5, count)`.
  - Checkpoint, entry and retry apply `count = max(5, forestReserve, count)`, never adding.
  - Must hold for 0/1/2/4/8 carried tonics, repeated deaths, reloads and chest revisits.
- **Rootbound King** (1,600 HP since 2026-12-08; was 650, then 1,000):
  - **Phase 1:** Root Strike, Heavy Slam, Low Sweep, Thorn Burst, Bark Shield. Crescent Break breaks the shield.
  - **Phase 2 (65 %):** two regenerating roots that Najwa must cut with Crescent Break, plus Root Pursuit.
  - **Phase 3 (20 %):** three bindings, breakable only by Crescent Break during recovery. Normal attacks and Daffa cannot bypass them.
  - The guardian survives. Najwa takes the Royal Binding Device, breaks the First Seal (1/3), returns to Arunika, writes to Suri (Daffa's P.S.), gives the letter to Fatih, and keeps her promise to Abiyan.
- **Ending:** the capital reveal at the Overlook, then "CHAPTER 2 COMPLETED". Free roam continues afterwards. No Chapter III arrow.

---

## 5. Architecture

The game is buildless and static. `dist/` holds all runtime code and assets. It has zero runtime dependencies and uses authored ES modules. GitHub Pages publishes `dist/` on pushes to `main` (`.github/workflows/`).

| File | Responsibility |
|---|---|
| `index.html`, `style.css`, `favicon.svg` | DOM overlay UI (HUD, prompt, caption, panels, touch and ability buttons, curtain, loading). |
| `main.js` | `Game` controller: input map, `start`, `travel` (loading and fade) → `enter` → `afterEnter`, `nearby`/`interact`, `damage`, `retry`, `finish`, the `update` loop, and Chapter I quest actions. |
| `story.js` | Chapter I `scripts`, `scenes` (objects and world coordinates), `route`, `objective()`, `chapters`. Merges `forestMaps` and pushes the `onward` arrow into `night`. |
| `movement.js` | `Player` (accel/decel, coyote time, jump buffer, dodge, light attack, `crescent()`, `striking` windows), `Companion` (follow, catch-up, assist, dagger mode), `terrain()` (bridge slope), `basicAttackCooldown`. |
| `combat.js` | Enemy types (slime, wolf, wisp, bark), their AI and hit resolution. `spawnBoss`/`updateBoss` for the Hollow Guardian. |
| `encounter.js` | `GuardianSequence`: dodge, fatal block, core targets, fracture. |
| `sanctuary.js` | Seed trial, linked mirrors, `lightPath` optics, gates. |
| `cinema.js` | Dialogue sequencing, typewriter, staging, letterbox mode. |
| `render.js` | Camera, zoom, prompt anchoring, actors and props draw order, the Guardian renderer. |
| `scenery.js` | Background plates. Chapter I uses a registered near plane (`registeredGround`). Chapter II plates are `panorama` (drawn at stage height). |
| `actors.js` | Atlas loader and `drawActor`/`drawPortrait`. Character drawing lives here. |
| `props.js` | Procedural pixel props (`drawProp`). |
| `ui.js` | Menus, panels, inventory, journal, settings, slots, location banner. |
| `audio.js` | Scene→cue map, Web Audio SFX and ambience, four buses. |
| `language.js`, `id-story.js`, `id-ui.js` | Indonesian layer (a MutationObserver for the DOM and per-line script tables). |
| `progression.js` | `fresh`, `restore` (migration), `save`/`load`, slots, `item` (5-tonic Chapter I cap), `consume`, Guardian supply rules. |
| `forest.js` | Chapter II coordinator: `guarantee()`, rides (ferry, lift, trail, loop), training stages, dungeon gates, `complete()` side effects, banners, Chapter II drawing. |
| `forest-story.js` | Seven maps as ordered **objective groups** (members of a group can be done in any order), `pending()`, `forestGroups()`, `papers`, `returning`. |
| `forest-lines.js` | Canonical Chapter II dialogue as `[speaker, en, id]`. |
| `forest-puzzles.js` | `Workshop` DOM boards plus the validators `flow`, `gearTrain` and `evaluate`. |
| `rootbound.js` | The `Rootbound` boss and `drawRoots`. |
| `forest-art.js` | Chapter II pixel props, `propFor`, `dock`. |
| `heartwood-boards.js`, `hall-gate.js`, `heart-core.js` | Heartwood trial boards; the per-hall portcullis gates (`HALL_GATES`: which trial flags open which gate); the chamber's animated golden core. A hall's forward exit stands at its last gate and shows only once that gate is open. |
| `seal-break.js` | The First Seal cutscene (`SealBreak` ride) and the broken disc drawn afterwards. |
| `edition.js`, `bab3/index.html` | The Chapter III page on Pages (`…/bab3/`): `data-edition="chapter3"` makes New Journey start in `sendang` (where Chapter III opens since 2026-12-09) with Chapters I–II done (`chapterThree()`), with its own slots (`zabuza.chapter3.v1`, `.2`, `.3`). The page is generated from `index.html` by `tools/make_chapter3_page.py`; rerun it after editing `index.html` (`tests/chapter3_page.py` checks it). | Pages stamps `data-rev` (the commit) into both pages; `actors.js` appends it to atlas and portrait URLs.
| `keepsakes.js` | **Unused legacy** (removed optional studies). |

**Save shape.**
- Top-level fields: `{version:3, chapter, scene, checkpoint, x, hp, stamina, exp, equipped, inventory{name:qty}, tonicsFound, flags{}, kills[], seedTrial[], mirrors[], mirrorStart, complete}`.
- Chapter II adds `forestStepX`, `forestReserve`, `forestKingX`, `firstSeal` and `chapter2Complete`.
- Chapter II flags use the `ii_` prefix. Chapter I completion is kept in `flags.chapter1Complete`.
- Extend `restore()` rather than adding a second save system.

**Tools.**
- `tools/package_game.py` builds the downloadable source ZIP and an optional single-file offline HTML.
- `tools/paint_actors.py` is the Chapter I sprite generator. See the hazards in §9.
- `dist/assets/audio/score.py` holds the score source.
- `tools/overlook/paint_terrain.py` writes the Kingdom Overlook terrain (`overlook-ground.png`). The background `overlook-bg.png` is the user's painting (`scenes.overlook` layers, bg at .25, `air:'breeze'` leaves and gusts). The Overlook opens on an `arrive` ride into the capital dialogue.
- `tools/pixelcore/terrain/` repaints the walkable ground of every painted map (`dump.py` → `prep.py` → `render_all.sh` + `main.js` → `compose.py`) into `dist/assets/backgrounds/terrain/<key>.png`, which `scenery.js` draws over the painting. Never edit the paintings for ground fixes; add `keep`/`hard` boxes in `prep.py` `SPEC` and rerender that map.
- `tools/pixelcore/heartwood/` renders the Heartwood halls and chamber (`stitch.sh`, `room=` parameter). `tools/rootbound/extract.py` cuts the user's boss design into the rig parts, adds the hand poses and the chest seal from `tools/rootbound/hands.py`, and writes the generated `dist/rootbound-rig.js` (RECT), which `rootbound.js` imports.

---

## 6. Conventions

- Match the existing compact style: single-space indentation, terse arrow functions and multi-statement lines. Keep diffs local and minimal. Don't reformat files.
- Load assets with `new URL('./assets/…', import.meta.url)` (or the exact patterns `package_game.py` rewrites). The offline packer asserts that no `import.meta.url` survives.
- Coordinates are world pixels. `level.ground` is the foot line, and `o.x` is the object's centre.
- Story and data stay out of the controllers: Chapter I in `story.js`, Chapter II in `forest-story.js` and `forest-lines.js`. Environmental art goes in `dist/assets/backgrounds`, character drawing in `actors.js`.
- Chapter II extends the shared controller, renderer, dialogue UI, inventory and saves. Never fork those systems.
- Tests may see game state only by rewriting `new Game()` to `window.observer=new Game()` inside their in-memory server. Never expose globals from `dist/`.
- Every puzzle needs written rules, a verified solution, and a solver or exhaustive validator in `tests/`. Never ship an unsolvable board.

---

## 7. Documentation workflow (RECOVERY.md §18, compatible with both agents)

- Checkpoint continuously: after each feature, asset change or test run, and before risky refactors.
- Update `PROGRESS.md` using `[x]` verified, `[~]` implemented but unverified, `[>]` in progress, `[ ]` not started, `[!]` blocked or needs correction.
- Update `SESSION_HANDOFF.md`. Append a dated section with the exact next three steps.
- Also update `CHANGELOG.md` (chronological) and `ASSET_MANIFEST.md` (every asset and its provenance).
- Append, don't rewrite: earlier sections are the record of previous sessions. Mark superseded text in a new section instead of deleting it.
- Update this file only for durable facts: canon, architecture, conventions, commands, hazards.
- Commit at stable milestones with descriptive messages on the assigned working branch. Push to `main` (which deploys Pages) or open PRs only when the user asks. Never overwrite unrelated user changes or delete working assets to simplify.

---

## 8. Commands

```bash
# Play locally
python3 -m http.server 8000 --directory dist      # http://localhost:8000/

# Fast rule suites (Node 18+)
node tests/mechanics.mjs
node tests/forest-rules.mjs

# Browser suites (Python Playwright plus Chromium)
pip install playwright                             # if not installed; no browser download needed
export CHROMIUM=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome   # cloud container; default is /usr/bin/chromium
python3 tests/chapter.py          # full Chapter I journey (~80 s), writes qa/*.jpg
python3 tests/feedback.py         # writes qa/13–15
python3 tests/forest.py           # Chapter II from a completed Chapter I save, writes qa/forest/
python3 tests/forest-retry.py     # boss deaths, tonic guarantee, touch boards
python3 tests/scenery_registration.py
python3 tools/make_chapter3_page.py --check && python3 tests/chapter3_page.py   # the Chapter III page
python3 tests/capital.py          # Chapter III from the Overlook (LANG_ID=id for Indonesian), writes qa/capital/
mkdir -p work && python3 tools/package_game.py --offline work/standalone.html && python3 tests/display.py work/standalone.html
```

Release checklist:
1. Run every suite above.
2. Inspect fresh captures.
3. Check both chapters, including defeat/retry, the Chapter II boss retry, and saved free roam in both chapters.
4. Update the docs.
5. Regenerate `dist/downloads/ZABUZA.zip` last.

---

## 9. Hazards and known traps

- **Screenshots get overwritten.** `chapter.py`, `feedback.py` and `forest.py` overwrite tracked screenshots under `qa/`. For verification-only runs, copy the repository to a scratch directory (excluding `.git` and `dist/downloads`) and run them there.
- **The ZIP gets rewritten.** `tools/package_game.py` **always** rewrites `dist/downloads/ZABUZA.zip`, even with only `--offline`. Treat that as a deliberate release step.
- **Sprite generator.** `tools/paint_actors.py` predates Chapter II. Running it rebuilds `portraits.png` **without** the Fatih, Nada, Bayu and Abiyan columns, and doesn't produce their atlases. Don't run it until its Chapter II coverage is restored.
- **Unreproducible assets.** The Chapter II backgrounds, the four Chapter II NPC atlases, `forest-ferry.png` and `overlook-ledge.png` have no generator in the repository. Treat them as source assets.
- **Code ids vs display names.** `edrin`/`mina` are code ids for Raihan and Tsuraya. Don't rename the ids, because saves and story triggers depend on them.
- **Legacy cleanup candidates.** `backgrounds/overlook.webp` and `props/overlook-ledge.png` (no longer drawn), `keepsakes.js`, the unused `block` script in `story.js`, `KeyK` in the preventDefault list, and the orphaned `dist/downloads/ZABUZA-Chapter-I.zip` (19 MB, published to Pages). Remove them only with the user's approval.
- **Free-roam input.** Once a chapter is complete, its free-roam mode accepts only movement keys, plus E at the night camp for Continue Journey. This is intentional.

---

## 10. Open issues found by the 2026-12-07 audit

All of these are unresolved and need the user's direction. `PROGRESS.md` carries their status.

1. **Registration test fails.** `tests/scenery_registration.py` fails on ferrybank (3.9 %) and heartwood (4.1 %): the panoramas shimmer while scrolling. The overlook failure (85 %) is expected parallax, which the test doesn't exempt. All Chapter I scenes score 0.
2. **Pixel density.** The ferrybank, everwold, arunika and heartwood plates are 259 px tall and stretched 1.39× to the stage. Overlook (168 px) is stretched 2.14×. Every Chapter I plate is 360 px or more. The result is chunky, blurry, upscaled-looking art.
3. **Chamber distortion.** `chamber.webp` (1536×166) is drawn into 1350×360, so its pixels are about 2.5× taller than they are wide.
4. **Oversized foreground.** Houses, roots and trees in Arunika, Everwold and Heartwood are oversized next to the characters.
5. **Enemy reskins.** "Bark" enemies are the slime sprite with a sepia filter. There are no insect or root creatures.
6. **Daffa's hints.** The trail has 2 tiers (the spec wants 3) and offerings has 1. Ferry, lift, waterworks, records, counterweight and gears have none, and the player can't ask Daffa directly.
7. **Completion overlay.** The Chapter II overlay merges the chapter subtitle and the quote into one line.
8. **Untranslated place subtitles.** "The broken ferry", "The capital road", "Woodcutters' trail" and "The sanctuary within" have no Indonesian.
9. **Scene label.** Every Chapter II map shows "Scene II" because `n:'II'` stores the chapter number.
10. **Music.** Chapter II reuses Chapter I cues: `chamber` plays the Guardian theme and the forge plays `morning`.
11. **Pending validation** (from earlier sessions): real-time first-play duration (Chapter I 30–45 min, Chapter II 60–90 min), physical mobile and other-browser testing, and a listener audio review.
