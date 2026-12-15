// main.js — boots Twinlight, runs the frame loop and timer, wires input to
// the rules in state.js, and stages deterministic ?shot= scenes so the
// entry screenshots are real renders of this exact code.

import {
  createGame, startRun, startLevel, markAt, useHint, tickTimer,
  advanceLevel, togglePause, currentScene,
} from './state.js';
import { drawFrame } from './render.js';
import { createCrosshair, attachInput } from './input.js';
import {
  ensureAudio, toggleMute, playFindSound, playMissSound, playHintSound,
  playClickSound, playTickSound, playLevelClearSound, playGameOverSound,
  playVictorySound,
} from './audio.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const game = createGame();
const crosshair = createCrosshair();
let lastTickSecond = -1;
let shotMode = false;

function announcePhaseSound(before) {
  if (game.phase === before) return;
  if (game.phase === 'level-clear') playLevelClearSound();
  else if (game.phase === 'victory') playVictorySound();
  else if (game.phase === 'game-over') playGameOverSound();
}

function handleMark(px, py) {
  if (game.phase !== 'playing') { handleConfirm(); return; }
  const before = game.phase;
  const result = markAt(game, px, py, performance.now());
  if (result === 'find') playFindSound(game.combo);
  else if (result === 'miss') playMissSound();
  else if (result === 'already') playClickSound();
  announcePhaseSound(before);
}

function handleConfirm() {
  if (game.phase === 'title') { startRun(game); playClickSound(); }
  else if (game.phase === 'level-clear') { advanceLevel(game); playClickSound(); }
  else if (game.phase === 'game-over' || game.phase === 'victory') { startRun(game); playClickSound(); }
  else if (game.phase === 'paused') { togglePause(game); }
  else if (game.phase === 'playing') { handleMark(crosshair.px, crosshair.py); }
}

function handleButton(id) {
  if (id === 'hint') {
    const pick = useHint(game, performance.now());
    if (pick) playHintSound(); else playClickSound();
  } else if (id === 'restart') {
    if (game.phase === 'playing' || game.phase === 'paused') {
      const keepScore = game.score;
      const foundBefore = game.foundIds.size;
      startLevel(game, game.levelIndex);
      game.score = Math.max(0, keepScore - foundBefore * 100);
      game.message = `${currentScene(game).name} restarted — find all 7 again!`;
    } else startRun(game);
    playClickSound();
  } else if (id === 'pause') {
    togglePause(game);
    playClickSound();
  } else if (id === 'mute') {
    toggleMute();
    playClickSound();
  }
}

attachInput(canvas, crosshair, {
  onAnyInput: ensureAudio,
  onMark: handleMark,
  onConfirm: handleConfirm,
  onButton: handleButton,
  onBackdrop: () => { if (game.phase !== 'playing') handleConfirm(); },
});

// Deterministic staging for screenshots: ?shot=cover|market|night|victory
function stageShot(name) {
  shotMode = true;
  const now = performance.now();
  const stage = (level, foundIds, score, timeLeft, hearts, hints, message) => {
    startRun(game);
    startLevel(game, level);
    game.foundIds = new Set(foundIds);
    game.totalFound = foundIds.length;
    game.score = score;
    game.timeLeft = timeLeft;
    game.hearts = hearts;
    game.hintsLeft = hints;
    game.message = message;
    game.lastEvent = null;
  };
  if (name === 'cover') {
    stage(0, ['sun-rays', 'boat-sail', 'lighthouse-stripe'], 375, 94, 3, 2,
      'Found: Lighthouse stripe  +150 — 4 still hiding!');
  } else if (name === 'market') {
    stage(1, ['awning-stripes', 'missing-balloon'], 225, 81, 2, 3,
      'Found: A missing balloon  +125');
  } else if (name === 'night') {
    stage(2, ['moon-phase', 'missing-comet', 'missing-owl', 'telescope', 'tent-colour'],
      900, 47, 3, 1, 'Hint: look near the pulsing ring  (-50)');
    game.hintId = 'campfire';
    game.hintUntil = now + 600000;
  } else if (name === 'victory') {
    stage(3, currentSceneAfter(3), 2450, 38, 2, 1, 'Every twin picture solved!');
    game.phase = 'victory';
    game.totalFound = 28;
    game.totalMisses = 4;
  } else {
    shotMode = false;
  }
}

function currentSceneAfter(level) {
  startLevel(game, level);
  return currentScene(game).differences.map((d) => d.id);
}

const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) stageShot(shot);

let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - previous) / 1000);
  previous = now;
  if (!shotMode) {
    const before = game.phase;
    tickTimer(game, dt);
    announcePhaseSound(before);
    if (game.phase === 'playing' && game.timeLeft <= 10.5) {
      const second = Math.ceil(game.timeLeft);
      if (second !== lastTickSecond) { lastTickSecond = second; playTickSound(); }
    }
  }
  drawFrame(ctx, game, now, crosshair);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
