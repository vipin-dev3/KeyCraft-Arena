/**
 * KeyCraft Arena - LocalStorage Persistence & Statistics Manager
 */

const STORAGE_KEYS = {
  STATS: 'keycraft_stats_v1',
  BADGES: 'keycraft_unlocked_badges_v1',
  STICKERS: 'keycraft_unlocked_stickers_v1',
  PLACED_STICKERS: 'keycraft_placed_stickers_v1',
  CUSTOM_SANDBOX: 'keycraft_custom_sandbox_v1',
  THEME_PREFERENCE: 'keycraft_theme_pref_v1',
  KIDS_HINTS: 'keycraft_kids_hints_enabled_v1',
  STREAK: 'keycraft_daily_streak_v1',
};

const DEFAULT_STATS = {
  completedSessions: 0,
  kidsWordsSolved: 0,
  topNetWpm: 0,
  topRawWpm: 0,
  maxStreak: 0,
  maxCombo: 1,
  totalWordsTyped: 0,
  accuracyHistory: [],
  speedHistory: [],
  problematicKeys: {}, // { 'a': 4, 's': 2 }
  codeSnippetsCleared: 0,
  suddenDeathCleared: 0,
  lastPlayedDate: null,
};

export const getStoredStats = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (!raw) return { ...DEFAULT_STATS };
    return { ...DEFAULT_STATS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATS };
  }
};

export const saveStats = (updater) => {
  try {
    const current = getStoredStats();
    const updated = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to save stats to localStorage', err);
    return getStoredStats();
  }
};

export const recordSessionResult = ({
  mode,
  netWpm = 0,
  rawWpm = 0,
  accuracy = 100,
  maxCombo = 1,
  errorKeys = {},
  wordsCount = 0,
  isCodeMode = false,
  isSuddenDeath = false,
}) => {
  const current = getStoredStats();
  const newProblemKeys = { ...current.problematicKeys };

  Object.entries(errorKeys).forEach(([key, count]) => {
    newProblemKeys[key] = (newProblemKeys[key] || 0) + count;
  });

  const updated = {
    ...current,
    completedSessions: current.completedSessions + 1,
    topNetWpm: Math.max(current.topNetWpm, Math.round(netWpm)),
    topRawWpm: Math.max(current.topRawWpm, Math.round(rawWpm)),
    maxCombo: Math.max(current.maxCombo, maxCombo),
    totalWordsTyped: current.totalWordsTyped + wordsCount,
    kidsWordsSolved: mode === 'kids' ? current.kidsWordsSolved + wordsCount : current.kidsWordsSolved,
    codeSnippetsCleared: isCodeMode ? current.codeSnippetsCleared + 1 : current.codeSnippetsCleared,
    suddenDeathCleared: isSuddenDeath ? current.suddenDeathCleared + 1 : current.suddenDeathCleared,
    problematicKeys: newProblemKeys,
    lastPlayedDate: new Date().toISOString(),
  };

  saveStats(updated);
  checkAndUnlockBadges(updated, { netWpm, accuracy, maxCombo, isCodeMode, isSuddenDeath });
  recordDailyActivity();
  return updated;
};

// ==========================================
// BADGES & TROPHIES
// ==========================================

export const getUnlockedBadges = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BADGES);
    if (!raw) return ['first_word'];
    return JSON.parse(raw);
  } catch {
    return ['first_word'];
  }
};

export const unlockBadge = (badgeId) => {
  try {
    const current = getUnlockedBadges();
    if (!current.includes(badgeId)) {
      const updated = [...current, badgeId];
      localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(updated));
      return { newlyUnlocked: true, badgeId };
    }
  } catch {
    // ignore
  }
  return { newlyUnlocked: false, badgeId };
};

export const checkAndUnlockBadges = (stats, latestRun = {}) => {
  const newlyUnlocked = [];

  if (stats.completedSessions >= 1) {
    if (unlockBadge('first_word').newlyUnlocked) newlyUnlocked.push('first_word');
  }
  if (stats.kidsWordsSolved >= 10) {
    if (unlockBadge('kids_master').newlyUnlocked) newlyUnlocked.push('kids_master');
  }
  if (getUnlockedStickers().length >= 5) {
    if (unlockBadge('sticker_collector').newlyUnlocked) newlyUnlocked.push('sticker_collector');
  }
  if (latestRun.maxCombo >= 2 || stats.maxCombo >= 2) {
    if (unlockBadge('combo_builder').newlyUnlocked) newlyUnlocked.push('combo_builder');
  }
  if (latestRun.maxCombo >= 4 || stats.maxCombo >= 4) {
    if (unlockBadge('combo_king').newlyUnlocked) newlyUnlocked.push('combo_king');
  }
  if (latestRun.netWpm >= 50 || stats.topNetWpm >= 50) {
    if (unlockBadge('speed_50').newlyUnlocked) newlyUnlocked.push('speed_50');
  }
  if (latestRun.netWpm >= 80 || stats.topNetWpm >= 80) {
    if (unlockBadge('speed_80').newlyUnlocked) newlyUnlocked.push('speed_80');
  }
  if (latestRun.netWpm >= 100 || stats.topNetWpm >= 100) {
    if (unlockBadge('speed_100').newlyUnlocked) newlyUnlocked.push('speed_100');
  }
  if (latestRun.accuracy === 100 && (latestRun.netWpm > 20 || stats.completedSessions > 0)) {
    if (unlockBadge('zero_error').newlyUnlocked) newlyUnlocked.push('zero_error');
  }
  if (latestRun.isCodeMode || stats.codeSnippetsCleared >= 1) {
    if (unlockBadge('code_ninja').newlyUnlocked) newlyUnlocked.push('code_ninja');
  }
  if (latestRun.isSuddenDeath || stats.suddenDeathCleared >= 1) {
    if (unlockBadge('sudden_death_survivor').newlyUnlocked) newlyUnlocked.push('sudden_death_survivor');
  }

  return newlyUnlocked;
};

// ==========================================
// KIDS COLLECTIBLE STICKERS
// ==========================================

export const getUnlockedStickers = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STICKERS);
    if (!raw) return ['sticker-cat'];
    return JSON.parse(raw);
  } catch {
    return ['sticker-cat'];
  }
};

export const unlockSticker = (stickerId) => {
  if (!stickerId) return { newlyUnlocked: false };
  try {
    const current = getUnlockedStickers();
    if (!current.includes(stickerId)) {
      const updated = [...current, stickerId];
      localStorage.setItem(STORAGE_KEYS.STICKERS, JSON.stringify(updated));

      if (updated.length >= 5) {
        unlockBadge('sticker_collector');
      }

      return { newlyUnlocked: true, stickerId };
    }
  } catch {
    // ignore
  }
  return { newlyUnlocked: false, stickerId };
};

export const getPlacedStickers = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PLACED_STICKERS);
    if (!raw) {
      return [
        { id: 'placed-1', stickerId: 'sticker-cat', x: 25, y: 55, scale: 1 },
        { id: 'placed-2', stickerId: 'sticker-sun', x: 75, y: 20, scale: 1.1 }
      ];
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

export const savePlacedStickers = (placedList) => {
  try {
    localStorage.setItem(STORAGE_KEYS.PLACED_STICKERS, JSON.stringify(placedList));
  } catch {
    // ignore
  }
};

// ==========================================
// KIDS HINTS PREFERENCE
// ==========================================

export const getKidsHintsEnabled = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.KIDS_HINTS);
    if (raw === null) return true; // Enabled by default for early learners
    return JSON.parse(raw);
  } catch {
    return true;
  }
};

export const saveKidsHintsEnabled = (enabled) => {
  try {
    localStorage.setItem(STORAGE_KEYS.KIDS_HINTS, JSON.stringify(enabled));
  } catch {
    // ignore
  }
};

// ==========================================
// CUSTOM SANDBOX
// ==========================================

export const getCustomSandboxContent = () => {
  try {
    return localStorage.getItem(STORAGE_KEYS.CUSTOM_SANDBOX) || '';
  } catch {
    return '';
  }
};

export const saveCustomSandboxContent = (text) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_SANDBOX, text);
  } catch {
    // ignore
  }
};

// ==========================================
// DAILY STREAK CALENDAR & MILESTONES
// ==========================================

const formatDateKey = (d) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getDailyStreakData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STREAK);
    const parsed = raw ? JSON.parse(raw) : { activeDates: [], longestStreak: 0 };
    const datesSet = new Set(parsed.activeDates || []);

    const today = new Date();
    const todayStr = formatDateKey(today);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = formatDateKey(yesterday);

    const isTodayActive = datesSet.has(todayStr);

    let streak = 0;
    let checkDate = new Date(today);
    if (!isTodayActive) {
      if (datesSet.has(yesterdayStr)) {
        checkDate = new Date(yesterday);
      } else {
        checkDate = null;
      }
    }

    if (checkDate) {
      while (datesSet.has(formatDateKey(checkDate))) {
        streak += 1;
        checkDate.setDate(checkDate.getDate() - 1);
      }
    }

    // Current week (Mon - Sun)
    const currentDayOfWeek = today.getDay(); // 0 is Sun, 1 is Mon...
    const mondayOffset = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);

    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((name, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dStr = formatDateKey(d);
      return {
        day: name,
        date: dStr,
        active: datesSet.has(dStr),
        isToday: dStr === todayStr,
      };
    });

    return {
      currentStreak: streak,
      longestStreak: Math.max(parsed.longestStreak || 0, streak),
      isTodayActive,
      weekDays,
      activeDates: Array.from(datesSet)
    };
  } catch (err) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      isTodayActive: false,
      weekDays: [],
      activeDates: []
    };
  }
};

export const recordDailyActivity = () => {
  try {
    const todayStr = formatDateKey(new Date());
    const raw = localStorage.getItem(STORAGE_KEYS.STREAK);
    const parsed = raw ? JSON.parse(raw) : { activeDates: [], longestStreak: 0 };
    const datesSet = new Set(parsed.activeDates || []);

    datesSet.add(todayStr);
    const activeDates = Array.from(datesSet).sort();

    const streakData = getDailyStreakData();
    const updatedLongest = Math.max(parsed.longestStreak || 0, streakData.currentStreak);

    localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify({
      activeDates,
      longestStreak: updatedLongest
    }));

    const newlyUnlocked = [];
    if (streakData.currentStreak >= 3) {
      if (unlockBadge('streak_3').newlyUnlocked) newlyUnlocked.push('streak_3');
    }
    if (streakData.currentStreak >= 7) {
      if (unlockBadge('streak_7').newlyUnlocked) newlyUnlocked.push('streak_7');
    }

    const hasWeekend = activeDates.some(dStr => {
      const d = new Date(dStr + 'T12:00:00');
      if (d.getDay() === 6) { // Saturday
        const sun = new Date(d);
        sun.setDate(d.getDate() + 1);
        return datesSet.has(formatDateKey(sun));
      }
      return false;
    });

    if (hasWeekend) {
      if (unlockBadge('streak_weekend').newlyUnlocked) newlyUnlocked.push('streak_weekend');
    }

    return { ...streakData, newlyUnlocked };
  } catch (e) {
    console.error('Failed to record daily activity', e);
    return getDailyStreakData();
  }
};
