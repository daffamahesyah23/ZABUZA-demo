# ZABUZA
Build the English, strictly side-on first chapter of ZABUZA. Read GAME_DESIGN.md for the entire canonical brief and RECOVERY.md for the required checkpoint workflow.
Najwa alone is playable. Daffa is her autonomous companion. The user identified the male reference as Daffa: tousled short chestnut hair, brown jacket, cream top, charcoal trousers. Najwa has long wavy brown hair, cream blouse, diagonal dark strap, charcoal skirt, brown shoes. Preserve the visual proportions in the supplied sprites. The reference images appeared inline in chat. Only the two text briefs arrived in the mounted attachments.
Use a 640 by 360 Canvas 2D renderer, authored ES modules and local assets. Keep environmental art in dist/assets/backgrounds, character drawing in actors.js and story definitions separate from the controller. The title is an illustrated full-screen composition. Restrained gold, ivory, charcoal and green unify the UI. Use local licensed type. Keep the ending and Daffa's role faithful to GAME_DESIGN.md.
On resume read this file, GAME_DESIGN.md, PROGRESS.md, SESSION_HANDOFF.md, ASSET_MANIFEST.md and recent CHANGELOG.md entries. Inspect Git status and history and run existing tests before editing. Track verified and pending work separately. Preserve working assets and unrelated edits. Never publish a debug control or reveal later chapters during gameplay.

Chapter II continues the completed campsite through the same Game instance and save slots. Read CHAPTER_II.md and the Chapter II section in GAME_DESIGN.md before changing Everwold. Forest modules extend the shared character controller, render loop, dialogue UI and inventory. Check both chapters, including retry and saved free roam, before a release.

## Shared agent context
This repository is developed with both Codex and Claude Code. Claude Code loads CLAUDE.md automatically. Codex, read CLAUDE.md after this file on every resume. CLAUDE.md holds the durable project understanding: canon, revision precedence, architecture, conventions, commands, hazards and the latest audit findings. Status stays in PROGRESS.md and SESSION_HANDOFF.md, whose newest sections are at the bottom. Whichever agent works next appends to the same files. Earlier sections stay as the record of previous sessions.

## Chapter II major revision (2026-12-07)
The user's latest Chapter II brief is stored verbatim in CHAPTER_II_REVISION.md. It overrides CHAPTER_II.md and GAME_DESIGN.md where they conflict. Read it before touching Chapter II, and keep its Part A status table current.
