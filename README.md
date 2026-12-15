# bangtickboom.com

The Bang Tick Boom studio website: plain HTML and CSS, no build step.

## Layout
- `index.html`: home page with the games list
- `css/site.css`: the one stylesheet for every page (brand colors are at the top)
- `<game>/index.html`: one page per game (e.g. `calcolo/`)
- `<game>/privacy/index.html`: that game's privacy policy (the stores link here)
- `support/index.html`: contact and FAQ
- `images/`: logo plus a folder per game

## Adding a game
1. Copy `calcolo/` to a new folder and edit its text, images and privacy policy.
2. On the home page, copy the Calcolo card in `index.html` and point it at the new folder.
3. Add the game's privacy link to the footer if you want it there.

## Preview locally
    python3 -m http.server 8000
then open http://localhost:8000
