// input.js — mouse clicks and keyboard, routed to the puzzle chain.
import { turnDrawerDial, takeFromDrawer, turnSafeDial, pressSafeSet, takeFuse, useSelectedOn, pressKeypad, hintFor } from './puzzles.js';
import { playSound } from './audio.js';
import { progress } from './state.js';

export function wireInput(root, state, rerender) {
  const say = (m) => { state.message = m; };
  root.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;
    if (a === 'start') { state.overlay = null; progress(state); playSound('take'); }
    else if (a === 'close-overlay') state.overlay = null;
    else if (a === 'dial-up') turnDrawerDial(state, +el.dataset.i, 1, say, playSound);
    else if (a === 'dial-down') turnDrawerDial(state, +el.dataset.i, -1, say, playSound);
    else if (a === 'take') takeFromDrawer(state, el.dataset.item, say, playSound);
    else if (a === 'take-fuse') takeFuse(state, say, playSound);
    else if (a === 'safe-left') turnSafeDial(state, -5, say, playSound);
    else if (a === 'safe-right') turnSafeDial(state, 5, say, playSound);
    else if (a === 'safe-set' || a === 'safe-dial') { if (a === 'safe-set') pressSafeSet(state, say, playSound); else say('Use −5 / +5 to turn the safe dial, then press SET. The signal card holds the sequence.'); }
    else if (a === 'select') {
      const item = el.dataset.item;
      if (item === 'card') { state.overlay = 'card'; state.selected = 'card'; playSound('beep'); }
      else { state.selected = state.selected === item ? null : item; say(state.selected ? `${item === 'torch' ? 'VIOLET TORCH' : 'SPARE FUSE'} selected — click where it belongs.` : 'Item put away.'); }
    }
    else if (a === 'fusebox') useSelectedOn(state, 'fusebox', say, playSound);
    else if (a === 'map') useSelectedOn(state, 'map', say, playSound);
    else if (a === 'keypad' || a === 'door') {
      if (!state.fuseIn) say('The exit door is locked and its keypad is dark. It needs power — and a code.');
      else if (!state.doorOpen) { state.overlay = 'keypad'; playSound('beep'); }
    }
    else if (a === 'kp') pressKeypad(state, el.dataset.key, say, playSound);
    else if (a === 'hint') {
      if (state.hintReady) { state.hintsUsed += 1; say(hintFor(state)); progress(state); }
    }
    rerender();
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { state.overlay = null; rerender(); return; }
    if (state.overlay === 'keypad' || state.fuseIn) {
      if (/^[0-9]$/.test(ev.key)) { pressKeypad(state, ev.key, say, playSound); rerender(); }
      if (ev.key === 'Enter') { pressKeypad(state, 'enter', say, playSound); rerender(); }
      if (ev.key === 'Backspace') { pressKeypad(state, 'clear', say, playSound); rerender(); }
    }
  });
}
