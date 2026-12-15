// scenes-night.js — the two harder scenes: Night Observatory and Cozy Bakery.
// Same contract as scenes-day.js: paint(ctx, changedSet) draws one panel, and
// the changed set names the seven details that differ on the twin panel.

import {
  PANEL_W, PANEL_H, seededRandom, fillRect, roundedRect, circle, ellipse, triangle,
  strokeLine, skyGradient, drawPine, drawLampPost, drawBunting, drawJar, drawStar,
  drawGrassTufts, drawCat,
} from './paint.js';

function paintNightObservatory(ctx, changed) {
  const rand = seededRandom(9021);
  skyGradient(ctx, '#131a3a', '#24305e', '#3d4a7a', 360);
  for (let i = 0; i < 110; i++) {
    const sx = rand() * PANEL_W, sy = rand() * 320, sr = 0.8 + rand() * 1.9;
    circle(ctx, sx, sy, sr, `rgba(255,246,214,${0.45 + rand() * 0.55})`);
  }
  for (const [sx, sy] of [[70, 60], [250, 140], [410, 56], [560, 210], [150, 210]]) {
    drawStar(ctx, sx, sy, 7, '#ffe9a8');
  }
  // moon: full disc, or a crescent when changed
  circle(ctx, 502, 84, 36, '#f7ead1');
  circle(ctx, 488, 72, 7, '#e3d3ae'); circle(ctx, 514, 96, 5, '#e3d3ae');
  circle(ctx, 506, 66, 4, '#e3d3ae');
  if (changed.has('moon-phase')) circle(ctx, 522, 74, 32, '#1a2347');
  if (!changed.has('missing-comet')) {
    const tail = ctx.createLinearGradient(120, 52, 196, 104);
    tail.addColorStop(0, 'rgba(160,220,255,0)');
    tail.addColorStop(1, 'rgba(200,240,255,0.9)');
    ctx.fillStyle = tail; ctx.beginPath();
    ctx.moveTo(116, 44); ctx.lineTo(198, 96); ctx.lineTo(206, 110); ctx.lineTo(128, 64);
    ctx.closePath(); ctx.fill();
    circle(ctx, 202, 104, 8, '#eaf7ff');
  }
  ellipse(ctx, 120, 372, 280, 46, '#26355c');
  ellipse(ctx, 520, 376, 240, 42, '#2c3d68');
  fillRect(ctx, 0, 368, PANEL_W, PANEL_H - 368, '#31406b');
  ellipse(ctx, 300, 548, 320, 70, '#3a4c7d');

  // observatory dome on its hill, warm slit window
  fillRect(ctx, 356, 300, 150, 84, '#5b6b96');
  ctx.fillStyle = '#8d99c4'; ctx.beginPath();
  ctx.arc(431, 302, 78, Math.PI, 0); ctx.closePath(); ctx.fill();
  fillRect(ctx, 416, 226, 30, 78, '#2b3557');
  fillRect(ctx, 421, 232, 20, 66, '#ffd166');
  fillRect(ctx, 378, 330, 26, 54, '#3a2c22');
  circle(ctx, 398, 358, 3, '#ffd166');
  fillRect(ctx, 452, 322, 34, 30, '#ffe29a');
  strokeLine(ctx, 469, 322, 469, 352, '#5b6b96', 3);
  for (let i = 0; i < 6; i++) fillRect(ctx, 362 + i * 24, 292, 14, 8, '#46557e');

  // brass telescope on a tripod, aimed at the moon
  const scope = changed.has('telescope') ? '#2a9d8f' : '#c98d54';
  ctx.save(); ctx.translate(300, 330); ctx.rotate(-0.62);
  roundedRect(ctx, -14, -13, 118, 26, 12, scope);
  roundedRect(ctx, 88, -17, 26, 34, 8, '#8a5a33');
  roundedRect(ctx, -34, -8, 24, 16, 7, '#5b3a29');
  circle(ctx, 112, 0, 10, '#bfe6f2');
  ctx.restore();
  strokeLine(ctx, 300, 342, 268, 412, '#4a3826', 7);
  strokeLine(ctx, 300, 342, 334, 412, '#4a3826', 7);
  strokeLine(ctx, 300, 342, 300, 416, '#4a3826', 7);
  circle(ctx, 300, 340, 9, '#2e3448');

  // pines, owl on a branch, fence, lanterns
  drawPine(ctx, 44, 420, 1.25, '#2e5d4b', '#234a3c', '#4a3826');
  drawPine(ctx, 556, 428, 1.1, '#2e5d4b', '#234a3c', '#4a3826');
  drawPine(ctx, 196, 396, 0.8, '#35705a', '#2a5a47', '#4a3826');
  strokeLine(ctx, 84, 262, 168, 244, '#4a3826', 9);
  strokeLine(ctx, 120, 254, 142, 228, '#4a3826', 6);
  if (!changed.has('missing-owl')) {
    ellipse(ctx, 126, 224, 17, 22, '#8a6a4a');
    circle(ctx, 126, 206, 14, '#a37f57');
    circle(ctx, 120, 204, 6, '#f7ead1'); circle(ctx, 132, 204, 6, '#f7ead1');
    circle(ctx, 120, 204, 2.8, '#22223a'); circle(ctx, 132, 204, 2.8, '#22223a');
    triangle(ctx, 122, 210, 130, 210, 126, 216, '#f4a261');
    ellipse(ctx, 126, 230, 10, 13, '#c9ab7e');
  }
  for (let x = 16; x < PANEL_W; x += 44) fillRect(ctx, x, 428, 7, 34, '#4a546e');
  fillRect(ctx, 0, 438, PANEL_W, 6, '#4a546e');
  drawBunting(ctx, 60, 392, 268, 378, 24, ['#ffd166', '#f4845f', '#2a9d8f', '#f15bb5'], 7);

  // tent, campfire, logs, mushrooms, lantern post
  const tent = changed.has('tent-colour') ? '#9b5de5' : '#e8833a';
  triangle(ctx, 66, 512, 150, 420, 234, 512, tent);
  triangle(ctx, 118, 512, 150, 452, 182, 512, '#5b3a29');
  triangle(ctx, 150, 420, 234, 512, 196, 512, 'rgba(0,0,0,0.18)');
  strokeLine(ctx, 150, 420, 150, 404, '#4a3826', 4);
  triangle(ctx, 150, 404, 150, 418, 172, 411, '#ffd166');
  const flame = changed.has('campfire') ? '#4cc9f0' : '#f4845f';
  ellipse(ctx, 316, 506, 40, 10, '#3a2c22');
  strokeLine(ctx, 288, 510, 344, 498, '#6b4a2f', 9);
  strokeLine(ctx, 290, 498, 342, 510, '#8a5a33', 9);
  ctx.fillStyle = flame; ctx.beginPath();
  ctx.moveTo(316, 440); ctx.quadraticCurveTo(344, 482, 332, 504);
  ctx.quadraticCurveTo(316, 516, 300, 504); ctx.quadraticCurveTo(288, 480, 316, 440);
  ctx.fill();
  ctx.fillStyle = '#ffd166'; ctx.beginPath();
  ctx.moveTo(316, 468); ctx.quadraticCurveTo(332, 490, 326, 504);
  ctx.quadraticCurveTo(316, 512, 306, 504); ctx.quadraticCurveTo(300, 488, 316, 468);
  ctx.fill();
  circle(ctx, 316, 496, 9, '#fff3c9');
  for (const [mx, my, ms] of [[500, 516, 1], [532, 524, 0.75], [468, 526, 0.6]]) {
    fillRect(ctx, mx - 5 * ms, my - 16 * ms, 10 * ms, 16 * ms, '#f4ead8');
    ctx.fillStyle = changed.has('mushrooms') ? '#2a9d8f' : '#d64550';
    ctx.beginPath(); ctx.arc(mx, my - 16 * ms, 16 * ms, Math.PI, 0); ctx.closePath(); ctx.fill();
    circle(ctx, mx - 6 * ms, my - 24 * ms, 3 * ms, '#fff');
    circle(ctx, mx + 5 * ms, my - 28 * ms, 2.4 * ms, '#fff');
  }
  drawLampPost(ctx, 420, 524, 0.92, true);
  drawGrassTufts(ctx, 492, 534, '#4a6396', rand, 22);
  drawCat(ctx, 248, 528, 0.95, '#3a3f5c', '#22263e');
}

function paintCozyBakery(ctx, changed) {
  const rand = seededRandom(7331);
  fillRect(ctx, 0, 0, PANEL_W, 400, '#f6e3c5');
  for (let x = 0; x < PANEL_W; x += 60) strokeLine(ctx, x, 0, x, 400, 'rgba(190,150,100,0.25)', 2);
  fillRect(ctx, 0, 400, PANEL_W, PANEL_H - 400, '#b07a45');
  for (let x = -40; x < PANEL_W; x += 72) strokeLine(ctx, x, PANEL_H, x + 60, 400, 'rgba(90,55,30,0.4)', 3);
  ellipse(ctx, 300, 500, 210, 34, '#c8553d');
  ellipse(ctx, 300, 500, 168, 25, '#e8833a');
  ellipse(ctx, 300, 500, 120, 17, '#f2c078');

  // arched window with curtains and a moon outside
  roundedRect(ctx, 262, 52, 132, 168, 60, '#8a5a33');
  roundedRect(ctx, 272, 62, 112, 148, 52, '#2b3a67');
  for (let i = 0; i < 22; i++) circle(ctx, 282 + rand() * 92, 72 + rand() * 120, 1.6, '#ffe9a8');
  circle(ctx, 352, 104, 17, '#f7ead1');
  circle(ctx, 360, 98, 14, '#2b3a67');
  strokeLine(ctx, 328, 62, 328, 210, '#8a5a33', 6);
  strokeLine(ctx, 272, 138, 384, 138, '#8a5a33', 6);
  const curtain = changed.has('curtains') ? '#2a9d8f' : '#d64550';
  ctx.fillStyle = curtain; ctx.beginPath();
  ctx.moveTo(262, 52); ctx.lineTo(302, 52); ctx.quadraticCurveTo(288, 140, 296, 220);
  ctx.lineTo(262, 220); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(394, 52); ctx.lineTo(354, 52); ctx.quadraticCurveTo(368, 140, 360, 220);
  ctx.lineTo(394, 220); ctx.closePath(); ctx.fill();
  drawBunting(ctx, 30, 36, 570, 36, 34, ['#e63946', '#ffd166', '#2a9d8f', '#f4845f', '#f15bb5'], 11);

  // wall clock: hands tell a different time when changed
  circle(ctx, 492, 118, 42, '#8a5a33');
  circle(ctx, 492, 118, 36, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 492 + Math.cos(a) * 29, 118 + Math.sin(a) * 29, i % 3 === 0 ? 3 : 1.8, '#5b3a29');
  }
  const hourA = changed.has('wall-clock') ? -0.5 : -2.2;
  const minA = changed.has('wall-clock') ? 2.4 : 0.6;
  strokeLine(ctx, 492, 118, 492 + Math.cos(hourA) * 18, 118 + Math.sin(hourA) * 18, '#3a2c22', 5);
  strokeLine(ctx, 492, 118, 492 + Math.cos(minA) * 27, 118 + Math.sin(minA) * 27, '#3a2c22', 3.5);
  circle(ctx, 492, 118, 4, '#d64550');

  // shelves of jars and tins on the left
  for (const shelfY of [176, 262]) {
    fillRect(ctx, 28, shelfY, 196, 10, '#8a5a33');
    triangle(ctx, 40, shelfY + 10, 40, shelfY + 30, 60, shelfY + 10, '#6b4a2f');
    triangle(ctx, 212, shelfY + 10, 212, shelfY + 30, 192, shelfY + 10, '#6b4a2f');
  }
  drawJar(ctx, 40, 176, 30, 46, 'rgba(220,240,245,0.85)',
    changed.has('shelf-jar') ? '#8ac926' : '#e63946', '#c8553d');
  drawJar(ctx, 82, 176, 30, 52, 'rgba(220,240,245,0.85)', '#f4a261', '#8a5a33');
  drawJar(ctx, 124, 176, 30, 44, 'rgba(220,240,245,0.85)', '#ffd166', '#c8553d');
  roundedRect(ctx, 166, 132, 44, 44, 6, '#2a9d8f');
  circle(ctx, 188, 154, 13, '#fdf0d5'); drawStar(ctx, 188, 154, 8, '#e8833a');
  drawJar(ctx, 42, 262, 30, 48, 'rgba(220,240,245,0.85)', '#9b5de5', '#6a4c93');
  drawJar(ctx, 84, 262, 30, 42, 'rgba(220,240,245,0.85)', '#f15bb5', '#c8553d');
  roundedRect(ctx, 126, 218, 40, 44, 6, '#e8833a');
  circle(ctx, 146, 240, 12, '#fdf0d5'); circle(ctx, 146, 240, 6, '#d64550');
  drawJar(ctx, 178, 262, 30, 50, 'rgba(220,240,245,0.85)', '#8ac926', '#588157');

  // hanging pans from a rail
  strokeLine(ctx, 420, 196, 580, 196, '#5b3a29', 5);
  const pan = (x, r, color) => {
    strokeLine(ctx, x, 196, x, 222, '#5b3a29', 4);
    circle(ctx, x, 222 + r, r, color);
    circle(ctx, x, 222 + r, r * 0.68, 'rgba(255,255,255,0.28)');
  };
  pan(448, 24, '#8d99ae');
  if (!changed.has('hanging-pan')) pan(502, 20, '#b5651d');
  pan(552, 26, '#6b7a90');

  // brick oven with a fire glow
  roundedRect(ctx, 436, 300, 140, 128, 16, '#a8573f');
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 4; col++) {
      fillRect(ctx, 444 + col * 33 + (row % 2) * 14, 308 + row * 24, 28, 18,
        row % 2 ? '#b56547' : '#9c4f38');
    }
  }
  ctx.fillStyle = '#3a2c22'; ctx.beginPath();
  ctx.arc(506, 392, 40, Math.PI, 0); ctx.lineTo(546, 428); ctx.lineTo(466, 428);
  ctx.closePath(); ctx.fill();
  const ovenGlow = changed.has('oven-fire') ? '#4cc9f0' : '#f4845f';
  ellipse(ctx, 506, 414, 30, 14, ovenGlow);
  ellipse(ctx, 506, 418, 18, 9, changed.has('oven-fire') ? '#bfe6f2' : '#ffd166');
  if (!changed.has('oven-fire')) {
    ctx.fillStyle = '#ffd166'; ctx.beginPath();
    ctx.moveTo(506, 384); ctx.quadraticCurveTo(520, 404, 512, 416);
    ctx.quadraticCurveTo(506, 422, 500, 416); ctx.quadraticCurveTo(492, 402, 506, 384);
    ctx.fill();
  }
  fillRect(ctx, 428, 428, 156, 10, '#7a5133');

  // counter with cakes, bread and a teapot
  fillRect(ctx, 36, 392, 368, 16, '#8a5a33');
  fillRect(ctx, 48, 408, 344, 66, '#c98d54');
  for (let x = 84; x < 392; x += 52) strokeLine(ctx, x, 412, x, 470, 'rgba(90,55,30,0.35)', 3);
  const cake = (x, tiers, icing) => {
    fillRect(ctx, x - 34, 384, 68, 8, '#e8e3d8');
    for (let i = 0; i < tiers; i++) {
      const w = 58 - i * 14, y = 384 - (i + 1) * 22;
      roundedRect(ctx, x - w / 2, y, w, 22, 5, i % 2 ? '#fdf0d5' : icing);
      for (let d = 0; d < 5; d++) circle(ctx, x - w / 2 + 7 + d * (w - 14) / 4, y + 4, 4, '#fff');
    }
    return 384 - tiers * 22;
  };
  const topY = cake(110, 3, '#f15bb5');
  if (!changed.has('cake-cherry')) {
    circle(ctx, 110, topY - 6, 8, '#d90429');
    strokeLine(ctx, 110, topY - 12, 118, topY - 22, '#3e7d44', 3);
  }
  cake(206, 2, '#8ac926');
  const loaves = changed.has('bread-loaves') ? 2 : 3;
  for (let i = 0; i < loaves; i++) {
    const lx = 282 + i * 44;
    ellipse(ctx, lx, 378, 24, 14, '#d99a4e');
    for (const cut of [-10, 0, 10]) {
      strokeLine(ctx, lx + cut - 4, 368, lx + cut + 4, 374, '#a9713f', 3);
    }
  }
  ellipse(ctx, 382, 372, 20, 16, '#2a9d8f');           // teapot
  triangle(ctx, 362, 366, 348, 356, 364, 380, '#2a9d8f');
  ctx.strokeStyle = '#2a9d8f'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(404, 370, 10, -1.1, 1.1); ctx.stroke();
  circle(ctx, 382, 354, 5, '#1d6f5f');
  for (const cx of [66, 160, 248, 340]) {              // mugs on the counter edge
    roundedRect(ctx, cx, 420, 22, 18, 4, ['#e63946', '#ffd166', '#2a9d8f', '#9b5de5'][cx % 4]);
  }
  // sleeping cat and a potted plant by the oven
  drawCat(ctx, 512, 492, 1.15, '#f0a35e', '#8a5a33');
  fillRect(ctx, 60, 486, 40, 34, '#c8553d');
  fillRect(ctx, 54, 478, 52, 12, '#a8432f');
  for (const [lx, ly] of [[80, 448], [58, 458], [102, 458], [68, 438], [94, 438]]) {
    ellipse(ctx, lx, ly, 10, 20, '#4e9a51');
  }
  circle(ctx, 80, 452, 6, '#f15bb5'); circle(ctx, 62, 466, 5, '#ffd166');
  circle(ctx, 100, 466, 5, '#f15bb5');
}

export const NIGHT_SCENES = [
  {
    id: 'night-observatory', name: 'Night Observatory', seconds: 110, paint: paintNightObservatory,
    differences: [
      { id: 'moon-phase', x: 502, y: 84, r: 48, label: 'Moon phase' },
      { id: 'missing-comet', x: 178, y: 88, r: 46, label: 'A missing comet' },
      { id: 'missing-owl', x: 126, y: 218, r: 40, label: 'A missing owl' },
      { id: 'telescope', x: 330, y: 306, r: 50, label: 'Telescope colour' },
      { id: 'tent-colour', x: 150, y: 466, r: 52, label: 'Tent colour' },
      { id: 'campfire', x: 316, y: 478, r: 44, label: 'Campfire flame' },
      { id: 'mushrooms', x: 500, y: 500, r: 44, label: 'Mushroom caps' },
    ],
  },
  {
    id: 'cozy-bakery', name: 'Cozy Bakery', seconds: 100, paint: paintCozyBakery,
    differences: [
      { id: 'curtains', x: 328, y: 128, r: 62, label: 'Curtain colour' },
      { id: 'wall-clock', x: 492, y: 118, r: 48, label: 'Clock time' },
      { id: 'shelf-jar', x: 55, y: 150, r: 38, label: 'Shelf jar colour' },
      { id: 'hanging-pan', x: 502, y: 244, r: 38, label: 'A missing pan' },
      { id: 'cake-cherry', x: 110, y: 312, r: 40, label: 'A missing cherry' },
      { id: 'bread-loaves', x: 326, y: 376, r: 52, label: 'Bread loaf count' },
      { id: 'oven-fire', x: 506, y: 400, r: 46, label: 'Oven fire' },
    ],
  },
];
