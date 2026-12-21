// shots.js — deterministic staged states for the four screenshots. All keep the same full room.
import { progress } from './state.js';

export function applyShot(state, name) {
  if (name === 'cover') {
    state.message = 'LOCK 1 drawer dials · LOCK 2 wall safe · LOCK 3 door keypad — the board shows tonight\'s train in plain sight.';
    return;
  }
  if (name === 'drawer') {
    state.drawerDigits = [4, 1, 7]; state.drawerOpen = true;
    state.inventory = ['torch', 'card']; state.overlay = 'card';
    state.message = 'Drawer open on 4-1-7 — VIOLET TORCH and SIGNAL CARD found. The card gives the safe sequence.';
    return;
  }
  if (name === 'keypad') {
    state.drawerDigits = [4, 1, 7]; state.drawerOpen = true;
    state.inventory = ['torch', 'card']; state.selected = 'torch';
    state.safeStep = 3; state.safeOpen = true; state.fuseIn = true;
    state.mapLit = true; state.keypadEntry = '73'; state.overlay = 'keypad';
    state.message = 'Safe open · fuse in · violet map lit — read digits in lamp order over the door.';
    return;
  }
  if (name === 'escaped') {
    state.drawerDigits = [4, 1, 7]; state.drawerOpen = true;
    state.inventory = ['torch', 'card'];
    state.safeStep = 3; state.safeOpen = true; state.fuseIn = true;
    state.mapLit = true; state.doorOpen = true; state.overlay = 'escaped';
    state.timerText = '12:34'; state.message = 'ESCAPED — the door is open to the dawn platform.';
    return;
  }
  progress(state);
}
export function shotFromQuery() {
  const q = new URLSearchParams(location.search);
  return q.get('shot');
}
