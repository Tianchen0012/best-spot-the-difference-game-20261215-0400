// paint.js — small canvas drawing primitives shared by every scene painter.
// All scene art is original vector drawing: no images, no network, no fonts
// beyond the system stack. Coordinates live in one panel's 600x540 space.

export const PANEL_W = 600;
export const PANEL_H = 540;

// Deterministic pseudo-random source so decorative detail (stars, waves,
// grass, fruit) lands in exactly the same place on both twin panels.
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fillRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
}

export function roundedRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath(); ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function skyGradient(ctx, top, middle, bottom, horizonY) {
  const g = ctx.createLinearGradient(0, 0, 0, horizonY);
  g.addColorStop(0, top); g.addColorStop(0.6, middle); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, PANEL_W, horizonY);
}

export function drawCloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [-28, 6, 19], [28, 6, 21], [-12, -10, 20], [14, -8, 17]]) {
    ctx.beginPath(); ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillRect(x - 44 * scale, y, 88 * scale, 14 * scale);
}

export function drawBird(ctx, x, y, scale, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 3 * scale; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function drawSun(ctx, x, y, r, core, rayColor, rayCount) {
  ctx.strokeStyle = rayColor; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < rayCount; i++) {
    const a = (i / rayCount) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7));
    ctx.lineTo(x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20));
    ctx.stroke();
  }
  circle(ctx, x, y, r, core);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.55, 'rgba(255,255,255,0.35)');
}

export function drawTree(ctx, x, y, scale, leaf, leafDark, trunk) {
  fillRect(ctx, x - 6 * scale, y - 52 * scale, 12 * scale, 52 * scale, trunk);
  for (const [dx, dy, r, c] of [[0, -86, 40, leaf], [-32, -62, 29, leafDark], [32, -62, 29, leaf],
                                [-14, -104, 27, leafDark], [16, -108, 25, leaf]]) {
    circle(ctx, x + dx * scale, y + dy * scale, r * scale, c);
  }
}

export function drawPine(ctx, x, y, scale, green, greenDark, trunk) {
  fillRect(ctx, x - 5 * scale, y - 26 * scale, 10 * scale, 26 * scale, trunk);
  triangle(ctx, x, y - 128 * scale, x - 34 * scale, y - 62 * scale, x + 34 * scale, y - 62 * scale, greenDark);
  triangle(ctx, x, y - 104 * scale, x - 40 * scale, y - 34 * scale, x + 40 * scale, y - 34 * scale, green);
  triangle(ctx, x, y - 78 * scale, x - 46 * scale, y - 8 * scale, x + 46 * scale, y - 8 * scale, greenDark);
}

export function drawHouse(ctx, x, y, w, h, wall, roof, litWindow) {
  fillRect(ctx, x, y - h, w, h, wall);
  triangle(ctx, x - 8, y - h, x + w / 2, y - h - h * 0.55, x + w + 8, y - h, roof);
  fillRect(ctx, x + w * 0.4, y - h * 0.52, w * 0.2, h * 0.52, '#5b3a29');
  circle(ctx, x + w * 0.55, y - h * 0.26, 2.5, '#ffd166');
  const win = litWindow ? '#ffe29a' : '#33415e';
  fillRect(ctx, x + w * 0.12, y - h * 0.78, w * 0.2, h * 0.26, win);
  fillRect(ctx, x + w * 0.68, y - h * 0.78, w * 0.2, h * 0.26, win);
  strokeLine(ctx, x + w * 0.22, y - h * 0.78, x + w * 0.22, y - h * 0.52, '#8a6a4a', 2);
  strokeLine(ctx, x + w * 0.78, y - h * 0.78, x + w * 0.78, y - h * 0.52, '#8a6a4a', 2);
}

export function drawBoat(ctx, x, y, scale, hull, sail, flag) {
  ctx.fillStyle = hull; ctx.beginPath();
  ctx.moveTo(x - 52 * scale, y); ctx.lineTo(x + 52 * scale, y);
  ctx.lineTo(x + 36 * scale, y + 22 * scale); ctx.lineTo(x - 36 * scale, y + 22 * scale);
  ctx.closePath(); ctx.fill();
  strokeLine(ctx, x, y, x, y - 78 * scale, '#6b4a2f', 4 * scale);
  triangle(ctx, x + 4 * scale, y - 76 * scale, x + 4 * scale, y - 6 * scale, x + 44 * scale, y - 6 * scale, sail);
  triangle(ctx, x - 4 * scale, y - 66 * scale, x - 4 * scale, y - 6 * scale, x - 34 * scale, y - 6 * scale, '#f4f1e6');
  triangle(ctx, x, y - 78 * scale, x, y - 64 * scale, x + 20 * scale, y - 71 * scale, flag);
  circle(ctx, x - 22 * scale, y + 9 * scale, 4 * scale, '#ffe29a');
  circle(ctx, x + 2 * scale, y + 9 * scale, 4 * scale, '#ffe29a');
  circle(ctx, x + 26 * scale, y + 9 * scale, 4 * scale, '#ffe29a');
}

export function drawLampPost(ctx, x, y, scale, lit) {
  strokeLine(ctx, x, y, x, y - 86 * scale, '#2e3448', 5 * scale);
  strokeLine(ctx, x - 12 * scale, y, x + 12 * scale, y, '#2e3448', 5 * scale);
  if (lit) circle(ctx, x, y - 96 * scale, 22 * scale, 'rgba(255,209,102,0.35)');
  circle(ctx, x, y - 96 * scale, 10 * scale, lit ? '#ffd166' : '#9aa5b8');
  triangle(ctx, x - 14 * scale, y - 104 * scale, x, y - 118 * scale, x + 14 * scale, y - 104 * scale, '#2e3448');
}

export function drawBunting(ctx, x1, y1, x2, y2, sag, colors, count) {
  ctx.strokeStyle = 'rgba(40,36,60,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    triangle(ctx, bx - 9, by, bx + 9, by, bx, by + 20, colors[i % colors.length]);
  }
}

export function drawFlower(ctx, x, y, petal, center) {
  strokeLine(ctx, x, y, x, y - 14, '#3e7d44', 3);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 7, y - 18 + Math.sin(a) * 7, 5.5, petal);
  }
  circle(ctx, x, y - 18, 4.5, center);
}

export function drawCat(ctx, x, y, scale, fur, stripe) {
  ellipse(ctx, x, y - 12 * scale, 20 * scale, 13 * scale, fur);
  circle(ctx, x + 18 * scale, y - 24 * scale, 11 * scale, fur);
  triangle(ctx, x + 10 * scale, y - 32 * scale, x + 13 * scale, y - 42 * scale, x + 18 * scale, y - 33 * scale, fur);
  triangle(ctx, x + 20 * scale, y - 33 * scale, x + 26 * scale, y - 42 * scale, x + 28 * scale, y - 31 * scale, fur);
  ctx.strokeStyle = fur; ctx.lineWidth = 6 * scale; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 18 * scale, y - 14 * scale);
  ctx.quadraticCurveTo(x - 34 * scale, y - 30 * scale, x - 26 * scale, y - 44 * scale); ctx.stroke();
  strokeLine(ctx, x - 6 * scale, y - 24 * scale, x - 6 * scale, y - 8 * scale, stripe, 3 * scale);
  strokeLine(ctx, x + 4 * scale, y - 25 * scale, x + 4 * scale, y - 8 * scale, stripe, 3 * scale);
  circle(ctx, x + 21 * scale, y - 26 * scale, 1.8 * scale, '#22223a');
  circle(ctx, x + 27 * scale, y - 21 * scale, 1.6 * scale, '#e58aa5');
}

export function drawCrate(ctx, x, y, w, h, wood, fruit, fruitCount, rand) {
  fillRect(ctx, x, y - h, w, h, wood);
  strokeLine(ctx, x, y - h / 2, x + w, y - h / 2, 'rgba(0,0,0,0.25)', 3);
  strokeLine(ctx, x + 4, y - h + 4, x + 4, y - 4, 'rgba(0,0,0,0.2)', 3);
  strokeLine(ctx, x + w - 4, y - h + 4, x + w - 4, y - 4, 'rgba(0,0,0,0.2)', 3);
  for (let i = 0; i < fruitCount; i++) {
    const fx = x + 10 + rand() * (w - 20);
    const fy = y - h - 2 - rand() * 8;
    circle(ctx, fx, fy, 8, fruit);
    circle(ctx, fx - 2.5, fy - 2.5, 2.4, 'rgba(255,255,255,0.5)');
  }
}

export function drawJar(ctx, x, y, w, h, glass, contents, lid) {
  roundedRect(ctx, x, y - h, w, h, 6, glass);
  roundedRect(ctx, x + 3, y - h * 0.72, w - 6, h * 0.72 - 3, 5, contents);
  fillRect(ctx, x - 2, y - h - 7, w + 4, 8, lid);
  fillRect(ctx, x + 5, y - h + 6, 4, h - 16, 'rgba(255,255,255,0.45)');
}

export function drawStar(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

export function drawWaves(ctx, yTop, yBottom, color, rand, rows) {
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let row = 0; row < rows; row++) {
    const y = yTop + ((yBottom - yTop) / rows) * row + rand() * 8;
    for (let x = 8 + rand() * 30; x < PANEL_W - 30; x += 52 + rand() * 46) {
      ctx.beginPath(); ctx.arc(x, y, 13, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    }
  }
}

export function drawGrassTufts(ctx, yTop, yBottom, color, rand, count) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = 10 + rand() * (PANEL_W - 20);
    const y = yTop + rand() * (yBottom - yTop);
    for (const lean of [-6, 0, 6]) {
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.4, y - 9, x + lean, y - 15 - rand() * 6); ctx.stroke();
    }
  }
}
