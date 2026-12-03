// feedback.js — the exact wording of every message the forge shows.
export function stepScored(points, fromCh, toCh, before, after) {
  return `+${points} · ${fromCh}→${toCh} — ${before.toUpperCase()} becomes ${after.toUpperCase()}`;
}
export function notAWord(word) {
  return `${word.toUpperCase()} — not a word here (−3s)`;
}
export function notOneLetter() {
  return 'change exactly ONE letter (−3s)';
}
export function puzzleDone(kind, bonus) {
  if (kind === 'FORGED') return `FORGED! under par — bonus +${bonus}`;
  if (kind === 'CLEAN') return `CLEAN — right on par — bonus +${bonus}`;
  return `TARGET REACHED — bonus +${bonus}`;
}
export function echoUsed() {
  return 'ECHO STEP — last word melted back down';
}
export function echoSpent() {
  return 'ECHO already spent this puzzle';
}
export function pickTileFirst() {
  return 'click a letter tile, then type its replacement';
}
