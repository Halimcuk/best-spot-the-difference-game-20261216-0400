// LAST TRAIN EAST — game state and wiring. Five carriages dusk to dawn,
// 60 named differences, streak scoring, hints, magnifier and keyboard play.
import { SCENES, TOTAL_DIFFERENCES } from './scenes-index.js';
import { differenceSpots } from './scene-kit.js';
import { panelSvg } from './render.js';
import { makeTimer, tickTimer, penalise, WRONG_CLICK_SECONDS } from './timer.js';
import { makeStreak, streakFind, streakBreak } from './streak.js';
import { findPoints, carriageBonus, finalGrade } from './scoring.js';
import { makeHints, spendHint, hintVisible } from './hints.js';
import { attachMouse, attachKeyboard } from './input.js';
import {
  el, updateHud, logFind, toast, showOverlay, hideOverlay,
  routeMapHtml, pauseHtml, carriageDoneHtml, timeUpHtml, finalHtml,
} from './hud.js';
import { shotPlanFromUrl } from './shots.js';

const state = {
  sceneIndex: 0,
  scene: SCENES[0],
  foundByScene: SCENES.map(() => new Set()),
  completed: new Set(),
  bonused: new Set(),
  scored: new Set(),
  score: 0,
  streak: makeStreak(),
  mistakes: 0,
  hintsUsedTotal: 0,
  timer: makeTimer(SCENES[0].seconds),
  hints: makeHints(),
  paused: false,
  overlayOpen: false,
  magnifier: true,
  crosshair: { side: 'right', x: 240, y: 180, visible: false },
  wrong: null,
};

Object.defineProperty(state, 'found', { get() { return state.foundByScene[state.sceneIndex]; } });
Object.defineProperty(state, 'totalFound', {
  get() { return state.foundByScene.reduce((sum, set) => sum + set.size, 0); },
});

let audio = null;
function chime(good) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.frequency.value = good ? 880 + state.streak.multiplier * 90 : 170;
    osc.type = good ? 'sine' : 'triangle';
    gain.gain.setValueAtTime(0.08, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.22);
    osc.connect(gain).connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.24);
  } catch { /* sound is a garnish, never a requirement */ }
}

function renderPanels() {
  const hintId = hintVisible(state.hints, performance.now());
  for (const side of ['left', 'right']) {
    const wrong = state.wrong && state.wrong.side === side ? state.wrong : null;
    const cross = state.crosshair.visible && state.crosshair.side === side ? state.crosshair : null;
    el(`panel-${side}`).innerHTML = panelSvg(state.scene, side, state.found, hintId, wrong, cross);
  }
}

function refresh() {
  renderPanels();
  updateHud(state);
}

function openOverlay(html) {
  state.overlayOpen = true;
  state.timer.running = false;
  showOverlay(html);
}

function closeOverlay() {
  state.overlayOpen = false;
  state.paused = false;
  hideOverlay();
  if (!state.timer.expired && state.found.size < state.scene.differences.length) {
    state.timer.running = true;
  }
  updateHud(state);
}

function loadScene(index, announce = true) {
  state.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
  state.scene = SCENES[state.sceneIndex];
  state.foundByScene[state.sceneIndex] = new Set();
  state.timer = makeTimer(state.scene.seconds);
  state.hints = makeHints();
  state.wrong = null;
  state.paused = false;
  state.crosshair = { side: 'right', x: 240, y: 180, visible: false };
  closeOverlay();
  state.timer.running = true;
  el('find-log').innerHTML = '';
  if (announce) {
    logFind(`${state.scene.clock} — ${state.scene.name}: ${state.scene.differences.length} differences among ${state.scene.objects.length} objects a panel.`, 'info');
  }
  refresh();
}

function restartScene() {
  loadScene(state.sceneIndex);
  toast(`Back to ${state.scene.clock}. Fresh eyes, same carriage.`);
}

function finishJourney() {
  const grade = finalGrade({
    found: state.totalFound,
    total: TOTAL_DIFFERENCES,
    mistakes: state.mistakes,
    hintsUsed: state.hintsUsedTotal,
    score: state.score,
  });
  openOverlay(finalHtml(grade, state));
}

function carriageCleared() {
  state.completed.add(state.sceneIndex);
  let bonus = 0;
  if (!state.bonused.has(state.sceneIndex)) {
    bonus = carriageBonus(state.timer.left, state.hints.used);
    state.score += bonus;
    state.bonused.add(state.sceneIndex);
  }
  state.timer.running = false;
  chime(true);
  if (state.completed.size === SCENES.length) {
    refresh();
    finishJourney();
    return;
  }
  const isLast = state.sceneIndex === SCENES.length - 1;
  refresh();
  openOverlay(carriageDoneHtml(state.scene, bonus, isLast));
}

function timeUp() {
  state.timer.running = false;
  chime(false);
  refresh();
  openOverlay(timeUpHtml(state.scene, state.found.size));
}

function panelClick(side, x, y) {
  if (state.paused || state.overlayOpen || state.timer.expired) return;
  const scene = state.scene;
  let best = null;
  let bestDist = Infinity;
  for (const d of scene.differences) {
    const spots = differenceSpots(scene, d);
    const spot = side === 'left' ? spots.left : spots.right;
    const dist = Math.hypot(x - spot.x, y - spot.y);
    if (dist <= spots.radius && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best && state.found.has(best.id)) return; // already ringed: no penalty
  if (!best) {
    state.mistakes += 1;
    streakBreak(state.streak);
    state.wrong = { side, x, y, until: performance.now() + 650 };
    const expired = penalise(state.timer, WRONG_CLICK_SECONDS);
    chime(false);
    logFind(`Not there — the conductor shakes his head. −${WRONG_CLICK_SECONDS}s, streak reset.`, 'miss');
    refresh();
    if (expired) timeUp();
    return;
  }
  state.found.add(best.id);
  const multiplier = streakFind(state.streak);
  const key = `${scene.id}:${best.id}`;
  let points = 0;
  if (!state.scored.has(key)) {
    points = findPoints(multiplier);
    state.score += points;
    state.scored.add(key);
  }
  if (state.hints.activeId === best.id) state.hints.activeId = null;
  chime(true);
  logFind(`Found: ${best.label}${points ? `  (+${points}, streak x${multiplier})` : ''}`);
  toast(`✓ ${best.label}`);
  refresh();
  if (state.found.size === scene.differences.length) carriageCleared();
}

function useHint() {
  if (state.paused || state.overlayOpen || state.timer.expired) return;
  const pick = spendHint(state.hints, state.scene, state.found, state.timer, performance.now());
  if (!pick) {
    toast(state.hints.left <= 0 ? 'No hints left in this carriage.' : 'Nothing left to hint at.');
    return;
  }
  state.hintsUsedTotal += 1;
  logFind('Hint spent (−10s): watch the blue ring pulse.', 'info');
  refresh();
  if (state.timer.expired) timeUp();
}

function togglePause() {
  if (state.overlayOpen && !state.paused) return;
  if (state.paused) { closeOverlay(); return; }
  state.paused = true;
  openOverlay(pauseHtml(state.scene));
  updateHud(state);
}

function openMap() {
  openOverlay(routeMapHtml(SCENES, state));
}

function action(name) {
  if (name === 'hint') useHint();
  else if (name === 'restart') restartScene();
  else if (name === 'pause') togglePause();
  else if (name === 'magnifier') {
    state.magnifier = !state.magnifier;
    el('lens').style.display = 'none';
    updateHud(state);
    toast(state.magnifier ? 'Magnifier on — hover a panel.' : 'Magnifier off.');
  }
}

// Route pills in the header.
el('route').innerHTML = SCENES.map((scene, i) =>
  `${i ? '<span class="route-link"></span>' : ''}<button class="route-stop" data-scene="${i}" title="${scene.name}">${scene.clock}</button>`,
).join('');
el('route').addEventListener('click', (event) => {
  const button = event.target.closest('[data-scene]');
  if (button) loadScene(Number(button.dataset.scene));
});

el('hint-button').addEventListener('click', useHint);
el('pause-button').addEventListener('click', togglePause);
el('restart-button').addEventListener('click', restartScene);
el('magnifier-button').addEventListener('click', () => action('magnifier'));
el('map-button').addEventListener('click', openMap);

el('overlay').addEventListener('click', (event) => {
  const sceneButton = event.target.closest('[data-scene]');
  if (sceneButton) { loadScene(Number(sceneButton.dataset.scene)); return; }
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const name = button.dataset.action;
  if (name === 'close' || name === 'resume') closeOverlay();
  else if (name === 'map') openMap();
  else if (name === 'restart') restartScene();
  else if (name === 'next') loadScene(state.sceneIndex + 1);
  else if (name === 'finish') finishJourney();
  else if (name === 'again') {
    state.score = 0;
    state.mistakes = 0;
    state.hintsUsedTotal = 0;
    state.streak = makeStreak();
    state.completed = new Set();
    state.bonused = new Set();
    state.scored = new Set();
    state.foundByScene = SCENES.map(() => new Set());
    loadScene(0);
  }
});

attachMouse(
  { left: el('panel-left'), right: el('panel-right') },
  el('lens'),
  { onPanelClick: panelClick, magnifierOn: () => state.magnifier && !state.overlayOpen },
);

attachKeyboard({
  move(dx, dy) {
    if (state.overlayOpen) return;
    state.crosshair.visible = true;
    state.crosshair.x = Math.max(8, Math.min(472, state.crosshair.x + dx));
    state.crosshair.y = Math.max(8, Math.min(352, state.crosshair.y + dy));
    renderPanels();
  },
  confirm() {
    if (state.overlayOpen) return;
    state.crosshair.visible = true;
    panelClick(state.crosshair.side, state.crosshair.x, state.crosshair.y);
  },
  swapPanel() {
    state.crosshair.visible = true;
    state.crosshair.side = state.crosshair.side === 'left' ? 'right' : 'left';
    renderPanels();
  },
  action,
  scene(index) { loadScene(index); },
});

// Clock loop: countdown, hint pulse expiry, wrong-X expiry.
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (tickTimer(state.timer, dt)) timeUp();
  else if (state.timer.running) updateHud(state);
  let dirty = false;
  if (state.wrong && now > state.wrong.until) { state.wrong = null; dirty = true; }
  if (state.hints.activeId && now > state.hints.until) { state.hints.activeId = null; dirty = true; }
  if (dirty) renderPanels();
  requestAnimationFrame(frame);
}

// Boot, or stage a screenshot plan (?shot=cover|dense|map|dawn|win).
const staged = shotPlanFromUrl();
if (staged) {
  const { plan } = staged;
  loadScene(plan.scene, false);
  for (const index of plan.completed) {
    state.completed.add(index);
    state.bonused.add(index);
    if (index !== plan.scene) {
      for (const d of SCENES[index].differences) {
        state.foundByScene[index].add(d.id);
        state.scored.add(`${SCENES[index].id}:${d.id}`);
      }
    }
  }
  for (const id of plan.found) {
    state.found.add(id);
    state.scored.add(`${state.scene.id}:${id}`);
  }
  state.score = plan.score;
  state.streak.chain = plan.chain;
  state.streak.multiplier = Math.min(5, 1 + Math.floor(plan.chain / 2));
  state.streak.best = state.streak.multiplier;
  state.timer.left = plan.secondsLeft;
  el('find-log').innerHTML = '';
  const labels = plan.found
    .map((id) => state.scene.differences.find((d) => d.id === id))
    .filter(Boolean)
    .slice(-4)
    .reverse();
  for (const d of labels) logFind(`Found: ${d.label}`);
  refresh();
  if (plan.overlay === 'map') openMap();
  else if (plan.overlay === 'final') finishJourney();
} else {
  loadScene(0);
}
requestAnimationFrame(frame);
