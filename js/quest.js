const quests = [
  { id: 'wakeup', title: 'Wake up before 4:00 AM', reward: 100, category: 'wakeup' },
  { id: 'prayer', title: 'Prayer', reward: 50, category: 'prayer' },
  { id: 'workout', title: 'Workout', reward: 150, category: 'workout' },
  { id: 'trading', title: 'Trading', reward: 150, category: 'trading' },
  { id: 'learning', title: 'Learning', reward: 150, category: 'learning' },
  { id: 'reading', title: 'Reading', reward: 100, category: 'reading' },
  { id: 'business', title: 'Business Time', reward: 150, category: 'business' },
  { id: 'naked', title: 'No Naked Videos', reward: 300, category: 'noNakedVideos' }
];

function isQuestComplete(state, questId) {
  return state.completedQuests.includes(questId);
}

function toggleQuest(state, questId) {
  const completedQuests = state.completedQuests.includes(questId)
    ? state.completedQuests.filter((id) => id !== questId)
    : [...state.completedQuests, questId];

  const next = { ...state, completedQuests };
  const quest = quests.find((item) => item.id === questId);
  const complete = completedQuests.includes(questId);

  if (complete) {
    const xpResult = awardXP(next, quest.reward);
    xpResult.completedQuests = completedQuests;
    return xpResult;
  }

  return next;
}
