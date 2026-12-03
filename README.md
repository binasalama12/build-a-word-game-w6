[![make.fun entry](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live rank](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w6/rank.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Live reward](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/binasalama12/build-a-word-game-w6/reward.svg)](https://make.fun/bounties/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Chainletter Forge

A One-Letter Forge word game set in a moss-and-brass forest forge. Morph the START
word into the TARGET word one letter at a time — every step must be a real word from
the game's own curated dictionary (1,009 four-letter and 460 five-letter words), and
all twelve forest-and-animal puzzles (BEAR→LEAF, WOLF→WOOD, HORSE→MOOSE, CREEK→SHEEP…)
are BFS-verified against that dictionary with par 3–4.

**Twist — ECHO STEP:** once per puzzle you may press the brass UNDO button to melt
your last forged word back and take another path; its points return to the fire.

## How to play

- 75 seconds per round. Click a letter tile, type its replacement (or click the A–Z
  strip), then ENTER or FORGE to strike the step.
- Step score = new letter value (A=1 … Z=26) × (4 + step number). Finishing a puzzle
  banks +100 plus 5 per second left; finishing under par earns a FORGED star.
- A word not in the list, or changing more than one letter, costs −3 seconds and the
  feedback box tells you why. BACKSPACE cancels an edit, SHIFT+P pauses.

## Run it

Serve `game/` with any static server — `node serve.ts` works — and open
`index.html` in desktop Chrome. No build step, no network. Hand the entry in with
`MAKEFUN_OUTPUT_DIR=out node main.ts`.
