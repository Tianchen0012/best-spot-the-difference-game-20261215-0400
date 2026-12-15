// audio.js — synthesized WebAudio sound effects, no audio files.
// A find chimes upward, a miss buzzes low, a hint sparkles, and clearing a
// scene plays a short fanfare. M toggles mute; sounds start on first input.

let audioContext = null;
let muted = false;

export function ensureAudio() {
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (Ctor) audioContext = new Ctor();
  }
  if (audioContext && audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

export function isMuted() { return muted; }
export function toggleMute() { muted = !muted; return muted; }

function tone(freq, startOffset, duration, type, volume, slideTo) {
  if (muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const t0 = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + duration + 0.05);
}

export function playFindSound(combo) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.16, 'sine', 0.22);
  tone(base * 1.335, 0.07, 0.2, 'sine', 0.22);
  tone(base * 2, 0.14, 0.28, 'triangle', 0.18);
}

export function playMissSound() {
  tone(180, 0, 0.28, 'sawtooth', 0.12, 110);
  tone(120, 0.02, 0.3, 'square', 0.06, 80);
}

export function playHintSound() {
  tone(1180, 0, 0.14, 'sine', 0.14);
  tone(1560, 0.09, 0.18, 'sine', 0.14);
  tone(2090, 0.18, 0.26, 'sine', 0.1);
}

export function playClickSound() { tone(520, 0, 0.07, 'triangle', 0.12); }
export function playTickSound() { tone(980, 0, 0.06, 'square', 0.05); }

export function playLevelClearSound() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.2));
  tone(1319, 0.46, 0.5, 'sine', 0.18);
}

export function playGameOverSound() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.36, 'triangle', 0.18));
}

export function playVictorySound() {
  [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.4, 'triangle', 0.2));
  tone(1568, 0.95, 0.7, 'sine', 0.18);
}
