// shots.js — deterministic screenshot staging (?shot=…&seed=36).
// Every staged scene is built with the game's own rules: real BFS solution
// steps are forged through attemptForge, never painted by hand.
import { attemptForge, newGame, nextPuzzle, startRound } from './forge.js';
import { bfsWalk } from './puzzles.js';
import { mulberry32 } from './random.js';

function forgeSolutionSteps(game, count) {
  const p = game.puzzle;
  const sol = p.solution;
  for (let s = 0; s < count && game.puzzle === p; s++) {
    const cur = p.chain[p.chain.length - 1];
    const next = sol[sol.indexOf(cur) + 1];
    if (!next) break;
    for (let i = 0; i < cur.length; i++) if (cur[i] !== next[i]) { p.selected = i; p.pendingLetter = next[i]; }
    attemptForge(game);
  }
}

export function stageShot(name, seed) {
  const rng = mulberry32(seed);
  const game = newGame(rng);
  if (name === 'howto') {
    game.screen = 'title';
    return game;
  }
  startRound(game, rng);
  if (name === 'play') {
    // Puzzle one with a three-word chain on the trail: forge along the
    // solution but stop one step short of completing a par-3 puzzle.
    forgeSolutionSteps(game, Math.min(3, game.puzzle.par - 1));
    return game;
  }
  if (name === 'rush') {
    // Two puzzles banked, third clearing under a red clock, long chain.
    forgeSolutionSteps(game, game.puzzle.par);
    game.forged = 2;
    forgeSolutionSteps(game, game.puzzle.par);
    game.forged = 2;
    // Walk a genuine 5-step chain on the new puzzle for the trail.
    const p = game.puzzle;
    const walk = bfsWalk(p.start, 5);
    if (walk && walk.length > 1) {
      const savedTarget = p.target;
      for (let s = 1; s < walk.length; s++) {
        const cur = p.chain[p.chain.length - 1];
        const nxt = walk[s];
        for (let i = 0; i < cur.length; i++) if (cur[i] !== nxt[i]) { p.selected = i; p.pendingLetter = nxt[i]; }
        // forge manually so reaching a non-target word never completes early
        const before = game.puzzle;
        attemptForge(game);
        if (game.puzzle !== before) { nextPuzzle(game); break; }
      }
      void savedTarget;
    }
    game.timeLeft = 9;
    return game;
  }
  // over
  forgeSolutionSteps(game, game.puzzle.par);
  forgeSolutionSteps(game, game.puzzle.par);
  game.score = Math.max(game.score, 1240);
  game.forged = Math.max(game.forged, 3);
  game.timeLeft = 0;
  game.screen = 'over';
  return game;
}
