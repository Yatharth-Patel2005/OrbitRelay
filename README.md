# Orbit Relay & Mosslight

[Open Night Arcade](https://yatharth-patel2005.github.io/Mosslight/arcade/) · Choose a game or play the optional soundtrack. [Standalone Mosslight source](https://github.com/Yatharth-Patel2005/Mosslight).

## Play in your browser

**[Play Mosslight ↗](https://yatharth-patel2005.github.io/OrbitRelay/mosslight/)** · Sail between islands, follow clues from three villagers and recover the wind sail. Start with Mira at Willow Quay.

**[Play Orbit Relay ↗](https://yatharth-patel2005.github.io/OrbitRelay/)** · Clear a 5 × 5 board in as few moves as possible. Try the daily puzzle or choose from 1,024 levels.

[![Orbit Relay puzzle board](https://github.com/user-attachments/assets/a969dfd1-ccfe-4daa-a360-908cb3dfe4c7)](https://yatharth-patel2005.github.io/OrbitRelay/)

### Mosslight controls

Move with WASD or the arrow keys, or hold a destination on the screen. Press **E** to talk and open chests. Press **M** to see the map. Your lanterns and treasure progress are saved in this browser.

[Explore the island game source](mosslight/index.html)

## Orbit Relay

A neon logic game with **1,024 levels**. Clear the mint stars on a 5 × 5 grid. Every tap flips the selected node and its horizontal and vertical neighbors.

### Play Orbit Relay offline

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

## Local checks

Run `node test.cjs` from the repository root to run the puzzle checks.
