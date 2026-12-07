# ZABUZA — MASTER GAME DEVELOPMENT PROMPT

## 1. YOUR ROLE

Act as a professional indie game developer, pixel artist, creative director, narrative designer, gameplay programmer, and UI/UX designer.

Build a complete, polished, playable first chapter of an original indie game titled **ZABUZA**.

Do not create a generic technical demo, a placeholder game, or an unfinished prototype. Aim for a cohesive, handcrafted indie game experience with cinematic presentation, thoughtful environmental storytelling, satisfying gameplay, and strong artistic identity.

Inspect the existing project and available development tools before implementation. Preserve useful existing systems. If starting from an empty web project, use Phaser 3, TypeScript, and Vite, or another suitable 2D game architecture.

Implement the game, not just a development plan.

---

## 2. GAME IDENTITY

- Title: ZABUZA
- Chapter I: ZABUZA
- Genre: Story-driven fantasy action RPG
- Perspective: Strictly 2D side-scrolling
- Movement: Left and right, with jumping and dodging
- Art style: Detailed cinematic pixel art
- Setting: Original medieval fantasy world
- Starting village: Teluknaga
- Playable protagonist: Najwa
- Non-playable companion: Daffa
- Target chapter duration: 30–45 minutes
- Language: English
- Themes: Adventure, companionship, trust, mystery, ambition, and betrayal

The visual atmosphere should gradually transition from peaceful and cozy fantasy into mysterious ancient fantasy.

Take inspiration from the cinematic composition and environmental scale of GRIS, Planet of Lana, and The Last Night, alongside the atmospheric exploration of Hollow Knight.

Do not copy their assets, characters, environments, or interface designs.

ZABUZA must have its own visual identity.

---

## 3. CHARACTER REFERENCES

I will attach two character reference images alongside this prompt.

- The female character is Najwa.
- The male character is Daffa.

Treat these images as the canonical visual references.

Preserve their:

- Facial appearance
- Hairstyles
- Hair colors
- Clothing designs
- Clothing colors
- Body proportions
- Pixel art identity
- Recognizable silhouettes

Do not redesign them into generic fantasy adventurers. Do not replace their clothing with stereotypical medieval armor.

Create consistent animation frames based on these references.

Required character animations:

- Idle with subtle breathing
- Blinking
- Walking
- Running
- Jumping
- Falling
- Landing
- Sitting
- Talking
- Hurt
- Sword attacks
- Defensive stance
- Dodge
- Death or defeat, where appropriate

Use transparent backgrounds for character sprites.

Keep pixel density, proportions, and animation quality consistent between characters.

Najwa is the ONLY playable character throughout the entire game.

Daffa must NEVER become player-controlled.

---

## 4. CORE ART DIRECTION

### Visual philosophy

Create a beautiful, atmospheric, cinematic 2D pixel art world.

The environment must feel significantly larger than the characters.

Use strong visual composition, intentional negative space, architectural scale, natural framing, atmospheric perspective, and carefully controlled color palettes.

Each location should look like a professionally composed pixel art illustration that happens to be playable.

### Rendering requirements

- Use a consistent logical game resolution, such as 640×360.
- Preserve crisp pixel edges with nearest-neighbor scaling.
- Maintain consistent sprite pixel density.
- Use a 16:9 cinematic viewport.
- Support fullscreen and responsive display.
- Avoid blurry sprite scaling and inconsistent pixel sizes.
- Use smooth, controlled camera movement without excessive camera shake.

### Environment layers

Every major outdoor scene should contain multiple independently moving parallax layers:

1. Distant sky and clouds.
2. Far mountains or monumental structures.
3. Distant landscape.
4. Midground environmental structures.
5. Playable terrain.
6. Foreground vegetation and silhouettes.
7. Atmospheric particles and lighting.

Use hand-authored environmental compositions rather than random placement of decorative objects.

### Environmental motion

Add subtle animated details:

- Grass moving in the wind.
- Slowly drifting clouds.
- Falling leaves.
- Birds flying across the background.
- Butterflies.
- Flowing water.
- Chimney smoke.
- Flickering lanterns.
- Dust illuminated by sunlight.
- Moving tree branches.
- Fireflies at night.
- Campfire embers.
- Character shadows.

Motion should feel natural and restrained.

### Lighting

Use atmospheric lighting appropriate to each location.

- Warm morning sunlight in Teluknaga.
- Soft golden afternoon lighting in the meadow.
- Directional light rays inside ancient ruins.
- Cool shadows and muted teal lighting inside the sanctuary.
- Warm firelight against a deep blue night sky during the ending scene.

Bloom, fog, and lighting effects must complement the pixel artwork, not obscure it.

### IMPORTANT: AVOID AI SLOP

Do NOT use:

- Generic gradient backgrounds as finished environments.
- Randomly generated rectangles pretending to be buildings.
- Repetitive scenery without visual intention.
- Excessive glowing particles.
- Oversaturated neon colors.
- Inconsistent pixel resolutions.
- Generic AI-generated fantasy assets that do not match each other.
- Obvious asset repetition.
- Placeholder squares or emoji as final assets.
- Empty environments filled with meaningless decorations.
- Excessive visual effects used to hide poor artwork.
- Generic modern dashboard UI.
- Unnecessary rounded cards.
- Glassmorphism.
- Excessive outlines and borders.
- Default browser buttons.
- Generic mobile game interface design.

If image-generation or pixel-art asset tools are available, use them to create dedicated, consistent game assets.

Otherwise, carefully author original pixel art using appropriate graphical tools and reusable tilemaps. Do not use generic geometric placeholders as final art.

Prioritize quality over asset quantity.

---

## 5. USER INTERFACE AND TYPOGRAPHY

Design a bespoke cinematic fantasy RPG interface.

The UI should feel like part of the game's world rather than a website placed over a game.

### Typography

Use a real, locally hosted pixel-art font with a complete character set for the game's interface and dialogue.

The font must support:

- Uppercase A–Z
- Lowercase a–z
- Numbers 0–9
- English and Indonesian text
- Common punctuation
- Apostrophes
- Quotation marks
- Question marks
- Exclamation marks
- Colons and semicolons
- Parentheses
- Hyphens
- Ellipses
- Common interface symbols

Verify the font's glyph coverage and redistribution license before bundling it.

Use a decorative pixel typeface for titles and a highly readable pixel typeface for dialogue if necessary.

Never use a standard sans-serif web font as the primary game font.

Avoid illegibly small text.

### Color palette

Use a restrained interface palette:

- Antique ivory: #E8DDC3
- Muted gold: #B99A61
- Deep charcoal: #171A20
- Burgundy: #8D363D
- Desaturated green: #748B70
- Midnight blue: #202B40

### Main menu

Create a fully animated title screen.

Background:

Najwa and Daffa sitting beneath a large tree, overlooking the distant village of Teluknaga during sunset.

Include drifting leaves, moving grass, atmospheric clouds, and subtle character idle animations.

Display the title:

Z A B U Z A

Subtitle:

Every legend leaves something untold.

Menu options:

- New Journey
- Continue
- Settings
- Credits

Use elegant spacing, minimal ornamentation, and subtle animated selection indicators.

No large rectangular modern buttons.

The Continue option must load real saved progress.

### Gameplay HUD

Keep the HUD minimal.

Include:

- Najwa's health bar.
- Stamina indicator.
- Equipped weapon.
- Potion count.
- Context-sensitive interaction prompts.
- Current quest objective, displayed unobtrusively.

Daffa may have a small companion status indicator when relevant.

The HUD should fade out during cinematic scenes and peaceful moments when unnecessary.

### Dialogue UI

Create a cinematic dialogue system featuring:

- Speaker name.
- Pixel-art character portrait where appropriate.
- Readable pixel typography.
- Typewriter animation.
- Natural punctuation pauses.
- Dialogue advancement.
- Optional instant text reveal.
- Subtle dialogue sound effects.
- Automatic cinematic framing during important conversations.

Avoid displaying multiple distracting UI panels simultaneously.

### Additional interfaces

Implement visually consistent:

- Pause menu
- Inventory
- Equipment
- Quest journal
- Settings
- Game over screen
- Chapter completion screen
- Loading transitions
- Boss health bar
- Item acquisition notifications

All interfaces must be functional, not decorative mockups.

---

## 6. CAMERA AND CINEMATIC SYSTEM

Build a reusable cinematic sequencing system.

Support:

- Smooth camera pans.
- Controlled zoom-in and zoom-out.
- Camera focus on characters or landmarks.
- Cinematic letterboxing.
- Fade-in and fade-out transitions.
- Temporary player-control locking.
- Scripted character movement.
- Dialogue synchronization.
- Music transitions.
- Slow-motion sequences.
- Restrained screen shake.
- Environmental reveal sequences.

Use cinematics sparingly and intentionally.

The game should frequently feel cinematic while the player remains in control.

For example, when Najwa walks toward a hill, the camera gradually pulls back to reveal enormous mountains and ancient ruins without interrupting movement.

Do not rely entirely on pre-rendered cutscenes.

Use the actual game environment and character sprites for cinematic sequences.

---

## 7. WORLD LORE

The world is known as Elaris.

Long ago, humanity discovered a form of magic called Inheritance.

Inheritance allows suffering to be transferred from one person to another. Disease, wounds, exhaustion, and even death can be displaced, but suffering cannot simply disappear.

The ruling kingdom secretly uses this magic to maintain its prosperity by transferring suffering to remote villages.

One of these villages is Teluknaga.

Its inhabitants are beginning to suffer from a mysterious condition known as The Ashening, which gradually causes parts of their bodies to turn into ash.

A legendary sword named Zabuza is rumored to possess the ability to sever intangible things, including curses, magical contracts, and the laws connecting magic to the world.

Najwa believes that finding Zabuza could save Teluknaga.

Daffa offers to accompany her.

SECRET LONG-TERM NARRATIVE CONTEXT:

Daffa will eventually betray Najwa after they discover Zabuza. He intends to use the sword for his own purpose and will become the final boss of the full game.

However, NONE of this should be explicitly revealed in Chapter I.

Daffa must genuinely appear caring, funny, trustworthy, dependable, and emotionally close to Najwa.

Do not portray him as an obvious villain.

Do not use suspicious villain music, sinister facial expressions, evil visual effects, or excessively obvious foreshadowing.

His eventual betrayal should feel devastating precisely because players trusted him.

---

## 8. CHAPTER I — COMPLETE LEVEL AND STORY IMPLEMENTATION

Chapter I consists of seven narrative scenes across interconnected side-scrolling environments.

### SCENE 01 — A Morning in Teluknaga

Environment:

Najwa's cozy bedroom inside a wooden countryside house.

Include:

- Wooden furniture.
- A comfortable bed.
- Books.
- Plants.
- Personal belongings.
- A large window.
- Morning sunlight.
- Subtle floating dust particles.
- Visible outdoor scenery through the window.

Opening cinematic:

Begin with a black screen.

Play morning ambience, birds, wind, and distant village activity.

Slowly fade into Najwa's bedroom.

Najwa wakes up, gets out of bed, and the player gains control.

Introduce movement and interaction through subtle contextual prompts.

Allow the player to inspect optional personal objects.

A letter from Daffa reads:

"Meet me near the old tree.

Don't take forever this time.

— Daffa"

Quest received:

Meet Daffa near the old tree.

Najwa exits the house.

The village music gradually begins.

### SCENE 02 — The Boy Beneath the Tree

Environment:

Teluknaga, a peaceful fantasy village with subtle Indonesian countryside influences.

Create a distinctive village featuring:

- Wooden and stone houses.
- Sloped roofs.
- Small farming areas.
- A shallow river.
- A wooden bridge.
- Market stalls.
- Flower gardens.
- Hanging laundry.
- Chickens.
- Trees.
- Distant mountains.
- Villagers performing daily activities.

Do not make the village look like a generic European medieval asset pack.

Blend fantasy architecture with subtle local countryside characteristics.

At the far end of the village stands an enormous old tree beside a peaceful pond.

Daffa waits underneath it.

Dialogue:

Daffa: "You're late."

Najwa: "By five minutes."

Daffa: "Five very lonely minutes."

Najwa: "Dramatic."

Daffa: "You like it."

Daffa tells Najwa that an antique merchant has recently discovered something unusual near the old ruins.

He joins Najwa as an autonomous NPC companion.

### SCENE 03 — Something Is Wrong

Environment:

A quieter residential section of Teluknaga.

Najwa notices villagers gathered outside a house.

A young girl is suffering from The Ashening. Her fingertips are gradually turning into ash.

Handle the scene with emotional restraint.

Najwa speaks to the village healer.

Healer: "I've tried everything. Nothing seems to stop it."

Najwa: "Will she be alright?"

Healer: "I wish I could tell you that."

Daffa: "Has the kingdom sent anyone?"

Healer: "They stopped answering our letters."

Daffa becomes briefly quiet.

Najwa offers to retrieve a medicinal herb for the healer.

Implement a short quest that introduces item collection and interaction.

The herb provides temporary comfort but cannot stop the disease.

Najwa becomes determined to find a permanent solution.

The emotional atmosphere becomes slightly more serious.

### SCENE 04 — The Merchant's Tale

Environment:

An antique merchant shop filled with old books, maps, lanterns, relics, and mysterious objects.

The merchant is named Edrin.

Edrin presents a recently discovered stone tablet depicting an ancient sword.

Use a cinematic close-up of the tablet.

Dialogue:

Edrin: "Have you ever heard the name Zabuza?"

Najwa: "Zabuza?"

Edrin: "A blade that could cut what no blade should touch."

Najwa: "Even a curse?"

Edrin: "If the legends are true, even death itself."

Edrin explains that the remaining pieces of the tablet may still be hidden inside the nearby ancient sanctuary.

Najwa realizes the sword might be able to save Teluknaga.

Daffa immediately offers to accompany her.

Daffa: "Well, what are we waiting for?"

Najwa: "You make it sound easy."

Daffa: "Everything's easier when there's two of us."

Main quest unlocked:

The Legend of Zabuza.

### SCENE 05 — Beyond the Village

Environment:

A vast, beautiful grassland outside Teluknaga.

This should be the first major cinematic landscape reveal.

Include:

- Large mountain ranges.
- Ancient stone arches.
- Fields of grass.
- Wildflowers.
- Drifting clouds.
- Distant waterfalls.
- Birds flying across the horizon.
- Layered atmospheric scenery.

As Najwa and Daffa reach the hilltop, gradually zoom the camera out.

Let the player witness the enormous scale of the world.

Transition the music into an adventurous orchestral theme.

Introduce basic combat mechanics:

- Light attack
- Heavy attack
- Dodge
- Jump
- Stamina management
- Potion use

Enemies:

- Slimes.
- Wild wolves.
- Small creatures affected by ancient magic.

Keep early combat accessible and satisfying.

Daffa assists Najwa autonomously.

After the first successful encounter:

Daffa: "Not bad."

Najwa: "I know."

Daffa: "I was going to say impressive, actually."

Najwa: "Too late."

Include a few optional exploration rewards, environmental interactions, and hidden treasure.

### SCENE 06 — The Forgotten Sanctuary

Environment:

A monumental ancient temple partially reclaimed by nature.

Exterior:

- Enormous stone pillars.
- Collapsed architecture.
- Ivy.
- Moss.
- Ancient statues.
- Water flowing through cracks.
- Dramatic sunlight.

Interior:

- Long stone corridors.
- Ancient murals.
- Hanging roots.
- Mysterious mechanisms.
- Dark teal shadows.
- Warm shafts of sunlight.
- Dust particles.
- Large architectural silhouettes.

The sanctuary must feel ancient, mysterious, and deliberately designed.

Najwa discovers an inscription:

"What is given to one must be taken from another."

Do not fully explain its meaning yet.

Implement three simple but visually interesting environmental puzzles:

Puzzle 1: Activate ancient stone mechanisms in the correct sequence.

Puzzle 2: Redirect a beam of light toward a sealed doorway.

Puzzle 3: Use environmental clues to reveal a hidden passage.

Daffa occasionally provides helpful comments.

At one point, he knows how to activate a mechanism without reading the instructions.

Najwa: "How did you know that?"

Daffa: "Lucky guess."

Keep this interaction casual.

Do not add ominous music.

### CHAPTER I BOSS — THE HOLLOW GUARDIAN

Boss arena:

A grand ancient chamber with towering statues, damaged columns, a massive circular window, and dramatic directional lighting.

The Hollow Guardian is a giant stone knight wearing ancient armor and wielding an enormous stone sword.

Use an introductory cinematic.

The Guardian awakens slowly.

Its eyes begin glowing.

Dust falls from its armor.

It rises from an ancient throne.

Najwa and Daffa prepare for battle.

Display the title:

THE HOLLOW GUARDIAN

Keeper of the Forgotten Sanctuary

Implement a real boss fight with clearly telegraphed attacks.

Phase I:

- Vertical sword slam.
- Horizontal slash.
- Heavy stomp.
- Recovery windows.

Phase II:

- Ground shockwaves.
- Falling debris.
- More aggressive attack combinations.

Phase III:

- Faster attacks.
- Damaged armor.
- Exposed weak points.
- Increased environmental intensity.

At approximately 30% boss health, trigger a scripted cinematic moment.

The Guardian prepares a devastating attack against Najwa.

Daffa steps in and blocks the attack.

Use a brief slow-motion sequence, strong impact sound, restrained camera shake, and a clear visual composition.

Daffa: "Najwa! Now!"

Return control to the player and expose the Guardian's weak point.

Najwa delivers the finishing blow.

The Guardian collapses into stone fragments.

Do not make Daffa defeat the boss for the player.

Najwa must remain the active hero.

Rewards:

- 250 EXP
- Ancient Iron Sword
- Sanctuary Fragment
- Ancient map revealing the route toward the first seal of Zabuza

Show a polished item acquisition sequence.

### SCENE 07 — A Promise Beneath the Stars

Environment:

A quiet hill overlooking Teluknaga at night.

This should be the most emotionally beautiful environment in Chapter I.

Include:

- Deep blue night sky.
- Detailed stars.
- Distant village lights.
- Large mountain silhouettes.
- Moving grass.
- Fireflies.
- A gently animated campfire.
- Warm lighting on both characters.

Najwa and Daffa sit beside the fire.

Remove the combat HUD.

Slowly introduce a memorable piano melody that will serve as their relationship's recurring musical theme.

Najwa studies the ancient map.

Dialogue:

Najwa: "What if we actually find it?"

Daffa: "The sword?"

Najwa: "We could save everyone."

Daffa: "Maybe we could change everything."

Najwa: "Promise we'll come back together?"

Daffa: "I promise."

Najwa rests her head against Daffa's shoulder.

Allow a moment of silence.

Do not rush the scene.

The camera gradually pulls away, revealing the enormous night landscape.

Fade to black.

Display:

CHAPTER I COMPLETE


"And so, their journey began."

Next chapter:

THE FOREST THAT REMEMBERS

Save chapter completion progress.

End with an option to return to the main menu.

Do not implement Chapter II yet.

---

## 9. DAFFA COMPANION AI

Daffa must feel like a genuine companion rather than an object attached to the player.

Implement a companion behavior state machine supporting:

- Following.
- Waiting.
- Catching up.
- Walking ahead during scripted sequences.
- Idle behavior.
- Sitting.
- Dialogue interactions.
- Combat assistance.
- Dodging threats.
- Context-sensitive reactions.
- Environmental comments.

Maintain natural distance between Najwa and Daffa.

Avoid constant overlapping.

Daffa should adjust his movement to Najwa's speed and current environment.

He should navigate simple platforms and obstacles reliably.

If he becomes stuck, recover intelligently without visibly teleporting in front of the player.

Daffa must not steal important combat victories.

His purpose is companionship, assistance, and storytelling.

His early sword animations should establish a recognizable fighting style that can eventually be reused in the final boss fight.

Do not implement the betrayal in Chapter I.

---

## 10. COMBAT AND MOVEMENT

Create responsive side-scrolling action gameplay.

Default keyboard controls:

- A / D or Arrow Keys: Move
- Space: Jump
- J: Light attack
- K: Heavy attack
- Shift: Dodge
- E: Interact
- Q: Use potion
- I: Inventory
- Esc: Pause

Movement should include:

- Acceleration and deceleration.
- Responsive direction changes.
- Jump buffering.
- Coyote time.
- Reliable collision detection.
- Smooth landing animations.
- Clear dodge invulnerability timing.

Combat should include:

- Animation-based hitboxes.
- Attack anticipation.
- Impact frames.
- Brief hitstop.
- Enemy knockback.
- Directional attacks.
- Stamina consumption.
- Enemy attack telegraphs.
- Recovery windows.
- Damage feedback.

Combat must feel satisfying without excessive effects or screen shake.

Prioritize responsiveness and readability.

---

## 11. SOUND AND MUSIC

Create an audio architecture that supports separate volume controls for music, ambience, sound effects, and dialogue sounds.

Required soundtrack concepts:

1. Morning in Teluknaga — peaceful piano and flute.
2. Five Lonely Minutes — playful acoustic theme.
3. Turning to Ash — melancholic ambient music.
4. The Legend of Zabuza — mysterious fantasy orchestration.
5. Beyond the Meadow — adventurous orchestral music.
6. Forgotten Sanctuary — atmospheric ancient mystery.
7. Something Still Remains — cinematic boss theme.
8. A Promise Beneath the Stars — intimate, emotional piano theme.

The eighth track must establish a recognizable recurring melody for Najwa and Daffa.

This melody will eventually return in a tragic arrangement during the game's final boss fight.

Use original or properly licensed audio assets.

Do not copy copyrighted soundtracks.

If complete music production is unavailable, implement the audio system and clearly document which tracks still require production. Do not pretend that missing audio assets are completed.

---

## 12. POLISH AND MICRO-INTERACTIONS

Include small details that make the game feel alive:

- Characters blink at natural intervals.
- Najwa's hair and clothing move subtly.
- Daffa reacts when Najwa interacts with certain objects.
- Characters turn toward one another during conversations.
- Footstep sounds change based on terrain.
- Grass reacts to movement.
- Doors animate when opened.
- NPCs react when approached.
- Environmental lighting changes between locations.
- Important items have unique acquisition animations.
- Camera transitions are smooth.
- Peaceful areas allow players to simply stop and enjoy the scenery.

Avoid turning every interaction into a large notification.

---

## 13. SAVE AND PROGRESSION

Implement persistent save data containing:

- Current chapter.
- Current scene.
- Checkpoint.
- Player health.
- Inventory.
- Equipped weapon.
- Quest progression.
- Boss completion.
- Settings.
- Chapter completion status.

Use an appropriate local persistence system for the selected engine.

Include automatic checkpoints:

- Before leaving Teluknaga.
- Before entering the sanctuary.
- Before the boss fight.
- After defeating the boss.
- After completing Chapter I.

Restarting after defeat must not force players to repeat the entire chapter.

---

## 14. CODE AND ASSET ORGANIZATION

Create a maintainable, modular project.

Separate systems for:

- Player controller
- Character animation
- Companion AI
- Enemy AI
- Combat
- Boss behavior
- Dialogue
- Quests
- Inventory
- Save data
- Audio
- Camera
- Cinematics
- UI
- Level management
- Asset loading

Store story dialogue and quest definitions in structured data files where appropriate.

Organize assets by:

- Characters
- Environment
- Tilesets
- Backgrounds
- Props
- Enemies
- Bosses
- UI
- Fonts
- Audio
- Effects

Document external asset sources and licenses.

Avoid unnecessary dependencies and duplicated systems.

Ensure Chapter II can be added later without rewriting Chapter I.

---

## 15. DEVELOPMENT WORKFLOW

Follow this implementation order:

1. Inspect the project and attached character references.
2. Establish the visual identity and rendering pipeline.
3. Create a consistent pixel art asset system.
4. Implement the main menu and core game systems.
5. Build Najwa's movement and animations.
6. Implement Daffa's companion AI.
7. Build Teluknaga and its interiors.
8. Implement the complete dialogue and quest sequences.
9. Build the meadow and combat encounters.
10. Build the sanctuary and its puzzles.
11. Implement The Hollow Guardian boss fight.
12. Create the chapter-ending cinematic.
13. Implement save data and all functional menus.
14. Add sound, animation, lighting, and environmental polish.
15. Playtest and refine the entire chapter.

Maintain a development checklist to track completed and incomplete requirements.

Do not stop after producing the title screen or the first environment.

Continue implementing the remaining chapter content within the available execution limits.

---

## 16. QUALITY ASSURANCE

Use available browser, screenshot, and game-testing tools to inspect the actual rendered game.

Capture screenshots of:

- Main menu
- Najwa's bedroom
- Teluknaga village
- Old tree meeting
- Merchant shop
- Meadow landscape
- Sanctuary entrance
- Boss fight
- Nighttime campfire ending

Evaluate each screenshot for:

- Visual composition
- Character consistency
- Pixel density
- Readability
- Lighting
- Color harmony
- Environmental depth
- UI placement
- Asset quality
- Absence of placeholder visuals

Test the complete progression from New Journey to Chapter I Complete.

Check for:

- Collision bugs.
- Softlocks.
- Broken dialogue sequences.
- Unreachable quest objectives.
- Companion navigation issues.
- Boss fight bugs.
- Broken menu controls.
- Missing assets.
- Missing font glyphs.
- Save and reload issues.
- Performance problems.
- Incorrect fullscreen behavior.
- Browser console errors, if applicable.

Fix discovered problems rather than merely listing them.

Do not claim completion unless the relevant features have actually been implemented and tested.

---

## 17. FINAL CREATIVE DIRECTION

ZABUZA should feel like an indie game made by people who genuinely care about its world and characters.

The environments should make players want to stop walking and admire the scenery.

Najwa should feel responsive, expressive, and memorable.

Daffa should feel like someone the player genuinely enjoys having beside them.

Chapter I should make players excited about the adventure ahead, unaware of the tragedy waiting at its conclusion.

Remember:

The emotional foundation of the entire game is established in this chapter.

The eventual betrayal will only matter if the companionship feels real.

Build something beautiful, cohesive, atmospheric, and playable.

Begin implementation now using the attached character reference images.
## Approved revisions from player feedback

Mina, Rani and Suri each have individual movement and portrait sheets. Mina wears a cream market headwrap and turmeric apron. Rani is a weaver with an indigo headcloth and teal sarong. Suri wears her dark hair in a short bob with small tied tufts. Preserve the established designs of the two leads.

Ground scenery, characters and interactive props share a pixel-registered camera. An interaction prompt follows its target and remains tappable. The top-right objective indicates the next action. The satchel opens at bottom center. Field tonics stack and deplete. Collecting, giving and consuming objects must update a single persistent inventory.

The cartographer’s map is carved across eight sliding, audible stone tiles. In the seed gallery, record a full sequence of three inputs before communicating failure. Show the counterweighted gate unlocking on success. In the light chamber, rotate the mirrors and beams continuously. Reveal the actual opening in the sun door when both beams align.

Wolves chase, recoil into a backward leap, and countercharge. Winged wisps shift laterally and pause within reach. The Guardian chains attacks and provides counterattack windows. The mid-fight sweep has a dodge prompt. Near defeat the Guardian raises its blade for a fatal blow. Daffa intercepts it, his sword snaps, and he says “Najwa! Finish it!” The player taps the screen or presses J five times to drive Najwa's attack into the exposed magic core. The shattered knight falls into fragments, then disappears.

A compartment behind the throne holds a map and an inscription. Three seals across Elaris hide Zabuza's location. The ancient forest holds the first seal. Najwa and Daffa reflect on the day and share a longer, intimate fireside conversation. Fade fully to black between scenes. The ending displays only the animated text CHAPTER 1 COMPLETED. Clicking or activating the title returns to the menu.

## Second approved player revision
Use the user’s black portrait menu composition with restrained light/dust movement. The bedroom and Raihan's antique shop use furniture scaled to the characters, with clear floor paths. Tsuraya replaces Mina and Raihan replaces Edrin. Optional study puzzles are removed. Add a black loading screen with a progress bar and Najwa running above it. Bridge terrain slopes with the painted crossing. Light attacks have a 0.75-second cooldown, grounded dash a 2-second cooldown, and a tonic restores 35 health. Heavy attack is removed. Monsters have more health, more winged creatures appear and the shelter restores the party before the sanctuary. The boss has much more health and slightly lower damage, red warnings for strikes and hazards, and five sequential blinking body targets for the final interaction. Keep only actionable quest items, weapon equipment and consumables.

## Main menu and encounter revision
The creator-supplied transparent title wordmark sits above the left-hand menu. Najwa and Daffa occupy the right side in the original illustration. A slow amber light moves across the black background. All game text uses the local pixel typeface. Terrain and near-plane bridge art share a horizontal foot line in both Teluknaga and Waterfall Trail.

Fresh journeys carry zero tonics. Five may be obtained over the whole chapter. The healer gives one after receiving silverleaf, the meadow chest holds two, the aqueduct satchel holds one and the shelter supplies one. Drinking heals up to 35 HP. Defeating ordinary monsters and retrying checkpoints cannot create additional rations.

Ordinary enemies lunge immediately on entering range. Guardian warnings remain visible. It has 1,460 HP, stronger attacks and a distance-driven two-leg gait. Before the rockfall it runs to the eastern edge, plants its foot and shakes the arena. Marked stones fall in staggered groups over five seconds. The finale brings the sword clash and fracture into close-up, then follows ten individual blinking points across the stone armor. The final point sits on the glowing core.

The Chamber of Light uses three coupled mirrors. Each spindle turns itself and its neighbor to the east. The beam reflects from each face in real time. The hand, leaf and river carvings cease accepting input when the hidden passage opens.

### Shop interactions and the Guardian supply checkpoint
The brass handbell and unfolded road map sit on Raihan's counters beside the open ledger. Each prompt points above its object. An amber exclamation mark identifies the planting frieze in the Seed Gallery. Najwa's basic attack can start every 0.25 seconds while she has stamina. At the entrance to the Hollow Throne, Daffa gives Najwa five extra field tonics. The game saves the sum of these tonics and her carried supply for each retry of this encounter. Continuing a live attempt keeps its remaining supply.

### Chapter presentation and companion update
The Healer’s Garden has a small cottage and a sparse planting bed. The meadow, aqueduct and waterfall route retain their side-on paths, with fewer foreground details. Each arrival announces the location at the upper center and then moves the name to its HUD position. Objectless interactions have amber exclamation marks, including the old carving and broken aqueduct. The drover's shelter fades fully to black before it restores health and stamina.

Daffa seeks nearby enemies, closes into sword range and can strike roughly every three quarters of a second. His blade chips one HP per confirmed contact and cannot land a finishing blow. His movement accelerates and decelerates continuously, and the walking cycle follows the distance his feet cover.

Daffa's first Guardian gift is three extra tonics. A defeat restores health and stamina while retaining exactly the number of undrunk tonics. The finisher moves into a closer view of the Guardian and uses ten deep-red circular targets. Equipping the Ancient Iron Sword changes Najwa's drawn sword and the scabbard visible during walking and rest.

### Dream, navigation, language and save slots
A new journey opens on the bedroom playfield. Najwa’s gameplay sprite sits up on the bed, opens her eyes and sheds a tear. She steps down before her first caption appears. She remembers being frightened but cannot recall her nightmare. The upper-right and leftward exits that formerly had exclamation marks now have small directional arrows. Other objectless interactions keep the exclamation mark.

The basic attack interval is 0.35 seconds. At a Guardian retry, Daffa gives three tonics if none or one remain, two when two remain, one when three remain, and none when four or more remain. The new dialogue and gift belong to the death checkpoint; continuing after receiving the gift cannot duplicate it.

Settings offers English and conversational Indonesian. The main menu slot button switches between three independent journeys. The existing chapter key is slot 1; slots 2 and 3 have separate keys. Language preference applies across slots.

### Sanctuary puzzles and chapter completion
The Seed Gallery keeps the written riddle and the wall mural. The moving slab of the stone gate has a plain face. The gate evaluates the sequence once all three stones have been pressed. In the Chamber of Light, four mirrors turn in quarter-turn steps. Depending on the selected mirror’s starting orientation, the linked mirror to its right turns forward or the linked mirror to its left turns backward. The row wraps at the ends. The beam reflects off the polished face and stops at the copper backing. The four reflections must reach the door. Each starting layout requires at least five turns. The reset interaction restores the layout saved on first entry.

The completion title fades away automatically. Najwa can walk around the overlook while Daffa stays by the fire. Completed saves resume at the overlook without replaying the ending or offering any further objectives.

## Chapter II — The Forest That Remembers

[Complete canonical specification](CHAPTER_II.md)

The east arrow at the completed night camp enters morning in the same slot. The journey continues through Everwold Entrance and Forest, Arunika, Heartwood, its chamber, back through Arunika, and to Kingdom Overlook. Fatih, Nada, Bayu and Abiyan each have mandatory story roles. The records establish a timeline that merits investigation. The guardian survives the removal of the royal device. Najwa breaks one of three seals, sends Suri a letter, and sees the capital with Daffa.

The groups in forest-story.js define the mandatory objectives for each map. Members of a collection group can be found in any order. The UI shows one current objective. Dialogue, pickups, training and puzzle solutions commit progress through the shared save system. Keys beginning with ii_ hold decisions and completed interactions. Chapter 1 completion is retained in flags.chapter1Complete. The active chapter, checkpoint, last milestone position, permanent training and sword repairs, inventory, seal and Chapter II completion remain in the selected slot. Older Chapter I records use the existing migration path.

### Workshop reference solutions for development

| Puzzle | Verified reference configuration |
| --- | --- |
| Ferry | Large input gear drives the small gear. Use the two outside pulleys. Engage the brake, insert the pin, release the brake and haul toward the bank. |
| Woodcutters’ trail | Upper, lower, lower, upper. Read the cuts and maintenance marks at each fork. The third sign is obscured by moss. Incorrect choices loop back and unlock hints. |
| Logging lift | Engage the brake and install 2, 3 and 5. Release the platform lock, release the brake and activate. |
| Waterworks | From the initial configuration, restore the ports at zero-based cells 3, 7, 8, 11, 12, 13, 18 and 19 to their base orientation where needed. Open valves 1, 2 and 3. Close valve 4. Water reaches the tank and well without open pipe ends. |
| Missing records | Installation, shipment, first case, petition, closure in months 1, 2, 4, 5, 7. Select the conclusion that installation and medicine preceded the first recorded case. |
| Offerings | Seed, water, flame, from the first guardian to the last. The complete arrangement is evaluated together. |
| Counterweight | Left 2, 5, 11. Right 3, 7, 8. Each pan bears eighteen units and three stones. |
| Mechanical gate | Source (1,1), (1,2), (2,2), relay (3,2), (3,3), (4,3), (4,4), (4,5), output (5,5). Exhaustive enumeration finds six valid arrangements among 12,376 placements. |

Crescent Break uses L or its touch control, 25 stamina and six seconds of cooldown. The heavy animation carries a 2.2× base strike, guard break and longer reach. Bayu’s five exercises gate the permanent unlock. A phase-two root must be struck by Najwa. The final phase requires a Crescent Break during three separate recovery windows. Normal attacks cannot release the final binding.

The healing consumable is the established Field tonic. The Heartwood chest awards three once. Opening it establishes a reserve of at least five. Entry and retry preserve the greater of that reserve and the current count. Death restarts the boss and restores the player near the chamber without resetting puzzle or skill flags.
