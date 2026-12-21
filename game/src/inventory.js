// inventory.js — the permanent inventory bar: what you have found, named and large.
export const ITEM_DEFS = {
  torch: { name: 'VIOLET TORCH', icon: '🔦', cls: 'torch' },
  card: { name: 'SIGNAL CARD', icon: '🚦', cls: 'card' },
  fuse: { name: 'SPARE FUSE', icon: '🔌', cls: 'fuse' },
};
export function inventoryHtml(state) {
  const slots = [];
  for (let i = 0; i < 4; i += 1) {
    const item = state.inventory[i];
    if (!item) { slots.push(`<div class="slot empty"><span class="slot-label">EMPTY</span></div>`); continue; }
    const def = ITEM_DEFS[item];
    const sel = state.selected === item ? ' selected' : '';
    slots.push(`<div class="slot filled ${def.cls}${sel}" data-action="select" data-item="${item}"><span class="slot-icon">${def.icon}</span><span class="slot-label">${def.name}</span></div>`);
  }
  return `<div class="inv-title">INVENTORY — what you have found</div><div class="slots">${slots.join('')}</div>`;
}
