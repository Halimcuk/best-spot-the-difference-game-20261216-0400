// Input: click either panel, a magnifier lens that follows the mouse, and
// full keyboard play — arrows/WASD move a crosshair, Enter clicks, Tab
// swaps panels, H hint, R restart, P pause, M magnifier, 1-5 carriages.
import { PANEL_W, PANEL_H } from './scene-kit.js';

export function panelPoint(element, clientX, clientY) {
  const rect = element.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * PANEL_W,
    y: ((clientY - rect.top) / rect.height) * PANEL_H,
    px: clientX - rect.left,
    py: clientY - rect.top,
    width: rect.width,
    height: rect.height,
  };
}

const LENS_SIZE = 168;
const LENS_ZOOM = 2.1;

/** Wire mouse clicks and the magnifier onto the two panel elements. */
export function attachMouse(panels, lens, handlers) {
  for (const side of ['left', 'right']) {
    const element = panels[side];
    element.addEventListener('click', (event) => {
      const point = panelPoint(element, event.clientX, event.clientY);
      handlers.onPanelClick(side, point.x, point.y);
    });
    element.addEventListener('mousemove', (event) => {
      if (!handlers.magnifierOn()) { lens.style.display = 'none'; return; }
      const point = panelPoint(element, event.clientX, event.clientY);
      const svg = element.querySelector('svg');
      if (!svg) return;
      lens.style.display = 'block';
      lens.style.left = `${event.clientX - LENS_SIZE / 2}px`;
      lens.style.top = `${event.clientY - LENS_SIZE / 2}px`;
      lens.innerHTML = '';
      const clone = svg.cloneNode(true);
      clone.setAttribute('width', String(point.width * LENS_ZOOM));
      clone.setAttribute('height', String(point.height * LENS_ZOOM));
      clone.style.transform = `translate(${LENS_SIZE / 2 - point.px * LENS_ZOOM}px, ${LENS_SIZE / 2 - point.py * LENS_ZOOM}px)`;
      lens.appendChild(clone);
    });
    element.addEventListener('mouseleave', () => { lens.style.display = 'none'; });
  }
}

const MOVE_KEYS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
};

/** Keyboard play; handlers.move(dx,dy), .confirm(), .swapPanel(), .action(name), .scene(n). */
export function attachKeyboard(handlers) {
  window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (MOVE_KEYS[key]) {
      const [dx, dy] = MOVE_KEYS[key];
      const step = event.shiftKey ? 26 : 11;
      handlers.move(dx * step, dy * step);
      event.preventDefault();
    } else if (key === 'Enter' || key === ' ') {
      handlers.confirm();
      event.preventDefault();
    } else if (key === 'Tab') {
      handlers.swapPanel();
      event.preventDefault();
    } else if (key === 'h' || key === 'H') handlers.action('hint');
    else if (key === 'r' || key === 'R') handlers.action('restart');
    else if (key === 'p' || key === 'P') handlers.action('pause');
    else if (key === 'm' || key === 'M') handlers.action('magnifier');
    else if (key >= '1' && key <= '5') handlers.scene(Number(key) - 1);
  });
}
