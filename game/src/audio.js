// audio.js — WebAudio synth only: ticks, clunks, beeps, rain. No asset files.
let ctx = null;
let muted = false;
export function setMuted(value) { muted = value; }
function tone(freq, dur, type = 'square', gain = 0.05, when = 0) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime + when);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + dur);
    o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + when); o.stop(ctx.currentTime + when + dur);
  } catch { /* audio is decoration */ }
}
export function playSound(kind) {
  if (kind === 'tick') tone(1200, 0.04, 'square', 0.03);
  else if (kind === 'beep') tone(880, 0.07, 'square', 0.04);
  else if (kind === 'take') { tone(660, 0.06, 'sine', 0.05); tone(990, 0.08, 'sine', 0.05, 0.06); }
  else if (kind === 'clunk') { tone(140, 0.14, 'triangle', 0.12); tone(90, 0.18, 'sine', 0.1, 0.03); }
  else if (kind === 'shake') { tone(180, 0.08, 'sawtooth', 0.06); tone(160, 0.08, 'sawtooth', 0.06, 0.09); }
  else if (kind === 'hum') tone(220, 0.4, 'sine', 0.03);
  else if (kind === 'open') { tone(523, 0.12, 'sine', 0.06); tone(659, 0.12, 'sine', 0.06, 0.1); tone(784, 0.25, 'sine', 0.07, 0.2); }
}
