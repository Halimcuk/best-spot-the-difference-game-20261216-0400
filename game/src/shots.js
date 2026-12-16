// Screenshot staging behind ?shot=cover|dense|map|dawn|win (see shots.json).
// Each plan plays the real state forward: named differences already found
// with gold rings on both panels, a live HUD, and the narrative log filled.

export const SHOT_PLANS = {
  cover: {
    scene: 0,
    found: ['cap-gone', 'suitcase-pink', 'swift-moved', 'basket-grew'],
    score: 1250, chain: 4, secondsLeft: 154, completed: [],
  },
  dense: {
    scene: 3,
    found: ['hen-gone', 'bicycle-red', 'guitar-flipped', 'drum-grew', 'kite-blue'],
    score: 3400, chain: 6, secondsLeft: 188, completed: [0, 1, 2],
  },
  map: {
    scene: 0,
    found: ['cap-gone', 'suitcase-pink'],
    score: 600, chain: 2, secondsLeft: 176, completed: [], overlay: 'map',
  },
  dawn: {
    scene: 4,
    found: ['cap-gone', 'sign-flipped', 'bird-moved', 'suitcase-green', 'teapot-flipped', 'cat-gone', 'bread-grew'],
    score: 8900, chain: 8, secondsLeft: 201, completed: [0, 1, 2, 3],
  },
  dining: {
    scene: 1,
    found: ['teapot-flipped', 'menu-red', 'lamp-grew', 'candle-added'],
    score: 2100, chain: 4, secondsLeft: 167, completed: [0],
  },
  sleeper: {
    scene: 2,
    found: ['cat-left', 'blanket-gold', 'teddy-grew', 'second-cat'],
    score: 2900, chain: 4, secondsLeft: 174, completed: [0, 1],
  },
  win: {
    scene: 4,
    found: ['cap-gone', 'sign-flipped', 'bird-moved', 'suitcase-green', 'teapot-flipped', 'cat-gone', 'bread-grew'],
    score: 12400, chain: 8, secondsLeft: 201, completed: [0, 1, 2, 3, 4], overlay: 'final',
  },
};

export function shotPlanFromUrl() {
  const name = new URLSearchParams(window.location.search).get('shot');
  return name && SHOT_PLANS[name] ? { name, plan: SHOT_PLANS[name] } : null;
}
