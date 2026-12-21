// state.js — the whole game state and the stall timer that gates the hint.
export function createState() {
  return {
    startedAt: Date.now(),
    lastProgressAt: Date.now(),
    drawerDigits: [0, 0, 0],
    drawerOpen: false,
    safeDial: 0,
    safeStep: 0, // how many of the sequence numbers have been set, in order
    safeOpen: false,
    inventory: [], // 'torch' | 'card' | 'fuse'
    selected: null,
    fuseIn: false,
    mapLit: false,
    keypadEntry: '',
    keypadLockUntil: 0,
    doorOpen: false,
    hintsUsed: 0,
    hintShown: false,
    overlay: null, // 'card' | 'keypad' | 'escaped' | null
    message: 'The last train is cancelled. The exit door is locked. Find a way out.',
  };
}
export function progress(state) { state.lastProgressAt = Date.now(); }
export function stalled(state) { return Date.now() - state.lastProgressAt >= 90_000; }
export function elapsedText(state) {
  const s = Math.max(0, Math.floor((Date.now() - state.startedAt) / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
