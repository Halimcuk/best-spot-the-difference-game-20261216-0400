# best-spot-the-difference-game-20261216-0400

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Halimcuk/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Halimcuk/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**LAST TRAIN EAST — a night-train spot-the-difference: 5 carriages, 60 differences, 3 hints a carriage, streak scoring, magnifier + keyboard play**

Ride the eastbound night train from dusk to dawn through five named, clock-timed scenes — 18:05 Platform Nine Departure, 19:40 Dining Car Supper, 21:15 Sleeper Berths, 23:50 Baggage Car Inventory and 04:12 Dawn Arrival — with an escalating 10 + 11 + 12 + 13 + 14 = 60 named differences hidden among 40–44 hand-drawn objects a panel. Click either the ORIGINAL or the WITH N DIFFERENCES panel; differences are removed, recoloured, moved, resized, flipped or added things, each announced in a narrative find log ("the porter's red cap vanished", "the cat left the luggage rack"). A big remaining counter, per-carriage timer and bar, score, streak multiplier x1–x5, 3 hints a carriage at −10 seconds, wrong clicks at −5 seconds, pause, restart, a 5-stop route map with how to play, a magnifier lens, full keyboard play (crosshair + Enter, H/R/P/M, 1–5) and a final conductor grade S/A/B/C. Static files, no network, no libraries: every scene is hand-built SVG from named object declarations, one module per carriage plus separate timer, scoring, streak, hints, input, render and HUD modules.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or serve the `game/` folder with any static HTTP server and open `game/index.html`. To hand the entry in, run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, which copies `game/` and `screenshots/` to the output directory and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jcrs26fr&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
