# ZABUZA
## Chapter I · Beyond the Horizon

Play Najwa, a young woman from Teluknaga. A morning errand with Daffa takes them from the village to a sanctuary beneath the mountains.

### Play

Extract the release archive and open **Play ZABUZA.html** in a current Chromium, Firefox or Safari browser. The standalone game embeds the entire score and all artwork. Allow audio with a click or keypress. The game saves in the current browser profile. Keep the same HTML location when continuing a local-file save. Browser storage policies may differ for local files.

To run the editable game, open a terminal in this directory and run `python -m http.server 3000 --directory dist`. Open `http://localhost:3000`. This version can also be deployed on a static web host. It has no third-party runtime dependencies.

### Controls

| Input | Action |
| --- | --- |
| A/D or left/right arrows | Walk or run |
| Space | Jump |
| Shift | Grounded dash with a 2-second cooldown |
| J | Attack with a 0.35-second cooldown |
| E | Inspect, talk, advance text |
| Q | Drink a field tonic |
| I / R | Inventory / journal |
| Esc | Pause or return |
| Up/down and Enter | Navigate menus |

Touch controls appear on coarse-pointer devices. The interaction prompt and dialogue panel also respond to a tap. Choose Settings for English or Indonesian dialogue and menus, instant text, reduced motion and independent audio levels. Select a slot at the title screen to start or continue one of three separate journeys. An existing save is available in slot 1.

### Development and recovery

Read AGENTS.md and SESSION_HANDOFF.md before continuing development. GAME_DESIGN.md preserves the full creative brief and includes spoilers. PROGRESS.md records verified milestones and pending checks. ASSET_MANIFEST.md and LICENSES.md document art, score and type. See tests/chapter.py for the uninterrupted browser playthrough and qa/ for the captured scenes.

Regenerate the downloadable archive with `python tools/package_game.py`. The HTML file in the release is a generated export. Edit the JavaScript, HTML and CSS inside dist/ and rebuild it to make changes.

The upper-right objective tracks your next action. Click the bottom-center Inventory tab or press I to manage the satchel. Interaction prompts follow objects. In the Guardian encounter use Shift or tap the dodge cue to evade the sweep. When Daffa’s sword breaks, click or tap the ten blinking body targets in order to break the exposed core. Click the completion title or press Enter to return to the menu.
