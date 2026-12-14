import { describe, it, expect, beforeEach } from 'vitest';
import {
  getStoredStats,
  saveStats,
  recordSessionResult,
  formatDurationHMS,
  calculateAnalyticsReport,
  getUnlockedBadges,
  unlockBadge,
  getUnlockedStickers,
  unlockSticker,
  getPlacedStickers,
  savePlacedStickers,
  getKidsHintsEnabled,
  saveKidsHintsEnabled,
  getCustomSandboxContent,
  saveCustomSandboxContent,
  getDailyStreakData,
  recordDailyActivity,
} from '../utils/storage';

describe('storage utilities', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns default stats on empty or corrupted localStorage', () => {
    const emptyStats = getStoredStats('test-user');
    expect(emptyStats.topNetWpm).toBe(0);
    expect(emptyStats.completedSessions).toBe(0);
    expect(emptyStats.sessionLogs).toEqual([]);

    window.localStorage.setItem('keycraft_stats_v3_test-user', '{invalid-json');
    const recovered = getStoredStats('test-user');
    expect(recovered.topNetWpm).toBe(0);
    expect(recovered.problematicKeys).toEqual({});
  });

  it('records Kids sessions without polluting WPM speed records', () => {
    const { updatedStats } = recordSessionResult({
      mode: 'kids',
      wordsCount: 2,
      accuracy: 90,
      durationSeconds: 12,
      userId: 'kid-1',
    });

    expect(updatedStats.kidsWordsSolved).toBe(2);
    expect(updatedStats.topNetWpm).toBe(0);

    const persisted = getStoredStats('kid-1');
    expect(persisted.kidsWordsSolved).toBe(2);
    expect(persisted.topNetWpm).toBe(0);
  });

  it('records valid typing sessions, tracks problematic keys, and clamps speeds', () => {
    recordSessionResult({
      mode: 'medium',
      netWpm: 72,
      rawWpm: 78,
      accuracy: 94,
      maxCombo: 18,
      errorKeys: { q: 2, ';': 1 },
      wordsCount: 36,
      charactersCount: 180,
      durationSeconds: 30,
      userId: 'pro-1',
    });

    const stats = getStoredStats('pro-1');
    expect(stats.completedSessions).toBe(1);
    expect(stats.topNetWpm).toBe(72);
    expect(stats.topRawWpm).toBe(78);
    expect(stats.problematicKeys).toEqual({ q: 2, ';': 1 });

    // Glitch/unrealistic speed (>260 WPM) must be clamped and sanitized
    recordSessionResult({
      mode: 'hard',
      netWpm: 999,
      rawWpm: 999,
      accuracy: 100,
      wordsCount: 50,
      charactersCount: 250,
      durationSeconds: 30,
      isCodeMode: true,
      isSuddenDeath: true,
      userId: 'pro-1',
    });

    const after = getStoredStats('pro-1');
    expect(after.topNetWpm).toBe(260);
    expect(after.codeSnippetsCleared).toBe(1);
    expect(after.suddenDeathCleared).toBe(1);
  });

  it('filters analytics reports accurately per section', () => {
    recordSessionResult({
      mode: 'medium',
      netWpm: 60,
      rawWpm: 64,
      accuracy: 95,
      wordsCount: 30,
      charactersCount: 150,
      durationSeconds: 30,
      userId: 'u1',
    });
    recordSessionResult({
      mode: 'hard',
      netWpm: 80,
      rawWpm: 84,
      accuracy: 98,
      wordsCount: 40,
      charactersCount: 200,
      durationSeconds: 30,
      userId: 'u1',
    });

    const stats = getStoredStats('u1');
    const medReport = calculateAnalyticsReport(stats, 'medium');
    const hardReport = calculateAnalyticsReport(stats, 'hard');
    const allReport = calculateAnalyticsReport(stats, 'all');

    expect(medReport.allTime.lessons).toBe(1);
    expect(medReport.allTime.topSpeed).toBe('60 WPM');

    expect(hardReport.allTime.lessons).toBe(1);
    expect(hardReport.allTime.topSpeed).toBe('80 WPM');

    expect(allReport.allTime.lessons).toBe(2);
    expect(allReport.allTime.topSpeed).toBe('80 WPM');
  });

  it('formats durations as HH:MM:SS', () => {
    expect(formatDurationHMS(0)).toBe('00:00:00');
    expect(formatDurationHMS(65)).toBe('00:01:05');
    expect(formatDurationHMS(3661)).toBe('01:01:01');
  });

  it('manages badges, stickers, placed stickers, hints, sandbox text, and daily streaks', () => {
    expect(unlockBadge('first_word', 'u2')).toEqual({
      newlyUnlocked: true,
      badgeId: 'first_word',
    });
    expect(unlockBadge('first_word', 'u2').newlyUnlocked).toBe(false);
    expect(getUnlockedBadges('u2')).toContain('first_word');

    const firstSticker = unlockSticker('sticker-dog', 'u2');
    expect(firstSticker.newlyUnlocked).toBe(true);
    expect(getUnlockedStickers('u2')).toContain('sticker-dog');

    savePlacedStickers([{ id: 'p1', stickerId: 'sticker-cat', x: 50, y: 50 }], 'u2');
    expect(getPlacedStickers('u2')).toHaveLength(1);

    saveKidsHintsEnabled(false);
    expect(getKidsHintsEnabled()).toBe(false);
    saveKidsHintsEnabled(true);
    expect(getKidsHintsEnabled()).toBe(true);

    saveCustomSandboxContent('custom typing drill');
    expect(getCustomSandboxContent()).toBe('custom typing drill');

    recordDailyActivity('u2');
    const streak = getDailyStreakData('u2');
    expect(streak.currentStreak).toBeGreaterThanOrEqual(1);
    expect(streak.isTodayActive).toBe(true);
  });

  it('supports updater functions in saveStats', () => {
    const res = saveStats((prev) => ({ ...prev, maxCombo: 42 }), 'u3');
    expect(res.maxCombo).toBe(42);
  });
});
