const STORAGE_KEY = 'lifequest-state-v1';

const defaultState = {
  xp: 0,
  level: 1,
  coins: 250,
  completedQuests: [],
  achievements: [],
  journal: {
    win: '',
    lesson: '',
    mistake: '',
    goal: '',
    mood: '',
    notes: ''
  },
  settings: {
    theme: 'dark',
    avatar: '🧙'
  },
  calendar: [],
  streaks: {
    workout: 0,
    wakeup: 0,
    trading: 0,
    reading: 0,
    learning: 0,
    noNakedVideos: 0
  },
  longestStreaks: {
    workout: 0,
    wakeup: 0,
    trading: 0,
    reading: 0,
    learning: 0,
    noNakedVideos: 0
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(defaultState), ...parsed, journal: { ...defaultState.journal, ...(parsed.journal || {}) }, settings: { ...defaultState.settings, ...(parsed.settings || {}) }, streaks: { ...defaultState.streaks, ...(parsed.streaks || {}) }, longestStreaks: { ...defaultState.longestStreaks, ...(parsed.longestStreaks || {}) } };
  } catch (error) {
    console.warn('Unable to load state', error);
    return structuredClone(defaultState);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetState() {
  const fresh = structuredClone(defaultState);
  saveState(fresh);
  return fresh;
}
