# The Last Light of Gull Rock — Make the best point and click game

[![Make the best point and click game bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/idhrafi70-lang/point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/idhrafi70-lang/point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point-and-click adventure for the [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
bounty "Make the best point and click game". Mira, the young keeper of Gull Rock
lighthouse, must relight the great lamp before the ship *Meridian* reaches the rocks
in the storm.

## How to play

Serve `game/` with any static server (or `node serve.ts`) and open it in desktop
Chrome. Click a glowing ring to walk there and use it; click an item in your pack,
then click something to use it on. Talk to everyone — they remember what you did.

- **The puzzle:** lamp oil and a flint striker hide in the cottage; the brass key to
  the lamp room is under the old gull's post, and the gull takes his fee in fish —
  catch one in the rock pool. Oil the lamp, strike the flint, and the light is back.
- **Three painted scenes:** the storm cliff, the keeper's cottage, and the lamp room.
- **An NPC who remembers:** Captain Beak the gull talks differently before the fish,
  after it, and once the lamp burns again.
- **Feel:** Mira walks to everything she uses, the cursor names what answers back,
  dialogue advances on click, and the whole game is synth sound (Web Audio, no files)
  with a mute key (`M`).

## Layout

- `game/index.html` — the page; `game/src/main.js` boots the loop and the puzzle
  rules; `game/src/config.js` holds the scenes, hotspots and palette;
  `game/src/story.js` holds every line of dialogue; `game/src/state.js` holds the
  game state; `game/src/walk.js` moves Mira; `game/src/input.js` reads the mouse;
  `game/src/dialogue.js` places the dialogue box; `game/src/scenes.js` paints the
  three backgrounds; `game/src/render.js` paints one frame and the interface;
  `game/src/audio.js` synthesises the sounds; `game/src/shots.js` stages the
  screenshots. No network, no build step, no library — every file is plain static.
- `main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with `vendor/makefun-game.ts`.
- `screenshots/` — four JPEGs of the game itself, taken with Playwright
  (`shots/shoot.mjs`, kept outside this repository).

## Screenshots

1. The cliff at dusk — Mira, the gull, the lamp oil and flint in her pack.
2. The cottage — the cupboard open, the oil found.
3. The lamp room — the lamp oiled, one spark away.
4. The light is lit — the Meridian turns away from the rocks.
