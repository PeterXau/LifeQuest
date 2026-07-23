const XP_LEVELS = [0, 1000, 2500, 5000, 8000, 12000, 17000, 23000, 30000, 38000, 47000, 57000, 68000, 80000, 93000, 107000, 122000, 138000, 155000, 173000, 192000, 212000, 233000, 255000, 278000, 302000, 327000, 353000, 380000, 408000, 437000, 467000, 498000, 530000, 563000, 597000, 632000, 668000, 705000, 743000, 782000, 822000, 863000, 905000, 948000, 992000, 1037000, 1085000, 1134000, 1184000, 1235000, 1287000, 1340000, 1394000, 1449000, 1505000, 1562000, 1620000, 1679000, 1739000, 1800000, 1862000, 1925000, 1990000, 2056000, 2123000, 2191000, 2260000, 2330000, 2401000, 2473000, 2546000, 2620000, 2695000, 2771000, 2848000, 2926000, 3005000, 3085000, 3166000, 3248000, 3331000, 3415000, 3500000, 3586000, 3673000, 3761000, 3850000, 3940000, 4031000, 4123000, 4216000, 4310000, 4405000, 4501000, 4598000, 4696000, 4795000, 4895000, 4996000, 5098000, 5201000, 5305000, 5410000, 5516000, 5623000, 5731000, 5840000, 5950000, 6061000, 6173000, 6286000, 6400000];

function getLevelFromXP(xp) {
  let level = 1;
  while (level < XP_LEVELS.length && xp >= XP_LEVELS[level]) {
    level += 1;
  }
  return level;
}

function getXpForNextLevel(level) {
  return XP_LEVELS[level] ?? XP_LEVELS[XP_LEVELS.length - 1];
}

function getXpProgress(xp, level) {
  const currentGoal = getXpForNextLevel(level);
  const previousGoal = XP_LEVELS[level - 1] || 0;
  const range = currentGoal - previousGoal;
  const progress = range === 0 ? 100 : ((xp - previousGoal) / range) * 100;
  return Math.min(Math.max(progress, 0), 100);
}

function awardXP(state, amount) {
  const next = { ...state, xp: state.xp + amount, coins: state.coins + Math.floor(amount / 10) };
  const oldLevel = state.level;
  const newLevel = getLevelFromXP(next.xp);
  next.level = newLevel;
  return next;
}
