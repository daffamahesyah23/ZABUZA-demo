# ART_BRIEF_CHAPTER_II.md — Background art kit for the Chapter II revision

> **ACTIVE (2026-12-07, final).** The pxl-skill remake was tried and rejected by the user ("still ugly, gw generate dari gpt aja deh"). The user now generates the background images with GPT from this brief and uploads them to `art-inbox/`. The coding agent integrates them. Do not remake the backgrounds in code. The pxl experiment was not committed.

> **Scope (2026-12-07, by the user):** "ini gw kirim utk latar belakang aja ya, kalo assetnya lu bisa lah ya." **The user sends only the backgrounds:** every `*-backdrop.png` and `*-ground.png` (plus `cave1/2/3-backdrop`). **The coding agent makes every element (`hill-campTree`, `river-raft`, `cave-gate`, houses, wagon, …) in code**, matched to the delivered backgrounds. The element rows below remain as a description of what the agent must draw.

**Decision (2026-12-07, by the user):** the Chapter I backgrounds were made with an image-generation tool in the Codex sessions. Claude Code has no image generator here, and procedurally coded backgrounds did not match the Chapter I style (the user rejected the procedural preview). So **the user generates the background images from the prompts below. The coding agent integrates them:** cutting, scaling to the native 360 px stage density, registering the ground line, assembling the parallax layers, and checking them in the running game.

Character sprites, monsters, small props, the water animation and puzzle UI art are still made in code. In Chapter I these were also code-made (`tools/paint_actors.py`, `props.js`).

---

## Cara kerja (untuk pengguna)

1. Generate gambar dengan ChatGPT/DALL·E, Codex, Midjourney atau alat lain.
   - **Lampirkan 2–3 latar Chapter I sebagai referensi gaya** setiap kali generate: `dist/assets/backgrounds/village.webp`, `meadow.webp` dan `dawn.webp`. Untuk gua, tambahkan juga `passage.webp`.
   - Salin **STYLE** (di bawah) ke awal setiap prompt.
2. Simpan file dengan **nama persis** seperti di tabel. Format PNG; resolusi setinggi mungkin.
   - Untuk **elemen**, wajib latar transparan. Jika alatnya tidak bisa membuat transparan, minta latar hijau polos `#00FF00`, nanti saya yang menghapusnya.
3. Upload ke folder **`art-inbox/`** di branch `claude/nice-babbage-5l0sq3`. Di GitHub: *Add file → Upload files*. Cara lain: kirim langsung di chat.
4. Kirim boleh bertahap. Urutannya sesuai prioritas tabel: **A → B → C → D → E → F → G**.
5. Kalau ada gambar yang kurang bagus, saya beri tahu bagian mana yang perlu di-generate ulang.

## STYLE (copy this in front of every prompt)

> Side-view 2D pixel-art video game art in the exact style of the attached reference illustrations (ZABUZA Chapter I): richly detailed hand-painted pixel art, crisp pixel clusters, soft natural light with warm golden highlights, harmonious greens, teal-blues and ochres, gentle atmospheric depth, calm and cinematic, inspired by tropical Southeast-Asian (Javanese/Sundanese) fantasy landscapes. Strict side-on orthographic view at standing eye level, level horizon, no perspective tilt. Not cluttered, simple elegant composition. No people, no animals, no text, no letters, no UI, no watermark, no frame.

**Scale note for every element prompt.** The heroine is 1.6 m tall and is drawn about 25 px tall in game, so 1 m ≈ 16 px. Sizes are given in metres. Please keep the real proportions: past revisions repeatedly fixed oversized doors, furniture and props.

## Image types

| Type | Size / aspect | Rules |
|---|---|---|
| **Backdrop** (`*-backdrop.png`) | Widest available (21:9 or 16:9, e.g. 1792×1024) | Opaque. Sky plus far and mid scenery. The **lower quarter should be simple** (meadow, mist or water), because the ground layer covers it. No foreground objects. |
| **Ground strip** (`*-ground.png`) | Wide, e.g. 1792×1024, or 2048×512 | Transparent above the ground. A **perfectly level** walkable surface edge runs straight across the image, about 30 % from the top. Below it is the cross-section of that ground down to the bottom edge. **The left and right edges must tile seamlessly.** |
| **Element** (`*-<name>.png`) | Square, e.g. 1024×1024 | **Transparent background.** One object, centred, side view, standing on the bottom edge, nothing cropped. |

---

## A. Campfire Hill — Morning (`hill-`)
The same hilltop as the Chapter I ending (`dawn.webp`, `night.webp`), the morning after: the spot where Najwa and Daffa camped after defeating the Hollow Guardian. It should feel like a broad, open hill.

| File | Prompt (after STYLE) |
|---|---|
| `hill-backdrop.png` | Early-morning panorama seen from a high grassy hill. Snow-capped blue mountains on the left, a waterfall on a green cliff, and in the middle distance a calm lake with the small fishing village of Teluknaga: wooden stilt houses on both shores and coconut palms. Soft low sun on the right, peach and blue sky with a few pink-lit cumulus clouds, morning mist in the valley. Same geography as the reference dawn image, extended into a wide panorama. Lower quarter: soft misty green treetops. |
| `hill-ground.png` | Ground strip: a grassy hilltop meadow edge, lush green grass with small white and yellow wildflowers. Below the walkable edge, a cross-section of dark rich soil with roots and a few embedded stones. Tileable. |
| `hill-campTree.png` | The great old spreading rain tree from the reference (twisted thick trunk, wide umbrella crown, hanging vines), about 16 m tall. |
| `hill-tree1.png`, `hill-tree2.png` | A young broad-leaf hillside tree, about 7 m tall; a second, different one about 9 m tall. |
| `hill-rocks.png` | A small cluster of mossy grey boulders, about 1.2 m tall. |
| `hill-bush.png` | A low flowering shrub with ferns, about 1 m tall. |

## B. Everwold Entrance — the river crossing (`river-`)
A wide, calm river at the edge of the Everwold forest. The old raft-ferry (*Perahu Getek*) is broken, and its pulley must be repaired.

| File | Prompt (after STYLE) |
|---|---|
| `river-backdrop.png` | A very wide, calm jungle river seen from the side; the far bank is a dense ancient forest (Everwold) with tall trees and a misty canopy, distant blue hills, soft late-morning light. Lower quarter: open water surface with gentle reflections. |
| `river-ground.png` | Ground strip: a muddy grassy riverbank path with reeds at the edge, cross-section of wet earth and stones below. Tileable. |
| `river-landing.png` | A simple rustic wooden landing / pier of planks on posts, about 6 m long and 1 m above the water, side view. |
| `river-pulleyFrame.png` | A large rustic wooden pulley frame for hauling a river raft: two thick wooden posts with a cross-beam, a big wooden drum, a rope wound on it, an iron brake lever, about 3.5 m tall, side view. Old but sturdy. |
| `river-raft.png` | A *perahu getek*: a simple flat bamboo raft made of lashed thick bamboo poles with a small woven bamboo railing on one end and a wooden pole for pushing, about 5 m long, side view, empty. Not a ship, not a ferry boat. |
| `river-reeds.png` | A clump of tall river reeds and grasses, about 1.5 m tall. |
| `river-tree.png` | A large riverside tree leaning slightly over the water, about 12 m tall. |
| `river-signpost.png` | A weathered wooden direction signpost with two blank arrow boards, about 2 m tall. |

## C. Everwold Forest and the cave mouth (`forest-`)
An ancient, quiet, beautiful forest: tall trunks, moss and filtered light. It is not dark or scary.

| File | Prompt (after STYLE) |
|---|---|
| `forest-backdrop.png` | Deep ancient forest seen from the side: giant mossy trunks fading into blue-green haze, shafts of soft sunlight through the canopy, ferns in the middle distance. Calm and majestic. Lower quarter: soft green undergrowth in haze. |
| `forest-ground.png` | Ground strip: forest floor path with moss, fallen leaves and small roots; below, a cross-section of dark earth with roots. Tileable. |
| `forest-tree1.png`, `forest-tree2.png`, `forest-tree3.png` | Three different giant moss-covered forest trees with buttress roots, about 20–25 m tall (the crowns may be cut by the top edge). |
| `forest-ferns.png` | A cluster of ferns and broad tropical leaves, about 1.2 m tall. |
| `forest-log.png` | A fallen mossy log with small mushrooms, about 4 m long. |
| `forest-caveMouth.png` | **Important.** A large, natural cave entrance in a mossy rock cliff, overgrown with tree roots and hanging vines. A dark, inviting opening about 5 m tall in a rock face about 14 m tall, seen from the side so that a person can walk into it. Mysterious but beautiful. |
| `forest-cart.png` | A small merchant's two-wheeled hand cart stuck with one broken wheel, loaded with covered bundles, about 2 m long. |

## D. Everwold Caves I–III (`cave-`)
Three connected caves, each deeper than the last. Each cave has three identical-looking stone gates. Light comes only from cracks and lanterns.

| File | Prompt (after STYLE) |
|---|---|
| `cave1-backdrop.png` | Inside the outer part of a cave: rough rock walls with tree roots growing through the ceiling, patches of green moss, natural daylight falling in soft beams through cracks above, old weathered stone pillars. Cool greens and warm beams. Lower quarter: simple dim rock floor. |
| `cave2-backdrop.png` | Deeper inside the same cave system: larger cavern, collapsed ruins of ancient carved stone architecture, roots crawling over the walls, dimmer light, a faint teal glow from moss, a few old hanging lanterns. |
| `cave3-backdrop.png` | The deepest chamber: a monumental ancient hall carved into the rock, tall pillars with faded carvings, a vast sense of depth, mysterious soft golden light from above, restrained. Not glowing magic, not overly bright. |
| `cave-ground.png` | Ground strip: a cave floor of flat worn stone slabs and rubble, cross-section of rock below. Tileable. |
| `cave-gate.png` | **Important.** A mysterious ancient stone gateway set into the rock: a rectangular doorway about 2.4 m tall framed by carved stone posts and a heavy lintel, dark passage inside, with **plain smooth stone surfaces around the frame** (the game adds the carved clue symbols itself). |
| `cave-pillar.png` | A tall cracked ancient stone pillar with roots wrapped around it, about 6 m tall. |
| `cave-rubble.png` | A pile of fallen carved stones and rubble, about 1 m tall. |

## E. Abandoned Royal Supplies (`supplies-`)
An abandoned royal relief convoy on an overgrown old road between Everwold and Arunika. Use the royal colours from the existing game: deep red and gold.

| File | Prompt (after STYLE) |
|---|---|
| `supplies-backdrop.png` | An overgrown old forest road clearing, abandoned for years: wild grass and vines reclaiming a paved royal road, edge of the forest, hazy hills, melancholic soft afternoon light. |
| `supplies-wagon.png` | A broken royal supply wagon tipped on one side with a broken wheel, faded deep-red canvas cover with a gold emblem, overgrown with vines, about 4 m long. |
| `supplies-crates.png` | A stack of old wooden medicine crates with faded royal stamps and straw packing, one crate open, about 1.3 m tall. |
| `supplies-banner.png` | A torn faded red-and-gold royal banner on a leaning wooden pole, about 3 m tall. |
| `supplies-ground.png` | Ground strip: an old cracked stone-paved road overgrown with grass, earth below. Tileable. |

## F. Arunika Village (`village-`)
A Javanese/Sundanese-style stilt-house village. Many residents have left because of the Ashening, but some still live here. It should feel lived-in, quiet, a little sad, and beautiful. The village is split into five areas: Entrance, Residential Area, Waterworks, Bayu's Workshop and Abandoned District.

| File | Prompt (after STYLE) |
|---|---|
| `village-backdrop.png` | A quiet village valley: rice terraces, coconut and banana trees, distant forest hills and a mountain, soft clear daylight. Lower quarter: green paddies. |
| `village-backdrop2.png` | Same village valley at a different spot: dry irrigation channels and empty paddies, a dry stone reservoir in the distance, slightly dustier light. |
| `village-ground.png` | Ground strip: a packed-earth village path with grass edges, cross-section of earth and stones below. Tileable. |
| `village-gateSign.png` | A wooden village entrance arch with a hanging **blank** name board, about 4 m tall. |
| `village-house1.png`, `village-house2.png`, `village-house3.png` | Three different lived-in wooden stilt houses with clay-tile or thatched roofs, bamboo walls, small porch with steps, about 5–6 m tall. |
| `village-houseEmpty1.png`, `village-houseEmpty2.png` | Two abandoned versions: boarded windows, torn roof, vines, about 5 m tall. |
| `village-well.png` | A stone village well with a small wooden roof and bucket, about 2.2 m tall. |
| `village-reservoir.png` | A stone water reservoir tank with an inlet pipe and a crack, about 3 m tall, 5 m wide. |
| `village-forge.png` | A blacksmith's open workshop shed: thatched roof on posts, a stone furnace with chimney, bellows, an anvil, tool racks, about 5 m tall. |
| `village-dummy.png` | A wooden training dummy: a post with crossbar arms and a straw-wrapped head, about 1.8 m tall. |
| `village-noticeBoard.png` | A wooden notice board with old pinned papers, about 2 m tall. |
| `village-banana.png` | A banana plant, about 3 m tall. |
| `village-fence.png` | A short bamboo fence segment, about 1 m tall, 3 m long. |

## G. Heartwood, the Chamber and the Overlook (`heart-`, `chamber-`, `overlook-`)

| File | Prompt (after STYLE) |
|---|---|
| `heart-backdrop.png` | The inside of an immense ancient tree sanctuary: walls of giant living roots and bark, carved stone steps and ancient platforms within, soft green-gold light filtering from above, floating motes. Sacred and calm. |
| `heart-ground.png` | Ground strip: a floor of interwoven roots and old stone slabs, cross-section of roots below. Tileable. |
| `chamber-backdrop.png` | The heart chamber of the giant tree: a large round hall of roots around an ancient stone seal pedestal in the centre, light from above. |
| `overlook-backdrop.png` | View from a high ridge at sunset toward a vast royal capital far away: white walls, towers and a palace on a hill across a wide valley, warm golden light. Lower quarter: dark grassy ridge. |

---

## Integration notes (for the coding agent)
- Integration tool: `tools/integrate_art.py` (to be added when the first images arrive). It removes `#00FF00` keying, crops to content, scales by the element's metre height (16 px per metre), and writes native-density PNGs to `dist/assets/backgrounds/ch2/` and `dist/assets/props/ch2/`.
- Backdrops are drawn static or at a low parallax rate. Ground strips tile at rate 1 with the surface on `level.ground`. Elements are placed per map in `forest-story.js` (`art:` lists), at rates 1 (ground plane), 0.4–0.7 (midground) or 1.15–1.3 (foreground).
- Keep the source images in `art-inbox/` (not shipped) so they can be re-integrated. Record every file in `ASSET_MANIFEST.md`.
- Until a kit arrives, the map uses the procedural interim plate from `tools/paint_chapter2.py` or the old plate. **These are development placeholders and must not ship.**
