// input.js — keyboard and mouse for Chainletter Forge.
import { attemptForge, echoStep, startRound } from './forge.js';
import { UI } from './render.js';
import { clang, thud, chime } from './audio.js';

function inside(x, y, r) { return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }

export function attachInput(canvas, game, rng) {
  window.addEventListener('keydown', (e) => {
    if (e.shiftKey && (e.key === 'P' || e.key === 'p')) {
      if (game.screen === 'play') game.paused = !game.paused;
      e.preventDefault();
      return;
    }
    if (game.screen === 'title' || game.screen === 'over') {
      if (e.key === 'Enter') { startRound(game, rng); chime(); }
      return;
    }
    if (game.screen !== 'play' || game.paused) return;
    const p = game.puzzle;
    if (/^[a-zA-Z]$/.test(e.key) && e.key.length === 1) {
      p.pendingLetter = e.key.toLowerCase();
    } else if (e.key === 'Backspace') {
      p.pendingLetter = null;
      e.preventDefault();
    } else if (e.key === 'Enter') {
      if (attemptForge(game)) clang(); else thud();
    } else if (e.key === 'ArrowRight') {
      p.selected = (p.selected + 1) % p.start.length;
    } else if (e.key === 'ArrowLeft') {
      p.selected = (p.selected + p.start.length - 1) % p.start.length;
    } else if (e.key === 'u' || e.key === 'U') {
      // handled above by the letter branch only when pending; U also echoes via button
    }
  });
  canvas.addEventListener('mousedown', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * (canvas.width / r.width);
    const y = (e.clientY - r.top) * (canvas.height / r.height);
    if (game.screen !== 'play' || game.paused) return;
    const p = game.puzzle;
    for (const t of UI.tiles) if (inside(x, y, t)) { p.selected = t.index; return; }
    for (const a of UI.az) if (inside(x, y, a)) { p.pendingLetter = a.ch; return; }
    if (inside(x, y, UI.forgeBtn)) { if (attemptForge(game)) clang(); else thud(); return; }
    if (inside(x, y, UI.undoBtn)) { if (echoStep(game)) chime(); else thud(); return; }
  });
}
