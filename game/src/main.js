// main.js — boot Chainletter Forge: canvas, fixed-step 60 Hz loop, input,
// and the ?shot= staging hook the screenshots are taken through.
import { HEIGHT, WIDTH } from './config.js';
import { newGame, tick } from './forge.js';
import { draw } from './render.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';
import { mulberry32 } from './random.js';

window.__errs = [];
window.addEventListener('error', (e) => window.__errs.push(String(e.message)));

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = WIDTH;
canvas.height = HEIGHT;

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 36);
const shot = params.get('shot');
const rng = mulberry32(seed);
const game = shot ? stageShot(shot, seed) : newGame(rng);
if (!shot) attachInput(canvas, game, rng);

let last = performance.now();
let acc = 0;
const STEP = 1000 / 60;
function frame(now) {
  acc += Math.min(250, now - last);
  last = now;
  while (acc >= STEP) {
    if (!shot) tick(game, STEP / 1000);
    acc -= STEP;
  }
  draw(ctx, game);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
