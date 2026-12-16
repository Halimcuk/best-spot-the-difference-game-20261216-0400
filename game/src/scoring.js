// Score: 100 points a find times the streak multiplier, a time bonus for
// finishing a carriage early, and the final S/A/B/C conductor grade.

export const FIND_POINTS = 100;
export const MAX_SCORE = 60 * FIND_POINTS * 5;

export function findPoints(multiplier) {
  return FIND_POINTS * multiplier;
}

export function carriageBonus(secondsLeft, hintsUsed) {
  return Math.max(0, Math.round(secondsLeft) * 2 - hintsUsed * 50);
}

/** Grade from the whole journey: finds, mistakes, hints and score. */
export function finalGrade({ found, total, mistakes, hintsUsed, score }) {
  const ratio = total > 0 ? found / total : 0;
  if (ratio === 1 && mistakes <= 4 && hintsUsed <= 4) return 'S';
  if (ratio >= 0.9 && mistakes <= 12) return 'A';
  if (ratio >= 0.7) return 'B';
  return 'C';
}

export const GRADE_LINES = {
  S: 'Head conductor material. Nothing on this train escapes you.',
  A: 'A sharp eye the whole way east.',
  B: 'You reached dawn with most of the luggage accounted for.',
  C: 'The train arrived. Some of its secrets stayed aboard.',
};
