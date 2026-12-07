# pixelcore scene sources

Arunika Residential Area (`arunika-homes`, 1700 × 360) and Arunika Waterworks (`arunika-water`, 1300 × 360)
were built with the pixelcore skill's WebGL2 engine. Each folder holds the scene (`main.js`), the plan its palette
and light come from (`plan.json`, made from `brief.json` by `refkit.mjs plan`) and the decisions page.

The engine itself is not vendored. To rebuild a plate:

    S=~/.claude/skills/pixelcore
    node $S/scripts/new-project.mjs work --kind still --size 480x360   # copies the engine into work/engine
    cp tools/pixelcore/arunika-homes/{main.js,plan.json} work/
    tools/pixelcore/stitch.sh $PWD/work 8811 1700 $PWD/arunikaHomes.png

Software WebGL cannot light the whole strip in one frame, so `stitch.sh` captures 480 × 360 tiles across it
(every layer has parallax 1, so the tiles agree px for px in their overlaps) and joins them. The PNG is then saved
losslessly as `dist/assets/backgrounds/ch2/<map>.webp` and drawn 1:1 by `scenery.js`.
