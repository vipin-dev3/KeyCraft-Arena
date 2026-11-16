/**
 * KeyCraft Arena - LocalStorage Persistence & Statistics Manager
 * Scoped per user profile for 100% accurate, isolated stats and fresh achievement progress.
 */

export const getActiveUserId = () => {
  try {
    const activeId = localStorage.getItem('keycraft_active_user_v3');
    if (activeId) return activeId;
    const rawUsers = localStorage.getItem('keycraft_users_v3');
    if (rawUsers) {
      const users = JSON.parse(rawUsers);
      if (users && users.length > 0 && users[0].id) return users[0].id;
    }
    return 'default';
  } catch {
    return 'default';
  }
};

const getScopedKey = (baseKey, targetUserId = null) => {
  const uid = targetUserId || getActiveUserId();
  return `${baseKey}_${uid}`;
};

// Storage listeners for reactive UI updates across modals and navbars
const storageListeners = new Set();
export const subscribeStorage = (callback) => {
  storageListeners.add(callback);
  return () => storageListeners.delete(callback);
};

export const notifyStorage = () => {
  const uid = getActiveUserId();
  const badges = getUnlockedBadges(uid);
  const stats = getStoredStats(uid);
  const streak = getDailyStreakData(uid);
  storageListeners.forEach((fn) => {
    try {
      fn({ badges, stats, streak, userId: uid });
    } catch (e) {
      console.warn('Storage listener error:', e);
    }
  });
};

const DEFAULT_STATS = {
  completedSessions: 0,
  kidsWordsSolved: 0,
  topNetWpm: 0,
  topRawWpm: 0,
  maxStreak: 0,
  maxCombo: 0,
  totalWordsTyped: 0,
  totalCharactersTyped: 0,
  totalTimeSeconds: 0,
  sessionLogs: [], // Array of { id, timestamp, mode, netWpm, rawWpm, accuracy, durationSeconds, wordsCount, charactersCount }
  accuracyHistory: [],
  speedHistory: [],
  problematicKeys: {}, // { 'a': 4, 's': 2 }
  codeSnippetsCleared: 0,
  suddenDeathCleared: 0,
  lastPlayedDate: null,
};

// Migrate legacy global data to active user once if applicable
const migrateLegacyDataOnce = (uid) => {
  try {
    const migrationFlag = localStorage.getItem('keycraft_migrated_v3_legacy');
    if (migrationFlag) return;

    const legacyStats = localStorage.getItem('keycraft_stats_v1');
    const userStatsKey = getScopedKey('keycraft_stats_v3', uid);
    if (legacyStats && !localStorage.getItem(userStatsKey)) {
      localStorage.setItem(userStatsKey, legacyStats);
    }

    const legacyBadges = localStorage.getItem('keycraft_unlocked_badges_v1');
    const userBadgesKey = getScopedKey('keycraft_badges_v3', uid);
    if (legacyBadges && !localStorage.getItem(userBadgesKey)) {
      localStorage.setItem(userBadgesKey, legacyBadges);
    }

    localStorage.setItem('keycraft_migrated_v3_legacy', 'true');
  } catch {
    // ignore
  }
};

export const getStoredStats = (targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    migrateLegacyDataOnce(uid);
    const key = getScopedKey('keycraft_stats_v3', uid);
    const raw = localStorage.getItem(key);
    if (!raw) return { ...DEFAULT_STATS };
    const parsed = { ...DEFAULT_STATS, ...JSON.parse(raw) };

    // Auto-sanitize corrupted or impossible stats (e.g. glitch > 260 WPM)
    let needsCorrection = false;
    if (parsed.topNetWpm > 260) {
      const validSpeeds = (parsed.speedHistory || []).filter(s => s > 0 && s <= 260);
      parsed.topNetWpm = validSpeeds.length > 0 ? Math.max(...validSpeeds) : 0;
      needsCorrection = true;
    }
    if (parsed.topRawWpm > 260) {
      parsed.topRawWpm = parsed.topNetWpm;
      needsCorrection = true;
    }
    if (Array.isArray(parsed.speedHistory) && parsed.speedHistory.some(s => s > 260)) {
      parsed.speedHistory = parsed.speedHistory.filter(s => s <= 260);
      needsCorrection = true;
    }

    if (needsCorrection) {
      try {
        localStorage.setItem(key, JSON.stringify(parsed));
      } catch {}
    }

    return parsed;
  } catch {
    return { ...DEFAULT_STATS };
  }
};

export const saveStats = (updater, targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    const current = getStoredStats(uid);
    const updated = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
    const key = getScopedKey('keycraft_stats_v3', uid);
    localStorage.setItem(key, JSON.stringify(updated));
    notifyStorage();
    return updated;
  } catch (err) {
    console.error('Failed to save stats to localStorage', err);
    return getStoredStats(targetUserId);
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
  charactersCount = 0,
  durationSeconds = 0,
  isCodeMode = false,
  isSuddenDeath = false,
  userId = null,
}) => {
  const uid = userId || getActiveUserId();
  const current = getStoredStats(uid);
  const newProblemKeys = { ...current.problematicKeys };

  Object.entries(errorKeys).forEach(([key, count]) => {
    newProblemKeys[key] = (newProblemKeys[key] || 0) + count;
  });

  // Clamp speed to realistic human typing ceiling (260 WPM)
  const safeNetWpm = Math.min(260, Math.max(0, Math.round(netWpm)));
  const safeRawWpm = Math.min(260, Math.max(0, Math.round(rawWpm)));
  const safeAccuracy = Math.min(100, Math.max(0, Math.round(accuracy)));
  const safeDuration = Math.max(1, Math.round(durationSeconds || (wordsCount > 0 ? (wordsCount / Math.max(1, safeNetWpm)) * 60 : 30)));
  const safeChars = charactersCount || (wordsCount * 5);

  const speedHistory = [...(current.speedHistory || []), safeNetWpm].slice(-30);
  const accuracyHistory = [...(current.accuracyHistory || []), safeAccuracy].slice(-30);

  const newLog = {
    id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    mode: mode || 'medium',
    netWpm: safeNetWpm,
    rawWpm: safeRawWpm,
    accuracy: safeAccuracy,
    durationSeconds: safeDuration,
    wordsCount,
    charactersCount: safeChars,
  };

  const updatedLogs = [...(current.sessionLogs || []), newLog].slice(-100);

  const updated = {
    ...current,
    completedSessions: (current.completedSessions || 0) + 1,
    topNetWpm: Math.max(current.topNetWpm || 0, safeNetWpm),
    topRawWpm: Math.max(current.topRawWpm || 0, safeRawWpm),
    maxCombo: Math.max(current.maxCombo || 0, maxCombo),
    totalWordsTyped: (current.totalWordsTyped || 0) + wordsCount,
    totalCharactersTyped: (current.totalCharactersTyped || 0) + safeChars,
    totalTimeSeconds: (current.totalTimeSeconds || 0) + safeDuration,
    sessionLogs: updatedLogs,
    kidsWordsSolved: mode === 'kids' ? (current.kidsWordsSolved || 0) + wordsCount : (current.kidsWordsSolved || 0),
    codeSnippetsCleared: isCodeMode ? (current.codeSnippetsCleared || 0) + 1 : (current.codeSnippetsCleared || 0),
    suddenDeathCleared: isSuddenDeath ? (current.suddenDeathCleared || 0) + 1 : (current.suddenDeathCleared || 0),
    speedHistory,
    accuracyHistory,
    problematicKeys: newProblemKeys,
    lastPlayedDate: new Date().toISOString(),
  };

  saveStats(updated, uid);
  const newlyUnlocked = checkAndUnlockBadges(updated, { netWpm: safeNetWpm, accuracy: safeAccuracy, maxCombo, isCodeMode, isSuddenDeath }, uid);
  recordDailyActivity(uid);
  notifyStorage();
  return { updatedStats: updated, newlyUnlocked };
};

export const formatDurationHMS = (totalSec = 0) => {
  const s = Math.max(0, Math.round(totalSec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
};

export const calculateAnalyticsReport = (stats) => {
  if (!stats) return null;

  const logs = Array.isArray(stats.sessionLogs) ? stats.sessionLogs : [];
  const speedHist = (stats.speedHistory || []).filter(s => s > 0 && s <= 260);
  const accHist = (stats.accuracyHistory || []).filter(a => a >= 0 && a <= 100);

  // All time
  const totalSessions = stats.completedSessions || speedHist.length || 0;
  const totalTimeSec = stats.totalTimeSeconds || (totalSessions * 45);
  const topSpeed = stats.topNetWpm || (speedHist.length > 0 ? Math.max(...speedHist) : 0);
  const avgSpeed = speedHist.length > 0 ? Math.round((speedHist.reduce((a, b) => a + b, 0) / speedHist.length) * 10) / 10 : 0;
  const topAccuracy = accHist.length > 0 ? Math.max(...accHist) : 100;
  const avgAccuracy = accHist.length > 0 ? Math.round((accHist.reduce((a, b) => a + b, 0) / accHist.length) * 10) / 10 : 100;

  // Today
  const todayStr = new Date().toDateString();
  const todayLogs = logs.filter(l => l.timestamp && new Date(l.timestamp).toDateString() === todayStr);
  const todaySessions = todayLogs.length;
  const todayTimeSec = todayLogs.reduce((acc, l) => acc + (l.durationSeconds || 0), 0);
  const todaySpeeds = todayLogs.map(l => l.netWpm).filter(s => s > 0);
  const todayAccs = todayLogs.map(l => l.accuracy).filter(a => a >= 0);

  const todayTopSpeed = todaySpeeds.length > 0 ? Math.max(...todaySpeeds) : null;
  const todayAvgSpeed = todaySpeeds.length > 0 ? Math.round((todaySpeeds.reduce((a, b) => a + b, 0) / todaySpeeds.length) * 10) / 10 : null;
  const todayTopAccuracy = todayAccs.length > 0 ? Math.max(...todayAccs) : null;
  const todayAvgAccuracy = todayAccs.length > 0 ? Math.round((todayAccs.reduce((a, b) => a + b, 0) / todayAccs.length) * 10) / 10 : null;

  // Accuracy Streaks
  const computeStreak = (threshold) => {
    let currentStreak = 0;
    let maxStreak = 0;
    let streakChars = 0;
    let streakSpeeds = [];
    let lastDate = null;

    for (const log of logs) {
      if (log.accuracy >= threshold) {
        currentStreak++;
        streakChars += log.charactersCount || (log.wordsCount ? log.wordsCount * 5 : 50);
        if (log.netWpm) streakSpeeds.push(log.netWpm);
        lastDate = log.timestamp;
        if (currentStreak > maxStreak) {
          maxStreak = currentStreak;
        }
      } else {
        currentStreak = 0;
      }
    }

    if (maxStreak === 0 && accHist.some(a => a >= threshold)) {
      maxStreak = accHist.filter(a => a >= threshold).length;
      streakChars = maxStreak * 150;
      streakSpeeds = speedHist.slice(-maxStreak);
    }

    return {
      threshold,
      streakCount: maxStreak,
      characters: streakChars,
      topSpeed: streakSpeeds.length > 0 ? Math.max(...streakSpeeds) : topSpeed,
      avgSpeed: streakSpeeds.length > 0 ? Math.round((streakSpeeds.reduce((a, b) => a + b, 0) / streakSpeeds.length) * 10) / 10 : avgSpeed,
      lastDate: lastDate || stats.lastPlayedDate || new Date().toISOString(),
    };
  };

  const streak97 = computeStreak(97);
  const streak95 = computeStreak(95);

  return {
    allTime: {
      timeFormatted: formatDurationHMS(totalTimeSec),
      totalSeconds: totalTimeSec,
      lessons: totalSessions,
      topSpeed: `${topSpeed} WPM`,
      topSpeedVal: topSpeed,
      avgSpeed: `${avgSpeed} WPM`,
      avgSpeedVal: avgSpeed,
      topAccuracy: `${topAccuracy}%`,
      topAccuracyVal: topAccuracy,
      avgAccuracy: `${avgAccuracy}%`,
      avgAccuracyVal: avgAccuracy,
    },
    today: {
      timeFormatted: formatDurationHMS(todayTimeSec),
      totalSeconds: todayTimeSec,
      lessons: todaySessions,
      topSpeed: todayTopSpeed !== null ? `${todayTopSpeed} WPM` : 'N/A',
      avgSpeed: todayAvgSpeed !== null ? `${todayAvgSpeed} WPM` : 'N/A',
      topAccuracy: todayTopAccuracy !== null ? `${todayTopAccuracy}%` : 'N/A',
      avgAccuracy: todayAvgAccuracy !== null ? `${todayAvgAccuracy}%` : 'N/A',
    },
    streaks: {
      streak97,
      streak95,
    },
    speedHistory: speedHist,
    accuracyHistory: accHist,
    problematicKeys: stats.problematicKeys || {},
  };
};

// ==========================================
// BADGES & TROPHIES (Per Profile)
// ==========================================

export const getUnlockedBadges = (targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    migrateLegacyDataOnce(uid);
    const key = getScopedKey('keycraft_badges_v3', uid);
    const raw = localStorage.getItem(key);
    if (!raw) return []; // Fresh profile starts with 0 badges unlocked!
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const unlockBadge = (badgeId, targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    const current = getUnlockedBadges(uid);
    if (!current.includes(badgeId)) {
      const updated = [...current, badgeId];
      const key = getScopedKey('keycraft_badges_v3', uid);
      localStorage.setItem(key, JSON.stringify(updated));
      notifyStorage();
      return { newlyUnlocked: true, badgeId };
    }
  } catch {
    // ignore
  }
  return { newlyUnlocked: false, badgeId };
};

export const checkAndUnlockBadges = (stats, latestRun = {}, targetUserId = null) => {
  const uid = targetUserId || getActiveUserId();
  const newlyUnlocked = [];

  if (stats.completedSessions >= 1) {
    if (unlockBadge('first_word', uid).newlyUnlocked) newlyUnlocked.push('first_word');
  }
  if (stats.kidsWordsSolved >= 10) {
    if (unlockBadge('kids_master', uid).newlyUnlocked) newlyUnlocked.push('kids_master');
  }
  if (getUnlockedStickers(uid).length >= 5) {
    if (unlockBadge('sticker_collector', uid).newlyUnlocked) newlyUnlocked.push('sticker_collector');
  }
  if (latestRun.maxCombo >= 2 || stats.maxCombo >= 2) {
    if (unlockBadge('combo_builder', uid).newlyUnlocked) newlyUnlocked.push('combo_builder');
  }
  if (latestRun.maxCombo >= 4 || stats.maxCombo >= 4) {
    if (unlockBadge('combo_king', uid).newlyUnlocked) newlyUnlocked.push('combo_king');
  }
  if (latestRun.netWpm >= 50 || stats.topNetWpm >= 50) {
    if (unlockBadge('speed_50', uid).newlyUnlocked) newlyUnlocked.push('speed_50');
  }
  if (latestRun.netWpm >= 80 || stats.topNetWpm >= 80) {
    if (unlockBadge('speed_80', uid).newlyUnlocked) newlyUnlocked.push('speed_80');
  }
  if (latestRun.netWpm >= 100 || stats.topNetWpm >= 100) {
    if (unlockBadge('speed_100', uid).newlyUnlocked) newlyUnlocked.push('speed_100');
  }
  if (latestRun.accuracy === 100 && (latestRun.netWpm > 20 || stats.completedSessions > 0)) {
    if (unlockBadge('zero_error', uid).newlyUnlocked) newlyUnlocked.push('zero_error');
  }
  if (latestRun.isCodeMode || stats.codeSnippetsCleared >= 1) {
    if (unlockBadge('code_ninja', uid).newlyUnlocked) newlyUnlocked.push('code_ninja');
  }
  if (latestRun.isSuddenDeath || stats.suddenDeathCleared >= 1) {
    if (unlockBadge('sudden_death_survivor', uid).newlyUnlocked) newlyUnlocked.push('sudden_death_survivor');
  }

  return newlyUnlocked;
};

// ==========================================
// KIDS COLLECTIBLE STICKERS (Per Profile)
// ==========================================

export const getUnlockedStickers = (targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    const key = getScopedKey('keycraft_stickers_v3', uid);
    const raw = localStorage.getItem(key);
    if (!raw) return ['sticker-cat'];
    return JSON.parse(raw);
  } catch {
    return ['sticker-cat'];
  }
};

export const unlockSticker = (stickerId, targetUserId = null) => {
  if (!stickerId) return { newlyUnlocked: false };
  try {
    const uid = targetUserId || getActiveUserId();
    const current = getUnlockedStickers(uid);
    if (!current.includes(stickerId)) {
      const updated = [...current, stickerId];
      const key = getScopedKey('keycraft_stickers_v3', uid);
      localStorage.setItem(key, JSON.stringify(updated));

      if (updated.length >= 5) {
        unlockBadge('sticker_collector', uid);
      }

      notifyStorage();
      return { newlyUnlocked: true, stickerId };
    }
  } catch {
    // ignore
  }
  return { newlyUnlocked: false, stickerId };
};

export const getPlacedStickers = (targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    const key = getScopedKey('keycraft_placed_stickers_v3', uid);
    const raw = localStorage.getItem(key);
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

export const savePlacedStickers = (placedList, targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    const key = getScopedKey('keycraft_placed_stickers_v3', uid);
    localStorage.setItem(key, JSON.stringify(placedList));
    notifyStorage();
  } catch {
    // ignore
  }
};

// ==========================================
// KIDS HINTS PREFERENCE
// ==========================================

export const getKidsHintsEnabled = () => {
  try {
    const raw = localStorage.getItem('keycraft_kids_hints_enabled_v1');
    if (raw === null) return true;
    return JSON.parse(raw);
  } catch {
    return true;
  }
};

export const saveKidsHintsEnabled = (enabled) => {
  try {
    localStorage.setItem('keycraft_kids_hints_enabled_v1', JSON.stringify(enabled));
  } catch {
    // ignore
  }
};

// ==========================================
// CUSTOM SANDBOX
// ==========================================

export const getCustomSandboxContent = () => {
  try {
    return localStorage.getItem('keycraft_custom_sandbox_v1') || '';
  } catch {
    return '';
  }
};

export const saveCustomSandboxContent = (text) => {
  try {
    localStorage.setItem('keycraft_custom_sandbox_v1', text);
  } catch {
    // ignore
  }
};

// ==========================================
// DAILY STREAK CALENDAR & MILESTONES (Per Profile)
// ==========================================

const formatDateKey = (d) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getDailyStreakData = (targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    const key = getScopedKey('keycraft_streak_v3', uid);
    const raw = localStorage.getItem(key);
    let parsed = null;
    try {
      parsed = raw ? JSON.parse(raw) : null;
    } catch {}
    if (!parsed || typeof parsed !== 'object') {
      parsed = { activeDates: [], longestStreak: 0 };
    }
    const datesSet = new Set(Array.isArray(parsed.activeDates) ? parsed.activeDates : []);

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
    const currentDayOfWeek = today.getDay();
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

export const recordDailyActivity = (targetUserId = null) => {
  try {
    const uid = targetUserId || getActiveUserId();
    const key = getScopedKey('keycraft_streak_v3', uid);
    const todayStr = formatDateKey(new Date());
    const raw = localStorage.getItem(key);
    let parsed = null;
    try {
      parsed = raw ? JSON.parse(raw) : null;
    } catch {}
    if (!parsed || typeof parsed !== 'object') {
      parsed = { activeDates: [], longestStreak: 0 };
    }
    const datesSet = new Set(Array.isArray(parsed.activeDates) ? parsed.activeDates : []);

    datesSet.add(todayStr);
    const activeDates = Array.from(datesSet).sort();

    const streakData = getDailyStreakData(uid);
    const updatedLongest = Math.max(parsed.longestStreak || 0, streakData.currentStreak);

    localStorage.setItem(key, JSON.stringify({
      activeDates,
      longestStreak: updatedLongest
    }));

    const newlyUnlocked = [];
    if (streakData.currentStreak >= 3) {
      if (unlockBadge('streak_3', uid).newlyUnlocked) newlyUnlocked.push('streak_3');
    }
    if (streakData.currentStreak >= 7) {
      if (unlockBadge('streak_7', uid).newlyUnlocked) newlyUnlocked.push('streak_7');
    }

    const hasWeekend = activeDates.some(dStr => {
      const d = new Date(dStr + 'T12:00:00');
      if (d.getDay() === 6) {
        const sun = new Date(d);
        sun.setDate(d.getDate() + 1);
        return datesSet.has(formatDateKey(sun));
      }
      return false;
    });

    if (hasWeekend) {
      if (unlockBadge('streak_weekend', uid).newlyUnlocked) newlyUnlocked.push('streak_weekend');
    }

    notifyStorage();
    return { ...streakData, newlyUnlocked };
  } catch (e) {
    console.error('Failed to record daily activity', e);
    return getDailyStreakData(targetUserId);
  }
};
