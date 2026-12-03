// render.js — all drawing for Chainletter Forge: moss-green clearings,
// brass letter tiles, the chain trail on the left, forge panel on the right.
import { COLORS as C, HEIGHT, ROUND_SECONDS, SUBTITLE, TITLE, WIDTH } from './config.js';
import { letterValue } from './words.js';
import { currentWord } from './forge.js';

// Hit targets filled in while drawing, read by input.js.
export const UI = { forgeBtn: null, undoBtn: null, tiles: [], az: [] };

function rect(ctx, x, y, w, h, fill, edge) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); }
}
function text(ctx, str, x, y, size, color, align = 'left', bold = false, font = 'Georgia') {
  ctx.fillStyle = color;
  ctx.font = `${bold ? 'bold ' : ''}${size}px ${font}, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
function background(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  g.addColorStop(0, C.bgMoss);
  g.addColorStop(1, C.bgDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  // vine frame with brass rivets
  ctx.strokeStyle = C.panelEdge; ctx.lineWidth = 6; ctx.strokeRect(10, 10, WIDTH - 20, HEIGHT - 20);
  ctx.strokeStyle = C.brassDim; ctx.lineWidth = 2; ctx.strokeRect(20, 20, WIDTH - 40, HEIGHT - 40);
  ctx.fillStyle = C.brass;
  for (const [x, y] of [[28, 28], [WIDTH - 28, 28], [28, HEIGHT - 28], [WIDTH - 28, HEIGHT - 28]]) {
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  }
  // soft leaf specks
  ctx.fillStyle = 'rgba(143,188,114,0.13)';
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % WIDTH, y = (i * 97) % HEIGHT;
    ctx.beginPath(); ctx.ellipse(x, y, 16, 6, i, 0, Math.PI * 2); ctx.fill();
  }
}

// One letter tile; value pip in the corner, changed letters glow brass.
export function drawTile(ctx, x, y, size, ch, opts = {}) {
  const hot = opts.changed;
  rect(ctx, x, y, size, size, hot ? C.tileFaceHot : C.tileFace, hot ? C.brassBright : C.brassDim);
  if (opts.selected) { ctx.strokeStyle = C.cream; ctx.lineWidth = 3; ctx.strokeRect(x - 3, y - 3, size + 6, size + 6); }
  const shown = opts.pending || ch.toUpperCase();
  text(ctx, shown, x + size / 2, y + size / 2 - 2, size * 0.52, hot ? C.brassBright : C.cream, 'center', true);
  text(ctx, String(letterValue(ch.toUpperCase())), x + size - 7, y + size - 8, 11, C.parchment, 'center');
}
function drawWord(ctx, x, y, size, word, opts = {}) {
  const gap = 6;
  for (let i = 0; i < word.length; i++) {
    drawTile(ctx, x + i * (size + gap), y, size, word[i], {
      changed: opts.changedIdx === i,
      selected: opts.selectedIdx === i,
      pending: opts.selectedIdx === i ? opts.pending : null,
    });
  }
  return word.length * (size + gap);
}
function changedIndex(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return i;
  return -1;
}
function hud(ctx, game) {
  rect(ctx, 36, 34, WIDTH - 72, 54, C.panel, C.panelEdge);
  text(ctx, `SCORE ${game.score}`, 56, 61, 26, C.brassBright, 'left', true);
  text(ctx, `FORGED ${game.forged}`, 400, 61, 26, C.mossPale, 'left', true);
  const frac = Math.max(0, game.timeLeft / ROUND_SECONDS);
  rect(ctx, 640, 48, 420, 26, C.shadow, C.brassDim);
  rect(ctx, 642, 50, 416 * frac, 22, game.timeLeft <= 10 ? C.danger : C.mossLight);
  text(ctx, `TIME ${Math.ceil(game.timeLeft)}s`, 1080, 61, 26, game.timeLeft <= 10 ? C.danger : C.cream, 'left', true);
}

function drawTitle(ctx, game) {
  background(ctx);
  text(ctx, '❦', WIDTH / 2, 92, 44, C.brass, 'center');
  text(ctx, TITLE, WIDTH / 2, 148, 64, C.brassBright, 'center', true);
  text(ctx, SUBTITLE, WIDTH / 2, 198, 25, C.mossPale, 'center');
  rect(ctx, 290, 224, 700, 392, C.panel, C.brass);
  text(ctx, 'HOW TO PLAY', WIDTH / 2, 258, 30, C.brassBright, 'center', true);
  const lines = [
    'Start at START. Change exactly ONE letter per step.',
    'Every step must land on a real word in the forge list.',
    'Reach TARGET to finish the puzzle and bank a bonus:',
    '+100 plus 5 per second left. Beat par = FORGED star.',
    'Step score = new letter value (A=1 … Z=26) × (4 + step №).',
    'A bad step costs −3 seconds and tells you why.',
    '',
    'ECHO STEP — your twist: once per puzzle, press UNDO',
    'to melt the last forged word back and try another path.',
    'The brass UNDO button sits under the forge — watch it dim.',
    '',
    'CONTROLS — click a tile, type a letter (or click A–Z),',
    'ENTER / FORGE to strike · BACKSPACE cancels · SHIFT+P pauses.',
  ];
  lines.forEach((ln, i) => text(ctx, ln, WIDTH / 2, 298 + i * 24, 20, i === 7 || i === 8 ? C.brassBright : C.cream, 'center', i >= 7 && i <= 9));
  text(ctx, 'ENTER — START FORGING', WIDTH / 2, 640, 32, C.cream, 'center', true);
  text(ctx, 'a 75-second round among the forest words', WIDTH / 2, 678, 19, C.parchment, 'center');
}

function drawPlay(ctx, game) {
  background(ctx);
  hud(ctx, game);
  const p = game.puzzle;
  UI.tiles = []; UI.az = [];
  // left: the chain trail
  text(ctx, 'CHAIN TRAIL', 60, 122, 22, C.brassBright, 'left', true);
  const startY = 152, rowH = 62, size = 40;
  const shown = p.chain.slice(-8);
  const offset = p.chain.length - shown.length;
  shown.forEach((word, r) => {
    const y = startY + r * rowH;
    const prev = r + offset > 0 ? p.chain[r + offset - 1] : null;
    drawWord(ctx, 60, y, size, word, { changedIdx: prev ? changedIndex(prev, word) : -1 });
    text(ctx, r + offset === 0 ? 'START' : `step ${r + offset}`, 60 + word.length * (size + 6) + 16, y + size / 2, 17, C.parchment);
    if (r < shown.length - 1) text(ctx, '↓', 84, y + size + 10, 20, C.brass, 'center', true);
  });
  if (p.chain.length > 8) text(ctx, `… ${p.chain.length - 8} earlier words above`, 60, startY - 14, 15, C.parchment);
  // right: current word, target, controls
  const rx = 560;
  text(ctx, 'NOW FORGING', rx, 122, 22, C.brassBright, 'left', true);
  const cur = currentWord(game);
  const tileSize = cur.length === 5 ? 52 : 58;
  for (let i = 0; i < cur.length; i++) {
    const x = rx + i * (tileSize + 8), y = 146;
    drawTile(ctx, x, y, tileSize, cur[i], { selected: p.selected === i, pending: p.selected === i ? (p.pendingLetter ? p.pendingLetter.toUpperCase() : null) : null });
    UI.tiles.push({ x, y, w: tileSize, h: tileSize, index: i });
  }
  const curWidth = cur.length * (tileSize + 8) - 8;
  const targetX = rx + curWidth + 64;
  text(ctx, '→', rx + curWidth + 28, 146 + tileSize / 2, 40, C.brass, 'center', true);
  text(ctx, 'TARGET', targetX, 122, 22, C.brassBright, 'left', true);
  drawWord(ctx, targetX, 146, tileSize, p.target, {});
  text(ctx, `TARGET — par ${p.par} steps · yours ${p.chain.length - 1}`, targetX, 240, 18, C.mossPale);
  // A–Z strip, two rows
  const azY = 268;
  'ABCDEFGHIJKLM'.split('').forEach((ch, i) => pushAz(ctx, rx + i * 52, azY, ch));
  'NOPQRSTUVWXYZ'.split('').forEach((ch, i) => pushAz(ctx, rx + i * 52, azY + 48, ch));
  // feedback box
  rect(ctx, rx, 382, 660, 54, C.shadow, game.messageKind === 'bad' ? C.danger : C.panelEdge);
  text(ctx, game.message, rx + 16, 409, 21, game.messageKind === 'bad' ? C.danger : game.messageKind === 'good' ? C.mossPale : C.cream);
  // FORGE and UNDO (ECHO STEP) buttons
  UI.forgeBtn = { x: rx, y: 458, w: 320, h: 62 };
  rect(ctx, rx, 458, 320, 62, C.brass, C.brassBright);
  text(ctx, 'FORGE ⨯ ENTER', rx + 160, 489, 26, C.shadow, 'center', true);
  UI.undoBtn = { x: rx + 340, y: 458, w: 320, h: 62 };
  const echoReady = p.echoAvailable && p.chain.length > 1;
  rect(ctx, rx + 340, 458, 320, 62, echoReady ? C.leafDark : C.shadow, echoReady ? C.mossLight : C.brassDim);
  text(ctx, p.echoAvailable ? '↩ UNDO · ECHO STEP' : 'ECHO SPENT', rx + 500, 489, 24, echoReady ? C.mossPale : C.parchment, 'center', true);
  text(ctx, 'ECHO STEP: one undo per puzzle — the brass button above', rx, 552, 19, C.brassBright);
  text(ctx, `Puzzle ${game.puzzleIndex + 1} · ${cur.length}-letter clearing · click a tile, type a letter, strike FORGE`, rx, 584, 18, C.parchment);
  if (game.paused) {
    rect(ctx, 340, 300, 600, 110, C.shadow, C.brass);
    text(ctx, 'PAUSED — SHIFT+P to resume', WIDTH / 2, 355, 30, C.cream, 'center', true);
  }
}
function pushAz(ctx, x, y, ch) {
  rect(ctx, x, y, 44, 40, C.tileFace, C.brassDim);
  text(ctx, ch, x + 22, y + 20, 20, C.cream, 'center', true);
  UI.az.push({ x, y, w: 44, h: 40, ch: ch.toLowerCase() });
}

function drawOver(ctx, game) {
  background(ctx);
  hud(ctx, { ...game, timeLeft: 0 });
  text(ctx, 'TIME! THE FORGE COOLS', WIDTH / 2, 170, 54, C.brassBright, 'center', true);
  text(ctx, `FINAL SCORE ${game.score}`, WIDTH / 2, 258, 62, C.cream, 'center', true);
  text(ctx, `FORGED ${game.forged} puzzles under par`, WIDTH / 2, 322, 28, C.mossPale, 'center');
  text(ctx, 'BEST CHAIN', WIDTH / 2, 392, 24, C.brassBright, 'center', true);
  const chain = game.bestChain.length ? game.bestChain : ['—'];
  text(ctx, chain.map((w) => w.toUpperCase()).join('  →  '), WIDTH / 2, 438, 30, C.cream, 'center', true);
  text(ctx, 'the moss keeps every word you forged', WIDTH / 2, 500, 20, C.parchment, 'center');
  text(ctx, 'ENTER — PLAY AGAIN', WIDTH / 2, 600, 34, C.brassBright, 'center', true);
}

export function draw(ctx, game) {
  if (game.screen === 'title') drawTitle(ctx, game);
  else if (game.screen === 'over') drawOver(ctx, game);
  else drawPlay(ctx, game);
}
