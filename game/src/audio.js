// audio.js — tiny WebAudio beeps for the forge; silent when unavailable.
let ctx = null;
function ensure() {
  if (ctx) return ctx;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  return ctx;
}
export function beep(freq, ms, type = 'square', gain = 0.03) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.value = gain;
  osc.connect(g); g.connect(ac.destination);
  osc.start();
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + ms / 1000);
  osc.stop(ac.currentTime + ms / 1000);
}
export function clang() { beep(660, 90); setTimeout(() => beep(990, 70), 60); }
export function thud() { beep(140, 120, 'sawtooth', 0.04); }
export function chime() { beep(880, 120, 'triangle', 0.05); setTimeout(() => beep(1320, 160, 'triangle', 0.05), 90); }
