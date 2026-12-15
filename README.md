# Twinlight — Spot the Seven

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Tianchen0012/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Tianchen0012/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game of four hand-drawn twin pictures. Each scene —
**Harbor Dawn**, **Orchard Market**, **Night Observatory** and **Cozy Bakery** —
hides exactly seven differences between the original and its twin: a missing
gull, a re-striped lighthouse, an unlit dock lamp, a crescent moon, a missing
cherry. Find them all before the clock runs out.

## How to play

- **Click** a difference on either picture. Found spots get a green ring on
  both twins and the big red counter drops: `7 LEFT` … `1 LEFT` … `ALL FOUND!`
- **Wrong clicks** cost one of three hearts and 5 seconds. Lose all hearts
  or run out of time and the run ends.
- **Score** grows with combos (quick consecutive finds pay more) and leftover
  time converts to a bonus when a scene clears.
- **Hints** (3 per run, −50 points) pulse a ring around one hidden spot.
- **Keyboard:** arrow keys / WASD move the crosshair, Tab hops it to the
  other picture, Enter marks, H hint, R restart, P pause, M mute.
- Scenes get harder and the clock shorter: 130s → 120s → 110s → 100s.
  Clear all four to become Master of Twins.

All art is original canvas vector drawing, all sound is synthesized
WebAudio — no images, no audio files, no network. Open `game/index.html`
in any desktop browser (or serve `game/` statically) and play.

## Layout

- `game/index.html` — page shell and canvas
- `game/src/paint.js` — shared canvas drawing primitives
- `game/src/scenes-day.js` — Harbor Dawn and Orchard Market painters + differences
- `game/src/scenes-night.js` — Night Observatory and Cozy Bakery painters + differences
- `game/src/state.js` — pure game rules (finds, misses, hints, timer, score)
- `game/src/render.js` — HUD, twin panels, found rings, overlays
- `game/src/input.js` — mouse and keyboard control
- `game/src/audio.js` — synthesized sound effects
- `game/src/main.js` — boot, frame loop, `?shot=` screenshot staging
- `screenshots/` — four real renders of the game (`?shot=cover|market|night|victory`)
- `main.ts` — copies `game/` + `screenshots/` to the output dir and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's dossier builder, unchanged

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE). Every scene, name and note is original to
Twinlight; the four scenes hold 28 differences in all.
