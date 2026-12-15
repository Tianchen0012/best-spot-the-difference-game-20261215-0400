// scenes-day.js — the two daylight scenes: Harbor Dawn and Orchard Market.
// Each painter draws the same rich picture on both panels; the right panel
// receives a Set of changed difference ids and alters exactly those details.

import {
  PANEL_W, PANEL_H, seededRandom, fillRect, roundedRect, circle, ellipse, triangle,
  strokeLine, skyGradient, drawCloud, drawBird, drawSun, drawTree, drawHouse,
  drawBoat, drawLampPost, drawBunting, drawFlower, drawCat, drawCrate, drawJar,
  drawWaves, drawGrassTufts,
} from './paint.js';

function paintHarborDawn(ctx, changed) {
  const rand = seededRandom(1207);
  skyGradient(ctx, '#7ec8e8', '#bfe6f2', '#ffe3b3', 332);
  drawSun(ctx, 92, 86, 34, '#ffd166', changed.has('sun-rays') ? '#f4845f' : '#ffb703',
    changed.has('sun-rays') ? 8 : 12);
  drawCloud(ctx, 252, 66, 1.0, 'rgba(255,255,255,0.92)');
  drawCloud(ctx, 438, 48, 0.8, 'rgba(255,255,255,0.85)');
  drawCloud(ctx, 150, 150, 0.62, 'rgba(255,255,255,0.7)');
  drawBird(ctx, 286, 118, 1.0, '#33526b');
  drawBird(ctx, 372, 82, 0.8, '#33526b');
  if (!changed.has('missing-bird')) drawBird(ctx, 330, 100, 1.15, '#22384c');
  drawBird(ctx, 486, 132, 0.7, '#33526b');

  // distant headland + shore houses
  ellipse(ctx, 60, 338, 210, 34, '#7fb069');
  ellipse(ctx, 560, 340, 150, 30, '#6a9a58');
  drawHouse(ctx, 26, 332, 74, 66, '#fdf0d5', '#c8553d', true);
  drawHouse(ctx, 116, 334, 84, 78, '#f4e1c1', '#588157', !changed.has('house-window'));
  drawHouse(ctx, 216, 332, 70, 60, '#e8f0e2', '#3d6e8f', true);
  drawTree(ctx, 308, 336, 0.72, '#588157', '#3e6b3a', '#6b4a2f');
  drawBunting(ctx, 30, 252, 282, 244, 26, ['#e63946', '#ffd166', '#2a9d8f', '#f4f1e6'], 9);

  // lighthouse on the right rocks
  ellipse(ctx, 512, 338, 78, 24, '#8d99ae');
  const stripe = changed.has('lighthouse-stripe') ? '#2a9d8f' : '#d64550';
  for (let i = 0; i < 5; i++) {
    const y = 332 - i * 38, w = 46 - i * 4;
    ctx.fillStyle = i % 2 === 0 ? '#f8f4ec' : stripe;
    ctx.beginPath();
    ctx.moveTo(512 - w / 2, y); ctx.lineTo(512 + w / 2, y);
    ctx.lineTo(512 + (w - 4) / 2, y - 38); ctx.lineTo(512 - (w - 4) / 2, y - 38);
    ctx.closePath(); ctx.fill();
  }
  fillRect(ctx, 492, 128, 40, 16, '#2e3448');
  circle(ctx, 512, 120, 13, '#ffe29a');
  triangle(ctx, 490, 112, 512, 92, 534, 112, '#2e3448');
  fillRect(ctx, 503, 262, 18, 26, '#33415e');

  // sea
  const sea = ctx.createLinearGradient(0, 332, 0, 478);
  sea.addColorStop(0, '#3d9db8'); sea.addColorStop(1, '#1d6f8e');
  ctx.fillStyle = sea; ctx.fillRect(0, 332, PANEL_W, 146);
  ellipse(ctx, 92, 356, 58, 7, 'rgba(255,209,102,0.55)');
  ellipse(ctx, 92, 386, 42, 6, 'rgba(255,209,102,0.4)');
  ellipse(ctx, 92, 418, 66, 6, 'rgba(255,209,102,0.3)');
  drawWaves(ctx, 348, 468, 'rgba(255,255,255,0.5)', rand, 5);
  drawBoat(ctx, 168, 398, 1.0, '#8a4b2f', changed.has('boat-sail') ? '#f4845f' : '#2a9d8f', '#e63946');
  drawBoat(ctx, 352, 432, 0.82, '#3d6e8f', '#f4f1e6', '#ffd166');
  drawBoat(ctx, 468, 378, 0.58, '#6a4c93', '#ffd6e0', '#2a9d8f');
  for (const [bx, by] of [[84, 446], [262, 462], [540, 448]]) {
    circle(ctx, bx, by, 9, '#e63946'); fillRect(ctx, bx - 9, by - 3, 18, 6, '#f8f4ec');
  }

  // wooden dock foreground
  fillRect(ctx, 0, 478, PANEL_W, PANEL_H - 478, '#9a6a44');
  for (let x = 0; x < PANEL_W; x += 48) strokeLine(ctx, x, 478, x, PANEL_H, 'rgba(70,45,25,0.45)', 3);
  strokeLine(ctx, 0, 492, PANEL_W, 492, 'rgba(70,45,25,0.35)', 3);
  fillRect(ctx, 0, 470, PANEL_W, 10, '#7a5133');
  const barrel = (x, y) => {
    roundedRect(ctx, x - 17, y - 44, 34, 44, 8, '#a9713f');
    strokeLine(ctx, x - 17, y - 32, x + 17, y - 32, '#5b3a29', 4);
    strokeLine(ctx, x - 17, y - 12, x + 17, y - 12, '#5b3a29', 4);
    ellipse(ctx, x, y - 44, 17, 5, '#c98d54');
  };
  barrel(392, 528); barrel(462, 530);
  if (!changed.has('dock-barrel')) barrel(427, 524);
  drawCrate(ctx, 120, 530, 76, 40, '#b07a45', '#e63946', 7, rand);
  drawCrate(ctx, 204, 532, 64, 34, '#9a6a44', '#f4a261', 6, rand);
  drawLampPost(ctx, 62, 532, 1.0, true);
  drawLampPost(ctx, 548, 532, 1.0, !changed.has('dock-lamp'));
  drawCat(ctx, 308, 528, 1.05, '#e8e3d8', '#9a8f7d');
  // fish sign on a post
  strokeLine(ctx, 250, 528, 250, 470, '#5b3a29', 5);
  roundedRect(ctx, 218, 442, 66, 30, 6, '#fdf0d5');
  ellipse(ctx, 244, 457, 15, 8, '#3d9db8');
  triangle(ctx, 256, 457, 268, 448, 268, 466, '#3d9db8');
  circle(ctx, 236, 455, 2.2, '#22384c');
}

function paintOrchardMarket(ctx, changed) {
  const rand = seededRandom(4411);
  skyGradient(ctx, '#8fd0f0', '#cdeffd', '#fff3c9', 330);
  drawSun(ctx, 528, 74, 30, '#ffd166', '#ffb703', 12);
  drawCloud(ctx, 120, 62, 0.95, 'rgba(255,255,255,0.92)');
  drawCloud(ctx, 330, 46, 0.75, 'rgba(255,255,255,0.85)');
  drawBird(ctx, 238, 96, 0.9, '#33526b');
  drawBird(ctx, 420, 118, 0.75, '#33526b');
  ellipse(ctx, 90, 336, 240, 40, '#8fc97a');
  ellipse(ctx, 530, 338, 220, 38, '#7ab868');
  fillRect(ctx, 0, 330, PANEL_W, PANEL_H - 330, '#a8d68f');
  ellipse(ctx, 300, 540, 330, 66, '#e8d9a8'); // market path
  drawTree(ctx, 330, 348, 1.15, '#4e9a51', '#35703c', '#6b4a2f');
  for (let i = 0; i < 14; i++) {
    circle(ctx, 330 + (rand() - 0.5) * 130, 250 + (rand() - 0.5) * 90, 6, '#e63946');
  }
  drawTree(ctx, 52, 344, 0.8, '#5da85f', '#3e7d44', '#6b4a2f');
  drawBunting(ctx, 70, 150, 300, 132, 30, ['#e63946', '#ffd166', '#2a9d8f', '#f4845f'], 8);
  drawBunting(ctx, 360, 128, 566, 156, 30, ['#2a9d8f', '#f4f1e6', '#e63946', '#ffd166'], 8);

  // left stall with striped awning
  const stall = (x, stripeA, stripeB) => {
    fillRect(ctx, x, 300, 168, 96, '#a9713f');
    fillRect(ctx, x - 6, 292, 180, 14, '#7a5133');
    strokeLine(ctx, x + 8, 396, x + 8, 452, '#5b3a29', 7);
    strokeLine(ctx, x + 160, 396, x + 160, 452, '#5b3a29', 7);
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = i % 2 === 0 ? stripeA : stripeB;
      ctx.beginPath();
      ctx.moveTo(x - 14 + i * 28, 238); ctx.lineTo(x + 14 + i * 28, 238);
      ctx.lineTo(x + 22 + i * 28, 196); ctx.lineTo(x - 6 + i * 28, 196);
      ctx.closePath(); ctx.fill();
      circle(ctx, x + i * 28, 240, 13, i % 2 === 0 ? stripeA : stripeB);
    }
    strokeLine(ctx, x + 6, 238, x + 6, 300, '#5b3a29', 6);
    strokeLine(ctx, x + 162, 238, x + 162, 300, '#5b3a29', 6);
  };
  stall(56, changed.has('awning-stripes') ? '#2a9d8f' : '#e63946', '#f8f4ec');
  stall(392, '#f4a261', '#f8f4ec');
  drawCrate(ctx, 66, 392, 70, 38, '#b07a45', changed.has('apple-crate') ? '#8ac926' : '#e63946', 8, rand);
  drawCrate(ctx, 144, 392, 70, 38, '#9a6a44', '#f4a261', 8, rand);
  drawCrate(ctx, 402, 392, 70, 38, '#b07a45', '#ffd166', 8, rand);
  drawCrate(ctx, 480, 392, 70, 38, '#9a6a44', '#9b5de5', 8, rand);
  drawCrate(ctx, 92, 452, 64, 34, '#9a6a44', '#f15bb5', 6, rand);
  drawCrate(ctx, 452, 452, 64, 34, '#b07a45', '#e63946', 6, rand);

  // signpost between the stalls
  strokeLine(ctx, 312, 452, 312, 330, '#6b4a2f', 8);
  const signColor = changed.has('signpost') ? '#2a9d8f' : '#c8553d';
  ctx.fillStyle = signColor; ctx.beginPath();
  ctx.moveTo(272, 344); ctx.lineTo(338, 344); ctx.lineTo(356, 358); ctx.lineTo(338, 372);
  ctx.lineTo(272, 372); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fdf0d5'; ctx.font = 'bold 17px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center'; ctx.fillText('CIDER', 308, 364);
  roundedRect(ctx, 280, 380, 66, 24, 5, '#fdf0d5');
  ctx.fillStyle = '#5b3a29'; ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.fillText('HONEY', 313, 397);

  // balloons tied to the right stall
  const balloon = (x, y, color) => {
    ellipse(ctx, x, y, 21, 27, color);
    triangle(ctx, x - 5, y + 27, x + 5, y + 27, x, y + 36, color);
    ellipse(ctx, x - 7, y - 10, 6, 10, 'rgba(255,255,255,0.5)');
    ctx.strokeStyle = 'rgba(60,50,80,0.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y + 36);
    ctx.quadraticCurveTo(x - 8, y + 66, 566, 300); ctx.stroke();
  };
  balloon(520, 196, '#e63946');
  balloon(562, 168, '#ffd166');
  if (!changed.has('missing-balloon')) balloon(492, 152, '#2a9d8f');

  // jam jars on a side table, wheelbarrow, cat, flowers
  fillRect(ctx, 238, 446, 104, 10, '#7a5133');
  strokeLine(ctx, 248, 456, 248, 492, '#5b3a29', 6);
  strokeLine(ctx, 332, 456, 332, 492, '#5b3a29', 6);
  drawJar(ctx, 246, 446, 26, 38, 'rgba(220,240,245,0.85)', '#e63946', '#c8553d');
  drawJar(ctx, 280, 446, 26, 44, 'rgba(220,240,245,0.85)',
    changed.has('jam-jar') ? '#8ac926' : '#9b5de5', '#6a4c93');
  drawJar(ctx, 314, 446, 26, 38, 'rgba(220,240,245,0.85)', '#f4a261', '#c8553d');
  ctx.fillStyle = '#588157'; ctx.beginPath();
  ctx.moveTo(150, 478); ctx.lineTo(222, 478); ctx.lineTo(208, 506); ctx.lineTo(164, 506);
  ctx.closePath(); ctx.fill();
  circle(ctx, 186, 516, 13, '#2e3448'); circle(ctx, 186, 516, 5, '#9aa5b8');
  strokeLine(ctx, 214, 490, 240, 472, '#5b3a29', 5);
  for (let i = 0; i < 6; i++) circle(ctx, 162 + rand() * 48, 470 - rand() * 8, 9, '#f4845f');
  drawCat(ctx, 420, 512, 1.1, changed.has('market-cat') ? '#8d99ae' : '#f0a35e', '#8a5a33');
  drawGrassTufts(ctx, 470, 532, '#5da85f', rand, 26);
  const petal = changed.has('flower-bed') ? '#9b5de5' : '#f15bb5';
  for (const fx of [34, 66, 98, 516, 548, 574]) drawFlower(ctx, fx, 524, petal, '#ffd166');
  drawFlower(ctx, 130, 530, '#f4f1e6', '#f4a261');
  drawFlower(ctx, 484, 530, '#f4f1e6', '#f4a261');
}

export const DAY_SCENES = [
  {
    id: 'harbor-dawn', name: 'Harbor Dawn', seconds: 130, paint: paintHarborDawn,
    differences: [
      { id: 'sun-rays', x: 92, y: 86, r: 56, label: 'Sun rays' },
      { id: 'missing-bird', x: 330, y: 100, r: 38, label: 'A missing gull' },
      { id: 'house-window', x: 158, y: 276, r: 42, label: 'Dark house window' },
      { id: 'lighthouse-stripe', x: 512, y: 232, r: 46, label: 'Lighthouse stripe' },
      { id: 'boat-sail', x: 190, y: 356, r: 48, label: 'Sail colour' },
      { id: 'dock-barrel', x: 427, y: 502, r: 40, label: 'A missing barrel' },
      { id: 'dock-lamp', x: 548, y: 436, r: 40, label: 'Unlit dock lamp' },
    ],
  },
  {
    id: 'orchard-market', name: 'Orchard Market', seconds: 120, paint: paintOrchardMarket,
    differences: [
      { id: 'awning-stripes', x: 140, y: 216, r: 58, label: 'Awning stripes' },
      { id: 'missing-balloon', x: 492, y: 152, r: 42, label: 'A missing balloon' },
      { id: 'apple-crate', x: 101, y: 366, r: 44, label: 'Apple crate colour' },
      { id: 'signpost', x: 312, y: 358, r: 46, label: 'Cider sign colour' },
      { id: 'jam-jar', x: 293, y: 420, r: 38, label: 'Jam jar colour' },
      { id: 'market-cat', x: 428, y: 488, r: 42, label: 'Market cat colour' },
      { id: 'flower-bed', x: 66, y: 504, r: 44, label: 'Flower bed colour' },
    ],
  },
];
