// main.js — boot, render loop, timer and hint gating.
import { createState, stalled, elapsedText } from './state.js';
import { roomHtml } from './render-room.js';
import { overlayHtml } from './render-overlays.js';
import { wireInput } from './input.js';
import { applyShot, shotFromQuery } from './shots.js';
import { setMuted } from './audio.js';

const root = document.getElementById('stage');
const state = createState();
const shot = shotFromQuery();
if (shot) { applyShot(state, shot); setMuted(true); }
else state.overlay = 'start';

function render() {
  state.hintReady = stalled(state) && !state.doorOpen;
  if (!shot || shot !== 'escaped') state.timerText = elapsedText(state);
  root.innerHTML = roomHtml(state) + overlayHtml(state);
}
wireInput(root, state, render);
render();
setInterval(render, 1000);
if (shot) requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
