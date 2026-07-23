const state = loadState();
const questListEl = document.getElementById('questList');
const achievementListEl = document.getElementById('achievementList');
const streakGridEl = document.getElementById('streakGrid');
const statsGridEl = document.getElementById('statsGrid');
const calendarGridEl = document.getElementById('calendarGrid');
const playerNameEl = document.getElementById('playerName');
const playerRankEl = document.getElementById('playerRank');
const levelValueEl = document.getElementById('levelValue');
const xpValueEl = document.getElementById('xpValue');
const xpBarEl = document.getElementById('xpBar');
const xpHintEl = document.getElementById('xpHint');
const coinsValueEl = document.getElementById('coinsValue');
const headerCoinsEl = document.getElementById('headerCoins');
const perfectDayValueEl = document.getElementById('perfectDayValue');
const playerAvatarEl = document.getElementById('playerAvatar');
const avatarOptionsEl = document.getElementById('avatarOptions');
const toastEl = document.getElementById('toast');
const popupLayerEl = document.getElementById('popupLayer');
const themeToggleEls = [document.getElementById('themeToggle'), document.getElementById('themeToggleSettings')];
const journalFormEl = document.getElementById('journalForm');

const avatarOptions = ['🧙', '🛡️', '⚔️', '🌟', '🧠', '💡'];

function persist() {
  saveState(state);
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 1800);
}

function showPopup(title, message) {
  const popup = document.createElement('div');
  popup.className = 'popup';
  popup.innerHTML = `<h3>${title}</h3><p>${message}</p>`;
  popupLayerEl.appendChild(popup);
  setTimeout(() => popup.remove(), 1800);
}

function createConfetti() {
  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = ['#31e981', '#3d8dff', '#ffb84d', '#ff4d6d'][i % 4];
    piece.style.animationDelay = `${Math.random() * 0.2}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1300);
  }
}

function updateTheme() {
  document.body.classList.toggle('light', state.settings.theme === 'light');
  const icon = themeToggleEls[0].querySelector('i');
  icon.className = state.settings.theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

function renderPlayer() {
  playerNameEl.textContent = state.settings.avatar ? `Adventurer ${state.settings.avatar}` : 'Player';
  playerRankEl.textContent = `Rank ${getLevelFromXP(state.xp)}`;
  levelValueEl.textContent = state.level;
  xpValueEl.textContent = `${state.xp} XP`;
  xpBarEl.style.width = `${getXpProgress(state.xp, state.level)}%`;
  const nextLevelXp = getXpForNextLevel(state.level);
  xpHintEl.textContent = `${state.xp} / ${nextLevelXp} XP to next level`;
  coinsValueEl.textContent = state.coins;
  headerCoinsEl.textContent = state.coins;
  playerAvatarEl.textContent = state.settings.avatar || '🧙';
  document.querySelectorAll('.avatar-option').forEach((option) => option.classList.toggle('active', option.dataset.avatar === state.settings.avatar));
}

function renderQuests() {
  questListEl.innerHTML = '';
  quests.forEach((quest) => {
    const completed = isQuestComplete(state, quest.id);
    const card = document.createElement('div');
    card.className = `quest-card ${completed ? 'completed' : ''}`;
    card.innerHTML = `
      <div class="quest-main">
        <button class="quest-toggle" data-id="${quest.id}">
          ${completed ? '<i class="fa-solid fa-check"></i>' : ''}
        </button>
        <div>
          <strong>${quest.title}</strong>
          <div class="muted">Reward +${quest.reward} XP</div>
        </div>
      </div>
      <span class="pill">+${quest.reward} XP</span>
    `;
    questListEl.appendChild(card);
  });
}

function renderAchievements() {
  achievementListEl.innerHTML = '';
  achievementDefinitions.forEach((achievement) => {
    const unlocked = state.achievements.includes(achievement.id);
    const card = document.createElement('div');
    card.className = `achievement-card ${unlocked ? 'unlocked' : 'locked'}`;
    card.innerHTML = `
      <div>
        <strong>${achievement.title}</strong>
        <div class="muted">${achievement.description}</div>
      </div>
      <span class="pill">${achievement.tier}</span>
    `;
    achievementListEl.appendChild(card);
  });
}

function renderStreaks() {
  const entries = [
    ['Workout', state.streaks.workout, state.longestStreaks.workout],
    ['Wake-Up', state.streaks.wakeup, state.longestStreaks.wakeup],
    ['Trading', state.streaks.trading, state.longestStreaks.trading],
    ['Reading', state.streaks.reading, state.longestStreaks.reading],
    ['Learning', state.streaks.learning, state.longestStreaks.learning],
    ['No Naked Videos', state.streaks.noNakedVideos, state.longestStreaks.noNakedVideos]
  ];
  streakGridEl.innerHTML = '';
  entries.forEach(([label, current, longest]) => {
    const pill = document.createElement('div');
    pill.className = 'streak-pill';
    pill.innerHTML = `<span>${label}</span><strong>${current} / ${longest}</strong>`;
    streakGridEl.appendChild(pill);
  });
}

function renderStats() {
  const totalQuests = quests.length;
  const completedCount = state.completedQuests.length;
  const completionPercent = Math.round((completedCount / totalQuests) * 100);
  const stats = [
    ['Total XP', state.xp],
    ['Current Level', state.level],
    ['Perfect Days', state.completedQuests.length === totalQuests ? 1 : 0],
    ['Completed Quests', completedCount],
    ['Longest Streak', Math.max(...Object.values(state.longestStreaks))],
    ['Days Played', state.calendar.length],
    ['Completion %', `${completionPercent}%`]
  ];
  statsGridEl.innerHTML = '';
  stats.forEach(([label, value]) => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.innerHTML = `<strong>${value}</strong><div class="muted">${label}</div>`;
    statsGridEl.appendChild(card);
  });
}

function renderCalendar() {
  calendarGridEl.innerHTML = '';
  const days = Array.from({ length: 14 }, (_, index) => index + 1);
  days.forEach((day) => {
    const isComplete = state.calendar.includes(day);
    const cell = document.createElement('div');
    cell.className = `calendar-day ${isComplete ? 'completed' : 'incomplete'}`;
    cell.textContent = day;
    calendarGridEl.appendChild(cell);
  });
}

function renderJournal() {
  document.getElementById('journalWin').value = state.journal.win;
  document.getElementById('journalLesson').value = state.journal.lesson;
  document.getElementById('journalMistake').value = state.journal.mistake;
  document.getElementById('journalGoal').value = state.journal.goal;
  document.getElementById('journalMood').value = state.journal.mood;
  document.getElementById('journalNotes').value = state.journal.notes;
}

function renderAvatarOptions() {
  avatarOptionsEl.innerHTML = '';
  avatarOptions.forEach((avatar) => {
    const button = document.createElement('button');
    button.className = `avatar-option ${state.settings.avatar === avatar ? 'active' : ''}`;
    button.dataset.avatar = avatar;
    button.textContent = avatar;
    button.addEventListener('click', () => {
      state.settings.avatar = avatar;
      persist();
      renderAvatarOptions();
      renderPlayer();
      showToast('Avatar changed');
    });
    avatarOptionsEl.appendChild(button);
  });
}

function render() {
  renderPlayer();
  renderQuests();
  renderAchievements();
  renderStreaks();
  renderStats();
  renderCalendar();
  renderJournal();
  renderAvatarOptions();
  updateTheme();
  perfectDayValueEl.textContent = state.completedQuests.length === quests.length ? 'Unlocked +500 XP' : 'Locked';
}

function applyQuestUpdate(questId) {
  const nextState = toggleQuest(state, questId);
  Object.assign(state, nextState);
  const completed = state.completedQuests.includes(questId);
  const questReward = quests.find((entry) => entry.id === questId)?.reward || 0;

  if (completed) {
    const nextAchievements = unlockAchievements(state);
    Object.assign(state, nextAchievements);
    if (state.achievements.length > nextAchievements.achievements.length) {
      // no-op
    }
    showToast(`Quest complete +${questReward} XP`);
    if (state.completedQuests.length === quests.length) {
      state.xp += 500;
      state.coins += 50;
      createConfetti();
      showPopup('Perfect Day', 'You unlocked the Perfect Day bonus!');
    }
  } else {
    showToast('Quest removed');
  }

  persist();
  render();
}

function bindEvents() {
  document.getElementById('enterButton').addEventListener('click', () => {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');
    showToast('Welcome back, adventurer');
  });

  themeToggleEls.forEach((button) => button.addEventListener('click', () => {
    state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
    persist();
    updateTheme();
    showToast('Theme updated');
  }));

  document.querySelectorAll('.nav-btn').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      document.querySelectorAll('.view').forEach((view) => view.classList.remove('active'));
      document.getElementById(`${button.dataset.view}View`).classList.add('active');
    });
  });

  questListEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-id]');
    if (!button) return;
    applyQuestUpdate(button.dataset.id);
  });

  journalFormEl.addEventListener('input', () => {
    state.journal.win = document.getElementById('journalWin').value;
    state.journal.lesson = document.getElementById('journalLesson').value;
    state.journal.mistake = document.getElementById('journalMistake').value;
    state.journal.goal = document.getElementById('journalGoal').value;
    state.journal.mood = document.getElementById('journalMood').value;
    state.journal.notes = document.getElementById('journalNotes').value;
    persist();
  });

  document.getElementById('resetButton').addEventListener('click', () => {
    const fresh = resetState();
    Object.assign(state, fresh);
    persist();
    render();
    showToast('Progress reset');
  });

  document.getElementById('exportButton').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lifequest-data.json';
    link.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('importInput').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        Object.assign(state, imported);
        persist();
        render();
        showToast('Data imported');
      } catch (error) {
        showToast('Invalid import file');
      }
    };
    reader.readAsText(file);
  });
}

bindEvents();
render();
