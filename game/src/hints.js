// Hints: 3 per carriage, each costs 10 seconds and pulses a ring around
// one difference still unfound.
import { HINT_SECONDS, penalise } from './timer.js';

export const HINTS_PER_SCENE = 3;

export function makeHints() {
  return { left: HINTS_PER_SCENE, used: 0, activeId: null, until: 0 };
}

/** Spend a hint on a random unfound difference; null when none can be spent. */
export function spendHint(hints, scene, found, timer, now) {
  if (hints.left <= 0) return null;
  const open = scene.differences.filter((d) => !found.has(d.id));
  if (open.length === 0) return null;
  const pick = open[Math.floor(Math.random() * open.length)];
  hints.left -= 1;
  hints.used += 1;
  hints.activeId = pick.id;
  hints.until = now + 2600;
  penalise(timer, HINT_SECONDS);
  return pick;
}

export function hintVisible(hints, now) {
  return hints.activeId && now < hints.until ? hints.activeId : null;
}
