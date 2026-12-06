# ZABUZA

**Chapter I · Beyond the Horizon** is a side-scrolling, story-driven browser game set in Elaris. Play as Najwa and travel with Daffa from Teluknaga to an ancient sanctuary. Explore, speak with villagers, collect useful items, solve sanctuary puzzles and face the Hollow Guardian.

## Play

The game runs in a modern desktop or mobile browser. It includes English and Indonesian text, three local save slots, keyboard and touch controls, original pixel-art scenes, animated characters, music and sound effects. Saves stay in the browser on the same website address.

The playable site is built directly from [dist](dist). No package installation or bundler is needed. For local play, run:

```sh
python -m http.server 3000 --directory dist
```

Then open http://localhost:3000. Audio starts after a click or keypress.

## Controls

| Key | Action |
| --- | --- |
| A / D or ← / → | Move |
| Space | Jump |
| Shift | Dodge or dash while grounded |
| J | Light attack |
| E | Interact or advance dialogue |
| Q | Drink a field tonic |
| I | Inventory |
| R | Quest journal |
| Esc | Pause |
| ↑ / ↓ and Enter | Navigate menus |

The on-screen controls appear on touch devices. Change language, audio levels, dialogue speed and motion settings in the menu.

## Deploy to GitHub Pages

1. Create an empty GitHub repository, for example `zabuza`.
2. Push this project to its `main` branch using the commands below. Replace the URL with your repository URL.

```sh
git remote add github https://github.com/YOUR_USERNAME/zabuza.git
git push -u github main
```

3. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
4. Open **Actions** and wait for **Deploy ZABUZA to GitHub Pages** to finish. The game will be at `https://YOUR_USERNAME.github.io/zabuza/`.

The workflow publishes only `dist`. All game paths are relative to the site directory, so a Pages project URL works without a repository-specific base path. The generated [offline archive](dist/downloads/ZABUZA-Chapter-I.zip) is also available from the game's Credits screen. If the repository uses a branch name other than `main`, update the branch in [.github/workflows/pages.yml](.github/workflows/pages.yml).

Do not commit access tokens or private keys. GitHub Actions uses the repository's built-in `GITHUB_TOKEN` for Pages deployment. Before connecting a personal repository, review `git status` and `git ls-files` for anything you do not want to publish.

## Project files

- `dist/` contains the complete deployable game and assets.
- `tests/` contains browser and game-mechanics checks.
- `GAME_DESIGN.md` preserves the chapter design and story.
- `ASSET_MANIFEST.md` and `LICENSES.md` describe the assets and licenses.

To regenerate the downloadable offline archive after game changes, run `python tools/package_game.py`.
