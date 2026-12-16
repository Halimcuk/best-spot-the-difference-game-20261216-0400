// Streak multiplier x1..x5: consecutive finds without a wrong click raise
// it, a wrong click drops it back to x1.

export function makeStreak() {
  return { chain: 0, multiplier: 1, best: 1 };
}

export function streakFind(streak) {
  streak.chain += 1;
  streak.multiplier = Math.min(5, 1 + Math.floor(streak.chain / 2));
  streak.best = Math.max(streak.best, streak.multiplier);
  return streak.multiplier;
}

export function streakBreak(streak) {
  streak.chain = 0;
  streak.multiplier = 1;
}
