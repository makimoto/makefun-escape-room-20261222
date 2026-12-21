// render-room.js — the one-frame room. Every screenshot is this same full room.
import { MAP_DIGITS, LAMP_ORDER } from './config.js';
import { inventoryHtml } from './inventory.js';

const STATION_POS = { red: [18, 62], yellow: [42, 22], green: [64, 66], blue: [84, 30] };

function mapHtml(state) {
  const stations = LAMP_ORDER.map((c) => {
    const [x, y] = STATION_POS[c];
    const digit = state.mapLit ? `<span class="map-digit">${MAP_DIGITS[c]}</span>` : '';
    return `<span class="station st-${c}" style="left:${x}%;top:${y}%">${digit}</span>`;
  }).join('');
  return `<div class="route-map ${state.mapLit ? 'lit' : ''}" data-action="map">
    <div class="map-title">ROUTE MAP</div><div class="map-line"></div>${stations}
    <div class="map-note">${state.mapLit ? 'VIOLET INK REVEALED' : 'four coloured stations'}</div></div>`;
}

function dialsHtml(state) {
  return state.drawerDigits.map((d, i) =>
    `<div class="dial"><button data-action="dial-up" data-i="${i}">▲</button><div class="dial-num">${d}</div><button data-action="dial-down" data-i="${i}">▼</button></div>`).join('');
}

export function roomHtml(state) {
  const lamps = LAMP_ORDER.map((c) => `<span class="lamp lamp-${c}"></span>`).join('');
  const safePips = [0, 1, 2].map((i) => `<span class="pip ${state.safeStep > i || state.safeOpen ? 'on' : ''}"></span>`).join('');
  const drawerInside = state.drawerOpen
    ? `<div class="drawer-inside">
         ${state.inventory.includes('torch') ? '<span class="taken">TORCH TAKEN ✓</span>' : '<button class="prop torch-prop" data-action="take" data-item="torch">🔦 VIOLET TORCH</button>'}
         ${state.inventory.includes('card') ? '<span class="taken">CARD TAKEN ✓</span>' : '<button class="prop card-prop" data-action="take" data-item="card">🚦 SIGNAL CARD</button>'}
       </div>` : '';
  const safeInside = state.safeOpen
    ? `<div class="safe-inside">${state.inventory.includes('fuse') || state.fuseIn ? '<span class="taken">FUSE TAKEN ✓</span>' : '<button class="prop fuse-prop" data-action="take-fuse">🔌 SPARE FUSE</button>'}<div class="safe-note">NOTE: Violet light wakes the map ink.<br>Lamp order over the door = reading order.</div></div>` : '';
  return `
  <div class="wall"></div><div class="floor"></div>
  <div class="title-banner">LAST TRAIN 23:47</div>
  <div class="objective">The Stationmaster's Office — escape before dawn. Three locks stand between you and the platform.</div>

  <div class="board">
    <div class="board-head">DEPARTURES — TONIGHT</div>
    <div class="board-row main-row"><span>23:47</span><span class="train-no">LAST TRAIN&nbsp; No. 417</span></div>
    <div class="board-row"><span class="cancelled">CANCELLED — PLATFORM 1</span></div>
    <div class="board-row dim"><span>22:10</span><span>LOCAL — DEPARTED</span><span>—</span></div>
  </div>

  <div class="poster"><div class="poster-title">TIMETABLE</div><div>Tonight's last train</div><div class="poster-no">No. 417</div><div>23:47 · Platform 1</div></div>

  <div class="window"><div class="rain"></div><div class="window-label">RAIN — PLATFORM DARK</div></div>
  <div class="clock"><div class="clock-face">23:47</div><div class="clock-label">STATION CLOCK</div></div>

  ${mapHtml(state)}

  <div class="lamp-row">${lamps}<div class="lamp-caption">SIGNAL LAMPS — READING ORDER</div></div>
  <div class="door ${state.doorOpen ? 'open' : ''}" data-action="door">
    <div class="door-sign">${state.doorOpen ? 'OPEN — PLATFORM' : 'EXIT — LOCKED'}</div>
    <div class="door-light">${state.doorOpen ? '🚂<br>DAWN TRAIN' : ''}</div>
  </div>
  <div class="fusebox ${state.fuseIn ? 'on' : ''}" data-action="fusebox"><div>FUSE<br>BOX</div><div class="fuse-state">${state.fuseIn ? 'POWER ON' : 'EMPTY'}</div></div>
  <div class="keypad-panel ${state.fuseIn ? 'lit' : 'dark'}" data-action="keypad">
    <div class="kp-title">DOOR KEYPAD</div><div class="kp-display">${state.fuseIn ? (state.keypadEntry ? '•'.repeat(state.keypadEntry.length) : 'READY') : 'NO POWER'}</div>
    <div class="kp-grid">${[1,2,3,4,5,6,7,8,9].map(n=>`<span>${n}</span>`).join('')}<span>C</span><span>0</span><span>⏎</span></div>
  </div>

  <div class="safe ${state.safeOpen ? 'open' : ''}">
    <div class="safe-title">WALL SAFE — LOCK 2</div>
    <div class="safe-dial" data-action="safe-dial"><div class="safe-needle" style="transform:rotate(${state.safeDial * 3.6}deg)"></div><div class="safe-num">${state.safeDial}</div></div>
    <div class="safe-btns"><button data-action="safe-left">◀ −5</button><button data-action="safe-set">SET</button><button data-action="safe-right">+5 ▶</button></div>
    <div class="safe-pips">${safePips}</div>
    ${safeInside}
  </div>

  <div class="desk">
    <div class="desk-lamp"></div>
    <div class="drawer ${state.drawerOpen ? 'open' : ''}">
      <div class="drawer-tag">DESK DRAWER — LOCK 1 · drawer code = tonight's train</div>
      <div class="dials">${dialsHtml(state)}</div>
      ${drawerInside}
    </div>
    <div class="desk-legs"></div>
  </div>

  <div class="message-bar">${state.message}</div>
  <div class="controls-bar">
    <span>Click objects to inspect / take / use · select an item, then click its target · dials & keypad clickable · number keys type on the keypad</span>
    <button class="hint-btn" data-action="hint" ${state.hintReady ? '' : 'disabled'}>${state.hintReady ? 'HINT (room has stalled)' : 'HINT — wakes after the room stalls'}</button>
    <span class="timer">⏱ ${state.timerText || '00:00'} · hints ${state.hintsUsed}</span>
  </div>
  <div class="inventory">${inventoryHtml(state)}</div>`;
}
