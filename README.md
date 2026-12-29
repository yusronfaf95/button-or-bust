# BUTTON OR BUST — 8 Ends, 3 AI Skips, 12 Drills, Sweep-or-Sink Curling

Last stone. Tied game. A harbour frozen solid and a lighthouse for a
floodlight. Call the shot, commit to the curl, and sweep like the match
depends on it — because it does.

Open `game/index.html` in a desktop browser — one self-contained file,
no network, no assets, plays offline from `file://`.

## What's in it

- **Real curling physics** — aim, power, in/out-turn curl that bites
  hardest as the stone dies, elastic takeouts with roll-outs, guards,
  freezes, hog-line and out-of-sheet removal. Sweeping (hold **Space**)
  carries the stone farther and holds it straighter.
- **Skip's calls** — ◎ Draw, 🛡 Guard, 💥 Takeout presets you can tune,
  a live trajectory preview with predicted resting spot, and a weight
  check that tells you guard / house / takeout weight before you throw.
- **8-end match** (4/6/8 selectable) — 4 stones each per end, closest
  stone scores, blank ends keep the hammer, loser of an end gets the
  🔨 hammer. Three ice conditions rotate: keen, pebbled, swingy.
- **Harbour bracket** — beat Skip Mara 🦊 (guard-builder), Skip Ilya 🦉
  (takeout surgeon) and The Harbourmaster 🐙 (never misses the button
  twice) in 4/6/8-end rounds. The AI reads the house: takeouts when
  you're shot, guards when it's sitting shot, freeze draws behind cover.
- **12 drills** — one stone, one job: button kiss, centre/corner guard,
  hit & stay, freeze, double takeout, last-stone nerve… ★★★ for a
  first-try clear, saved between visits.
- **The frozen harbour** — rotating lighthouse beam, string lights,
  boats, crowd, falling snow, sweep spray, collision sparks, confetti,
  shot-stone pulse, stone trails and ghost replay of your last shot.
- **Synthesized sound** — granite rumble, broom hiss, stone clacks and
  scoring chimes, all generated in code. **M** mutes.

## Controls

Drag on the ice to aim · **A/D** aim · **W/S** power · **Q/E** curl ·
**1/2/3** skip's call · **Enter** release · hold **Space** to sweep ·
**R** restart · **M** mute. Mouse/touch buttons work throughout.

## Tests

```
node tests/engine.test.mjs   # physics + scoring, extracted from the shipped file
node tests/smoke.test.mjs    # headless: full match vs AI, drills, screenshot poses
```

Screenshot staging: `game/index.html?shot=match|bracket|drills|final`
(last-stone decider, bracket, drill board, champion). The
`screenshots` GitHub workflow renders them at 1280×720 on push.

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/yusronfaf95/button-or-bust/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/yusronfaf95/button-or-bust/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
