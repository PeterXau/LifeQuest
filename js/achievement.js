const achievementDefinitions = [
  { id: 'starter', title: 'Starter', tier: 'Bronze', description: 'Complete your first quest.', xp: 100 },
  { id: 'consistency', title: 'Consistency', tier: 'Silver', description: 'Complete 5 quests in a day.', xp: 250 },
  { id: 'legend', title: 'Legend', tier: 'Gold', description: 'Earn 10k XP total.', xp: 500 },
  { id: 'diamond', title: 'Diamond', tier: 'Diamond', description: 'Reach level 10.', xp: 750 },
  { id: 'mythic', title: 'Mythic', tier: 'Legend', description: 'Complete every quest in one day.', xp: 1000 }
];

function unlockAchievements(state) {
  const next = { ...state, achievements: [...state.achievements] };

  if (!next.achievements.includes('starter') && next.completedQuests.length >= 1) {
    next.achievements.push('starter');
  }
  if (!next.achievements.includes('consistency') && next.completedQuests.length >= 5) {
    next.achievements.push('consistency');
  }
  if (!next.achievements.includes('legend') && next.xp >= 10000) {
    next.achievements.push('legend');
  }
  if (!next.achievements.includes('diamond') && next.level >= 10) {
    next.achievements.push('diamond');
  }
  if (!next.achievements.includes('mythic') && next.completedQuests.length >= 7) {
    next.achievements.push('mythic');
  }

  return next;
}

function getAchievementMeta(id) {
  return achievementDefinitions.find((item) => item.id === id);
}
