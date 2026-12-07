# Orbit Relay

A neon logic game with **1,024 levels**. Clear the mint stars on a 5 × 5 grid. Every tap flips the selected node and its horizontal and vertical neighbors.

## Play offline

Open [index.html](index.html) on GitHub, choose **Download raw file**, then open the saved file in a browser. Everything runs in that one file.

**First move** — On level 1, tap the center star. On level 2, try the center and the top-left corner.

- Use Tab and Enter or Space to play with a keyboard.
- **Hint** outlines one move toward a solution. **Undo** takes back a tap.
- Enter a level number to jump ahead. Try 1024 for the busiest starting pattern of switches.
- Par counts the switches used to generate a level. A shorter solution may exist.

## How the puzzles work

Each level starts from a cleared board. The center switch always flips, and the ten bits of the level number minus one choose ten other switches. Flipping a switch twice cancels its effect. The order of flips makes no difference, so every generated puzzle has a solution.

## Run the checks

Run `node test.cjs` with Node.js from the project directory. The test uses a small stand-in for the browser DOM to exercise all 1,024 levels, check uniqueness, solve via hints, and check undo, reset and wraparound.
