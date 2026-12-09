# CHAPTER_III.md — *The Unwilting Crown* / *Mahkota yang Tak Layu*

The Chapter III build spec, written 2026-12-08 from the agreed story (`STORY_OUTLINE.md` lanjutan 12–15). That file is the design secret. This file is the implementation plan, and Part A tracks its status.

**User decisions that bind this chapter:**
- First-play length is about **1 hour**.
- The user's 13 paintings are used **as they are**: no pixelcore terrain overlays.
- **Dawn Rush** goes on a single **K** press. Its short wind-up is part of the attack animation.
- No Chapter I–II NPC appears in person. Suri and Harun appear only through letters.
- Ch I–II text never hints at this chapter. Ch III text never hints at Daffa's betrayal (Chapter IV).
- **Every asset is new** (user, 2026-12-08): NPCs, objects, enemies, the boss, props and boards are all drawn fresh for this chapter, with no Chapter I–II reskins.
  - Animations and cutscenes are made as well as possible.
  - The dialogue explains the lore clearly and well. Every reveal lands through the characters, not through narration dumps.

## 1. How it plugs in

- **Story data.** Chapter III is a continuation of the Chapter II objective sequence.
  - `capital-story.js` exports `capitalMaps` and `capitalSequence`. `forest-story.js` appends both: `sequence=[...chapter2,...capitalSequence]`, and `forestMaps` gains the 13 maps.
  - Flags use the `iii_` prefix. Map `n` is `'III'`.
- **Runtime.** `Forest` (forest.js) stays the coordinator for chapter ≥ 2. Chapter III's own rides, boards and boss live in `capital.js` (`Capital`), and `Forest` calls into it.
- **Start.** After "CHAPTER 2 COMPLETED", a **Continue Journey** arrow appears at the east end of the Overlook, the same pattern as Chapter I → II.
  - Pressing E there sets `chapter=3` and `complete=false`, then travels to `sendang` (revised 2026-12-09; it was `royalroad`). The title card is followed on the same black by "Some weeks on the road later…" / "Beberapa minggu perjalanan kemudian…", then they ask Pak Wiryo where they are (`iiiOpen`).
  - The title card reads *CHAPTER III — The Unwilting Crown* / *BAB III — Mahkota yang Tak Layu*.
- **End.** Completion happens at `capitalNight`: "CHAPTER 3 COMPLETED", then free roam there. The save keeps `chapter3Complete`.
- **Saves.** The save shape is unchanged; only new flags are added. `restore()` gets `chapter3Complete`.
- **Tonics.** `guarantee()` is reused. The king's fight applies `count=max(5,reserve,count)` on entry and on retry.

## 2. Maps (all 1080 px wide, from `dist/assets/backgrounds/ch3/`)

| Key | Name (EN / ID) | Ground | Links |
|---|---|---|---|
| `sendang` | Sendang Village / Desa Sendang | 298 | ↔ sendangSpring (always; an up arrow on the stone stair, x 352), → royalroad |
| `sendangSpring` | Sendang Spring / Mata Air Sendang | 312 | ↔ sendang |
| `royalroad` | The Old Royal Road / Jalan Kerajaan Lama | 296 | ↔ sendang (always), → capitalGate |
| `capitalGate` | Puspakencana Gate / Gerbang Puspakencana | 312 | → capitalSquare |
| `capitalSquare` | The Upper City / Kota Atas | 312 | ↔ capitalHealing, ↔ capitalArchive (always) |
| `capitalHealing` | Hall of Healing / Balai Waras | 310 | ↔ capitalSquare |
| `capitalArchive` | The Royal Archive / Arsip Kerajaan | 310 | ↔ capitalSquare, → engineChannels |
| `engineChannels` | The Engine: Waterworks / Engine: Saluran Air | 312 | → engineThreads |
| `engineThreads` | The Engine: Hall of Threads / Engine: Aula Benang | 312 | → engineSeal |
| `engineSeal` | The Engine: Second Seal / Engine: Segel Kedua | 312 | → palaceThrone |
| `palaceThrone` | The Throne Hall / Ruang Takhta | 312 | → palacePrison (story) |
| `palacePrison` | The Givers’ Prison / Penjara Para Pemberi | 312 | → capitalNight |
| `capitalNight` | Outside the Walls / Di Luar Tembok | 308 | — |

The ground values are first estimates. They get measured in game.

## 3. Objective sequence (budget about 60 minutes)

1. **royalroad** (≈5 min)
   - Morning talk.
   - A creature fight on the road.
   - Daffa offers a sparring bout: the Dawn Rush lesson, three stages.
2. **sendang** (≈10 min)
   - Waystation: Suri's reply letter. She has stopped getting worse, but the Ashening is still there.
   - Meet Mbok Sekar and Gendis. Read the 7-C plate and the royal medicine crate.
   - **sendangSpring:** the **Spring Pools** board. The 7-C device is found at the bottom of the spring.
   - Daffa's line: "We saved Arunika... and now they’re the ones paying."
3. **capitalGate** (≈6 min)
   - The guards turn back "anyone from 7-B".
   - **Grain Yard** board (sliding carts). They ride the empty cart through the inner gate.
4. **capitalSquare + capitalHealing** (≈7 min)
   - Portraits of the king that never age.
   - Proud townsfolk.
   - The healing hall's dispatch dial: "7-B: SEVERED → rerouted 7-C".
5. **capitalArchive** (≈10 min)
   - Meet Archivist Pranata.
   - **Register Catalogue** board: the expedition file (Darma), the 7-C designation, and the forbidden-givers register (Daffa's mother, unnamed). Daffa admits he knew since the cave.
   - **Erased Ink** board: lenses and a lamp reveal *Empu Sangga* on the Engine blueprint, plus the service stair to the Engine.
6. **engine*** (≈13 min)
   - Lily Wardens and Ash Shades.
   - **Threads of the Flow** board: Inheritance revealed in full.
   - **Second Seal** board: evidence against four questions. **Second Seal broken, 2/3.**
7. **palaceThrone** (≈8 min)
   - Boss **The Crown**:
     - phase 1: wounds drain to 7-C;
     - phase 2: cut the lily conduits;
     - phase 3: wounds stay, and Najwa lands the decisive blow.
   - The king is chained.
8. **palacePrison + capitalNight** (≈4 min)
   - The king is locked in the givers' prison.
   - Letter to Harun about Darma.
   - The living map points to the ash lands.
   - "CHAPTER 3 COMPLETED". Free roam.

## 4. Dawn Rush / Terjang Fajar

- **Input.** One **K** press (touch: its own ability button). It unlocks with `iii_rush`.
- **Timing.** A 0.25 s wind-up (sword drawn back, a glint), then a dash of about 48 px with i-frames.
  - The hitbox covers the dash path plus a small arc at its end.
- **Cost and power.** 20 stamina, 5 s cooldown, 1.8× damage. It does not break guards; Crescent Break still does.
- **Atlas.** Reuses the `dodge` row (dash) and the `light` row (cut). Sprite proportions are unchanged.

## 5. Puzzles (each needs a validator in `tests/`)

| # | Board | Map | Mechanic |
|---|---|---|---|
| 1 | Spring Pools | sendangSpring | Pour between three pools until the source pool reaches its mark (BFS) |
| 2 | Grain Yard | capitalGate | Slide carts until the empty cart reaches the gate (BFS, minimum moves) |
| 3 | Register Catalogue | capitalArchive | Deduce shelf codes from the catalogue rules (enumerate) |
| 4 | Erased Ink | capitalArchive | Turn lenses until the lamp's light reads the scraped name (optics) |
| ~~5~~ | ~~Threads of the Flow~~ | engineThreads | **Removed 2026-12-09 at the user's request** (only one dispatch line runs at a time, so there was nothing to join). The loom is now a reading point (`iii_loom`, "Follow the threads") that plays `iiiThreads`. |
| 6 | Second Seal | engineSeal | Place four pieces of evidence under four questions (one mapping) |

---

## Part A — Status

| Step | Work | Status |
|---|---|---|
| A1 | Backgrounds fitted (`integrate_art.py` `PLAN3`) | [x] |
| A2 | Plumbing: maps, links, the Overlook arrow, chapter 3 state, title card, completion and free roam | [x] (2026-12-08, `tests/capital.py`) |
| A3 | Dawn Rush and the sparring lesson | [~] (2026-12-08: `Player.rush`, area hit, `dawn-rush.js` VFX, K and the touch button, SFX, Daffa's three-stage lesson in `capital-lesson.js`; `mechanics.mjs` and `tests/capital.py` cover it; captured in `qa/capital/02a–02f`. Road enemies wait for the Chapter III creature atlases.) |
| A4 | Sendang: letter, NPCs, Spring Pools | [~] (2026-12-08: Pak Wiryo, Mbok Sekar, Gendis atlases and portraits; Suri's reply; 7-C plate, crate and receiver props; Spring Pools board in `capital-boards.js`, rules in `capital-puzzles.js`, BFS validator `tests/capital-rules.mjs`; `tests/capital.py` plays it in EN and ID. Captured in `qa/capital/03*`.) |
| A5 | Gate: Grain Yard; upper city; healing hall | [~] (2026-12-08: gate guards, Pak Tarno, the Grain Yard board (13-move minimum; rules in `capital-puzzles.js`, BFS validator in `tests/capital-rules.mjs`), the cart ride through the inner gate; Bu Ratna, Ki Harsa and the unaging portraits; Tabib Wisesa and the dispatch dial viewer. Five new NPC atlases. `tests/capital.py` plays it in EN and ID; captured in `qa/capital/05*`–`06*`.) |
| A6 | Archive: Pranata, Register Catalogue, Erased Ink, Daffa's admission | [~] (2026-12-08: Archivist Pranata (new atlas); the Register Catalogue board (three slips → LINE · CLASS · YEAR wheels; each slip fits exactly one of 168 shelves, checked by enumeration); the three files (Darma the guide, 7-C brought into service nine days after 7-B was severed, the givers struck for flight) and Daffa's admission, staged side by side; the Erased Ink board (lamp rail, six two-way lenses; of 320 desk settings one route of light reads *Empu Sangga*). `tests/capital.py` plays it in EN and ID; captured in `qa/capital/06*`.) |
| A7 | Engine: enemies, Threads, Second Seal | [~] (2026-12-09: the Lily Warden (shield only Crescent Break splits; Daffa calls for it) and the Ash Shade, new atlases from `tools/paint_chapter3_creatures.py`; enemies on the three Engine maps; the outflow marks; the Threads of the Flow board (7×5 loom, four threads, one way to fill it, checked exhaustively) and Inheritance named through Daffa's mother's word; the Second Seal board (four questions, six things seen, 1 of 360 placements true) and its cutscene, banner 2/3, the door left open. `tests/capital.py` fights, threads and answers through it; captured in `qa/capital/07*`.) |
| A8 | The Crown boss, prison, night ending | [~] (2026-12-09: the Crown, a new atlas from `tools/paint_crown.py` (`crown.js`: descend, slash, seal waves, register stamps, summoned wardens, kneel, fallen, chained); the intro (he descends from the throne, threads of light to the three lily conduits, banner "THE CROWN · He Who Does Not Wilt"); phase 1 wounds drain to 7-C and he heals, phase 2 Crescent Break cuts the conduits, phase 3 wounds stay and Najwa lands the decisive blow (Daffa never takes it below 1 HP); retry at the throne keeps the phase reached and refills tonics to 5; `palacePrison` (the king in the givers' cell, Najwa closes the door), the night outside the walls (the letter to Harun, the living Ancient Map pointing to the ash lands) to CHAPTER 3 COMPLETED. `tests/capital.py` plays it; captured in `qa/capital/08*`–`09*`.) |
| R6–R8 | Seal Keeper boss, throne guards, Crown rebalance, balance pass | [~] (2026-12-09: the Second Seal board is replaced by the Seal Keeper boss (`seal-keeper.js`); six guards before the Crown; Crown 1,500 HP, lighter blows, conduits 3× Crescent Break; Chapter III blade 1.3× and longer enemy rests; see `CHANGELOG.md`) |
| A9 | Indonesian, music cues, tests, docs, release | [~] (2026-12-09: seven Chapter III cues in `score.py`; the road boars (`roadboar`) and Daffa's `iiiBoars`; Dawn Rush through a Lily Warden's shield edge leaves it reeling with its back bare; the Crown's threads flow white-gold from the staff's lily; the Royal Muster (`muster.js`): at half strength in phase 3 ten wardens rise, K cuts the five away from the Crown, the other five charge in slow motion, a second K cuts them. ID read-through of `capital-lines.js` done. The Chapter III page `bab3/` (`edition.js`). Regression PASS: `capital.py` EN and ID, `chapter3_page.py`, `chapter.py`, `forest.py`, `forest-retry.py`, `feedback.py`, `display.py` on the offline build. Released to `main`. Still open: the user's playtest of length and balance.) |

### Revision 2026-12-09 (user playtest notes)
- Chapter III starts in Sendang: title card, a black "some weeks later" card, then Pak Wiryo tells them the village's name (the route is now sendang → sendangSpring → royalroad → capitalGate). `edition.js` starts the Chapter III page there too.
- The royal road (east of Sendang) opens with `iiiRoadIn`: Mbok Sekar's warning about boars, and why Daffa teaches Dawn Rush now. The lesson has four stages (one sheaf; three in one rush; turn and cut the sheaves Daffa raises left and right before they drop, 4 in all; rush through Daffa's own charge on his flash, from both ends, twice). No creature is on the road during the lesson: the boars spawn when it ends (`enemiesAfter:'iii_rush'`).
- Dawn Rush dash is longer: 84 px over 0.2 s (`RUSH` reach 48 → 84, cut .4 → .45, end .62 → .67).
- The boars are one herd (`combat.js` `herd`): the one nearest Najwa leads, the others keep a length behind and back off and charge with it.
- The kingdom's pretext in Sendang is benevolent: the water measures "so the spring is shared fairly", rice, oil, sugar and reserve medicine "because the capital cares for its neighbours". Suspicion comes from the parallel with Arunika, not from a label.
- Najwa no longer knows in Sendang that what was taken stays taken; she wonders why Suri's ash only stopped. She realises it at the Threads of the Flow, and ties it to the blade that returns what was taken.
- The 7-C plate and crate can be read again (`reread`: their words alone).
- Atlas and portrait images carry the deploy revision (`data-rev`, stamped by `pages.yml`; `actors.js`), so a browser holding an older portrait strip fetches the new one (the user saw no face for Pak Wiryo; locally the portraits draw).

### 2026-12-09 — one dispatch line at a time; Threads of the Flow removed
- User decision: the dispatch lines take turns. Only one runs at a time, until it is spent. 6-D and 7-A are spent, 7-B was severed, 7-C (Sendang) is the one running now, and 8-A/8-B are held in reserve and have never been used.
- `iiiSluice`: 6-D is dry and crusted with ash, 8-A and 8-B are still sealed, and only 7-C runs. `iiiThreads`: almost every thread runs down 7-C to Sendang (this leaves the Crown's own thread free to go elsewhere, toward Empu Sangga). The dispatch dial draws 6-D grey like 7-A, and 8-A/8-B pale.
- The Threads of the Flow board is removed (`ThreadsBoard`, `THREADS`, its rules test and browser step). Chapter III now has five boards.
