# ZABUZA — CHAPTER II MASTER DEVELOPMENT PROMPT
## THE FOREST THAT REMEMBERS

---

# 1. PRIMARY DEVELOPMENT INSTRUCTION

Continue developing the existing ZABUZA game by implementing the entirety of Chapter II: The Forest That Remembers.

This is NOT a new game, standalone prototype, separate application, or independent project.

Chapter II must be integrated directly into the existing Chapter I implementation.

You have already developed Chapter I and received numerous corrections, revisions, visual improvements, gameplay adjustments, and quality feedback throughout its development.

Apply everything learned from that development process.

I expect significantly fewer revisions this time.

Before implementing anything:

- Inspect the entire existing project.
- Study the final implementation of Chapter I.
- Review previous corrections and development documentation.
- Understand the existing architecture, gameplay systems, UI components, asset pipelines, animation systems, collision systems, combat mechanics, dialogue systems, puzzle interfaces, relic mechanics, save systems, and checkpoints.
- Identify visual and technical mistakes that were previously corrected.
- Use the latest approved implementation of Chapter I as the minimum quality benchmark.
- Preserve established design decisions and avoid repeating previously resolved mistakes.

Do not restart or rebuild the entire game.

Do not replace functioning systems unnecessarily.

Extend existing systems wherever possible.

Implement the complete chapter, not merely a development plan or a collection of disconnected scenes.

---

# 2. NON-NEGOTIABLE REQUIREMENTS

- Game title: ZABUZA.
- Chapter II title: The Forest That Remembers.
- Genre: Story-driven fantasy action RPG.
- Perspective: Strictly 2D side-scrolling.
- Najwa remains the only playable character.
- Daffa remains a non-playable companion.
- Chapter II continues directly from Chapter I.
- Use exactly seven major background environments.
- Six environments are new; one is a morning variation of the existing campfire environment.
- Maps must be expansive, detailed, and satisfying to explore.
- Include eight challenging mandatory puzzles.
- Include one new permanent sword skill: Crescent Break.
- Include one major boss: The Rootbound King.
- No optional objectives, optional quests, or side quests.
- No Echo mechanics.
- No dream sequences.
- No interactive world map system.
- No complicated character cutscene animations.
- Preserve the existing game's language selection and dialogue style.
- Maintain consistent character proportions, visual identity, typography, and UI design.
- Never reveal Daffa's eventual betrayal in Chapter II.
- The player must possess at least five relics before entering the boss fight.
- The player must possess at least five relics whenever respawning at the boss checkpoint.

Target gameplay duration: approximately 60–90 minutes, subject to playtesting.

Do not artificially extend the chapter through excessive walking, meaningless backtracking, repetitive combat, or unnecessary dialogue.

---

# 3. DIRECT CONTINUATION FROM CHAPTER I

Modify the existing Chapter I ending as follows.

After defeating the Hollow Guardian and completing the nighttime campfire conversation, display the existing:

CHAPTER 1 COMPLETED

Preserve the original ending dialogue, presentation, music, and free-roam mode.

Once the completion overlay disappears, allow Najwa to explore the nighttime campfire environment as usual.

However, add a new cinematic directional arrow at the far-right edge of the map.

The arrow must:

- Match the visual language of existing interaction indicators.
- Be clearly visible without looking like a generic website button.
- Have a subtle floating or pulsing animation.
- Appear only after Chapter I is officially completed.
- Remain available after saving and reloading a completed Chapter I save.

When Najwa approaches the arrow, display the interaction prompt:

**Continue Journey**

Use the existing interaction key or button.

Do not introduce a new control binding unnecessarily.

When the player interacts:

1. Save Chapter I completion state.
2. Save Najwa's inventory, relics, equipment, stats, and relevant progression.
3. Fade the screen to black.
4. Transition directly into Campfire Hill — Morning.
5. Begin Chapter II.

Do not return the player to the main menu.

Do not require the player to select Chapter II separately.

Do not reset Najwa's progression.

Do not create a separate save file that disconnects Chapter II from Chapter I.

The entire experience must feel like one continuous game.

Existing Chapter I saves must remain compatible.

---

# 4. VISUAL QUALITY AND ART DIRECTION

Chapter II must maintain and improve the final visual standards achieved in Chapter I.

Use the existing approved backgrounds, character sprites, UI, and environmental presentation as the primary reference.

## Environment quality

Create beautiful cinematic pixel-art environments with:

- Carefully designed compositions.
- Consistent pixel density.
- Natural environmental color palettes.
- Atmospheric depth.
- Detailed but readable backgrounds.
- Distinct foreground, midground, and distant background elements where appropriate.
- Subtle environmental movement.
- Carefully controlled lighting.
- Clear separation between playable ground and decorative background objects.
- Intentional architectural and natural scale.

Avoid the appearance of AI-generated slop.

Do not use:

- Generic gradient backgrounds as finished artwork.
- Randomly scattered decorative objects.
- Excessively bright magical particles.
- Unnecessary bloom.
- Repetitive identical trees.
- Inconsistent pixel sizes.
- Blurry or upscaled-looking sprites.
- Oversized furniture or environmental props.
- Generic geometric placeholder artwork.
- Excessively busy environments that obscure Najwa.
- Random medieval asset packs with inconsistent styles.
- Modern website-style interface panels.
- Glassmorphism or excessive rounded rectangles.

Every map must look intentionally composed.

Preserve the existing approved artistic identity rather than imposing a completely different art style.

## Character scale

Najwa and Daffa are relatively small chibi pixel-art characters.

Every environmental object must be designed around their actual in-game dimensions.

Doors, chairs, tables, barrels, crates, tools, beds, NPCs, and interactive objects must have believable proportions.

Use the existing character sprite height as the reference unit.

Do not repeat the oversized furniture problem encountered during Chapter I development.

Preserve the original Najwa and Daffa sprites.

Do not redesign their appearance, proportions, clothing, or hairstyles.

## New NPC sprites

Create four new NPCs:

- Fatih
- Nada
- Bayu
- Abiyan

Their sprite format, animation structure, resolution, scale, proportions, outlines, and shading must match existing Chapter I characters.

Do not generate NPCs using a noticeably different pixel-art style.

Inspect existing NPC sprites before producing new ones.

If reference character images or background assets are provided, inspect and use them directly.

Do not silently replace approved user-provided assets.

---

# 5. MAP SIZE AND LEVEL DESIGN

Chapter II must feel substantially larger and more adventurous than Chapter I.

Do not create maps that are merely one or two screen-widths long with several interactions placed next to each other.

Build expansive horizontal side-scrolling environments.

Suggested dimensions relative to the existing game viewport:

| Map | Target playable width |
|---|---|
| Campfire Hill — Morning | Reuse existing map dimensions |
| Everwold Entrance | 5–7 viewport widths |
| Everwold Forest | 9–13 viewport widths |
| Arunika Village | 8–11 viewport widths |
| Heartwood | 10–14 viewport widths |
| Heartwood Chamber | 2–3 viewport widths |
| Kingdom Overlook | 3–5 viewport widths |

Adapt these dimensions to the actual camera scale and movement speed of Chapter I.

Do not stretch a single background image across an entire map.

Instead, create coherent environmental segments, variations, landmarks, and seamless transitions.

Large maps should include:

- Distinct landmarks.
- Meaningful elevation changes.
- Walkable platforms.
- Natural obstacles.
- Multiple combat encounters.
- Interactive environmental objects.
- Clear progression routes.
- Puzzle areas with sufficient physical space.
- Natural pacing between story events.
- Rest areas where appropriate.

Every section must have a purpose.

Do not artificially inflate map size using empty repetitive terrain.

## Map order

1. Campfire Hill — Morning
2. Everwold Entrance
3. Everwold Forest
4. Arunika Village
5. Heartwood
6. Heartwood Chamber
7. Kingdom Overlook

A short return to Arunika after defeating the boss must reuse the existing Arunika map.

Do not create additional backgrounds for interiors, optional areas, or unnecessary transitions.

---

# 6. CANONICAL STORY CONTEXT

The events of Chapter I are already established and must remain unchanged.

Najwa lives in Teluknaga with her close friend Daffa.

A mysterious disease known as Ashening is affecting the village.

Their friend Suri is suffering from the disease.

Najwa previously helped Suri by collecting Silverleaf, but the medicinal plant only provided temporary relief.

Raihan introduced Najwa and Daffa to the legend of Zabuza, a sword capable of cutting things that ordinary swords cannot touch, including curses and magical bindings.

Najwa hopes that Zabuza can sever whatever is causing Ashening.

At the Forgotten Sanctuary, Najwa defeated the Hollow Guardian.

During the final moments of the battle, Daffa blocked an attack intended for Najwa, causing his sword to break.

They discovered an ancient map and an inscription revealing that Zabuza's location is protected by three seals scattered across Elaris.

Only the route toward the first seal was visible.

The first seal is located in an ancient forest.

Chapter I ended with Najwa and Daffa sitting beside a campfire overlooking Teluknaga.

They promised to return home together.

Chapter II begins the following morning.

## Important narrative restriction

The ancient map is only a narrative connection.

Do not create:

- A map screen.
- A map-reading minigame.
- A navigation system based on the ancient map.
- A map inventory interface.
- Puzzles requiring the ancient map.

Mention the map naturally when they arrive at Everwold and after breaking the first seal.

---

# 7. CHAPTER II CHARACTERIZATION

## Najwa

Najwa is compassionate, determined, curious, and occasionally sarcastic.

She wants to save Suri and the people of Teluknaga.

During Chapter II, she discovers that other villages have suffered from the same disease.

Her motivation gradually expands beyond saving her own village.

She learns Crescent Break and becomes a more capable swordswoman.

Najwa must remain the central character responsible for every major victory and objective.

## Daffa

Daffa is Najwa's close friend and non-playable companion.

He is:

- Funny.
- Caring.
- Dependable.
- Occasionally annoying.
- Protective without treating Najwa as incapable.
- Comfortable joking with Najwa.
- Helpful during puzzles and combat.

Daffa's broken sword is repaired during Chapter II.

He must participate naturally in gameplay using existing companion systems.

Do not portray him as an obvious antagonist.

Do not add sinister expressions, suspicious music, villainous dialogue, secret cutscenes, or obvious betrayal foreshadowing.

His friendship with Najwa is genuine.

The eventual betrayal in Chapter IV must not invalidate their friendship in Chapters I and II.

## Fatih

A traveling merchant encountered inside Everwold Forest.

Najwa rescues him from monsters.

He provides information about the forest and directs them toward Arunika.

Later, he helps deliver Najwa's letter to Teluknaga.

## Nada

An elderly woman who preserves Arunika's history and cares for its remaining inhabitants.

Nada is a survivor of Ashening.

She possesses historical documents relating to the kingdom and Zabuza.

She guides Najwa toward Heartwood.

## Bayu

A former royal knight who now works as a blacksmith in Arunika.

He repairs Daffa's sword and teaches Najwa Crescent Break.

Bayu should feel experienced, practical, and patient.

## Abiyan

A young child living in Arunika under Nada's care.

Abiyan gives Najwa a handmade grass bracelet after she helps restore the village's water supply.

Abiyan reminds Najwa of Suri and strengthens her motivation to help other villages.

Use these names consistently throughout all dialogue, quest definitions, save data, NPC identifiers, localization files, and interface text.

Do not use the previous draft names Bima, Raras, or Lintang.

---

# 8. COMPLETE STORY AND GAMEPLAY

# MAP 01 — CAMPFIRE HILL: MORNING

## Visual requirements

Reuse the existing nighttime campfire environment as the foundation.

Create a morning variation with:

- Warm morning sunlight.
- A pale golden sky.
- Soft morning mist.
- Distant Teluknaga.
- The extinguished campfire.
- The same terrain layout.
- Consistent existing environmental landmarks.
- Food and travel supplies placed nearby.

The player must recognize that this is exactly the same location where Chapter I ended.

Do not redesign the entire environment.

## Opening

Fade in from black.

Najwa and Daffa are standing near the extinguished campfire.

There is no dream sequence.

There is no complex waking-up animation.

Daffa speaks first.

Daffa: "Good morning. I have good news and bad news."

Najwa: "Bad news first."

Daffa: "We've only got bread for breakfast."

Najwa: "And the good news?"

Daffa: "Your piece is bigger."

Najwa: "Because you already ate yours?"

Daffa: "...You don't need to know everything."

Use equivalent natural Indonesian dialogue if the existing game is set to Indonesian.

Return control to the player.

## Mandatory objectives

1. Talk to Daffa.
2. Collect the remaining food supplies.
3. Collect the travel tonics.
4. Retrieve Daffa's broken sword.
5. Speak to Daffa about the journey.
6. Leave the campsite through the right-hand exit.

When Najwa retrieves the broken sword:

Najwa: "You're still bringing this?"

Daffa: "Yeah. I like the handle."

Najwa: "Can it be repaired?"

Daffa: "If we find a blacksmith."

Najwa: "What are you going to fight with until then?"

Daffa: "I've got a dagger. Besides, I've got you."

Najwa: "How convenient."

Before leaving, Najwa looks toward Teluknaga.

Najwa: "I wonder how Suri's doing."

Daffa: "We'll bring something back for her."

Najwa: "Don't forget."

Daffa: "You either."

They leave the campsite.

Fade to black.

Display:

CHAPTER II

THE FOREST THAT REMEMBERS

Use the existing cinematic chapter introduction design from Chapter I.

---

# MAP 02 — EVERWOLD ENTRANCE

## Visual requirements

Create a large riverside environment marking the entrance to Everwold.

Include:

- A broad river.
- Huge ancient trees in the distance.
- An abandoned stone road.
- Weathered signposts.
- A small maintenance shelter.
- A broken bridge.
- A wooden ferry.
- A mechanical winch.
- Multiple terrain elevations.
- Natural vegetation.
- Distant cliffs and waterfalls.
- Clear playable platforms.

The environment should feel like a significant departure from the familiar countryside of Teluknaga.

## Arrival dialogue

Najwa and Daffa arrive near the river.

Najwa: "Wait. I think we're here."

Daffa: "Does it match the map?"

Najwa: "Yeah. The river looks exactly like the one drawn on it. The first seal should be somewhere inside the forest."

Daffa: "So we just need to cross."

Najwa: "The bridge is broken."

Daffa: "Of course it is."

This is the only necessary ancient-map reference during the forest approach.

Do not create a map interface.

## Puzzle 01 — The Broken Ferry

The bridge is unusable.

The ferry is stranded on the opposite side of the river, but its guide cable remains intact.

The near-bank winch is missing several essential components.

Najwa must explore the area and collect:

- A large drive gear.
- A smaller transmission gear.
- A replacement rope.
- A locking pin.
- A brake lever.

Distribute these components across meaningful environmental locations.

Some components must require combat or environmental exploration.

Do not place every component beside the ferry.

### Puzzle implementation

Create a mechanical repair interface with a visual diagram.

The player must:

1. Identify which gear belongs to the input shaft and which belongs to the transmission shaft.
2. Connect the drive mechanism.
3. Route the replacement rope through the guide pulleys without crossing the rope.
4. Insert the locking pin while the brake is engaged.
5. Release the brake only after the mechanism is secured.
6. Rotate the winch in the correct direction to retrieve the ferry.

Include misleading but logically incorrect configurations.

Feedback must indicate the type of problem, not immediately reveal the solution.

Examples:

- "The gears are not engaging."
- "The rope is crossing the guide path."
- "The tension is not secured."
- "The brake is still locked."

Include a damaged maintenance manual with diagrams showing how the parts interact.

The puzzle must require actual reasoning.

Do not reduce it to clicking five highlighted objects in an obvious sequence.

The player must be able to reset the mechanism without losing collected parts.

Once solved, the ferry arrives.

## River crossing

Najwa and Daffa board the ferry.

Use simple movement tweening to move the ferry horizontally.

Use existing idle sprites.

Play river ambience.

Avoid complex rowing animations or water physics.

Najwa: "The water's really clear."

Daffa: "Don't jump."

Najwa: "I'm just looking."

Daffa: "Yesterday we were just looking at ruins. My sword broke."

The ferry reaches the opposite bank.

## Mandatory objectives

1. Inspect the broken bridge.
2. Investigate the ferry mechanism.
3. Find the maintenance instructions.
4. Defeat the enemies near the abandoned equipment.
5. Collect all five replacement components.
6. Solve the ferry repair puzzle.
7. Retrieve the ferry.
8. Cross the river.
9. Enter Everwold Forest.

---

# MAP 03 — EVERWOLD FOREST

## Visual requirements

This must be one of the largest outdoor maps in Chapter II.

Create an enormous ancient forest with:

- Massive trees.
- Roots forming natural pathways.
- Elevated wooden platforms.
- Old logging structures.
- Overgrown ruins.
- Dense foliage.
- Water streams.
- Abandoned transportation routes.
- Moss-covered stone structures.
- Distinct visual landmarks.
- Alternating open and enclosed areas.
- Atmospheric sunlight filtering through the canopy.

Maintain a handcrafted appearance.

Do not repeat the same tree asset continuously.

## Combat encounters

Introduce or reuse appropriate forest enemies:

- Forest wolves.
- Large insects.
- Bark-armored creatures.
- Root creatures.

Include several encounters across the map.

Do not make combat excessively frequent.

Bark-armored enemies should resist basic attacks but remain defeatable before Najwa learns Crescent Break.

This enemy type establishes the usefulness of the future skill.

## Rescue Fatih

Najwa discovers Fatih, a traveling merchant surrounded by monsters near his damaged wagon.

The player must defeat all enemies.

Fatih: "Where did you two come from?"

Najwa: "Teluknaga."

Fatih: "That's quite a journey. Where are you heading?"

Najwa: "We're looking for something in this forest."

Fatih: "Then you should visit Arunika. Find a woman named Nada. She knows Everwold better than anyone."

Fatih explains that the main road is blocked.

The old woodcutters' routes remain usable, but they are marked using symbols carved into trees.

## Puzzle 02 — The Woodcutter's Trail

Create four major junctions within the forest.

Use elevated paths and lower paths rather than separate maps.

The old woodcutters used a marking system.

Fatih provides basic information:

- Two vertical marks indicate a return route.
- Three vertical marks indicate a route toward Arunika.
- A circle indicates danger.

However, the forest contains damaged signs, misleading markings, and outdated routes.

Add additional environmental clues:

- Fresh cuts in wooden supports indicate a route that is still maintained.
- A crossed-out symbol indicates an abandoned route.
- An arrow carved beneath a symbol indicates the actual direction.
- At least one symbol must be partially obscured by moss.
- One junction must require comparing two different clues before choosing a path.

The correct route must be logically deducible.

Do not use random correct paths.

Do not mark the correct path with a bright objective arrow.

The player should physically inspect trees, clean moss, and examine structures.

Wrong routes must lead to short return loops or manageable combat encounters.

Do not create optional quests or optional objectives for incorrect routes.

After several failed attempts, Daffa can provide a progressive hint.

First hint: remind the player of Fatih's explanation.

Second hint: suggest inspecting the condition of the wooden structures.

Third hint: point toward the relevant clue without selecting the route automatically.

## Puzzle 03 — The Broken Lift

Najwa reaches an abandoned logging lift.

The path toward Arunika is located on an elevated section of the forest.

The lift must be restored.

Create an interactive mechanism containing:

- Three counterweight slots.
- Four available counterweights with values of 2, 3, 5, and 8.
- A brake lever.
- A platform lock.
- A lift control.

An engraved maintenance plate explains:

- The lift requires a total counterweight of 10 units.
- Exactly three counterweights must be used.
- The brake must remain engaged while adjusting weights.
- The platform lock must be released only after balancing.
- The brake must be released before activating the lift.

The correct weights are 2, 3, and 5.

The correct operational sequence is:

1. Engage the brake.
2. Install the correct three counterweights.
3. Release the platform lock.
4. Release the brake.
5. Activate the lift.

Do not display the complete solution directly to the player.

The player must derive it from the maintenance plate and mechanism feedback.

Incorrect configurations should prevent movement and explain the mechanical problem.

Allow unlimited resets.

When solved, move Najwa and Daffa upward using the existing platform system or simple tweening.

## The abandoned royal wagon

Near the end of the forest, Najwa finds an old wagon with the kingdom's insignia.

The player must inspect three mandatory evidence objects:

1. Empty medicinal containers.
2. A royal supply shipment document.
3. A damaged royal banner.

The shipment document reveals that Arunika once received medical supplies from the kingdom.

The shipments stopped years ago.

Najwa: "These medicines came from the kingdom."

Daffa: "Looks like they've been here for a long time."

Najwa: "Our healer used to receive supplies like these."

Daffa: "Maybe the people in Arunika know why they stopped coming."

Najwa takes the shipment document.

They continue toward Arunika.

## Mandatory objectives

1. Explore Everwold Forest.
2. Defeat the forest enemies.
3. Rescue Fatih.
4. Speak to Fatih.
5. Inspect the woodcutters' markings.
6. Navigate all four junctions.
7. Investigate the broken lift.
8. Solve the counterweight and lift mechanism.
9. Reach the elevated forest path.
10. Inspect the three pieces of royal evidence.
11. Enter Arunika Village.

---

# MAP 04 — ARUNIKA VILLAGE

## Visual requirements

Arunika is a partially abandoned village inside Everwold.

It must have its own identity and should not look like a recolored Teluknaga.

Create a large village map containing:

- Empty wooden houses.
- A damaged irrigation system.
- An old communal well.
- Overgrown gardens.
- Abandoned market stalls.
- A blacksmith workshop.
- A training area.
- Nada's residence.
- A small gathering area.
- An old notice board.
- Several abandoned residential areas.
- Environmental evidence of a once-thriving community.

Use restrained environmental storytelling.

Do not turn the village into a generic horror environment.

The atmosphere should feel melancholic rather than frightening.

All mandatory village activities must occur within this single large map.

Documents inside abandoned houses can be accessed through exterior interaction points, door interactions, or close-up interfaces.

Do not add separate interior maps.

## Meeting Nada

Najwa meets Nada, an elderly woman caring for the village.

Najwa notices that some of Nada's fingers have turned into ash.

Najwa: "Your hand... is that Ashening?"

Nada: "You know about this illness?"

Najwa: "Our friend is suffering from it too. We're from Teluknaga."

Nada: "Teluknaga..."

Najwa: "Have you been there?"

Nada: "No. I simply didn't expect it to have spread that far."

Nada explains that royal workers arrived in Arunika years ago to install several mysterious devices.

A few months later, Ashening began spreading.

Initially, the kingdom provided medical assistance.

Eventually, the kingdom stopped responding and closed the main road.

Nada does not know the exact cause of Ashening.

Do not reveal Inheritance yet.

That revelation belongs to Chapter III.

## Puzzle 04 — Arunika Waterworks

Arunika's water supply has nearly stopped functioning.

Najwa volunteers to restore it.

The player must:

1. Find the old irrigation diagram.
2. Inspect the reservoir.
3. Clear two blocked channels.
4. Identify the damaged drainage outlet.
5. Repair the water distribution mechanism.
6. Restore water to the communal well.

### Advanced pipe-routing puzzle

Create a proper interactive water network with rotatable pipe segments and controllable valves.

Use a grid of approximately 5×5 or 6×6.

Include:

- Straight pipes.
- Curved pipes.
- T-junctions.
- Fixed pipe segments.
- Rotatable pipe segments.
- Two controlled outlets.
- A damaged outlet.
- Four valves.
- A reservoir source.
- A village well destination.

Victory conditions:

- Water must reach the village well.
- Water must also reach the secondary storage tank.
- Water must not enter the damaged drainage outlet.
- All required valves must be correctly configured.
- The network must maintain sufficient flow to both destinations.

The solution must require multiple pipe rotations and valve adjustments.

Do not make the puzzle solvable by toggling only one obvious valve.

The system must visually display water propagation through connected pipes.

Provide meaningful feedback if water leaks or fails to reach a destination.

Before finalizing the puzzle, validate that at least one complete solution exists.

Save a deterministic reference solution in the development documentation.

The player should be able to reset the entire puzzle without repeating the exploration objectives.

## Restoring the village

After water is restored, Najwa must fill two buckets and deliver them to the remaining inhabitants.

At the communal well, Najwa meets Abiyan.

Abiyan gives Najwa a handmade grass bracelet.

Abiyan: "Are you a knight?"

Najwa: "No."

Abiyan: "But you have a sword."

Daffa: "She's a knight who specializes in carrying water."

Najwa: "Do you want me to pour this on you?"

The bracelet is a mandatory story item.

It does not need to provide combat statistics.

Do not turn it into an optional quest reward.

## Meeting Bayu

Najwa and Daffa visit the blacksmith workshop.

Bayu examines Daffa's broken sword.

Bayu: "The blade is beyond repair. The handle is still good."

Daffa: "Could you keep the handle?"

Bayu: "Sentimental value?"

Daffa: "I'm just used to it."

Najwa: "Even though it looks terrible."

Daffa: "Thank you for your valuable opinion."

Bayu requests iron and fuel for the repair.

Najwa collects the materials from the workshop area and nearby storage points.

Bayu notices damage on Najwa's sword.

He explains that Najwa relies too much on brute force when fighting armored opponents.

Bayu offers to teach her an advanced technique.

---

# 9. NEW PERMANENT SWORD SKILL — CRESCENT BREAK

Crescent Break is the only new permanent sword skill introduced in Chapter II.

It is a powerful guard-breaking sword technique learned from Bayu.

It is not a magical power originating from Zabuza.

## Skill properties

Suggested initial balancing:

- Damage: 220% of basic attack damage.
- Cooldown: 6 seconds.
- Stamina cost: 25, only if the existing combat system uses compatible stamina values.
- Attack range: approximately 1.5–2 times the normal sword attack.
- High guard-breaking capability.
- Short impact stun on appropriate enemies.
- Ability to destroy designated hardened roots.
- Ability to break the Rootbound King's defenses.

Inspect existing Chapter I balancing before assigning final numerical values.

Do not introduce an incompatible resource system.

Use the existing input architecture.

Prefer an unused skill key, such as L, if it does not conflict with existing controls.

Support the same keyboard, controller, or touch input systems already implemented by Chapter I.

## Animation and visual effect

Reuse the existing heavy attack animation where appropriate.

Add a carefully designed pixel-art crescent slash effect.

The effect should be:

- Sharp.
- Visually readable.
- Consistent with existing combat effects.
- Satisfying without excessive glow.
- Distinct from regular sword attacks.
- Appropriate to the existing character scale.

Include a distinct sound effect, impact feedback, and brief hitstop.

Do not create an oversized anime laser or giant magical explosion.

## Training — The Crescent Lesson

Bayu teaches Najwa the technique.

Bayu: "Strength alone isn't enough. Watch for the moment your opponent exposes their defense."

Najwa: "What if they never expose it?"

Bayu: "Then you have to open it yourself."

Create a mandatory playable training sequence.

Stage 1:

Perform three normal attacks against a training dummy.

Stage 2:

Avoid the telegraphed attack of a mechanical training dummy and land a counterattack.

Stage 3:

Use Crescent Break to destroy a reinforced wooden shield.

Stage 4:

Defeat a reinforced training dummy using Crescent Break followed by normal attacks.

Stage 5:

Demonstrate the technique against two appropriately positioned targets.

Provide clear contextual instructions.

The skill is temporarily available during training.

After successful completion, unlock it permanently.

Display a polished notification:

NEW SWORD ART ACQUIRED

CRESCENT BREAK

"Precision breaks what strength cannot."

Save the permanent unlock.

The skill must remain available after death, map transitions, reloads, and future chapters.

## Daffa's repaired sword

After training, Bayu returns Daffa's sword.

Daffa: "Look at you. A real knight now."

Najwa: "Want to be my next training partner?"

Daffa: "No thanks. My sword just got repaired."

Najwa: "Afraid of losing?"

Daffa: "I value my physical health."

Restore Daffa's established sword-based combat behavior from Chapter I.

Do not create complex blacksmith animations.

Use dialogue, appropriate sound effects, and a brief transition.

---

# 10. ARUNIKA INVESTIGATION

## Puzzle 05 — The Missing Records

Nada reveals that evidence regarding Ashening is scattered across the abandoned areas of Arunika.

Najwa must collect five mandatory documents.

### Document A — Royal Installation Order

"The measuring devices are scheduled to be installed during the first month of the year."

### Document B — Initial Medical Shipment

"The first medical supplies were dispatched one month after the installation of the measuring devices."

### Document C — Physician's Report

"The first recorded case of Ashening appeared three months after the measuring devices were installed."

### Document D — Final Request for Aid

"One month after the first recorded case, another urgent request for medical assistance was sent."

### Document E — Royal Road Closure

"The road to Arunika was officially closed two months after the final request for medical assistance."

Do not label the documents A–E in chronological order in the actual interface.

Shuffle their presentation.

Some dates should be damaged or absent.

The player must derive the timeline through the relationships described in the documents.

## Investigation interface

Create an aesthetically consistent investigation board containing:

- Five document cards.
- Five chronological slots.
- A readable detail view for each document.
- Drag-and-drop or equivalent existing interaction controls.
- A submit button.
- A reset function.

The player must correctly assign the events to months:

- Month 1: Installation order.
- Month 2: Initial medical shipment.
- Month 4: First recorded case of Ashening.
- Month 5: Final request for aid.
- Month 7: Road closure.

The player must solve both the order and the relative dates.

Do not automatically arrange the documents.

Do not provide correct/incorrect feedback for every individual placement.

Evaluate the complete timeline after submission.

After reconstructing the chronology, unlock a second deduction:

Which conclusion is supported by the available evidence?

Possible answers:

1. Ashening existed before the kingdom arrived.
2. Royal installations and medical preparations preceded the first recorded case.
3. The kingdom officially proved that the forest caused Ashening.
4. Zabuza caused the illness in Arunika.

The supported conclusion is option 2.

Do not claim that the documents conclusively prove the kingdom caused Ashening.

They establish suspicious timing, not the complete explanation.

## Story discovery

Nada presents a list of regions involved in royal activities.

Najwa discovers two names:

ARUNIKA

TELUKNAGA

Both regions share the same administrative classification code.

Najwa: "Daffa, look. Teluknaga is here too."

Daffa: "The same classification."

Najwa: "If they did the same thing in our village..."

Daffa: "It doesn't necessarily mean they caused the illness."

Najwa: "But it can't just be a coincidence, right?"

Daffa: "Keep the documents. We'll find out."

Najwa now suspects that the kingdom knows more about Ashening than it has revealed.

## The true legend of Zabuza

Nada shows Najwa an old copy of an ancient carving.

The carving depicts a blacksmith holding a sword before a group of people connected to a throne by mysterious threads.

The blacksmith cuts the threads.

The inscription reads:

"He forged a blade not to take human lives, but to return the lives that had been taken from them."

Nada explains that Zabuza was once considered a weapon of liberation.

However, the kingdom later prohibited the spread of this version of the legend.

Najwa: "So Zabuza really could help the people suffering from Ashening?"

Nada: "I cannot promise that. But whoever carved this believed it could."

Nada reveals that the first seal lies within Heartwood, a colossal ancient tree growing around an old sanctuary.

She gives Najwa the key to its entrance.

Before leaving, Abiyan approaches Najwa.

Abiyan: "Are you leaving again?"

Najwa: "There's something I still need to find."

Abiyan: "Will you come back?"

Najwa: "I'll visit again before I leave the forest."

## Mandatory Arunika objectives

1. Speak to Nada.
2. Investigate the village's water shortage.
3. Find the irrigation diagram.
4. Clear the blocked channels.
5. Solve Arunika Waterworks.
6. Deliver water to the inhabitants.
7. Speak to Abiyan.
8. Receive Abiyan's bracelet.
9. Visit Bayu.
10. Collect sword repair materials.
11. Complete Crescent Break training.
12. Permanently unlock Crescent Break.
13. Retrieve Daffa's repaired sword.
14. Collect the five historical documents.
15. Reconstruct the timeline and complete the deduction.
16. Examine the ancient carving.
17. Receive the Heartwood key.
18. Leave Arunika.

Do not add any optional quests.

---

# MAP 05 — HEARTWOOD

## Visual requirements

Heartwood is an expansive ancient dungeon built within and around a colossal tree.

This should be the most visually impressive dungeon environment in Chapter II.

Include:

- Ancient stone architecture.
- Huge intertwined roots.
- Monumental pillars.
- Overgrown statues.
- Hanging vegetation.
- Underground water.
- Stone platforms.
- Mechanical gates.
- Several distinct chambers within the same map.
- Natural shafts of light.
- Deep green and muted teal shadows.
- Carefully composed foreground silhouettes.

Do not create multiple separate dungeon maps.

Use one extended map with multiple architectural sections.

## Entering Heartwood

Najwa uses the key given by Nada.

The gate opens, but hardened roots block the passage.

Normal sword attacks cannot destroy them.

The player must use Crescent Break.

Daffa: "Good thing you learned that technique."

Najwa: "I thought I was a knight who carried water."

Daffa: "You've been promoted. You're a lumberjack now."

Introduce additional combat encounters with bark-armored enemies.

These enemies provide opportunities to master Crescent Break before the boss.

---

## Puzzle 06 — The Three Offerings

Najwa discovers three stone guardians representing different stages of existence.

Each guardian holds a stone bowl.

The player must collect six ancient artifacts from the surrounding dungeon:

- Seed.
- Water.
- Flame.
- Coin.
- Feather.
- Stone.

Three are correct offerings and three are decoys.

Do not simply label the statues Beginning, Sustainer, and Ending.

Instead, distinguish them through carved imagery and environmental clues.

The inscriptions are distributed across different sections of the chamber.

First inscription:

"I carry a forest within me, though I have neither branch nor leaf."

Second inscription:

"I possess no roots, yet every root searches for me. I am neither born nor buried."

Third inscription:

"I consume what once stood tall. What remains of my feast returns to the earth."

Additional carving:

"The first guardian prepares what has not yet grown. The guardian beside it sustains what already lives. The final guardian returns the old to the soil."

The correct offerings are Seed, Water, and Flame.

Their placement must be derived from the physical arrangement and carvings of the statues.

Do not present the solution through highlighted slots.

Require the player to explore, read the inscriptions, gather the artifacts, and return to the mechanism.

Validate the three offerings only after the player submits the complete combination.

Incorrect offerings should not disappear permanently.

Allow the player to remove and replace them.

Include progressive hints through Daffa only after repeated failed submissions.

---

## Puzzle 07 — The Counterweight

Najwa encounters a massive balancing mechanism controlling a stone gate.

Create six movable stone weights:

2, 3, 5, 7, 8, and 11.

Their total mass is 36 units.

The player must distribute every weight across two platforms.

Requirements:

- Both platforms must have exactly 18 units of total mass.
- Each platform must contain exactly three weights.
- The largest weight must be placed on the reinforced left platform.
- The player must use all six weights.
- No weight can occupy both platforms.

Correct configuration:

Left platform: 2, 5, 11.

Right platform: 3, 7, 8.

Do not display this solution to the player.

Provide the constraints through carvings, an old maintenance diagram, and the physical design of the platforms.

The weight values must be readable.

The largest weight requires Daffa's assistance.

Use the existing interaction system and object movement tweening.

Najwa: "Help me with this one."

Daffa: "Heavy?"

Najwa: "If it wasn't, I wouldn't be calling you."

Create an interactive balancing interface with animated scale movement and accurate weight calculations.

The scale must respond dynamically as weights are moved.

The puzzle should not depend on unpredictable physics.

Only unlock the gate after all conditions are satisfied.

Allow the player to rearrange or reset the weights without repeating combat.

---

## Puzzle 08 — The Mechanical Gate

This is the final and most difficult environmental puzzle before the boss.

Create a 5×5 mechanical socket board.

The player must connect a fixed driving gear to the gate's output mechanism.

Use the following coordinate system internally:

- Rows 1–5.
- Columns 1–5.
- Source gear: Row 1, Column 1.
- Output gear: Row 5, Column 5.
- Fixed mandatory relay: Row 3, Column 2.
- Blocked sockets: (1,3), (2,3), (3,3), (4,2), and (5,3).

The player has exactly eight movable gears.

The source, output, and mandatory relay are already installed.

The solution must:

- Connect the source to the output.
- Pass through the mandatory relay.
- Avoid all blocked sockets.
- Use exactly eight movable gears.
- Transfer rotation through orthogonally adjacent gears.
- Avoid conflicting gear configurations.
- Produce the required output rotation direction.

A valid reference path is:

(1,1) → (1,2) → (2,2) → (3,2) → (3,1) → (4,1) → (5,1)

However, this route is a dead end because the remaining blocked sockets prevent it from reaching the output efficiently.

The actual intended valid route is:

(1,1) → (2,1) → (3,1) → (3,2) → (2,2) → (1,2)

The above partial routes illustrate why the board must be validated before implementation. Do not ship an impossible or internally inconsistent configuration.

Use the following verified design instead for the final implemented board:

- Source: (1,1).
- Output: (5,5).
- Mandatory relay: (3,2).
- Blocked sockets: (1,3), (2,3), (3,4), (4,2), and (5,3).
- Available movable gears: 6.
- Total required gears including source, relay, and output: 9.
- Output rotation: same direction as the source.

Reference solution:

(1,1) → (1,2) → (2,2) → (3,2) → (3,3) → (4,3) → (4,4) → (4,5) → (5,5).

The reference solution is for implementation and automated testing only.

Do not show it to the player.

The final board must have at least one proven valid configuration satisfying all requirements.

If modifying the board to increase difficulty, write a solver or exhaustive validator first.

Never create an unsolvable puzzle.

### Gameplay implementation

The player must collect the six movable gears through mandatory dungeon exploration.

Distribute them among:

- Ancient equipment containers.
- Enemy encounters.
- Hardened root obstacles.
- Small environmental mechanisms.

At least one gear must require Crescent Break to obtain.

Create a polished puzzle interface with:

- Distinct fixed and movable gears.
- Clearly damaged sockets.
- Visible source rotation.
- A mandatory relay indicator.
- A required output direction indicator.
- Animated connected gear rotation.
- A limited gear inventory.
- A test mechanism button.
- A reset function.

Do not automatically complete the puzzle.

The player must test their completed configuration.

If the configuration fails, explain the mechanical reason rather than revealing the solution.

Once solved, the final dungeon gate opens.

---

# 11. PRE-BOSS REST AREA AND RELIC GUARANTEE

This section is mandatory and must be implemented carefully.

Immediately before the Rootbound King arena, create a safe rest area inside the existing Heartwood map.

Include:

- A checkpoint.
- A quiet environmental composition.
- A clearly visible treasure chest.
- A short conversation with Daffa.
- The entrance to the boss arena.

## Relic chest

The treasure chest must contain exactly three relics using the existing relic item system from Chapter I.

Do not introduce a different relic type, currency, healing item, or replacement mechanic.

The existing relic system is the source of truth.

The chest is mandatory.

The player cannot enter the boss arena until the chest has been opened.

Opening the chest grants three relics.

Use the existing chest animation, item acquisition notification, inventory handling, and sound effects.

## Minimum relic requirement

Regardless of how many relics the player used or retained during previous encounters, ensure that Najwa possesses at least five usable relics before entering the Rootbound King fight.

The guarantee must not depend on the player preserving two relics from Chapter I.

Implement the following logic:

1. The mandatory chest grants exactly three relics.
2. Activate the pre-boss checkpoint after the chest is opened.
3. At checkpoint activation, calculate the player's current usable relic count.
4. If the count is below five, replenish the difference using the existing relic restoration system.
5. If the count is already five or higher, preserve the player's current amount.
6. Save the complete checkpoint state.
7. Before activating the boss encounter, verify the minimum relic count again.

Conceptual logic:

relicCount = max(relicCount, 5)

Adapt this to the actual existing inventory and relic mechanics.

Do not create conflicting parallel inventory fields.

## Death and respawn behavior

If Najwa dies during the boss fight:

- Reset the boss encounter to its initial state.
- Reset all boss phases and associated mechanics.
- Restore Najwa at the pre-boss checkpoint.
- Restore appropriate player health using the existing checkpoint behavior.
- Preserve permanent skills and equipment.
- Ensure Najwa has at least five usable relics.
- Restore the correct companion state.
- Allow immediate access to the boss arena.

The player must never respawn before a long puzzle section.

The player must never need to repeat the Heartwood puzzles after dying to the boss.

The player must never enter a retry attempt with fewer than five relics.

If the player consumes all five relics and dies, they must receive five relics again upon respawning.

## Exploit prevention

The chest must not repeatedly grant three additional relics after every death.

Persist the chest's opened state.

The checkpoint must restore the saved relic amount or the minimum of five, whichever is greater, rather than repeatedly adding five.

Do not allow infinite relic accumulation through repeated checkpoint activation, scene transitions, or intentional deaths.

The minimum guarantee is a recovery mechanism, not a farming opportunity.

Test all of these cases explicitly:

| Situation | Expected result |
|---|---|
| Player reaches chest with 0 relics | Chest grants 3; checkpoint ensures 5 |
| Player reaches chest with 1 relic | Chest grants 3; checkpoint ensures 5 |
| Player reaches chest with 2 relics | Chest grants 3; total is 5 |
| Player reaches chest with 4 relics | Chest grants 3; total remains 7 |
| Player dies after using every relic | Respawn with at least 5 |
| Player dies repeatedly | Minimum remains 5 without accumulation |
| Player reloads the checkpoint | At least 5 relics available |
| Player revisits opened chest | No additional 3-relic reward |

## Pre-boss dialogue

Daffa gives Najwa a moment to prepare.

Najwa: "You think it's another giant knight?"

Daffa: "Hopefully something smaller."

Najwa: "You're scared?"

Daffa: "I prefer the word prepared."

Najwa looks at Abiyan's bracelet.

Najwa: "When Suri gets better, I want to bring her here."

Daffa: "To the forest?"

Najwa: "To Arunika. I want her to meet Abiyan."

Daffa: "Then we'll need to find a route without monsters."

Najwa: "You can clear the road first."

Daffa: "Why is it always me?"

Allow the player to prepare and enter the boss arena.

## Mandatory Heartwood objectives

1. Unlock the Heartwood entrance.
2. Destroy the hardened roots using Crescent Break.
3. Defeat the dungeon enemies.
4. Discover the three guardians.
5. Collect all six offering artifacts.
6. Solve The Three Offerings.
7. Complete The Counterweight.
8. Collect the six movable gears.
9. Solve The Mechanical Gate.
10. Reach the pre-boss rest area.
11. Open the mandatory three-relic chest.
12. Activate the checkpoint.
13. Verify the minimum five-relic requirement.
14. Enter Heartwood Chamber.

---

# MAP 06 — HEARTWOOD CHAMBER

## Visual requirements

Create a monumental boss arena inside the deepest part of Heartwood.

Include:

- A large ancient throne.
- Massive intertwined roots.
- Ancient stone architecture.
- A sealed altar behind the guardian.
- Muted green lighting.
- Tall pillars.
- Sufficient combat space.
- Clear ground visibility.
- Minimal distracting foreground elements.

The environment should feel intimidating and ancient without obscuring gameplay.

Avoid excessive visual effects.

---

# 12. CHAPTER II BOSS — THE ROOTBOUND KING

The Rootbound King is an ancient guardian of the first seal.

Its body consists of wood, stone, armor fragments, and roots.

Its crown resembles intertwined branches.

A foreign metallic device bearing the kingdom's insignia is attached to its chest.

The device is controlling or disturbing the guardian.

The guardian is not inherently evil.

## Introduction

Najwa enters the arena.

The guardian becomes active.

Najwa: "Is that the guardian?"

Daffa: "I don't think we're getting past it quietly."

Najwa: "Ready?"

Daffa: "Always."

Use a simple cinematic introduction:

- Brief player control lock.
- Camera focus.
- Boss sprite activation.
- Subtle screen shake.
- Boss title.
- Boss health bar.
- Music transition.

Display:

THE ROOTBOUND KING

Guardian of the First Seal

Do not require a complicated cinematic animation.

---

# 13. BOSS COMBAT DESIGN

The Rootbound King must be significantly different from the Hollow Guardian.

Do not create a reskinned version of the previous boss with increased HP.

Study the final boss implementation of Chapter I and improve attack readability, collision accuracy, timing, recovery windows, and difficulty balancing.

Create a challenging but fair encounter.

The player's success should depend on observation, timing, movement, and proper use of Crescent Break.

All attacks must have readable anticipation and telegraphs.

Do not use unavoidable damage.

Do not make the boss artificially difficult through excessive HP alone.

## Phase I — The Awakened Guardian

Health range: approximately 100–65%.

Available attacks:

### Root Strike

Roots emerge from the ground after a visible warning indicator.

Require the player to reposition or dodge.

### Heavy Slam

The guardian raises its arm before performing a heavy ground attack.

Provide a clear recovery window afterward.

### Low Sweep

A low horizontal attack that can be avoided by jumping.

### Thorn Burst

Several clearly telegraphed projectiles spread across part of the arena.

Ensure sufficient safe space.

### Bark Shield

The guardian protects its body using hardened bark.

Normal attacks deal greatly reduced damage.

Crescent Break destroys the shield and creates a vulnerability window.

The boss must not remain permanently shielded if Crescent Break is temporarily on cooldown.

Provide opportunities for safe waiting and stamina recovery.

## Phase II — The King's Prison

Health range: approximately 65–20%.

Two large regenerative roots appear on opposite sides of the arena.

As long as these roots remain active, the guardian can recover health up to the start of Phase II.

The player must destroy both roots using Crescent Break.

While active, the guardian continues using readable attack combinations.

Add a new attack:

### Root Pursuit

A sequence of roots appears along the ground in the direction of the player's recent movement.

The player must continue moving, change direction when appropriate, or dodge through safe openings.

Do not track the player with unavoidable instantaneous attacks.

Daffa assists using the existing companion combat system.

Daffa: "Najwa! Try cutting the roots!"

Najwa: "Can you distract it?"

Daffa: "I'll try!"

Najwa must personally destroy the regenerative roots.

Daffa must not solve the boss mechanics automatically.

After both roots are destroyed, regeneration stops permanently.

## Phase III — Sever the Binding

At approximately 20% HP, the royal device becomes exposed.

Najwa realizes the device appears to be forcing the guardian to attack.

Najwa: "Daffa! Look at its chest!"

Daffa: "That's the kingdom's insignia."

Najwa: "I think that thing is controlling it."

Daffa: "Can you break it?"

Najwa: "I can try."

The final phase becomes a mechanical execution challenge rather than a simple reduction of the remaining HP.

The device contains three protective bindings.

The player must:

1. Survive the guardian's attack pattern.
2. Observe its recovery animation.
3. Approach the exposed device.
4. Use Crescent Break during the vulnerability window.
5. Destroy one binding.
6. Repeat until all three bindings are destroyed.

Each binding should have a distinct visual state.

Destroying a binding reduces the device's control over the guardian.

The final phase must not be bypassable by normal attack damage or Daffa's attacks.

Do not trigger an ordinary boss death state before all three bindings are destroyed.

Ensure Crescent Break can always be used again after sufficient recovery.

Do not create a softlock caused by stamina depletion or cooldown.

## Defeating the guardian

Once the final binding is destroyed:

- Disable all boss attacks.
- Remove enemy hazards.
- Stop regeneration.
- Remove the royal device from the boss.
- Disable the red eye glow.
- Switch the boss to a peaceful or defeated idle state.
- Remove the boss health bar.
- Fade the combat music.
- Unlock the altar.

The Rootbound King survives.

No elaborate death animation is required.

Najwa obtains the Royal Binding Device.

Najwa: "It's over."

Daffa: "You're not going to finish it?"

Najwa: "It stopped attacking."

Daffa: "...Alright. Let's go."

The dialogue should not make Daffa appear evil.

Najwa examines the device.

Its insignia and classification code match the royal documents recovered from Arunika.

This establishes a suspicious connection between the kingdom and Heartwood.

Do not explain Inheritance.

Do not reveal the complete cause of Ashening.

Those revelations belong to Chapter III.

## Boss rewards

Use rewards compatible with the existing progression system.

Required story rewards:

- Royal Binding Device.
- Access to the First Seal.

Suggested progression reward:

- Heartwood Charm, only if the existing game has a compatible equipment system.
- Experience or other progression rewards consistent with Chapter I.

Do not introduce unnecessary RPG systems solely to support these rewards.

---

# 14. THE FIRST SEAL

After freeing the guardian, Najwa approaches the ancient altar.

The altar contains a circular stone engraved with the symbol associated with Zabuza.

The player interacts with it.

Use a simple visual sequence:

- Brief camera focus.
- A cracked version of the seal sprite.
- A restrained light effect.
- Ancient stone sound.
- Short screen fade if necessary.

Display:

FIRST SEAL BROKEN

1 / 3 SEALS

Save permanent story progression.

Through dialogue, Najwa explains that the ancient map now reveals the route toward the second seal.

Najwa: "Daffa. The second mark on the map has changed."

Daffa: "Where does it lead?"

Najwa: "The capital. I think the second seal is somewhere beneath the city."

Daffa: "Then maybe someone there can explain this device."

Najwa: "What if they don't want to answer?"

Daffa: "We'll find the answers ourselves."

Do not implement an interactive map screen.

The dialogue alone establishes the next destination.

## Mandatory Heartwood Chamber objectives

1. Enter the boss arena.
2. Defeat the Rootbound King's first phase.
3. Destroy both regenerative roots.
4. Destroy all three protective bindings.
5. Free the guardian.
6. Collect the Royal Binding Device.
7. Examine the device.
8. Break the First Seal.
9. Discover the next destination through dialogue.
10. Return to Arunika.

---

# 15. RETURN TO ARUNIKA

Reuse the existing Arunika environment.

Do not add a separate map.

Do not force the player to repeat every completed forest and dungeon section.

Use a justified transition or an unlocked return route.

Preserve all completed village objectives.

Fatih, Nada, Bayu, and Abiyan should acknowledge the player's achievements through updated dialogue.

Nada learns that Najwa freed the guardian.

Nada: "For years, no one could approach Heartwood."

Najwa: "It wasn't trying to hurt us. Something was forcing it to attack."

Nada: "Perhaps it had been waiting for someone to help it as well."

Bayu congratulates Najwa on mastering Crescent Break.

Fatih explains that he plans to travel along the road toward Teluknaga.

Najwa asks him to deliver a letter to Suri.

## Letter to Suri

Display the letter using the existing letter interface from Chapter I.

"Suri,

I haven't found Zabuza yet, but we've managed to break the first seal.

There's a tree here bigger than all the houses in Teluknaga. I also met a child named Abiyan, who gave me a bracelet. I think you two would get along.

I've learned a new sword technique. I'll show you when I come home.

Remember to take your medicine.

Wait for us, okay?

— Najwa"

Daffa adds:

"P.S. Najwa can cut down trees now. Be careful.

— Daffa"

Najwa: "This is a letter to someone who's sick, not a logging announcement."

Daffa: "I just don't want her to get bored reading it."

Najwa gives the letter to Fatih.

No complicated writing animation is required.

Abiyan approaches them.

Abiyan: "Are you leaving now?"

Najwa: "Yeah. But I promised I'd visit again before leaving, remember?"

Abiyan: "Don't throw away the bracelet."

Najwa: "I won't."

Najwa and Daffa say goodbye.

All of these conversations are mandatory story progression.

---

# MAP 07 — KINGDOM OVERLOOK

## Visual requirements

Create a magnificent cinematic landscape overlooking the royal capital.

This is the final environment of Chapter II.

Include:

- A broad grassy cliff.
- A long approach path.
- Distant mountain ranges.
- A magnificent white-and-gold fantasy capital.
- Monumental towers.
- Stone walls.
- Elevated gardens.
- Distant waterfalls or aqueducts.
- Large bridges.
- Soft atmospheric perspective.
- Carefully controlled sunlight.
- Natural foreground vegetation.

The capital should appear beautiful, prosperous, and overwhelming in scale.

It must contrast with the abandoned village of Arunika.

Avoid making the city look obviously sinister.

The unsettling feeling must come from the contrast between its wealth and the suffering witnessed during the chapter.

## Final scene

Najwa and Daffa arrive at the overlook.

Give the player control to walk toward the viewing point.

When Najwa reaches the designated trigger, gradually zoom out or pan the camera to reveal the capital.

Use simple existing character idle animations.

Najwa: "Is that the capital?"

Daffa: "I think so."

Najwa: "Teluknaga might be the size of one of its gardens."

Najwa remembers the abandoned houses in Arunika.

Najwa: "They have all of this..."

Daffa: "Yeah."

Najwa: "Then why couldn't they send us a single healer?"

Daffa pauses.

Daffa: "We'll ask them tomorrow."

Najwa: "One seal down."

Daffa: "Two more."

Najwa: "It still feels so far away."

Daffa: "Yesterday, we didn't even know if the sword actually existed."

Najwa: "Are you tired?"

Daffa: "Very."

Najwa: "Do you want to go home?"

Daffa: "Not yet. You don't want to go home either, do you?"

Najwa: "Not yet."

Daffa: "Then let's rest. We'll keep going tomorrow."

Play an emotional arrangement of the recurring friendship theme established in Chapter I.

Use existing licensed or original audio.

Allow the camera to slowly pull back.

Display:

CHAPTER 2 COMPLETED

THE FOREST THAT REMEMBERS

"The road was long, but neither walked alone."

Save Chapter II completion.

After the overlay disappears, return control to Najwa.

Enable free-roam exploration of Kingdom Overlook.

Do not display new objectives.

Do not automatically return to the title screen.

Do not implement Chapter III yet.

Do not place a nonfunctional Chapter III transition arrow.

The player must be able to save, reload, and return to the completed Kingdom Overlook state.

---

# 16. PUZZLE DIFFICULTY REQUIREMENTS

The eight mandatory puzzles must be noticeably more challenging and varied than Chapter I.

The player should feel that they are solving actual problems rather than following instructions mechanically.

The eight puzzles are:

1. The Broken Ferry — Mechanical assembly and operation.
2. The Woodcutter's Trail — Environmental observation and deduction.
3. The Broken Lift — Counterweight mathematics and mechanical sequencing.
4. Arunika Waterworks — Pipe routing and resource flow.
5. The Missing Records — Historical investigation and chronological deduction.
6. The Three Offerings — Environmental riddles and artifact placement.
7. The Counterweight — Numerical reasoning and multiple constraints.
8. The Mechanical Gate — Spatial reasoning and gear transmission.

## Difficulty philosophy

Hard puzzles must be logically challenging, not unfair.

Do not create difficulty through:

- Random solutions.
- Unreadable instructions.
- Hidden essential information.
- Excessive memorization.
- Unresponsive controls.
- Unnecessary time limits.
- Guessing arbitrary sequences.
- Repeated combat after each mistake.
- Punishing the player for resetting.

Every puzzle must contain enough information for a player to derive its solution.

Do not display the answers through objective arrows or highlighted correct choices.

Use progressive hints.

Provide the first hint only after repeated unsuccessful attempts or when the player deliberately interacts with Daffa for assistance.

Daffa's hints should guide the player's reasoning rather than solve the puzzle automatically.

## Puzzle verification

For every puzzle:

- Document the complete rules.
- Document at least one verified solution.
- Test correct and incorrect configurations.
- Verify the reset behavior.
- Verify state persistence after save and reload.
- Verify that collected components are not lost.
- Check that no incorrect interaction causes a permanent softlock.

For combinatorial puzzles, use automated validation or a solver where appropriate.

Do not ship an impossible puzzle.

---

# 17. MANDATORY OBJECTIVE SYSTEM

There must be no optional objectives, optional quests, or side quests in Chapter II.

Every displayed objective must contribute to the main progression.

Environmental interactions that only provide flavor text may exist, but they must not create additional objectives, completion requirements, or optional quest indicators.

Use the existing Chapter I objective system.

Requirements:

- Objectives appear at the correct story moment.
- Objectives update immediately after completion.
- Completed objectives cannot trigger again incorrectly.
- NPC dialogues change according to quest state.
- Players cannot accidentally skip essential dialogue or progression items.
- Map exits unlock only when relevant mandatory objectives are complete.
- Objectives remain consistent after reloading a save.
- Do not display the entire chapter's objective list simultaneously.
- Use concise descriptions that clarify the task without revealing puzzle solutions.

Avoid unnecessary fetch quests.

Each collection task must directly support an important mechanism, story discovery, skill, or progression event.

---

# 18. CINEMATIC AND CUTSCENE RESTRICTIONS

Use simple cinematic techniques that work with existing assets.

Allowed:

- Idle character sprites.
- Walking animations.
- Existing combat animations.
- Camera pan.
- Camera zoom.
- Temporary player-control locking.
- Dialogue boxes.
- Fade transitions.
- Object tweening.
- Sound effects.
- Music transitions.
- Existing letter interfaces.
- Sprite state changes.
- Restrained particles.
- Subtle screen shake.

Avoid:

- Complex hand animations.
- Hugging animations.
- Custom facial expression animation.
- Detailed blacksmith animation.
- Complex climbing cinematics.
- Hand-holding animations.
- Animated flashbacks.
- Dream sequences.
- Pre-rendered cinematic videos.
- Large-scale environment destruction.
- Complicated boss transformation sequences.

Cinematic quality must come from composition, pacing, lighting, music, and camera direction.

Do not depend on expensive animation production.

Keep storytelling emotionally effective while remaining practical for the existing development pipeline.

---

# 19. COMPANION BEHAVIOR

Daffa must continue using the established companion architecture.

Preserve the improvements made during Chapter I.

He must:

- Follow Najwa naturally.
- Maintain an appropriate following distance.
- Stop when Najwa stops.
- Catch up when necessary.
- Avoid obstructing the player.
- Navigate existing terrain reliably.
- Participate in combat using established behavior.
- Respond to contextual interactions.
- Assist with designated puzzle mechanisms.
- Participate in conversations at appropriate locations.

Do not make Daffa playable.

Do not allow him to complete essential objectives without Najwa.

Do not let him defeat the boss automatically.

Before his sword is repaired, use a compatible temporary combat state.

If introducing a dagger animation would require unnecessary asset production, reuse an appropriate existing short-range attack or reduce his combat assistance temporarily.

After Bayu repairs the sword, restore Daffa's normal sword combat behavior.

Ensure the companion does not get permanently stuck on platforms, lifts, ferries, or map transitions.

---

# 20. UI AND TYPOGRAPHY

Reuse the existing approved Chapter I UI.

Do not introduce a completely different visual system.

Preserve:

- Existing pixel fonts.
- Existing dialogue styling.
- Existing HUD positioning.
- Existing health indicators.
- Existing relic indicators.
- Existing inventory presentation.
- Existing objective indicators.
- Existing interaction prompts.
- Existing settings and pause menus.
- Existing accessibility and input behavior.

New interfaces must visually belong to the same game.

Required new UI elements:

- Crescent Break skill indicator.
- Skill cooldown feedback.
- New skill acquisition notification.
- Mechanical ferry repair interface.
- Lift mechanism interface.
- Waterworks puzzle interface.
- Historical investigation board.
- Offering selection interface.
- Counterweight interface.
- Mechanical gear board.
- Rootbound King boss health bar.
- First Seal completion notification.
- Chapter II completion overlay.

Use the same typography hierarchy, decorative motifs, borders, colors, and interaction conventions established by Chapter I.

Avoid unnecessary modern UI cards, excessive rounded corners, large gradients, and inconsistent icon styles.

Puzzle interfaces must remain readable at all supported screen sizes.

Do not allow dialogue text, puzzle instructions, or objective indicators to overlap or extend beyond their containers.

---

# 21. SAVE DATA AND PROGRESSION

Extend the existing save structure rather than creating an incompatible second system.

Save relevant Chapter II progression, including:

- Current chapter.
- Current map.
- Current checkpoint.
- Najwa's existing character progression.
- Equipment and inventory.
- Relic count.
- Permanent Crescent Break unlock.
- Daffa's sword repair state.
- Mandatory quest completion.
- Collected puzzle components.
- Solved puzzle states.
- NPC dialogue progression.
- Mandatory relic chest opened state.
- Pre-boss checkpoint state.
- Rootbound King completion.
- Royal Binding Device acquisition.
- First Seal completion.
- Chapter II completion.

Verify compatibility with existing Chapter I saves.

Create safe save migrations if necessary.

Do not erase player data.

## Checkpoints

Provide reliable checkpoints at appropriate progression milestones.

Required checkpoints:

1. Beginning of Chapter II.
2. After crossing the ferry.
3. After navigating Everwold.
4. After entering Arunika.
5. After learning Crescent Break.
6. Before entering Heartwood.
7. After major dungeon puzzle milestones.
8. Immediately before the Rootbound King.
9. After defeating the Rootbound King.
10. After breaking the First Seal.
11. After completing Chapter II.

The pre-boss checkpoint is particularly important.

The five-relic respawn guarantee must be verified thoroughly.

---

# 22. AUDIO DIRECTION

Maintain continuity with the existing sound design of Chapter I.

Use appropriate original or properly licensed assets.

Required musical and ambience moods:

- Peaceful morning at the campfire.
- Riverside adventure.
- Deep forest ambience.
- Melancholic abandoned village.
- Warm blacksmith and training atmosphere.
- Ancient Heartwood dungeon.
- Intense Rootbound King battle.
- Quiet post-boss atmosphere.
- Emotional Kingdom Overlook ending.

Create distinct sound effects for:

- Mechanical gears.
- Valve rotation.
- Water flow.
- Lift activation.
- Stone gates.
- Puzzle success.
- Puzzle failure.
- Crescent Break.
- Breaking hardened roots.
- Destroying the guardian's protective bindings.
- Breaking the First Seal.

Do not use copyrighted music without authorization.

Reuse existing audio systems and established recurring melodies where appropriate.

---

# 23. LEARN FROM CHAPTER I DEVELOPMENT

This requirement is extremely important.

Do not approach Chapter II as if Chapter I never happened.

Before implementing each system, review how its equivalent was developed and refined in Chapter I.

Specifically inspect:

- Character movement and sprite sizing.
- Object scale.
- Camera framing.
- Collision alignment.
- Enemy hitboxes.
- Attack timing.
- Interaction distances.
- Companion movement.
- Dialogue progression.
- Objective sequencing.
- Puzzle input behavior.
- Boss battle flow.
- Relic consumption.
- Death and respawn behavior.
- Save and reload behavior.
- UI text readability.
- Background composition.
- Map boundaries.
- Scene transitions.
- Visual asset consistency.
- Performance optimizations.

Do not reintroduce bugs or aesthetic problems that have already been corrected.

Use the final approved versions of existing systems.

Do not use outdated prototypes as references.

The first completed implementation of Chapter II should already reflect the quality lessons learned from Chapter I.

Do not wait for the user to identify obvious problems.

Inspect, test, critique, and fix them proactively.

---

# 24. QUALITY ASSURANCE AND PLAYTESTING

You must playtest the actual game.

Do not assume that written code is functional.

Use available browser, screenshot, runtime, and automated testing tools.

Perform a complete playthrough beginning with a completed Chapter I save.

## Integration tests

Verify:

- Chapter I still works.
- Existing Chapter I saves remain compatible.
- Chapter I completion still triggers correctly.
- The nighttime campfire free-roam state remains functional.
- Continue Journey appears at the correct time.
- Continue Journey transitions to the morning campsite.
- Inventory and progression carry forward.
- Chapter II does not require a separate project.
- The main menu and Continue functionality remain correct.

## Gameplay tests

Verify:

- Every mandatory objective.
- Every NPC interaction.
- Every map transition.
- Every combat encounter.
- All eight puzzles.
- Crescent Break training.
- Permanent skill persistence.
- Hardened root interactions.
- Daffa's repaired sword state.
- All boss phases.
- First Seal progression.
- The return to Arunika.
- Letter delivery.
- Kingdom Overlook.
- Chapter II completion.
- Final free-roam mode.

## Relic and checkpoint tests

Explicitly test:

- Entering the pre-boss area with zero relics.
- Entering with one relic.
- Entering with two relics.
- Entering with more than two relics.
- Opening the three-relic chest.
- Attempting to enter the boss without opening the chest.
- Dying after using all relics.
- Multiple consecutive deaths.
- Reloading the pre-boss checkpoint.
- Re-entering the boss after a death.
- Attempting to farm relics by reopening the chest or repeatedly activating the checkpoint.

Every valid boss attempt must begin with at least five usable relics.

## Puzzle tests

Verify:

- Every puzzle has at least one valid solution.
- Incorrect solutions do not cause softlocks.
- Reset buttons work.
- Puzzle interfaces are readable.
- Components cannot disappear permanently.
- Progress saves correctly.
- Correct completion triggers the corresponding objective.
- Puzzle solutions cannot be bypassed accidentally.

## Visual inspections

Capture and inspect actual rendered screenshots of:

1. Chapter I nighttime Continue Journey interaction.
2. Campfire Hill morning.
3. Everwold river crossing.
4. Everwold Forest.
5. Fatih's rescue.
6. Arunika Village.
7. Bayu's workshop.
8. Crescent Break training.
9. Heartwood entrance.
10. All major puzzle interfaces.
11. Pre-boss chest and checkpoint.
12. Rootbound King arena.
13. First Seal completion.
14. Kingdom Overlook.
15. Chapter II completion.

Critique every screenshot as a professional indie game art director.

Identify:

- Inconsistent sprite proportions.
- Oversized environmental objects.
- Repetitive backgrounds.
- Cheap visual effects.
- Generic UI.
- Blurry pixel art.
- Poor lighting.
- Unreadable typography.
- Misaligned collisions.
- Empty map sections.
- Visual clutter.
- Obvious placeholder graphics.
- Inconsistent visual identity.

Fix these issues proactively.

Do not merely report them.

## Performance tests

Check for:

- Browser console errors.
- Memory leaks.
- Excessive particle counts.
- Unnecessary asset loading.
- Poor performance in large maps.
- Camera jitter.
- Stuttering.
- Incorrect scaling.
- Broken mobile controls if mobile was supported in Chapter I.
- Long transition delays.
- Companion navigation failures.

Use efficient rendering and activate only necessary entities and environmental effects.

Large maps must remain performant.

---

# 25. PERSISTENT DEVELOPMENT MEMORY

Continue using the persistent project documentation established during Chapter I.

Maintain:

- AGENTS.md
- GAME_DESIGN.md
- PROGRESS.md
- SESSION_HANDOFF.md
- ASSET_MANIFEST.md
- CHANGELOG.md

If the existing project uses equivalent files, extend them instead of creating competing documentation systems.

Add a dedicated Chapter II specification to the existing design documentation.

Record:

- Canonical story.
- Approved NPC names.
- All seven maps.
- All mandatory objectives.
- All eight puzzle rules.
- Verified puzzle solutions.
- Skill specifications.
- Boss mechanics.
- Relic guarantee rules.
- Save data changes.
- Visual decisions.
- Asset paths.
- Testing results.
- Known bugs.
- Remaining development tasks.

Use meaningful progress statuses:

- [x] Implemented and verified.
- [~] Implemented but awaiting verification.
- [>] Currently in progress.
- [ ] Not started.
- [!] Blocked.

Do not mark a feature as complete simply because its code exists.

---

# 26. USAGE LIMIT AND SESSION RECOVERY

Chapter II may require multiple development sessions.

Assume that the current session can terminate unexpectedly because of usage limits, context limits, or execution constraints.

Save progress continuously.

Do not wait until the end of the session.

After every major implementation task:

- Save changed files.
- Update PROGRESS.md.
- Update SESSION_HANDOFF.md.
- Record generated assets.
- Record the latest successful tests.
- Record known unresolved problems.
- Record the exact next implementation task.

If Git is available, create meaningful checkpoints at stable milestones.

Never overwrite unrelated user modifications.

Never delete completed assets simply to regenerate them.

When approaching a limit:

1. Preserve the current working implementation.
2. Finish the current small task if possible.
3. Record incomplete work precisely.
4. Update persistent documentation.
5. Save the exact files and systems requiring continuation.
6. Record the next three actionable steps.

When a new session begins, read the persistent documentation and inspect the actual project state.

Do not restart Chapter II.

Do not regenerate completed maps.

Do not rebuild existing systems unnecessarily.

Do not repeat completed tasks.

Continue from the last verified checkpoint.

When the user says "continue", "lanjut", or "resume", immediately recover the project state and continue implementation.

Do not ask the user to provide the entire specification again.

---

# 27. IMPLEMENTATION ORDER

Follow this order unless the existing architecture requires a justified adjustment:

PHASE 1 — Existing game inspection

- Review the complete Chapter I implementation.
- Review previous revisions.
- Inspect persistent project documentation.
- Establish compatibility requirements.
- Record existing systems that will be reused.

PHASE 2 — Chapter integration

- Implement Continue Journey.
- Extend save data.
- Create the morning campsite variation.
- Verify Chapter I compatibility.

PHASE 3 — Outdoor maps

- Build Everwold Entrance.
- Build the ferry puzzle.
- Build Everwold Forest.
- Implement Fatih.
- Implement forest exploration.
- Implement the woodcutter navigation puzzle.
- Implement the logging lift.

PHASE 4 — Arunika

- Build the complete village.
- Create Nada, Fatih, Bayu, and Abiyan sprites.
- Implement mandatory dialogue.
- Implement water distribution.
- Implement the investigation puzzle.
- Implement Crescent Break training.
- Repair Daffa's sword.

PHASE 5 — Heartwood

- Build the extended dungeon.
- Implement Crescent Break obstacles.
- Implement the offering puzzle.
- Implement the counterweight puzzle.
- Implement the mechanical gear puzzle.
- Implement dungeon combat.

PHASE 6 — Boss preparation

- Create the pre-boss rest area.
- Implement the mandatory three-relic chest.
- Implement the minimum five-relic guarantee.
- Verify checkpoint and respawn behavior.

PHASE 7 — Rootbound King

- Implement the boss arena.
- Implement all three combat phases.
- Implement regenerative roots.
- Implement the protective bindings.
- Implement guardian liberation.
- Implement the Royal Binding Device.
- Implement the First Seal.

PHASE 8 — Ending

- Implement the return to Arunika.
- Implement the mandatory letter to Suri.
- Build Kingdom Overlook.
- Implement the final conversation.
- Implement Chapter II completion.
- Implement free-roam mode.

PHASE 9 — Final polish

- Playtest the entire chapter.
- Review actual screenshots.
- Improve visual assets.
- Fix gameplay bugs.
- Balance puzzles and combat.
- Verify saves.
- Verify relic guarantees.
- Verify Chapter I compatibility.
- Optimize performance.
- Update all documentation.

Do not stop after completing only the first map or the first few objectives.

Continue development across sessions until the full chapter is implemented and verified.

---

# 28. DEFINITION OF DONE

Chapter II is only considered complete when:

- It is integrated into the existing ZABUZA game.
- Chapter I remains fully functional.
- Continue Journey works from Chapter I's ending.
- All seven environments are implemented.
- All four new NPCs match the established art style.
- Every mandatory story sequence is playable.
- All eight puzzles are challenging, fair, and verified.
- Crescent Break is permanently unlockable.
- Daffa's sword is repaired during the story.
- No optional objectives or side quests exist.
- The mandatory chest grants three relics.
- Every boss attempt begins with at least five relics.
- Every boss respawn guarantees at least five relics.
- Relic farming exploits are prevented.
- The Rootbound King has three functional phases.
- The first seal can be broken.
- The return to Arunika works.
- The letter to Suri is delivered to Fatih.
- The Kingdom Overlook ending works.
- Chapter II completion is saved.
- Post-chapter free roam is functional.
- Existing controls and UI remain consistent.
- No critical bugs or progression softlocks remain.
- No obvious placeholder artwork remains.
- The project has been visually inspected and playtested.
- Persistent development documentation is accurate.

Do not claim that the chapter is complete unless these conditions have actually been verified.

---

# 29. FINAL CREATIVE DIRECTION

Chapter I established why Najwa and Daffa began their journey.

Chapter II must establish why they want to finish it together.

The player should become increasingly attached to Daffa through natural conversations, companionship, humor, and cooperation.

Najwa should grow stronger as both a swordswoman and a person.

Everwold must feel ancient and beautiful.

Arunika must make the player care about people beyond Teluknaga.

Heartwood must challenge the player's intelligence and combat ability.

The Rootbound King must test everything Najwa learned throughout the chapter.

The final view of the capital must inspire both wonder and uncomfortable questions.

Do not turn Chapter II into a collection of generic RPG tasks.

Do not sacrifice visual quality for speed.

Do not repeat the mistakes corrected throughout Chapter I.

Do not add unnecessary features outside this specification.

Create an ambitious, cohesive, atmospheric, polished continuation of the existing game.

The player must finish Chapter II believing that Najwa and Daffa can overcome anything together.

Inspect the existing project and begin implementation immediately.