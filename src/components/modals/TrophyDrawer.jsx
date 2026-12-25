import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trophy,
  Award,
  Flame,
  Zap,
  Gauge,
  Wind,
  Target,
  Code,
  ShieldAlert,
  BookOpen,
  Lock,
  CheckCircle2,
  RotateCcw,
  BarChart2
} from 'lucide-react';
import { trophyCatalog } from '../../data/typingContent';
import {
  getStoredStats,
  getUnlockedBadges,
  getDailyStreakData,
  getActiveUserId,
  notifyStorage,
  subscribeStorage
} from '../../utils/storage';
import userAuth from '../../utils/userAuth';

const BADGE_ICONS = {
  BookOpen,
  Flame,
  Zap,
  Gauge,
  Wind,
  Trophy,
  Target,
  Code,
  ShieldAlert,
  Sparkle: Award, // Clean human award icon instead of sparkle cliché
};

export default function TrophyDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;
  return <TrophyDrawerContent onClose={onClose} />;
}

function TrophyDrawerContent({ onClose }) {
  const [stats, setStats] = useState(() => getStoredStats(getActiveUserId()));
  const [unlockedBadges, setUnlockedBadges] = useState(() => getUnlockedBadges(getActiveUserId()));
  const [streakData, setStreakData] = useState(() => getDailyStreakData(getActiveUserId()));
  const [activeTab, setActiveTab] = useState('badges'); // 'badges' | 'records'

  useEffect(() => {
    const unsub = subscribeStorage(({ badges, stats: newStats, streak }) => {
      if (badges) setUnlockedBadges(badges);
      if (newStats) setStats(newStats);
      if (streak) setStreakData(streak);
    });
    return unsub;
  }, []);

  const handleResetStats = () => {
    const active = userAuth.getActiveUser();
    const name = active ? active.username : 'this profile';
    if (window.confirm(`Are you sure you want to reset all lifetime typing statistics and unlocked badges for ${name}?`)) {
      const uid = getActiveUserId();
      try {
        localStorage.removeItem(`keycraft_stats_v3_${uid}`);
        localStorage.removeItem(`keycraft_badges_v3_${uid}`);
        localStorage.removeItem(`keycraft_streak_v3_${uid}`);
        localStorage.removeItem('keycraft_stats_v1');
        localStorage.removeItem('keycraft_unlocked_badges_v1');
      } catch {
        // ignore
      }
      setStats(getStoredStats(uid));
      setUnlockedBadges(getUnlockedBadges(uid));
      setStreakData(getDailyStreakData(uid));
      notifyStorage();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="w-full max-w-lg h-[92dvh] sm:h-full bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-none sm:border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)]"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 border border-amber-200 dark:border-amber-800 flex items-center justify-center">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  Trophies & Records
                </h3>
                <p className="text-xs text-slate-500">
                  {unlockedBadges.length} of {trophyCatalog.length} Milestones Achieved
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Trophy Drawer"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 7-Day Streak Calendar Card */}
          <div className="mx-6 mt-4 p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-200/80 dark:border-amber-900/50">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                  <Flame className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Daily Practice Streak</span>
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {streakData.currentStreak > 0
                      ? `${streakData.currentStreak} Day${streakData.currentStreak > 1 ? 's' : ''} in a row!`
                      : 'Practice today to ignite your streak!'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-semibold text-slate-500">
                  Best: <span className="font-bold text-amber-600 dark:text-amber-400 font-mono">{streakData.longestStreak}d</span>
                </div>
              </div>
            </div>

            {/* 7 Days pills (Mon-Sun) */}
            <div className="grid grid-cols-7 gap-1.5 pt-1">
              {streakData.weekDays.map((d) => (
                <div
                  key={d.day}
                  className={`flex flex-col items-center py-2 px-1 rounded-xl text-center transition-all ${
                    d.active
                      ? 'bg-amber-400 text-slate-950 font-black shadow-xs'
                      : d.isToday
                      ? 'border-2 border-dashed border-amber-400 bg-amber-50/50 dark:bg-amber-950/20 text-slate-700 dark:text-slate-300 font-bold'
                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-400'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold">{d.day}</span>
                  <div className="mt-1 flex items-center justify-center">
                    {d.active ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700 block my-1" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-100 dark:border-slate-800 px-6">
            <button
              type="button"
              onClick={() => setActiveTab('badges')}
              className={`py-3 px-4 font-bold text-xs border-b-2 transition-all flex items-center gap-2 ${
                activeTab === 'badges'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Badges ({unlockedBadges.length}/{trophyCatalog.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('records')}
              className={`py-3 px-4 font-bold text-xs border-b-2 transition-all flex items-center gap-2 ${
                activeTab === 'records'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>Career Records</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {activeTab === 'badges' ? (
              <div className="grid grid-cols-1 gap-3">
                {trophyCatalog.map((badge) => {
                  const isUnlocked = unlockedBadges.includes(badge.id);
                  const IconComp = BADGE_ICONS[badge.icon] || Award;

                  return (
                    <div
                      key={badge.id}
                      className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                        isUnlocked
                          ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800 opacity-60'
                      }`}
                    >
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                        isUnlocked
                          ? 'bg-amber-400 text-slate-900 shadow-md ring-4 ring-amber-100 dark:ring-amber-950'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                      }`}>
                        {isUnlocked ? (
                          <IconComp className="w-5 h-5" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                            {badge.name}
                          </h4>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                            {badge.tier}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                          {badge.description}
                        </p>
                        {isUnlocked && (
                          <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Unlocked & Recorded</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Career Telemetry Summary */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase block">Top Net Speed</span>
                    <strong className="text-2xl font-black text-blue-600 dark:text-blue-400">{stats.topNetWpm} WPM</strong>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase block">Peak Raw Speed</span>
                    <strong className="text-2xl font-black text-slate-800 dark:text-slate-200">{stats.topRawWpm} WPM</strong>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase block">Completed Runs</span>
                    <strong className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{stats.completedSessions}</strong>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase block">Kids Puzzles Solved</span>
                    <strong className="text-2xl font-black text-amber-500">{stats.kidsWordsSolved}</strong>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase block">Max Combo Multiplier</span>
                    <strong className="text-2xl font-black text-indigo-500">{stats.maxCombo}x</strong>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase block">Total Words Typed</span>
                    <strong className="text-2xl font-black text-slate-800 dark:text-slate-200">{stats.totalWordsTyped}</strong>
                  </div>
                </div>

                {/* Problematic Keys History */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">
                    Lifetime Problematic Keys
                  </h4>
                  {Object.keys(stats.problematicKeys || {}).length === 0 ? (
                    <p className="text-xs text-slate-400">No recorded key errors yet.</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(stats.problematicKeys)
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 10)
                        .map(([k, count]) => (
                          <div key={k} className="px-2.5 py-1 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 text-xs font-mono font-bold border border-rose-200 dark:border-rose-900">
                            {k === ' ' ? 'Space' : k.toUpperCase()}: {count}
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                {/* Reset Action */}
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleResetStats}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-rose-500 hover:text-rose-700 hover:underline"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset All Lifetime Data</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
