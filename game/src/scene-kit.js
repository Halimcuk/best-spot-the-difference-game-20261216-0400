// Shared declaration helpers for the five carriage scenes.
// Panel space is 480x360. An object is one named, countable thing in the
// picture; a difference names the object it changes and how the right-hand
// panel ("WITH N DIFFERENCES") departs from the ORIGINAL.

export const PANEL_W = 480;
export const PANEL_H = 360;

/** One named object: kind picks the hand-drawn primitive in art-primitives.js. */
export function obj(id, name, kind, x, y, scale, colour, accent, label) {
  return { id, name, kind, x, y, scale, colour, accent: accent || '#f2a541', label: label || '' };
}

/**
 * One named difference. type is removed | recoloured | moved | resized |
 * flipped | added. change carries the right-panel override:
 * { colour } recoloured, { dx, dy } moved, { scale } resized (a multiplier),
 * {} flipped or removed, { add: obj(...) } for an object only on the right.
 */
export function diff(id, type, target, label, change) {
  return { id, type, target, label, change: change || {} };
}

/** Objects as they appear on one panel: side 'left' is the ORIGINAL. */
export function panelObjects(scene, side) {
  if (side === 'left') return scene.objects;
  const byTarget = new Map(scene.differences.map((d) => [d.target, d]));
  const out = [];
  for (const o of scene.objects) {
    const d = byTarget.get(o.id);
    if (!d) { out.push(o); continue; }
    if (d.type === 'removed') continue;
    if (d.type === 'recoloured') out.push({ ...o, colour: d.change.colour });
    else if (d.type === 'moved') out.push({ ...o, x: o.x + d.change.dx, y: o.y + d.change.dy });
    else if (d.type === 'resized') out.push({ ...o, scale: o.scale * d.change.scale });
    else if (d.type === 'flipped') out.push({ ...o, flip: true });
    else out.push(o);
  }
  for (const d of scene.differences) {
    if (d.type === 'added') out.push(d.change.add);
  }
  return out;
}

/** Where a difference sits, for hit-testing and gold rings on both panels. */
export function differenceSpots(scene, d) {
  if (d.type === 'added') {
    const a = d.change.add;
    return { left: { x: a.x, y: a.y }, right: { x: a.x, y: a.y }, radius: 30 * a.scale + 12 };
  }
  const o = scene.objects.find((item) => item.id === d.target);
  const right = d.type === 'moved'
    ? { x: o.x + d.change.dx, y: o.y + d.change.dy }
    : { x: o.x, y: o.y };
  return { left: { x: o.x, y: o.y }, right, radius: 30 * o.scale + 12 };
}
