// Hand-drawn SVG primitives for every named object on the night train.
// Each kind is drawn centred on (0,0) inside roughly a 44x44 box, with a dark
// outline and one accent colour, so a recolour / flip / resize difference is
// always readable. render-panels.js places these with translate+scale.

const INK = '#2b2135';
const r = (x, y, w, h, f, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${INK}" stroke-width="1.6"/>`;
const c = (x, y, rad, f) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" stroke="${INK}" stroke-width="1.6"/>`;
const e = (x, y, rx, ry, f) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${INK}" stroke-width="1.6"/>`;
const p = (d, f) => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
const ln = (x1, y1, x2, y2, col = INK, w = 1.8) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const tx = (x, y, s, size = 9, f = '#fff7e6', anchor = 'middle', weight = 'bold') =>
  `<text x="${x}" y="${y}" font-family="Georgia,serif" font-size="${size}" font-weight="${weight}" fill="${f}" text-anchor="${anchor}">${s}</text>`;

const SKIN = ['#f2c49b', '#d99a68', '#b97a4e', '#8a5a3b'];

function person(col, accent, variant) {
  const skin = SKIN[Math.abs(col.charCodeAt(1) + variant.length) % SKIN.length];
  let hat = '';
  if (variant === 'porter' || variant === 'conductor') {
    hat = p('M-9,-26 a9,7 0 0 1 18,0 z', accent) + r(-2, -27, 15, 3.4, accent, 1.6);
  } else if (variant === 'vendor') {
    hat = p('M-10,-24 a10,8 0 0 1 20,0 z', accent) + r(-13, -25, 26, 3, accent, 1.5);
  } else if (variant === 'woman') {
    hat = p('M-10,-18 a10,11 0 0 1 20,0 l2,12 l-6,0 l-1,-8 l-10,0 l-1,8 l-6,0 z', '#3a2a3f');
  } else {
    hat = p('M-9,-23 a9,8 0 0 1 18,0 z', '#3a2a3f');
  }
  const apron = variant === 'vendor' ? p('M-7,-6 h14 l2,20 h-18 z', '#f4ead2') : '';
  const scarf = variant === 'woman' ? p('M-6,-12 h12 l-2,5 h-8 z', accent) : '';
  return [
    ln(-5, 14, -6, 26, '#33304a', 4.4), ln(5, 14, 7, 26, '#33304a', 4.4),
    e(-7, 27, 4.6, 2.2, '#241d2e'), e(8, 27, 4.6, 2.2, '#241d2e'),
    p('M-9,-10 q9,-4 18,0 l3,24 q-12,4 -24,0 z', col),
    ln(-9, -6, -15, 8, col, 4.6), ln(9, -6, 15, 6, col, 4.6),
    c(-15, 9, 3, skin), c(15, 7, 3, skin),
    apron, scarf,
    c(0, -18, 8.4, skin),
    c(3.4, -18, 1.1, INK), p('M2,-13 q3,2 6,0', 'none'),
    hat,
    r(10, 2, 9, 11, accent, 2), ln(12, 2, 14, -3, INK, 1.4),
  ].join('');
}

const KINDS = {
  suitcase: (col, a) => r(-17, -11, 34, 24, col, 4) + ln(-17, -3, 17, -3, a, 3) + ln(-17, 6, 17, 6, a, 3)
    + p('M-7,-11 v-4 h14 v4', 'none') + r(8, -8, 6, 8, '#f4ead2', 1) + c(-12, 15, 2.6, INK) + c(12, 15, 2.6, INK),
  backpack: (col, a) => p('M-12,14 v-16 a12,12 0 0 1 24,0 v16 z', col) + r(-8, 2, 16, 11, a, 3)
    + p('M-6,-16 a6,5 0 0 1 12,0', 'none') + ln(-12, -6, 12, -6, a, 2.4) + c(0, 7, 2.4, '#f4ead2'),
  duffel: (col, a) => e(0, 2, 19, 11, col) + ln(-8, -8, -8, 12, a, 3.4) + ln(8, -8, 8, 12, a, 3.4)
    + p('M-8,-8 q8,-8 16,0', 'none') + r(11, -2, 7, 6, '#f4ead2', 1),
  hat: (col, a) => e(0, 6, 19, 5, col) + p('M-11,6 a11,12 0 0 1 22,0 z', col) + ln(-11, 2, 11, 2, a, 3.6)
    + p('M9,-6 q8,-8 6,-14 q-7,2 -8,10 z', a),
  cap: (col, a) => p('M-13,4 a13,11 0 0 1 26,0 z', col) + r(2, 3, 17, 4, a, 2) + c(0, -7, 2.6, a) + ln(-13, 4, 13, 4, a, 2),
  thermos: (col, a) => r(-7, -14, 14, 30, col, 4) + r(-7, -19, 14, 7, a, 2) + ln(-7, -4, 7, -4, a, 3)
    + ln(-7, 8, 7, 8, a, 3) + p('M7,-8 q7,3 0,9', 'none'),
  cup: (col, a) => p('M-11,-8 h22 l-3,18 h-16 z', col) + p('M11,-4 q9,1 6,8 q-2,5 -8,3', 'none')
    + e(0, -8, 11, 3, a) + p('M-4,-14 q3,-4 0,-8 M4,-14 q3,-4 0,-8', 'none') + e(0, 13, 13, 2.6, a),
  teapot: (col, a) => e(0, 4, 15, 11, col) + p('M-14,0 l-11,-7 l2,11 z', col) + p('M14,-2 q11,2 7,11 q-3,6 -9,4', 'none')
    + r(-6, -11, 12, 5, a, 2) + c(0, -13, 3, a) + ln(-9, 12, 9, 12, a, 2.6),
  bottle: (col, a) => p('M-4,-18 h8 v7 q6,4 6,11 v14 h-20 v-14 q0,-7 6,-11 z', col) + r(-4, -21, 8, 4, a, 1)
    + r(-8, 0, 16, 9, '#f4ead2', 1) + c(0, 4.5, 3, a),
  book: (col, a) => r(-13, -16, 26, 32, col, 2) + ln(-8, -16, -8, 16, a, 3) + r(-4, -11, 13, 9, '#f4ead2', 1)
    + ln(-2, 4, 9, 4, '#f4ead2', 2) + ln(-2, 9, 7, 9, '#f4ead2', 2),
  newspaper: (col, a) => r(-15, -17, 30, 34, '#f1e8d2', 1) + r(-12, -14, 24, 7, col, 0)
    + ln(-12, -3, 1, -3, '#8a7f6a', 2) + ln(-12, 2, 1, 2, '#8a7f6a', 2) + ln(-12, 7, 1, 7, '#8a7f6a', 2)
    + r(4, -3, 8, 10, a, 0) + ln(-12, 12, 12, 12, '#8a7f6a', 2),
  clock: (col, a) => c(0, 0, 17, '#f7efdb') + c(0, 0, 17, 'none') + `<circle cx="0" cy="0" r="17" fill="none" stroke="${col}" stroke-width="4"/>`
    + ln(0, 0, 0, -10, INK, 2.6) + ln(0, 0, 8, 4, INK, 2.6) + c(0, 0, 2.2, a)
    + c(0, -13, 1.6, INK) + c(13, 0, 1.6, INK) + c(0, 13, 1.6, INK) + c(-13, 0, 1.6, INK),
  sign: (col, a, label) => r(-3, -2, 6, 24, '#5a4632', 1) + r(-22, -20, 44, 17, col, 3)
    + tx(0, -8, label || 'EAST', 10, '#fff7e6') + p('M14,-20 l8,8 l-8,9 z', a),
  board: (col, a, label) => r(-24, -18, 48, 36, col, 3) + tx(0, -8, label || 'DEPARTURES', (label || '').length > 8 ? 6.6 : 8, a)
    + ln(-19, -2, 19, -2, '#d8cdb2', 2) + ln(-19, 5, 12, 5, '#d8cdb2', 2) + ln(-19, 12, 16, 12, '#d8cdb2', 2)
    + c(17, 5, 2.2, a) + c(17, 12, 2.2, '#7fb069'),
  lamp: (col, a) => ln(0, -24, 0, -12, INK, 2) + p('M-15,-2 a15,12 0 0 1 30,0 z', col)
    + c(0, 3, 6, '#ffd98a') + ln(-15, -2, 15, -2, a, 3) + ln(-8, 10, -11, 17, '#ffd98a', 2) + ln(8, 10, 11, 17, '#ffd98a', 2),
  tablelamp: (col, a) => p('M-11,-4 h22 l-4,-14 h-14 z', col) + c(0, 0, 4.6, '#ffd98a')
    + ln(0, 2, 0, 13, INK, 3) + e(0, 15, 10, 3, a),
  lantern: (col, a) => p('M-6,-14 a6,6 0 0 1 12,0', 'none') + r(-9, -14, 18, 5, col, 2)
    + r(-8, -9, 16, 20, '#ffe3a1', 3) + c(0, 1, 4.4, '#ffb84d') + r(-9, 11, 18, 5, col, 2) + ln(-8, -9, -8, 11, a, 2) + ln(8, -9, 8, 11, a, 2),
  chair: (col, a) => r(-13, -18, 6, 24, col, 2) + r(-13, -18, 24, 5, col, 2) + r(-13, -8, 24, 4, a, 2)
    + r(-14, 4, 28, 5, col, 2) + ln(-11, 9, -11, 20, INK, 3.4) + ln(11, 9, 11, 20, INK, 3.4),
  bench: (col, a) => r(-24, -8, 48, 5, col, 2) + r(-24, 1, 48, 5, col, 2) + r(-24, 9, 48, 4, a, 2)
    + ln(-19, 13, -19, 21, INK, 3.6) + ln(19, 13, 19, 21, INK, 3.6) + ln(-19, -8, -19, 9, INK, 3) + ln(19, -8, 19, 9, INK, 3),
  table: (col, a) => e(0, -8, 24, 6, col) + r(-3, -8, 6, 22, a, 1) + e(0, 16, 13, 3.4, a)
    + p('M-24,-8 q24,10 48,0 l0,5 q-24,9 -48,0 z', a),
  plate: (col, a) => e(0, 2, 17, 6, '#f7efdb') + e(0, 0, 12, 4.4, col) + c(-4, -2, 3.4, a) + c(4, -1, 3, '#7fb069') + c(0, -4, 2.6, '#e4572e'),
  bowl: (col, a) => p('M-16,-4 h32 a16,13 0 0 1 -32,0 z', col) + e(0, -4, 16, 4, '#f2d492')
    + ln(-6, -6, 8, -16, INK, 2) + ln(-1, -6, 13, -15, INK, 2) + c(3, -6, 3, a),
  menu: (col, a, label) => r(-12, -18, 24, 36, col, 2) + tx(0, -9, label || 'MENU', 8.5, a)
    + ln(-8, -3, 8, -3, '#f4ead2', 2) + ln(-8, 3, 5, 3, '#f4ead2', 2) + ln(-8, 9, 8, 9, '#f4ead2', 2) + c(0, 15, 2.4, a),
  plant: (col, a) => p('M-10,6 h20 l-3,14 h-14 z', a) + ln(-10, 6, 10, 6, INK, 2)
    + p('M0,6 q-14,-6 -13,-20 q12,2 13,14 q1,-14 12,-18 q3,13 -9,20 q2,-10 12,-12 q0,12 -12,16 z', col),
  flower: (col, a) => ln(0, 18, 0, -2, '#4e7a45', 2.6) + p('M0,8 q-10,-2 -11,-10 q9,0 11,7 z', '#5d8a52')
    + c(-6, -8, 5.4, col) + c(6, -8, 5.4, col) + c(0, -14, 5.4, col) + c(0, -4, 5.4, col) + c(0, -9, 3.6, a),
  cat: (col, a) => e(0, 6, 16, 8, col) + c(13, -2, 7.6, col) + p('M8,-8 l-2,-7 l7,3 z', col) + p('M16,-8 l3,-6 l4,6 z', col)
    + p('M-15,4 q-11,-2 -9,-13 q7,4 7,11 z', col) + c(15.5, -2, 1.3, INK) + ln(17, 2, 22, 1, INK, 1.2)
    + ln(-6, 0, -6, 11, a, 2.6) + ln(2, -1, 2, 12, a, 2.6),
  bird: (col, a) => e(0, 2, 13, 9, col) + c(11, -5, 6.4, col) + p('M17,-6 l9,2 l-9,4 z', '#f2a541')
    + p('M-11,0 l-13,-6 l3,11 z', a) + p('M-4,-2 q8,-7 13,1 q-7,6 -13,-1 z', a) + c(12.5, -6, 1.4, INK)
    + ln(-2, 11, -2, 17, INK, 1.8) + ln(4, 11, 4, 17, INK, 1.8),
  shoes: (col, a) => p('M-18,8 v-8 q8,0 11,5 l9,3 q3,1 2,5 h-22 z', col) + ln(-18, 8, 4, 8, a, 3)
    + p('M-2,14 v-7 q7,0 10,4 l8,3 q3,1 2,4 h-20 z', a) + ln(-2, 14, 18, 14, col, 3),
  blanket: (col, a) => r(-20, -8, 40, 20, col, 4) + ln(-20, -1, 20, -1, a, 3.4) + ln(-20, 6, 20, 6, a, 3.4)
    + p('M20,-8 q6,10 0,20 l-7,0 q4,-10 0,-20 z', a),
  pillow: (col, a) => r(-18, -10, 36, 20, col, 7) + r(-18, -10, 9, 20, a, 4) + c(6, 0, 3, a) + ln(-4, -6, 14, -6, a, 2),
  curtain: (col, a) => ln(-22, -18, 22, -18, INK, 3) + p('M-21,-18 h19 q-4,18 1,36 h-16 q-7,-18 -4,-36 z', col)
    + p('M21,-18 h-19 q4,18 -1,36 h16 q7,-18 4,-36 z', col) + c(-11, 2, 3.6, a) + c(11, 2, 3.6, a)
    + ln(-16, -14, -15, 14, a, 2) + ln(16, -14, 15, 14, a, 2) + ln(-7, -14, -8, 14, a, 2) + ln(7, -14, 8, 14, a, 2),
  window: (col, a) => r(-18, -20, 36, 40, col, 4) + ln(0, -20, 0, 20, a, 3) + ln(-18, 0, 18, 0, a, 3)
    + c(-9, -11, 3.4, '#ffe9b0') + c(9, 10, 2, '#ffe9b0') + p('M-18,14 q12,-8 20,0 q8,6 16,2 v4 h-36 z', a),
  crate: (col, a) => r(-18, -15, 36, 30, col, 2) + ln(-18, -15, 18, 15, a, 3) + ln(18, -15, -18, 15, a, 3)
    + r(-18, -15, 36, 6, a, 1) + tx(0, 4, 'FRAGILE', 6.5, '#fff7e6'),
  sack: (col, a) => p('M-6,-14 q6,-5 12,0 q9,8 7,20 q-2,10 -13,10 q-11,0 -13,-10 q-2,-12 7,-20 z', col)
    + p('M-6,-14 q6,4 12,0 l-2,-7 h-8 z', a) + ln(-9, 2, 9, 2, a, 2.6) + c(0, 9, 3.4, a),
  parcel: (col, a) => r(-17, -12, 34, 25, col, 2) + ln(0, -12, 0, 13, a, 3) + ln(-17, 0, 17, 0, a, 3)
    + p('M0,-12 q-9,-9 -12,-3 q5,5 12,3 q7,2 12,-3 q-3,-6 -12,3 z', a) + r(7, 4, 8, 6, '#f4ead2', 1),
  bicycle: (col, a) => `<circle cx="-15" cy="10" r="10" fill="none" stroke="#d8cdb2" stroke-width="2.6"/>`
    + `<circle cx="16" cy="10" r="10" fill="none" stroke="#d8cdb2" stroke-width="2.6"/>`
    + ln(-15, 0, -15, 20, '#d8cdb2', 1.2) + ln(-25, 10, -5, 10, '#d8cdb2', 1.2)
    + ln(16, 0, 16, 20, '#d8cdb2', 1.2) + ln(6, 10, 26, 10, '#d8cdb2', 1.2)
    + ln(-15, 10, -3, -6, col, 3) + ln(-3, -6, 12, -7, col, 3) + ln(12, -7, 16, 10, col, 3)
    + ln(-3, -6, 2, 10, col, 3) + ln(2, 10, -15, 10, col, 3) + ln(-8, -10, 0, -10, INK, 3.4)
    + ln(12, -7, 15, -13, INK, 2.6) + ln(11, -13, 19, -13, INK, 2.6) + c(2, 10, 3, a),
  cage: (col, a) => r(-17, -14, 34, 30, 'none', 3) + ln(-11, -14, -11, 16, col, 2) + ln(-4, -14, -4, 16, col, 2)
    + ln(3, -14, 3, 16, col, 2) + ln(10, -14, 10, 16, col, 2) + ln(-17, -14, 17, -14, col, 3) + ln(-17, 16, 17, 16, col, 3)
    + e(2, 7, 8, 6, '#f4ead2') + c(9, 1, 4.4, '#f4ead2') + p('M13,0 l6,2 l-6,3 z', '#f2a541') + p('M8,-3 q2,-5 5,-4 q-1,4 -4,5 z', a),
  scale: (col, a) => r(-8, -16, 16, 26, col, 3) + c(0, -7, 6.4, '#f7efdb') + ln(0, -7, 4, -11, '#c0392b', 2)
    + e(0, -19, 15, 3.4, a) + r(-13, 10, 26, 5, a, 2) + c(0, 4, 2.6, a),
  guitar: (col, a) => e(-6, 8, 13, 11, col) + e(2, -2, 10, 9, col) + c(0, 2, 4.6, '#3a2a20')
    + p('M6,-8 l16,-13 l4,4 l-15,13 z', a) + r(18, -22, 8, 6, '#3a2a20', 2),
  basket: (col, a) => p('M-17,-4 h34 l-5,19 h-24 z', col) + ln(-15, 3, 15, 3, a, 2.6) + ln(-13, 10, 13, 10, a, 2.6)
    + p('M-13,-4 a13,12 0 0 1 26,0', 'none') + c(-7, -7, 5, '#e4572e') + c(2, -9, 5.4, '#f2a541') + c(10, -6, 4.6, '#7fb069'),
  umbrella: (col, a) => p('M-20,2 a20,16 0 0 1 40,0 q-6,-5 -10,0 q-5,-5 -10,0 q-5,-5 -10,0 q-4,-5 -10,0 z', col)
    + ln(0, -14, 0, 16, INK, 2.6) + p('M0,16 q0,7 7,6', 'none') + ln(-10, -8, -10, 0, a, 2.4) + ln(10, -8, 10, 0, a, 2.4),
  camera: (col, a) => r(-17, -10, 34, 21, col, 4) + c(0, 0, 8, '#2b2135') + c(0, 0, 5, '#7fb3d5') + c(2, -2, 1.8, '#fff')
    + r(-8, -15, 12, 6, a, 2) + c(13, -6, 2.4, '#ffd98a'),
  teddy: (col, a) => c(-9, -13, 5.4, col) + c(9, -13, 5.4, col) + c(0, -8, 10, col) + e(0, 9, 10, 11, col)
    + e(0, 11, 6, 7, a) + e(0, -4, 5, 3.6, a) + c(-3.4, -10, 1.4, INK) + c(3.4, -10, 1.4, INK)
    + p('M9,-17 l7,-4 l-1,8 z', '#e4572e'),
  ball: (col, a) => c(0, 0, 15, col) + p('M-15,-4 q15,8 30,0 l0,7 q-15,8 -30,0 z', a) + c(0, 0, 3.4, '#f7efdb'),
  candle: (col, a) => r(-6, -2, 12, 19, col, 2) + p('M0,-19 q6,7 0,12 q-6,-5 0,-12 z', '#ffb84d')
    + c(0, -10, 2.2, '#fff3c4') + e(0, 19, 12, 3, a) + ln(-6, 6, 6, 6, a, 2.4),
  jar: (col, a) => r(-11, -12, 22, 27, col, 5) + r(-9, -18, 18, 7, a, 2) + c(-4, 2, 4, '#f2a541') + c(5, 7, 4.4, '#e4572e') + c(3, -4, 3.4, '#7fb069'),
  bucket: (col, a) => p('M-14,-10 h28 l-4,25 h-20 z', col) + e(0, -10, 14, 3.6, a)
    + p('M-13,-10 a13,11 0 0 1 26,0', 'none') + ln(-12, 2, 12, 2, a, 2.6),
  broom: (col, a) => ln(8, -20, -2, 2, '#8a6a45', 3.6) + p('M-2,0 l-13,17 q11,5 24,1 l-6,-16 z', col)
    + ln(-8, 8, 4, 10, a, 2.6) + ln(-11, 13, 6, 15, a, 2.6),
  fan: (col, a) => c(0, -6, 15, 'none') + `<circle cx="0" cy="-6" r="15" fill="none" stroke="${col}" stroke-width="3"/>`
    + p('M0,-6 q-3,-12 5,-13 q4,7 -5,13 z', a) + p('M0,-6 q12,-4 13,4 q-8,4 -13,-4 z', a)
    + p('M0,-6 q-9,8 -13,3 q4,-8 13,-3 z', a) + ln(0, 9, 0, 17, INK, 3) + e(0, 19, 11, 3, col),
  mirror: (col, a) => e(0, -4, 13, 16, '#cfe6ef') + `<ellipse cx="0" cy="-4" rx="13" ry="16" fill="none" stroke="${col}" stroke-width="4"/>`
    + ln(-6, -14, 3, 2, '#ffffff', 3) + ln(-1, -16, 7, -2, '#ffffff', 2) + r(-3, 12, 6, 9, a, 2),
  photo: (col, a) => r(-15, -17, 30, 34, col, 2) + r(-11, -13, 22, 20, '#bcd8e8', 0)
    + c(5, -8, 3.6, '#ffd98a') + p('M-11,7 l8,-9 l6,6 l4,-4 l4,7 z', a) + ln(-7, 13, 7, 13, '#f4ead2', 2.2),
  scarf: (col, a) => p('M-14,-12 q14,-7 28,0 q-3,8 -14,8 q-11,0 -14,-8 z', col)
    + p('M8,-5 h10 l-2,24 h-9 z', col) + ln(7, 8, 17, 8, a, 3) + ln(6, 15, 16, 15, a, 3),
  glasses: (col, a) => c(-9, 0, 8, 'none') + `<circle cx="-9" cy="0" r="8" fill="#d9ecf5" fill-opacity="0.55" stroke="${col}" stroke-width="2.6"/>`
    + `<circle cx="10" cy="0" r="8" fill="#d9ecf5" fill-opacity="0.55" stroke="${col}" stroke-width="2.6"/>`
    + ln(-1, -2, 2, -2, col, 2.6) + ln(-17, -2, -22, -8, a, 2.4) + ln(18, -2, 23, -8, a, 2.4),
  bell: (col, a) => p('M-12,10 a12,14 0 0 1 24,0 z', col) + r(-14, 10, 28, 4, a, 2) + c(0, 18, 3.6, a) + c(0, -6, 3, a),
  flag: (col, a) => ln(-14, -20, -14, 20, INK, 3) + p('M-14,-20 h30 l-7,8 l7,8 h-30 z', col) + c(-2, -12, 4, a),
  kite: (col, a) => p('M0,-20 l14,12 l-14,16 l-14,-16 z', col) + ln(0, -20, 0, 8, a, 2.4) + ln(-14, -8, 14, -8, a, 2.4)
    + p('M0,8 q-6,8 2,12 q7,4 2,10', 'none') + p('M-3,15 l7,0 l-3,5 z', a),
  drum: (col, a) => e(0, -10, 16, 5, '#f7efdb') + p('M-16,-10 v18 a16,5 0 0 0 32,0 v-18', col)
    + ln(-16, -2, 16, -2, a, 2.6) + ln(-12, -16, 2, -9, INK, 2.4) + ln(14, -17, 4, -9, INK, 2.4),
  apple: (col, a) => p('M0,-6 q-13,-8 -14,5 q-1,13 9,16 q3,1 5,-1 q2,2 5,1 q10,-3 9,-16 q-1,-13 -14,-5 z', col)
    + ln(0, -7, 2, -14, '#5a4632', 2.6) + p('M2,-13 q9,-6 13,-1 q-7,6 -13,1 z', a),
  bread: (col, a) => p('M-18,8 q-4,-14 10,-16 q16,-2 24,6 q6,7 -2,12 q-16,5 -32,-2 z', col)
    + ln(-8, -6, -3, 1, a, 2.6) + ln(1, -7, 6, 0, a, 2.6) + ln(10, -5, 14, 1, a, 2.6),
  eggs: (col, a) => p('M-17,2 h34 l-4,14 h-26 z', col) + e(-8, -3, 6, 7.6, '#f7efdb') + e(3, -5, 6, 7.6, '#f2e2c4') + e(12, -2, 5.4, 7, '#f7efdb')
    + ln(-15, 8, 15, 8, a, 2.4),
  ticket: (col, a, label) => r(-19, -10, 38, 20, col, 3) + ln(8, -10, 8, 10, a, 2.4)
    + tx(-6, 4, label || 'EAST', 9, '#fff7e6') + c(13.5, 0, 3, a),
  key: (col, a) => c(-9, -6, 8, 'none') + `<circle cx="-9" cy="-6" r="8" fill="none" stroke="${col}" stroke-width="3.4"/>`
    + ln(-3, 0, 15, 13, col, 4) + ln(9, 8, 14, 4, a, 3.4) + ln(14, 12, 19, 8, a, 3.4),
  rope: (col, a) => c(0, 0, 15, 'none') + `<circle cx="0" cy="0" r="15" fill="none" stroke="${col}" stroke-width="4"/>`
    + `<circle cx="0" cy="0" r="9" fill="none" stroke="${a}" stroke-width="3.4"/>`
    + `<circle cx="0" cy="0" r="3.6" fill="none" stroke="${col}" stroke-width="3"/>` + p('M12,10 q9,3 8,11', 'none'),
  stool: (col, a) => e(0, -8, 17, 5.4, col) + ln(-11, -5, -14, 16, INK, 3.4) + ln(11, -5, 14, 16, INK, 3.4)
    + ln(-12, 8, 12, 8, a, 3),
  tray: (col, a) => e(0, 8, 22, 5.4, col) + r(-13, -8, 11, 13, a, 2) + c(7, -2, 7, '#f7efdb') + c(7, -4, 3.4, '#e4572e')
    + ln(-13, -8, -2, -8, INK, 2),
  vase: (col, a) => p('M-5,-16 h10 q-1,7 5,11 q7,6 4,15 q-3,8 -14,8 q-11,0 -14,-8 q-3,-9 4,-15 q6,-4 5,-11 z', col)
    + ln(-11, 4, 11, 4, a, 2.8) + c(0, 10, 3, a),
  radio: (col, a) => r(-18, -9, 36, 22, col, 4) + c(-8, 2, 6.4, a) + ln(3, -3, 14, -3, '#f4ead2', 2.4)
    + ln(3, 3, 14, 3, '#f4ead2', 2.4) + ln(-12, -9, 12, -24, INK, 2.2) + c(13, -24, 2.4, a),
  towel: (col, a) => ln(-18, -16, 18, -16, INK, 3) + r(-13, -16, 26, 32, col, 3)
    + ln(-13, 8, 13, 8, a, 3.4) + ln(-13, 13, 13, 13, a, 3.4),
  slippers: (col, a) => e(-9, 4, 8, 13, col) + p('M-17,-2 a8,7 0 0 1 16,0 z', a)
    + e(10, 7, 8, 13, a) + p('M2,1 a8,7 0 0 1 16,0 z', col),
  violin: (col, a) => p('M-12,14 q-10,-8 -3,-15 q-6,-8 2,-13 q9,-4 13,4 q7,-1 9,6 q2,8 -6,10 q1,9 -7,11 q-5,1 -8,-3 z', col)
    + ln(4, -12, 18, -22, '#3a2a20', 4) + c(-2, 0, 3.4, '#3a2a20') + ln(-16, 16, 16, -14, INK, 1.6),
  mortar: (col, a) => p('M-16,-6 h32 a16,14 0 0 1 -32,0 z', col) + e(0, -6, 16, 4, a)
    + ln(2, -8, 14, -19, '#8a6a45', 4.4) + c(15, -20, 3.4, '#8a6a45'),
};

export const OBJECT_KINDS = Object.keys(KINDS);

/** SVG inner markup for one object; variant picks the person costume. */
export function drawObject(kind, colour, accent, label) {
  if (kind === 'porter' || kind === 'conductor' || kind === 'vendor' || kind === 'woman' || kind === 'traveller') {
    return person(colour, accent, kind);
  }
  const fn = KINDS[kind];
  if (!fn) return c(0, 0, 12, colour);
  return fn(colour, accent, label);
}
