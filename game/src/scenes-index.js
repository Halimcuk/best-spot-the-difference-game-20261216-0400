// The night journey in order: five named carriages and stops, dusk to dawn,
// 10 + 11 + 12 + 13 + 14 = 60 named differences.
import { scene1 } from './scene-1-platform-nine.js';
import { scene2 } from './scene-2-dining-car.js';
import { scene3 } from './scene-3-sleeper-berths.js';
import { scene4 } from './scene-4-baggage-car.js';
import { scene5 } from './scene-5-dawn-arrival.js';

export const SCENES = [scene1, scene2, scene3, scene4, scene5];
export const TOTAL_DIFFERENCES = SCENES.reduce((sum, s) => sum + s.differences.length, 0);
export const DIFFERENCE_KINDS = ['removed', 'recoloured', 'moved', 'resized', 'flipped', 'added'];
