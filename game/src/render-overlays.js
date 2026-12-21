// render-overlays.js — overlays sit ON the room; the room always stays visible behind them.
export function overlayHtml(state) {
  if (state.overlay === 'card') {
    return `<div class="overlay card-side"><div class="card-overlay">
      <div class="card-title">🚦 SIGNAL CARD</div>
      <div class="card-line">Safe dial sequence — set each number, press SET:</div>
      <div class="card-seq"><span class="flag red">RED 20</span> → <span class="flag white">WHITE 60</span> → <span class="flag blue">BLUE 35</span></div>
      <div class="card-big">20 → 60 → 35</div>
      <button data-action="close-overlay">CLOSE (Esc)</button></div></div>`;
  }
  if (state.overlay === 'keypad') {
    const keys = ['1','2','3','4','5','6','7','8','9','clear','0','enter'];
    return `<div class="overlay keypad-side"><div class="keypad-overlay">
      <div class="card-title">DOOR KEYPAD — LOCK 3</div>
      <div class="kp-big-display">${state.keypadEntry ? '•'.repeat(state.keypadEntry.length) : 'ENTER 4 DIGITS'}</div>
      <div class="kp-big-grid">${keys.map((k) => `<button data-action="kp" data-key="${k}">${k === 'clear' ? 'C' : k === 'enter' ? '⏎ OPEN' : k}</button>`).join('')}</div>
      <div class="card-line">Code = map digits read in lamp order over the door.</div>
      <button data-action="close-overlay">CLOSE (Esc)</button></div></div>`;
  }
  if (state.overlay === 'escaped') {
    return `<div class="overlay"><div class="escaped-panel">
      <div class="escaped-title">ESCAPED!</div>
      <div class="escaped-time">23:47 + ${state.timerText || '00:00'} · hints used: ${state.hintsUsed}</div>
      <div class="escaped-chain">Train No. 417 → drawer dials<br>Signal card 20→60→35 → wall safe<br>Fuse + violet map (lamp order) → door keypad</div>
      <div class="card-line">The first dawn train is coming. You made it out of the stationmaster's office.</div>
      </div></div>`;
  }
  if (state.overlay === 'start') {
    return `<div class="overlay"><div class="card-overlay start-panel">
      <div class="card-title">LAST TRAIN 23:47 — The Stationmaster's Office</div>
      <div class="card-line">One room. Three locks. The last train is cancelled and the exit is locked.<br>
      Click objects to inspect, take and use them. Select an inventory item, then click where it belongs.<br>
      Dials turn with ▲▼, the safe with −5/+5 and SET, the keypad with its buttons or number keys. Esc closes panels.<br>
      A hint wakes only once the room has stalled.</div>
      <button data-action="start">START — ENTER THE OFFICE</button></div></div>`;
  }
  return '';
}
