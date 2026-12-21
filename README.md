# makefun-escape-room-20261222
[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/makimoto/makefun-escape-room-20261222/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/makimoto/makefun-escape-room-20261222/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**LAST TRAIN 23:47 — The Stationmaster's Office** — an original one-room
escape game in plain DOM/CSS/JavaScript (no engine, no libraries, no
network). The last train is cancelled, rain is on the window, and the exit
door is locked. Every screenshot is the same full room in a single frame.

Exactly three locks, in a forced chain you can work out:

1. **Desk drawer dials** — its tag says the code is tonight's train. The
   departure board and timetable poster show that train in plain sight.
2. **Wall safe dial** — the signal card inside the drawer gives the dial
   sequence; set each number and press SET.
3. **Exit door keypad** — dark until the spare fuse from the safe powers
   it. The violet torch from the drawer wakes hidden digits on the route
   map; the signal-lamp row over the door gives their reading order.

A permanent inventory bar names what you have found. Clicks, dial turns
and keypad presses answer at once with WebAudio synth sounds, and a hint
button stays asleep until the room has stalled for 90 seconds.

Controls: mouse click to inspect / take / use (select an item, then click
its target) · ▲▼ turn drawer dials · −5/+5 and SET work the safe ·
keypad buttons or number keys type the door code · Esc closes panels.

## Run it

```
MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
node serve.ts                          # serve ./game on http://127.0.0.1:8080
```

Deterministic screenshot states: `?shot=cover`, `?shot=drawer`,
`?shot=keypad`, `?shot=escaped` (each with `&seed=1`); every frame is the
full room and sets `window.__shotReady` when settled.

## Layout

`game/src/` is split one job per file: `config` (codes and timings),
`state` (game state and stall timer), `puzzles` (the lock chain),
`inventory` (the found-items bar), `render-room` (the one-frame room),
`render-overlays` (signal card, keypad, escape panel), `audio` (synth
sounds), `input` (mouse and keyboard), `shots` (staged screenshot
states), `main` (boot and loop).
