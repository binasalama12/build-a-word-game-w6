// puzzles.js — forest & animal START->TARGET pairs for Chainletter Forge,
// plus the BFS used both to prove each pair (in authoring) and to show par.
import { WORDS4 } from './words.js';
import { WORDS5 } from './words5.js';
import { shuffled } from './random.js';

export const SET4 = new Set(WORDS4);
export const SET5 = new Set(WORDS5);
export function setForLength(len) { return len === 5 ? SET5 : SET4; }

// Every pair below was verified by BFS over this dictionary (distances 3-4).
export const PAIRS = [
  { start: 'bear', target: 'leaf' },
  { start: 'wolf', target: 'wood' },
  { start: 'deer', target: 'nest' },
  { start: 'crow', target: 'frog' },
  { start: 'mole', target: 'worm' },
  { start: 'fish', target: 'moss' },
  { start: 'bark', target: 'cave' },
  { start: 'duck', target: 'lake' },
  { start: 'horse', target: 'moose' },
  { start: 'crane', target: 'grove' },
  { start: 'goose', target: 'horse' },
  { start: 'creek', target: 'sheep' },
];

function neighbours(word, set) {
  const out = [];
  for (let i = 0; i < word.length; i++) {
    for (let c = 97; c <= 122; c++) {
      const ch = String.fromCharCode(c);
      if (ch === word[i]) continue;
      const next = word.slice(0, i) + ch + word.slice(i + 1);
      if (set.has(next)) out.push(next);
    }
  }
  return out;
}

// Shortest one-letter path from start to target, or null when unreachable.
export function bfsPath(start, target) {
  const set = setForLength(start.length);
  if (!set.has(start) || !set.has(target)) return null;
  const prev = new Map([[start, null]]);
  const queue = [start];
  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur === target) break;
    for (const n of neighbours(cur, set)) {
      if (!prev.has(n)) { prev.set(n, cur); queue.push(n); }
    }
  }
  if (!prev.has(target)) return null;
  const path = [];
  for (let c = target; c !== null; c = prev.get(c)) path.unshift(c);
  return path;
}

// A valid walk of exactly `steps` forged words away from start (staging aid).
export function bfsWalk(start, steps) {
  const set = setForLength(start.length);
  let frontier = [[start]];
  for (let d = 0; d < steps; d++) {
    const next = [];
    for (const path of frontier) {
      for (const n of neighbours(path[path.length - 1], set)) {
        if (!path.includes(n)) next.push([...path, n]);
      }
    }
    if (next.length === 0) break;
    frontier = next.slice(0, 400);
  }
  return frontier[0];
}

// Round order: 4-letter puzzles first, then the 5-letter clearings.
export function puzzleOrder(rng) {
  const four = shuffled(PAIRS.filter((p) => p.start.length === 4), rng);
  const five = shuffled(PAIRS.filter((p) => p.start.length === 5), rng);
  return [...four, ...five];
}
