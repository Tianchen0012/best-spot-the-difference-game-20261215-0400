// input.js — mouse and keyboard control. Clicking either twin panel marks
// that spot; arrow keys / WASD move a crosshair, Tab hops it to the other
// panel, Enter marks, and H / R / P / M drive hint, restart, pause, mute.

import { VIEW_W, VIEW_H, BUTTONS, panelAt } from './render.js';
import { PANEL_W, PANEL_H } from './paint.js';

export function createCrosshair() {
  return { side: 'right', px: PANEL_W / 2, py: PANEL_H / 2, visible: false };
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

export function attachInput(canvas, crosshair, handlers) {
  canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = canvasPoint(canvas, event);
    handlers.onAnyInput();
    for (const btn of BUTTONS) {
      if (x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h) {
        handlers.onButton(btn.id);
        return;
      }
    }
    const hit = panelAt(x, y);
    if (hit) {
      crosshair.side = hit.side; crosshair.px = hit.px; crosshair.py = hit.py;
      handlers.onMark(hit.px, hit.py);
    } else {
      handlers.onBackdrop();
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 6 : 22;
    const moves = {
      arrowleft: [-step, 0], a: [-step, 0],
      arrowright: [step, 0], d: [step, 0],
      arrowup: [0, -step], w: [0, -step],
      arrowdown: [0, step], s: [0, step],
    };
    if (moves[key]) {
      event.preventDefault();
      handlers.onAnyInput();
      crosshair.visible = true;
      crosshair.px = Math.min(PANEL_W - 8, Math.max(8, crosshair.px + moves[key][0]));
      crosshair.py = Math.min(PANEL_H - 8, Math.max(8, crosshair.py + moves[key][1]));
    } else if (key === 'tab') {
      event.preventDefault();
      handlers.onAnyInput();
      crosshair.visible = true;
      crosshair.side = crosshair.side === 'left' ? 'right' : 'left';
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      handlers.onAnyInput();
      handlers.onConfirm(crosshair);
    } else if (key === 'h') { handlers.onAnyInput(); handlers.onButton('hint'); }
    else if (key === 'r') { handlers.onAnyInput(); handlers.onButton('restart'); }
    else if (key === 'p' || key === 'escape') { handlers.onAnyInput(); handlers.onButton('pause'); }
    else if (key === 'm') { handlers.onAnyInput(); handlers.onButton('mute'); }
  });
}
