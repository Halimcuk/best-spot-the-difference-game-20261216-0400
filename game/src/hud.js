// HUD and overlays: the big remaining counter, timer bar, score, streak,
// hint pips, the narrative find log, the 5-carriage route map, how to play,
// pause / carriage-complete / final grade screens.
import { formatClock, timerFraction } from './timer.js';
import { GRADE_LINES } from './scoring.js';

export function el(id) { return document.getElementById(id); }

export function updateHud(state) {
  const scene = state.scene;
  const remaining = scene.differences.length - state.found.size;
  el('counter-big').textContent = String(remaining);
  el('counter-label').textContent = remaining === 1 ? 'difference left' : 'differences left';
  el('scene-title').textContent = `${scene.clock} · ${scene.name}`;
  el('scene-sub').textContent = scene.subtitle;
  el('panel-right-label').textContent = `WITH ${scene.differences.length} DIFFERENCES`;
  el('timer-clock').textContent = formatClock(state.timer.left);
  const bar = el('timer-bar-fill');
  bar.style.width = `${Math.round(timerFraction(state.timer) * 100)}%`;
  bar.className = timerFraction(state.timer) < 0.22 ? 'fill low' : 'fill';
  el('score-value').textContent = state.score.toLocaleString('en-US');
  el('streak-value').textContent = `x${state.streak.multiplier}`;
  el('streak-pips').textContent = '●'.repeat(state.streak.multiplier) + '○'.repeat(5 - state.streak.multiplier);
  el('hint-value').textContent = `${state.hints.left} / 3`;
  el('found-value').textContent = `${state.totalFound} / 60`;
  el('pause-button').textContent = state.paused ? '▶ Resume (P)' : '❚❚ Pause (P)';
  el('magnifier-button').classList.toggle('on', state.magnifier);
  document.querySelectorAll('.route-stop').forEach((node, i) => {
    node.classList.toggle('current', i === state.sceneIndex);
    node.classList.toggle('done', state.completed.has(i));
  });
}

export function logFind(text, kind) {
  const log = el('find-log');
  const item = document.createElement('div');
  item.className = `log-item ${kind || 'find'}`;
  item.textContent = text;
  log.prepend(item);
  while (log.children.length > 5) log.removeChild(log.lastChild);
}

export function toast(text) {
  const node = el('toast');
  node.textContent = text;
  node.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.remove('show'), 2400);
}

export function showOverlay(html) {
  const overlay = el('overlay');
  overlay.innerHTML = html;
  overlay.classList.add('show');
}

export function hideOverlay() {
  el('overlay').classList.remove('show');
  el('overlay').innerHTML = '';
}

export function routeMapHtml(scenes, state) {
  const stops = scenes.map((scene, i) => `
    <button class="map-stop ${i === state.sceneIndex ? 'current' : ''} ${state.completed.has(i) ? 'done' : ''}" data-scene="${i}">
      <span class="map-clock">${scene.clock}</span>
      <span class="map-name">${scene.name}</span>
      <span class="map-meta">${scene.differences.length} differences · ${scene.objects.length} objects a panel${state.completed.has(i) ? ' · ✓ cleared' : ''}</span>
    </button>`).join('<div class="map-line"></div>');
  return `<div class="sheet map-sheet">
    <h2>The night route east</h2>
    <p class="sheet-sub">Five carriages, dusk to dawn, 60 differences in all. Pick a stop, or ride them in order.</p>
    <div class="map-stops">${stops}</div>
    <div class="howto">
      <h3>How to play</h3>
      <p>Two pictures of the same carriage: <b>ORIGINAL</b> and <b>WITH N DIFFERENCES</b>.
      Click a difference on <b>either</b> panel. Differences are
      <b>removed, recoloured, moved, resized, flipped</b> or <b>added</b> things.</p>
      <p>Wrong click <b>−5 seconds</b> and your streak resets. Hint (H) pulses one
      difference for <b>−10 seconds</b>, 3 hints a carriage. Finds score 100 × your
      streak multiplier (up to x5). Clear all 5 carriages for a conductor grade S/A/B/C.</p>
      <p>Keyboard: arrows/WASD crosshair · Enter click · Tab swap panel · H hint ·
      R restart · P pause · M magnifier · 1–5 carriage.</p>
    </div>
    <button class="big-button" data-action="close">Back to the carriage</button>
  </div>`;
}

export function pauseHtml(scene) {
  return `<div class="sheet">
    <h2>Paused at ${scene.clock}</h2>
    <p class="sheet-sub">${scene.name}. The train waits, politely, with the kettle on.</p>
    <button class="big-button" data-action="resume">Resume (P)</button>
    <button class="big-button ghost" data-action="map">Route map &amp; how to play</button>
    <button class="big-button ghost" data-action="restart">Restart this carriage (R)</button>
  </div>`;
}

export function carriageDoneHtml(scene, bonus, isLast) {
  return `<div class="sheet">
    <div class="sheet-badge">✓</div>
    <h2>${scene.clock} ${scene.name} — cleared</h2>
    <p class="sheet-sub">Every difference found. Time-and-hint bonus <b>+${bonus}</b> points.</p>
    <button class="big-button" data-action="${isLast ? 'finish' : 'next'}">${isLast ? 'See your conductor grade' : 'Next carriage →'}</button>
    <button class="big-button ghost" data-action="map">Route map</button>
  </div>`;
}

export function timeUpHtml(scene, foundCount) {
  return `<div class="sheet">
    <div class="sheet-badge warn">!</div>
    <h2>The clock beat you at ${scene.clock}</h2>
    <p class="sheet-sub">You found ${foundCount} of ${scene.differences.length} in ${scene.name}. The conductor suggests another look.</p>
    <button class="big-button" data-action="restart">Try this carriage again (R)</button>
    <button class="big-button ghost" data-action="map">Route map</button>
  </div>`;
}

export function finalHtml(grade, state) {
  return `<div class="sheet final">
    <div class="grade">${grade}</div>
    <h2>04:12 — journey complete</h2>
    <p class="sheet-sub">${GRADE_LINES[grade]}</p>
    <div class="final-stats">
      <div><b>${state.totalFound} / 60</b><span>differences found</span></div>
      <div><b>${state.score.toLocaleString('en-US')}</b><span>final score</span></div>
      <div><b>x${state.streak.best}</b><span>best streak</span></div>
      <div><b>${state.mistakes}</b><span>wrong clicks</span></div>
      <div><b>${state.hintsUsedTotal}</b><span>hints used</span></div>
    </div>
    <button class="big-button" data-action="again">Ride again from 18:05</button>
    <button class="big-button ghost" data-action="map">Route map</button>
  </div>`;
}
