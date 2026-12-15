// render.js — draws the whole 1280x800 frame: HUD with the big remaining
// counter, the two twin panels with found rings, hint pulse, miss crosses,
// found-label chips, buttons and the title / clear / game-over overlays.

import { PANEL_W, PANEL_H, circle, roundedRect, fillRect, ring, strokeLine } from './paint.js';
import { SCENES, currentScene, remainingCount } from './state.js';
import { isMuted } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_Y = 106;
export const LEFT_X = 24;
export const RIGHT_X = 656;

export const BUTTONS = [
  { id: 'hint', label: 'Hint (H)', x: 838, y: 724, w: 128, h: 48 },
  { id: 'restart', label: 'Restart (R)', x: 978, y: 724, w: 140, h: 48 },
  { id: 'pause', label: 'Pause (P)', x: 1130, y: 724, w: 126, h: 48 },
];

export function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return null;
  if (x >= LEFT_X && x <= LEFT_X + PANEL_W) return { side: 'left', px: x - LEFT_X, py: y - PANEL_Y };
  if (x >= RIGHT_X && x <= RIGHT_X + PANEL_W) return { side: 'right', px: x - RIGHT_X, py: y - PANEL_Y };
  return null;
}

function text(ctx, str, x, y, size, color, align = 'left', weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawHeart(ctx, x, y, filled) {
  ctx.fillStyle = filled ? '#ef476f' : 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.moveTo(x, y + 10);
  ctx.bezierCurveTo(x - 16, y - 4, x - 9, y - 16, x, y - 7);
  ctx.bezierCurveTo(x + 9, y - 16, x + 16, y - 4, x, y + 10);
  ctx.fill();
}

function drawHud(ctx, game, now) {
  const bg = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  bg.addColorStop(0, '#232c52'); bg.addColorStop(1, '#171e3a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  text(ctx, 'TWINLIGHT', 28, 34, 34, '#ffd166');
  text(ctx, 'spot the seven', 30, 66, 17, '#aebadd', 'left', 'normal');
  const scene = currentScene(game);
  text(ctx, `Scene ${game.levelIndex + 1} / ${SCENES.length}`, 300, 32, 19, '#e8ecff');
  text(ctx, scene.name, 300, 62, 24, '#ffffff');

  // the big remaining counter, dead centre so it reads at a glance
  const left = remainingCount(game);
  const urgent = left <= 2 && game.phase === 'playing';
  const pulse = urgent ? 1 + Math.sin(now / 160) * 0.04 : 1;
  ctx.save(); ctx.translate(640, 48); ctx.scale(pulse, pulse);
  roundedRect(ctx, -118, -38, 236, 76, 38, left === 0 ? '#2a9d8f' : '#e63946');
  roundedRect(ctx, -118, -38, 236, 76, 38, 'rgba(255,255,255,0.0)');
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-118, -38, 236, 76, 38); ctx.stroke();
  text(ctx, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 0, -6, left === 0 ? 31 : 40, '#ffffff', 'center');
  text(ctx, `${game.foundIds.size} of ${scene.differences.length} differences found`,
    0, 24, 15, 'rgba(255,255,255,0.9)', 'center', 'normal');
  ctx.restore();

  text(ctx, 'SCORE', 812, 28, 15, '#aebadd');
  text(ctx, String(game.score), 812, 58, 32, '#ffffff');
  const secs = Math.ceil(game.timeLeft);
  const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, '0');
  text(ctx, 'TIME', 940, 28, 15, '#aebadd');
  text(ctx, `${mm}:${ss}`, 940, 58, 32, game.timeLeft <= 15 && game.phase === 'playing' ? '#ef476f' : '#ffffff');
  roundedRect(ctx, 940, 80, 120, 8, 4, 'rgba(255,255,255,0.16)');
  const frac = Math.max(0, game.timeLeft / scene.seconds);
  roundedRect(ctx, 940, 80, 120 * frac, 8, 4, frac < 0.18 ? '#ef476f' : '#2a9d8f');
  for (let i = 0; i < 3; i++) drawHeart(ctx, 1104 + i * 38, 42, i < game.hearts);
  text(ctx, `Hints ${'✦'.repeat(game.hintsLeft)}${'·'.repeat(Math.max(0, 3 - game.hintsLeft))}`,
    1086, 74, 17, '#ffd166');
  if (isMuted()) text(ctx, 'muted (M)', 1180, 74, 14, '#aebadd');
}

function drawPanel(ctx, game, originX, changed, label, now, crosshair) {
  const scene = currentScene(game);
  roundedRect(ctx, originX - 6, PANEL_Y - 6, PANEL_W + 12, PANEL_H + 12, 14, '#0e1330');
  ctx.save();
  ctx.beginPath(); ctx.roundRect(originX, PANEL_Y, PANEL_W, PANEL_H, 10); ctx.clip();
  ctx.translate(originX, PANEL_Y);
  scene.paint(ctx, changed);
  // found rings on both twins
  for (const diff of scene.differences) {
    if (!game.foundIds.has(diff.id)) continue;
    const pop = game.lastEvent && game.lastEvent.id === diff.id
      ? Math.max(0, 1 - (now - game.lastEvent.at) / 450) : 0;
    const r = diff.r * 0.82 + pop * 16;
    ring(ctx, diff.x, diff.y, r, 'rgba(255,255,255,0.95)', 7);
    ring(ctx, diff.x, diff.y, r, '#06d6a0', 4);
    circle(ctx, diff.x + r * 0.72, diff.y - r * 0.72, 13, '#06d6a0');
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(diff.x + r * 0.72 - 6, diff.y - r * 0.72);
    ctx.lineTo(diff.x + r * 0.72 - 1.5, diff.y - r * 0.72 + 5);
    ctx.lineTo(diff.x + r * 0.72 + 7, diff.y - r * 0.72 - 5);
    ctx.stroke();
  }
  // pulsing hint ring
  if (game.hintId && now < game.hintUntil) {
    const diff = scene.differences.find((d) => d.id === game.hintId);
    if (diff && !game.foundIds.has(diff.id)) {
      const r = diff.r + 10 + Math.sin(now / 130) * 7;
      ctx.setLineDash([10, 8]);
      ring(ctx, diff.x, diff.y, r, '#ffd166', 5);
      ctx.setLineDash([]);
    }
  }
  // fading miss cross
  if (game.lastEvent && game.lastEvent.kind === 'miss') {
    const age = now - game.lastEvent.at;
    if (age < 700) {
      const a = 1 - age / 700, s = 16;
      const { x, y } = game.lastEvent;
      strokeLine(ctx, x - s, y - s, x + s, y + s, `rgba(230,57,70,${a})`, 7);
      strokeLine(ctx, x + s, y - s, x - s, y + s, `rgba(230,57,70,${a})`, 7);
    }
  }
  if (crosshair && crosshair.visible) {
    const { px, py } = crosshair;
    ring(ctx, px, py, 22, '#ffffff', 3);
    ring(ctx, px, py, 22, '#e63946', 1.6);
    strokeLine(ctx, px - 30, py, px - 12, py, '#ffffff', 3);
    strokeLine(ctx, px + 12, py, px + 30, py, '#ffffff', 3);
    strokeLine(ctx, px, py - 30, px, py - 12, '#ffffff', 3);
    strokeLine(ctx, px, py + 12, px, py + 30, '#ffffff', 3);
  }
  ctx.restore();
  roundedRect(ctx, originX + 14, PANEL_Y + 12, 118, 30, 15, 'rgba(14,19,48,0.72)');
  text(ctx, label, originX + 73, PANEL_Y + 28, 16, '#ffffff', 'center');
}

function drawBottomBar(ctx, game) {
  const scene = currentScene(game);
  text(ctx, game.message || 'Click a difference on either picture', 28, 676, 21, '#ffe9a8');
  // found-label chips: what you have already spotted, named
  let chipX = 28;
  for (const diff of scene.differences) {
    const found = game.foundIds.has(diff.id);
    const label = found ? `✓ ${diff.label}` : '? ? ?';
    ctx.font = 'bold 14px "Trebuchet MS", sans-serif';
    const w = ctx.measureText(label).width + 22;
    if (chipX + w > 820) break;
    roundedRect(ctx, chipX, 700, w, 30, 15, found ? '#14532d' : 'rgba(255,255,255,0.10)');
    text(ctx, label, chipX + w / 2, 716, 14, found ? '#7bf1c0' : '#8b96bd', 'center');
    chipX += w + 8;
  }
  text(ctx, 'Click either picture · Arrows + Enter mark · H hint · R restart · P pause · M mute',
    28, 756, 16, '#aebadd', 'left', 'normal');
  // scene progress dots
  for (let i = 0; i < SCENES.length; i++) {
    circle(ctx, 52 + i * 34, 786, 9, i < game.levelIndex ? '#06d6a0'
      : i === game.levelIndex ? '#ffd166' : 'rgba(255,255,255,0.2)');
    text(ctx, String(i + 1), 52 + i * 34, 787, 12, '#171e3a', 'center');
  }
  for (const btn of BUTTONS) {
    const dim = btn.id === 'hint' && game.hintsLeft <= 0;
    roundedRect(ctx, btn.x, btn.y, btn.w, btn.h, 12, dim ? '#39406b' : '#2a9d8f');
    text(ctx, btn.id === 'hint' ? `Hint ✦×${game.hintsLeft} (H)` : btn.label,
      btn.x + btn.w / 2, btn.y + btn.h / 2 + 1, 18, dim ? '#8b96bd' : '#ffffff', 'center');
  }
}

function drawOverlay(ctx, game) {
  if (game.phase === 'playing') return;
  ctx.fillStyle = 'rgba(10,14,34,0.62)';
  ctx.fillRect(0, PANEL_Y, VIEW_W, PANEL_H + 12);
  roundedRect(ctx, 340, 252, 600, 300, 22, 'rgba(23,30,58,0.96)');
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(340, 252, 600, 300, 22); ctx.stroke();
  const cx = 640;
  if (game.phase === 'title') {
    text(ctx, 'TWINLIGHT', cx, 318, 52, '#ffd166', 'center');
    text(ctx, 'Spot the Seven', cx, 362, 30, '#ffffff', 'center');
    text(ctx, 'Two near-identical pictures. Seven differences hide in each pair.', cx, 404, 19, '#dbe2ff', 'center', 'normal');
    text(ctx, 'Click a difference on either picture before time runs out.', cx, 432, 19, '#dbe2ff', 'center', 'normal');
    text(ctx, 'Wrong clicks cost a heart and 5 seconds. Four scenes to clear.', cx, 460, 19, '#dbe2ff', 'center', 'normal');
    roundedRect(ctx, cx - 130, 482, 260, 52, 26, '#e63946');
    text(ctx, '▶  START  (Enter)', cx, 509, 24, '#ffffff', 'center');
  } else if (game.phase === 'paused') {
    text(ctx, 'PAUSED', cx, 360, 48, '#ffffff', 'center');
    text(ctx, 'Press P or click to keep hunting', cx, 420, 21, '#dbe2ff', 'center', 'normal');
  } else if (game.phase === 'level-clear') {
    text(ctx, '★ SCENE CLEAR ★', cx, 330, 44, '#06d6a0', 'center');
    text(ctx, game.message, cx, 386, 22, '#ffffff', 'center');
    text(ctx, `Score ${game.score} · Hearts ${game.hearts} · Hints left ${game.hintsLeft}`,
      cx, 428, 20, '#dbe2ff', 'center', 'normal');
    roundedRect(ctx, cx - 150, 462, 300, 52, 26, '#2a9d8f');
    text(ctx, `NEXT SCENE ▶  (Enter)`, cx, 489, 23, '#ffffff', 'center');
  } else if (game.phase === 'game-over') {
    text(ctx, 'GAME OVER', cx, 330, 48, '#ef476f', 'center');
    text(ctx, `${game.message} in ${currentScene(game).name} — ${remainingCount(game)} still hidden`,
      cx, 386, 21, '#ffffff', 'center');
    text(ctx, `Score ${game.score} · Found ${game.totalFound} differences in all`,
      cx, 428, 20, '#dbe2ff', 'center', 'normal');
    roundedRect(ctx, cx - 130, 462, 260, 52, 26, '#e63946');
    text(ctx, '↻  TRY AGAIN  (R)', cx, 489, 23, '#ffffff', 'center');
  } else if (game.phase === 'victory') {
    text(ctx, '🏆 MASTER OF TWINS 🏆', cx, 330, 42, '#ffd166', 'center');
    text(ctx, 'All four scenes solved — every difference found!', cx, 386, 22, '#ffffff', 'center');
    text(ctx, `Final score ${game.score} · ${game.totalFound} finds · ${game.totalMisses} misses`,
      cx, 428, 20, '#dbe2ff', 'center', 'normal');
    roundedRect(ctx, cx - 140, 462, 280, 52, 26, '#2a9d8f');
    text(ctx, '↻  PLAY AGAIN  (R)', cx, 489, 23, '#ffffff', 'center');
  }
}

export function drawFrame(ctx, game, now, crosshair) {
  drawHud(ctx, game, now);
  const scene = currentScene(game);
  const changed = new Set(scene.differences.map((d) => d.id));
  const leftCross = crosshair && crosshair.side === 'left' ? crosshair : null;
  const rightCross = crosshair && crosshair.side === 'right' ? crosshair : null;
  drawPanel(ctx, game, LEFT_X, new Set(), 'ORIGINAL', now, leftCross);
  drawPanel(ctx, game, RIGHT_X, changed, 'THE TWIN', now, rightCross);
  drawBottomBar(ctx, game);
  drawOverlay(ctx, game);
}
