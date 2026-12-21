// config.js — every code, sequence and timing for LAST TRAIN 23:47 in one place.
export const DRAWER_CODE = [4, 1, 7]; // tonight's train number, on the departure board
export const SAFE_SEQUENCE = [20, 60, 35]; // printed only on the signal card in the drawer
export const MAP_DIGITS = { red: 7, yellow: 3, green: 9, blue: 1 }; // revealed by violet light
export const LAMP_ORDER = ['red', 'yellow', 'green', 'blue']; // lamp row above the door
export const DOOR_CODE = LAMP_ORDER.map((c) => MAP_DIGITS[c]).join(''); // 7391
export const STALL_MS = 90_000; // hint wakes only after the room has stalled this long
export const SHOT_NAMES = ['cover', 'drawer', 'keypad', 'escaped'];
