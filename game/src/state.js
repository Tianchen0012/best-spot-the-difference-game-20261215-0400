// state.js — pure game rules for Twinlight: levels, finds, misses, hints,
// timer, score and win/lose transitions. No canvas, no DOM, so the rules
// can be simulated headlessly in Node.

import { DAY_SCENES } from './scenes-day.js';
import { NIGHT_SCENES } from './scenes-night.js';

export const SCENES = [...DAY_SCENES, ...NIGHT_SCENES];
export const STARTING_HEARTS = 3;
export const STARTING_HINTS = 3;
export const MISS_TIME_PENALTY = 5;
export const HINT_SCORE_COST = 50;

export function createGame() {
  return {
    phase: 'title',           // title | playing | paused | level-clear | game-over | victory
    levelIndex: 0,
    score: 0,
    hearts: STARTING_HEARTS,
    hintsLeft: STARTING_HINTS,
    foundIds: new Set(),
    timeLeft: SCENES[0].seconds,
    combo: 0,
    totalFound: 0,
    totalMisses: 0,
    lastEvent: null,          // {kind:'find'|'miss'|'hint', id?, x, y, at}
    hintId: null,
    hintUntil: 0,
    message: '',
  };
}

export function currentScene(game) { return SCENES[game.levelIndex]; }
export function remainingCount(game) {
  return currentScene(game).differences.length - game.foundIds.size;
}

export function startRun(game) {
  game.score = 0;
  game.hearts = STARTING_HEARTS;
  game.hintsLeft = STARTING_HINTS;
  game.totalFound = 0;
  game.totalMisses = 0;
  startLevel(game, 0);
}

export function startLevel(game, levelIndex) {
  game.levelIndex = levelIndex;
  game.foundIds = new Set();
  game.timeLeft = SCENES[levelIndex].seconds;
  game.combo = 0;
  game.hintId = null;
  game.lastEvent = null;
  game.phase = 'playing';
  game.message = `${SCENES[levelIndex].name} — find all ${SCENES[levelIndex].differences.length} differences!`;
}

// A click at panel coordinates (x, y). Returns 'find', 'miss', 'already' or
// 'ignored' so the caller can play the matching sound and marker animation.
export function markAt(game, x, y, now) {
  if (game.phase !== 'playing') return 'ignored';
  const scene = currentScene(game);
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of scene.differences) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist < nearestDist) { nearestDist = dist; nearest = diff; }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (game.foundIds.has(nearest.id)) return 'already';
    game.foundIds.add(nearest.id);
    game.combo += 1;
    game.totalFound += 1;
    const gained = 100 + (game.combo - 1) * 25;
    game.score += gained;
    if (game.hintId === nearest.id) game.hintId = null;
    game.lastEvent = { kind: 'find', id: nearest.id, x: nearest.x, y: nearest.y, at: now, gained };
    game.message = `Found: ${nearest.label}  +${gained}`;
    if (remainingCount(game) === 0) clearLevel(game);
    return 'find';
  }
  game.combo = 0;
  game.totalMisses += 1;
  game.hearts -= 1;
  game.timeLeft = Math.max(0, game.timeLeft - MISS_TIME_PENALTY);
  game.lastEvent = { kind: 'miss', x, y, at: now };
  game.message = `Not a difference — ${MISS_TIME_PENALTY}s and one heart lost`;
  if (game.hearts <= 0 || game.timeLeft <= 0) endRun(game, false);
  return 'miss';
}

export function useHint(game, now) {
  if (game.phase !== 'playing' || game.hintsLeft <= 0) return null;
  const unfound = currentScene(game).differences.filter((d) => !game.foundIds.has(d.id));
  if (unfound.length === 0) return null;
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_SCORE_COST);
  game.combo = 0;
  const pick = unfound[0];
  game.hintId = pick.id;
  game.hintUntil = now + 2600;
  game.lastEvent = { kind: 'hint', id: pick.id, x: pick.x, y: pick.y, at: now };
  game.message = `Hint: look near the pulsing ring  (-${HINT_SCORE_COST})`;
  return pick;
}

export function tickTimer(game, dtSeconds) {
  if (game.phase !== 'playing') return;
  game.timeLeft -= dtSeconds;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    endRun(game, false);
  }
}

function clearLevel(game) {
  const timeBonus = Math.round(game.timeLeft) * 5;
  game.score += timeBonus;
  game.lastTimeBonus = timeBonus;
  if (game.levelIndex >= SCENES.length - 1) {
    game.phase = 'victory';
    game.message = 'Every twin picture solved!';
  } else {
    game.phase = 'level-clear';
    game.message = `${currentScene(game).name} complete! Time bonus +${timeBonus}`;
  }
}

function endRun(game, won) {
  game.phase = won ? 'victory' : 'game-over';
  game.message = game.hearts <= 0 ? 'Out of hearts' : 'Time ran out';
}

export function advanceLevel(game) {
  if (game.phase !== 'level-clear') return;
  startLevel(game, game.levelIndex + 1);
}

export function togglePause(game) {
  if (game.phase === 'playing') game.phase = 'paused';
  else if (game.phase === 'paused') game.phase = 'playing';
  return game.phase;
}
