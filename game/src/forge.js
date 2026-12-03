// forge.js — game state and the One-Letter Forge rules, including the
// w6 twist: ECHO STEP, one UNDO of the last forged step per puzzle.
import { COMPLETE_BONUS, ROUND_SECONDS, WRONG_PENALTY_SECONDS } from './config.js';
import { bfsPath, puzzleOrder, setForLength } from './puzzles.js';
import { letterValue } from './words.js';
import * as say from './feedback.js';

export function newGame(rng) {
  const order = puzzleOrder(rng);
  const game = {
    screen: 'title', // title | play | over
    score: 0,
    forged: 0,
    timeLeft: ROUND_SECONDS,
    paused: false,
    order,
    puzzleIndex: -1,
    puzzle: null,
    bestChain: [],
    message: '',
    messageKind: 'info',
  };
  return game;
}

export function startRound(game, rng) {
  game.score = 0;
  game.forged = 0;
  game.timeLeft = ROUND_SECONDS;
  game.bestChain = [];
  game.order = puzzleOrder(rng);
  game.puzzleIndex = -1;
  game.screen = 'play';
  nextPuzzle(game);
}

export function nextPuzzle(game) {
  game.puzzleIndex = (game.puzzleIndex + 1) % game.order.length;
  const pair = game.order[game.puzzleIndex];
  const solution = bfsPath(pair.start, pair.target);
  game.puzzle = {
    start: pair.start,
    target: pair.target,
    par: solution ? solution.length - 1 : 0,
    solution,
    chain: [pair.start],
    stepPoints: [],
    selected: 0,
    pendingLetter: null,
    echoAvailable: true,
  };
  game.message = `${pair.start.toUpperCase()} → ${pair.target.toUpperCase()} — forge one letter at a time`;
  game.messageKind = 'info';
}

export function currentWord(game) {
  const p = game.puzzle;
  return p.chain[p.chain.length - 1];
}

export function diffCount(a, b) {
  let n = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++;
  return n;
}

// Attempt the pending edit: selected tile replaced by pendingLetter.
export function attemptForge(game) {
  const p = game.puzzle;
  if (!p || p.pendingLetter === null) { game.message = say.pickTileFirst(); game.messageKind = 'bad'; return false; }
  const before = currentWord(game);
  const i = p.selected;
  const candidate = before.slice(0, i) + p.pendingLetter + before.slice(i + 1);
  p.pendingLetter = null;
  if (candidate === before || diffCount(before, candidate) !== 1) {
    return penalise(game, say.notOneLetter());
  }
  if (!setForLength(candidate.length).has(candidate)) {
    return penalise(game, say.notAWord(candidate));
  }
  const stepIndex = p.chain.length - 1;
  const points = letterValue(candidate[i].toUpperCase()) * (4 + stepIndex);
  p.chain.push(candidate);
  p.stepPoints.push(points);
  game.score += points;
  game.message = say.stepScored(points, before[i].toUpperCase(), candidate[i].toUpperCase(), before, candidate);
  game.messageKind = 'good';
  if (candidate === p.target) completePuzzle(game);
  return true;
}

function penalise(game, message) {
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_PENALTY_SECONDS);
  game.message = message;
  game.messageKind = 'bad';
  return false;
}

function completePuzzle(game) {
  const p = game.puzzle;
  const steps = p.chain.length - 1;
  const bonus = COMPLETE_BONUS + Math.ceil(game.timeLeft) * 5;
  game.score += bonus;
  let kind = 'DONE';
  if (steps < p.par) kind = 'FORGED';
  else if (steps === p.par) kind = 'CLEAN';
  if (kind === 'FORGED') game.forged += 1;
  if (p.chain.length > game.bestChain.length) game.bestChain = p.chain.slice();
  game.message = say.puzzleDone(kind, bonus);
  game.messageKind = 'good';
  nextPuzzle(game);
  game.message = say.puzzleDone(kind, bonus) + ' · next clearing…';
}

// ECHO STEP (w6 twist): melt the last forged word back, once per puzzle.
// The points that step earned are handed back to the fire.
export function echoStep(game) {
  const p = game.puzzle;
  if (!p) return false;
  if (!p.echoAvailable) { game.message = say.echoSpent(); game.messageKind = 'bad'; return false; }
  if (p.chain.length <= 1) { game.message = 'nothing to echo yet'; game.messageKind = 'bad'; return false; }
  p.chain.pop();
  game.score -= p.stepPoints.pop() || 0;
  p.echoAvailable = false;
  p.pendingLetter = null;
  game.message = say.echoUsed();
  game.messageKind = 'good';
  return true;
}

export function tick(game, dt) {
  if (game.screen !== 'play' || game.paused) return;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = 'over';
    if (game.puzzle && game.puzzle.chain.length > game.bestChain.length) {
      game.bestChain = game.puzzle.chain.slice();
    }
  }
}
