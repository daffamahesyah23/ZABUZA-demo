## 18. PERSISTENT DEVELOPMENT MEMORY AND SESSION RECOVERY

This project will likely require multiple development sessions due to usage limits, context limits, and execution constraints.

You MUST implement a persistent development tracking and recovery system from the beginning.

Never rely exclusively on conversation history or temporary context.

### 18.1 Persistent Project Files

Create and continuously maintain the following files in the project repository:

**AGENTS.md**

Contains permanent project instructions:

- Project identity and objectives.
- Canonical character references.
- Established art direction.
- Technical architecture.
- Coding conventions.
- Non-negotiable design requirements.
- Session recovery instructions.
- Quality standards.

**GAME_DESIGN.md**

Contains the complete game design specification:

- World lore.
- Character descriptions.
- Chapter I storyline.
- Dialogue scripts.
- Gameplay mechanics.
- Level design.
- UI requirements.
- Cinematic direction.

Preserve the established creative vision across sessions.

**PROGRESS.md**

Contains the current development status:

- Overall implementation progress.
- Completed features.
- Partially completed features.
- Unstarted features.
- Current development phase.
- Current task.
- Known bugs.
- Missing assets.
- Testing results.
- Remaining tasks.
- Exact next action.

Use the following status markers:

- [x] Completed and verified.
- [~] Implemented but not fully verified.
- [>] Currently in progress.
- [ ] Not started.
- [!] Blocked or requires correction.

**SESSION_HANDOFF.md**

Contains everything required for another Codex session to resume work immediately:

- Last completed task.
- Current unfinished task.
- Exact files being modified.
- Relevant functions and code locations.
- Current implementation state.
- Recent technical decisions.
- Known issues.
- Commands required to run the game.
- Tests already performed.
- Tests still required.
- Next three actionable development steps.

**ASSET_MANIFEST.md**

Track every game asset, including:

- Asset name and file path.
- Character sprites.
- Animation frames.
- Environment layers.
- Backgrounds.
- UI elements.
- Fonts.
- Audio.
- Visual effects.
- Asset generation method.
- License information.
- Completion status.
- Known visual quality issues.

Do not regenerate completed assets unnecessarily.

**CHANGELOG.md**

Record significant implementation changes, bug fixes, visual improvements, and architectural decisions chronologically.

### 18.2 Continuous Checkpointing

Update development documentation continuously, not only when the session is about to end.

Create a persistent checkpoint:

- After completing every major feature.
- After implementing each story scene.
- After generating or modifying important assets.
- After fixing significant bugs.
- After running major tests.
- Before beginning a complex implementation.
- Before making major architectural changes.

Keep the project in a recoverable state.

If Git is available, create meaningful local commits at stable development milestones.

Example commit messages:

- feat: implement Najwa movement controller
- feat: build Teluknaga village environment
- feat: implement Daffa companion AI
- art: refine meadow parallax background
- fix: resolve sanctuary collision issues
- checkpoint: complete Chapter I Scene 03

Never overwrite unrelated user changes.

Never delete existing work merely to simplify implementation.

### 18.3 Session Recovery Protocol

Whenever a new session begins, or when instructed to continue:

1. Read AGENTS.md.
2. Read GAME_DESIGN.md.
3. Read PROGRESS.md.
4. Read SESSION_HANDOFF.md.
5. Read ASSET_MANIFEST.md.
6. Review recent changes in CHANGELOG.md.
7. Inspect the actual project files.
8. Inspect Git status and recent commits, if available.
9. Verify that documented progress matches the real implementation.
10. Run the existing game and relevant tests.
11. Identify the exact unfinished task.
12. Resume development from that point.

Do not restart the project.

Do not rebuild existing systems without a justified technical reason.

Do not repeat completed tasks.

Do not recreate assets that already exist and meet the quality requirements.

Do not reset the established visual direction.

Do not change the story, character designs, or game architecture unnecessarily.

If documentation conflicts with the actual source code, inspect the implementation, resolve the discrepancy, and update the documentation accordingly.

### 18.4 Context and Usage Limit Handling

If the available context or execution budget becomes limited:

- Prioritize preserving working progress.
- Finish the current small implementation unit when possible.
- Save all modified files.
- Update PROGRESS.md.
- Update SESSION_HANDOFF.md with precise continuation instructions.
- Document unfinished code and outstanding issues.
- Record the exact next task.
- Preserve existing generated assets.
- Create a Git checkpoint if appropriate.

Do not wait until the final response to save progress.

An unexpected session interruption must not cause substantial development progress to be lost.

### 18.5 Completion Verification

Never mark a feature as completed simply because code has been written.

A completed feature must be:

- Implemented.
- Integrated into the game.
- Tested where possible.
- Visually inspected where relevant.
- Free of known critical errors.
- Recorded in the development tracker.

Do not fabricate progress percentages or testing results.

Calculate progress from actual tracked tasks.

### 18.6 Autonomous Continuation

When the user says "continue", "lanjut", or "resume development", treat it as an instruction to recover the existing project state and continue implementation.

Do not ask the user to repeat the game requirements if they are already documented.

Do not provide another development plan instead of implementing the next task.

Read the persistent project documentation, verify the current state, and continue working immediately.

Continue until Chapter I is fully implemented, polished, and verified, across as many development sessions as necessary.

The conversation is temporary.

The project repository is the permanent source of truth.