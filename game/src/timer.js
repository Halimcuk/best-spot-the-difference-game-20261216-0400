// Per-carriage countdown. A wrong click costs 5 seconds, a hint 10; the
// bar and clock in the HUD read straight from this state.

export const WRONG_CLICK_SECONDS = 5;
export const HINT_SECONDS = 10;

export function makeTimer(seconds) {
  return { total: seconds, left: seconds, running: false, expired: false };
}

export function tickTimer(timer, dt) {
  if (!timer.running || timer.expired) return false;
  timer.left = Math.max(0, timer.left - dt);
  if (timer.left <= 0) {
    timer.expired = true;
    timer.running = false;
    return true;
  }
  return false;
}

/** Take penalty seconds off; returns true when that empties the clock. */
export function penalise(timer, seconds) {
  timer.left = Math.max(0, timer.left - seconds);
  if (timer.left <= 0 && !timer.expired) {
    timer.expired = true;
    timer.running = false;
    return true;
  }
  return false;
}

export function formatClock(seconds) {
  const s = Math.ceil(Math.max(0, seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function timerFraction(timer) {
  return timer.total > 0 ? timer.left / timer.total : 0;
}
