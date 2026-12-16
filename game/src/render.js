// Rendering: hand-built SVG backgrounds per carriage plus the two panels.
// The left panel is the ORIGINAL, the right carries the scene's differences;
// found differences get a gold ring on BOTH panels.
import { drawObject } from './art-primitives.js';
import { panelObjects, differenceSpots, PANEL_W, PANEL_H } from './scene-kit.js';

const INK = '#2b2135';

function skyGradient(scene, uid) {
  const stops = scene.palette.sky
    .map((col, i) => `<stop offset="${(i / Math.max(1, scene.palette.sky.length - 1)) * 100}%" stop-color="${col}"/>`)
    .join('');
  return `<defs><linearGradient id="sky-${uid}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient></defs>`;
}

function trainBand(dawn) {
  let windows = '';
  for (let i = 0; i < 7; i += 1) {
    const x = 26 + i * 64;
    const lit = i % 2 === 0;
    windows += `<rect x="${x}" y="140" width="42" height="38" rx="7" fill="${lit ? '#ffd98a' : '#3a4a6e'}" stroke="${INK}" stroke-width="2"/>`
      + `<line x1="${x + 21}" y1="140" x2="${x + 21}" y2="178" stroke="${INK}" stroke-width="1.6"/>`
      + (lit ? `<circle cx="${x + 14}" cy="162" r="6" fill="#8a5a3b"/><path d="M${x + 6},178 q8,-10 16,0 z" fill="#5a3a52"/>` : '');
  }
  return `<rect x="0" y="126" width="480" height="98" fill="${dawn ? '#31556e' : '#274b5e'}"/>`
    + `<rect x="0" y="126" width="480" height="10" fill="#1d3448"/>`
    + `<rect x="0" y="196" width="480" height="8" fill="#e9b44c"/>`
    + windows
    + `<rect x="452" y="136" width="24" height="88" rx="4" fill="#1d3448" stroke="${INK}" stroke-width="2"/>`
    + `<circle cx="60" cy="232" r="13" fill="#241d2e"/><circle cx="150" cy="232" r="13" fill="#241d2e"/>`
    + `<circle cx="330" cy="232" r="13" fill="#241d2e"/><circle cx="420" cy="232" r="13" fill="#241d2e"/>`;
}

function platformBackground(scene, uid, dawn) {
  let tiles = '';
  for (let i = 0; i < 9; i += 1) {
    tiles += `<line x1="${i * 60}" y1="246" x2="${i * 60 - 26}" y2="360" stroke="#00000033" stroke-width="2"/>`;
  }
  const reflections = dawn
    ? '<ellipse cx="110" cy="322" rx="70" ry="7" fill="#ffd98a" opacity="0.35"/>'
      + '<ellipse cx="350" cy="338" rx="90" ry="8" fill="#f2a56b" opacity="0.3"/>'
      + '<ellipse cx="240" cy="296" rx="52" ry="5" fill="#ffffff" opacity="0.22"/>'
    : '<ellipse cx="150" cy="330" rx="80" ry="7" fill="#ffd98a" opacity="0.18"/>';
  return skyGradient(scene, uid)
    + `<rect width="480" height="360" fill="url(#sky-${uid})"/>`
    + (dawn
      ? '<circle cx="240" cy="118" r="34" fill="#fff3c4"/><circle cx="240" cy="118" r="48" fill="#ffd98a" opacity="0.35"/>'
      : '<circle cx="428" cy="52" r="17" fill="#f7efdb"/><circle cx="420" cy="47" r="14" fill="#c65d7b" opacity="0.55"/>')
    + '<path d="M0,128 L70,92 L150,118 L240,84 L340,116 L420,90 L480,120 L480,140 L0,140 Z" fill="#4a3a5e" opacity="0.75"/>'
    + trainBand(dawn)
    + `<rect x="0" y="238" width="480" height="122" fill="${scene.palette.floor}"/>`
    + '<rect x="0" y="238" width="480" height="7" fill="#f4ead2"/>'
    + tiles + reflections
    + '<path d="M0,0 H480 L452,26 H28 Z" fill="#3a2c44"/>'
    + '<rect x="0" y="24" width="480" height="6" fill="#e9b44c"/>'
    + '<rect x="14" y="26" width="9" height="216" fill="#4a3a52"/><rect x="457" y="26" width="9" height="216" fill="#4a3a52"/>';
}

function diningBackground(scene, uid) {
  let panels = '';
  for (let i = 0; i < 6; i += 1) {
    panels += `<rect x="${14 + i * 78}" y="128" width="62" height="66" rx="4" fill="none" stroke="#00000040" stroke-width="3"/>`;
  }
  let boards = '';
  for (let i = 0; i < 7; i += 1) boards += `<line x1="0" y1="${292 + i * 11}" x2="480" y2="${292 + i * 11}" stroke="#00000045" stroke-width="2"/>`;
  return skyGradient(scene, uid)
    + `<rect width="480" height="360" fill="${scene.palette.wall}"/>`
    + '<rect width="480" height="122" fill="#7d5540"/>'
    + panels
    + '<rect x="0" y="196" width="480" height="8" fill="#4a3428"/>'
    + '<rect x="18" y="182" width="128" height="7" fill="#5a3a24"/><rect x="334" y="182" width="128" height="7" fill="#5a3a24"/>'
    + `<rect x="0" y="286" width="480" height="74" fill="${scene.palette.floor}"/>`
    + boards
    + '<ellipse cx="240" cy="330" rx="190" ry="20" fill="#7d2e3e" opacity="0.55"/>'
    + '<rect width="480" height="14" fill="#3a2c20"/>';
}

function sleeperBackground(scene) {
  const bunk = (x, y) => `<rect x="${x}" y="${y}" width="150" height="64" rx="6" fill="#3a2c44" stroke="${INK}" stroke-width="2"/>`
    + `<rect x="${x}" y="${y + 52}" width="150" height="10" fill="#8a6a45"/>`
    + `<rect x="${x + 6}" y="${y + 6}" width="138" height="46" rx="5" fill="#2e2438"/>`;
  return `<rect width="480" height="360" fill="${scene.palette.wall}"/>`
    + '<rect width="480" height="58" fill="#382c40"/>'
    + '<rect x="8" y="56" width="464" height="7" fill="#8a6a45"/>'
    + bunk(16, 92) + bunk(314, 92) + bunk(16, 202) + bunk(314, 202)
    + '<rect x="172" y="86" width="136" height="274" fill="#41324e"/>'
    + '<path d="M196,360 L218,196 H262 L284,360 Z" fill="#7d2e3e" opacity="0.7"/>'
    + '<line x1="182" y1="120" x2="182" y2="300" stroke="#8a6a45" stroke-width="5"/>'
    + '<line x1="298" y1="120" x2="298" y2="300" stroke="#8a6a45" stroke-width="5"/>'
    + '<rect x="0" y="344" width="480" height="16" fill="#2e2438"/>';
}

function baggageBackground(scene) {
  let slats = '';
  for (let i = 0; i < 13; i += 1) slats += `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="300" stroke="#00000038" stroke-width="4"/>`;
  return `<rect width="480" height="360" fill="${scene.palette.wall}"/>`
    + slats
    + '<rect x="0" y="92" width="480" height="9" fill="#6e5638"/><rect x="0" y="182" width="480" height="9" fill="#6e5638"/>'
    + '<rect x="0" y="298" width="480" height="62" fill="#2e2a38"/>'
    + '<line x1="0" y1="318" x2="480" y2="318" stroke="#00000055" stroke-width="3"/>'
    + '<line x1="0" y1="340" x2="480" y2="340" stroke="#00000055" stroke-width="3"/>'
    + '<ellipse cx="240" cy="70" rx="150" ry="66" fill="#ffb84d" opacity="0.13"/>'
    + '<rect width="480" height="12" fill="#241d2e"/>';
}

export function backgroundSvg(scene, uid) {
  if (scene.background === 'platform') return platformBackground(scene, uid, false);
  if (scene.background === 'dawn') return platformBackground(scene, uid, true);
  if (scene.background === 'dining') return diningBackground(scene, uid);
  if (scene.background === 'sleeper') return sleeperBackground(scene);
  return baggageBackground(scene);
}

function objectSvg(o) {
  const flip = o.flip ? ' scale(-1,1)' : '';
  return `<g transform="translate(${o.x},${o.y})${flip} scale(${o.scale})">${drawObject(o.kind, o.colour, o.accent, o.label)}</g>`;
}

function ring(x, y, radius, colour, width, dash) {
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="none" stroke="${colour}" stroke-width="${width}"`
    + `${dash ? ` stroke-dasharray="${dash}"` : ''} pointer-events="none"/>`
    + `<circle cx="${x}" cy="${y}" r="${radius + 3.4}" fill="none" stroke="#2b2135" stroke-width="1.4" opacity="0.55" pointer-events="none"/>`;
}

/**
 * Full SVG for one panel. found is a Set of difference ids; hintId pulses;
 * wrong is {x,y} for a red X flash; crosshair is {x,y} or null.
 */
export function panelSvg(scene, side, found, hintId, wrong, crosshair) {
  const uid = `${scene.id}-${side}`;
  let out = `<svg viewBox="0 0 ${PANEL_W} ${PANEL_H}" role="img" aria-label="${scene.name} ${side} panel" preserveAspectRatio="xMidYMid meet">`;
  out += backgroundSvg(scene, uid);
  for (const o of panelObjects(scene, side)) out += objectSvg(o);
  for (const d of scene.differences) {
    const spots = differenceSpots(scene, d);
    const spot = side === 'left' ? spots.left : spots.right;
    if (found.has(d.id)) out += ring(spot.x, spot.y, Math.min(34, spots.radius), '#ffd23e', 4);
    else if (d.id === hintId) out += `<g class="hint-pulse">${ring(spot.x, spot.y, 30, '#7ee8fa', 4, '7 6')}</g>`;
  }
  if (wrong) {
    out += `<g stroke="#ff4d4d" stroke-width="5" stroke-linecap="round" pointer-events="none">`
      + `<line x1="${wrong.x - 13}" y1="${wrong.y - 13}" x2="${wrong.x + 13}" y2="${wrong.y + 13}"/>`
      + `<line x1="${wrong.x + 13}" y1="${wrong.y - 13}" x2="${wrong.x - 13}" y2="${wrong.y + 13}"/></g>`;
  }
  if (crosshair) {
    out += `<g stroke="#ffffff" stroke-width="2.4" pointer-events="none">`
      + `<circle cx="${crosshair.x}" cy="${crosshair.y}" r="17" fill="none" stroke="#ffd23e" stroke-width="3"/>`
      + `<line x1="${crosshair.x - 24}" y1="${crosshair.y}" x2="${crosshair.x - 8}" y2="${crosshair.y}"/>`
      + `<line x1="${crosshair.x + 8}" y1="${crosshair.y}" x2="${crosshair.x + 24}" y2="${crosshair.y}"/>`
      + `<line x1="${crosshair.x}" y1="${crosshair.y - 24}" x2="${crosshair.x}" y2="${crosshair.y - 8}"/>`
      + `<line x1="${crosshair.x}" y1="${crosshair.y + 8}" x2="${crosshair.x}" y2="${crosshair.y + 24}"/></g>`;
  }
  out += '</svg>';
  return out;
}
