# The Glasshouse

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/terrencemjones/the-glasshouse/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/terrencemjones/the-glasshouse/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**A study in small wonders.** An original, offline botanical spot-the-difference game: warm glass, trailing leaves, citrus, and quiet discoveries. All artwork is hand-authored SVG; all sound is synthesized locally.

## Play

With Node 22, run `npm run serve`, then open `localhost:4173`. No installation or network connection is needed. ES modules require a local web server rather than opening the HTML file directly.

Find eight differences in each of three chapters. Click either picture; found objects are circled in both. Finish a chapter to reveal the next, then find all 24 secrets to complete the collection.

- **H / Hint:** three hints per chapter; a temporary glow points to an unfound secret.
- **R / Restart:** resets the current chapter, its score, misses, and hints to the chapter checkpoint. Total time keeps running.
- **Keyboard pictures:** Tab to a picture, move with arrows (Shift for larger steps), then Enter or Space to check.
- **Sound:** toggle the locally synthesized chimes with the Sound button.
- **Scoring:** 100 per find, plus 15 per consecutive find up to 105 extra. Misses cost 20; hints cost 35 and reset the streak. Score never falls below zero.
- **Time bonus:** up to 180 points per chapter, minus one per active second spent in that attempt. Chapter dialogs pause the clock.

Designed to fit a 1280 × 800 desktop viewport, including the complete pictures, header, and controls. Reduced-motion preferences are respected. Small screens retain side-by-side pictures.

## Differences — spoilers

| Object | 1 · Morning light | 2 · Quiet discoveries | 3 · A botanist’s eye |
| --- | --- | --- | --- |
| Sun medallion | Moon face | Eight rays instead of twelve | Pale-green center |
| Hanging basket, left | Rose-colored basket | Extra rim | Reversed weave |
| Citrus tree | Orange missing at left center | Extra leaf on that orange | Golden-yellow orange |
| Butterfly | Blue wings | Extra wing spot | Cream wing spots |
| Watering can | Missing spout rose | Small diamond emblem | Pale-green band |
| Small foreground pot | Stripe replaces diamond | Nested diamond | Cream diamond |
| Front-center tile | Flower replaces diamond | Square replaces diamond | Sage inset |
| Plant label | Leaf replaces star | Additional star | Dashed border |

## Repository and verification

`game/index.html` contains the responsive shell and styling. `game/src/scene.js` authors the illustration and all difference definitions. `game/src/game.js` manages input, timing, hints, scoring, transitions, and replay. `game/src/audio.js` synthesizes short chimes.

Run `npm run verify` to check the three eight-difference sets, artwork anchors, changed artwork, hit-region separation and bounds, spout hit coverage, and absence of HTTP(S) strings throughout `game/`. Run `node --check` on each JavaScript module for syntax validation.

`npm run build` runs the Node 22 TypeScript packaging entry. The competition packager must first supply `vendor/makefun-game.ts`, exporting `buildDossier` and `DossierError`. The entry passes `{ rootDir, text, caps }` to the builder; the vendor integration requires validation once that file is supplied.

The build copies `game/` and `screenshots/` beside `dossier.json` into `MAKEFUN_OUTPUT_DIR` (default `/output`). Limits: 163840 text bytes; four screenshots, 262144 screenshot bytes; 993 game files, 50331648 game bytes; 1000 path bytes. `DossierError` messages are printed and the process exits with status 1.

`screenshots/` is reserved for actual browser captures; no fabricated screenshots are included. No third-party assets, fonts, libraries, or source files are used. The three badges above are the only external links.
