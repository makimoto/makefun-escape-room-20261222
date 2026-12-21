// puzzles.js — the forced chain: drawer -> safe -> fuse + violet map -> door keypad.
import { DRAWER_CODE, SAFE_SEQUENCE, DOOR_CODE } from './config.js';
import { progress } from './state.js';

export function turnDrawerDial(state, index, delta, say, sound) {
  if (state.drawerOpen) { say('The drawer is already open.'); return; }
  state.drawerDigits[index] = (state.drawerDigits[index] + delta + 10) % 10;
  sound('tick');
  if (state.drawerDigits.join('') === DRAWER_CODE.join('')) {
    state.drawerOpen = true; progress(state); sound('clunk');
    say('CLICK — the drawer opens! A VIOLET TORCH and a SIGNAL CARD are inside. Click them to take them.');
  } else {
    say(`Drawer dials: ${state.drawerDigits.join('-')} — the tag says "drawer code = tonight's train".`);
  }
}

export function takeFromDrawer(state, item, say, sound) {
  if (!state.drawerOpen) { say('It is locked. Three dials guard the drawer.'); return; }
  if (state.inventory.includes(item)) { say('You already took that.'); return; }
  state.inventory.push(item); progress(state); sound('take');
  say(item === 'torch' ? 'Took the VIOLET TORCH. Select it, then click the route map.'
                       : 'Took the SIGNAL CARD. Click it in your inventory to read it.');
}

export function turnSafeDial(state, delta, say, sound) {
  if (state.safeOpen) { say('The safe is already open.'); return; }
  state.safeDial = (state.safeDial + delta + 100) % 100;
  sound('tick');
  say(`Safe dial: ${state.safeDial}. Press SET to try this number in the sequence.`);
}

export function pressSafeSet(state, say, sound) {
  if (state.safeOpen) { say('The safe is already open.'); return; }
  if (state.safeDial === SAFE_SEQUENCE[state.safeStep]) {
    state.safeStep += 1; progress(state); sound('clunk');
    if (state.safeStep === SAFE_SEQUENCE.length) {
      state.safeOpen = true; sound('open');
      say('The safe swings open! A SPARE FUSE and a note: "Violet light wakes the map ink. Lamp order over the door gives the reading order." Click the fuse to take it.');
    } else {
      say(`A tumbler falls — ${state.safeStep} of ${SAFE_SEQUENCE.length}. Keep following the signal card.`);
    }
  } else {
    state.safeStep = 0; sound('shake');
    say('Wrong — the tumblers reset. The signal card in the drawer holds the sequence.');
  }
}

export function takeFuse(state, say, sound) {
  if (!state.safeOpen) { say('The wall safe is shut. One big dial guards it.'); return; }
  if (state.inventory.includes('fuse')) { say('You already took the spare fuse.'); return; }
  state.inventory.push('fuse'); progress(state); sound('take');
  say('Took the SPARE FUSE. Select it, then click the fuse box beside the door.');
}

export function useSelectedOn(state, target, say, sound) {
  const item = state.selected;
  if (target === 'fusebox') {
    if (item === 'fuse' && state.inventory.includes('fuse') && !state.fuseIn) {
      state.fuseIn = true; state.inventory = state.inventory.filter((i) => i !== 'fuse');
      state.selected = null; progress(state); sound('clunk');
      say('The fuse clicks in — the DOOR KEYPAD lights up! Now find its code.');
    } else if (state.fuseIn) say('The fuse box hums. The keypad has power.');
    else say('The fuse box is empty. The door keypad is dark without power.');
    return;
  }
  if (target === 'map') {
    if (item === 'torch' && state.inventory.includes('torch')) {
      state.mapLit = true; progress(state); sound('hum');
      say('Violet light wakes the map ink — four digits glow at four coloured stations! Read them in the lamp order over the door: RED, YELLOW, GREEN, BLUE.');
    } else say('The route map shows four coloured stations. Something is hidden in its ink.');
    return;
  }
  say('Nothing happens.');
}

export function pressKeypad(state, key, say, sound) {
  if (!state.fuseIn) { say('The keypad is dark. It needs power first.'); return; }
  if (Date.now() < state.keypadLockUntil) { say('The keypad is locked for a moment after the wrong code.'); return; }
  if (state.overlay !== 'keypad') state.overlay = 'keypad';
  if (key === 'clear') { state.keypadEntry = ''; sound('beep'); return; }
  if (key === 'enter') {
    if (state.keypadEntry === DOOR_CODE) {
      state.doorOpen = true; state.overlay = 'escaped'; progress(state); sound('open');
      say('The door opens — dawn light and a distant train. YOU ESCAPED!');
    } else {
      state.keypadEntry = ''; state.keypadLockUntil = Date.now() + 2500; sound('shake');
      say('Wrong code — the keypad shakes and locks briefly. Brute force will not beat the chain.');
    }
    return;
  }
  if (state.keypadEntry.length < 4) { state.keypadEntry += key; sound('beep'); }
}

export function hintFor(state) {
  if (!state.drawerOpen) return 'Hint: the drawer tag says its code is tonight\'s train. The departure board shows that number in plain sight.';
  if (!state.safeOpen) return 'Hint: read the SIGNAL CARD from the drawer. Set the safe dial to each number in order, pressing SET each time.';
  if (!state.fuseIn) return 'Hint: put the SPARE FUSE from the safe into the fuse box beside the door.';
  if (!state.mapLit) return 'Hint: select the VIOLET TORCH and click the route map. Read the glowing digits in the lamp order over the door.';
  return 'Hint: enter the four map digits on the keypad in lamp order: red, yellow, green, blue.';
}
