import React, { useState, useMemo } from 'react';
import {
  Activity,
  Award,
  Calendar,
  Filter,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { getStoredStats, calculateAnalyticsReport } from '../../utils/storage';

export default function StatisticsReport({
  activeUser,
  initialModeFilter = 'all',
  onOpenDrill: _onOpenDrill = null,
}) {
  const [selectedModeFilter, setSelectedModeFilter] = useState(initialModeFilter); // 'all' | 'medium' | 'hard' | 'kids'
  const [activeChartTab, setActiveChartTab] = useState('speed'); // 'speed' | 'accuracy'
  const [selectedBarIndex, setSelectedBarIndex] = useState(null);
  const [todayDateLabel] = useState(() => new Date().toLocaleDateString());

  const rawStats = useMemo(() => {
    return getStoredStats(activeUser?.id);
  }, [activeUser]);

  // Compute structured analytics report filtered by the selected section/mode
  const report = useMemo(() => {
    return calculateAnalyticsReport(rawStats, selectedModeFilter);
  }, [rawStats, selectedModeFilter]);

  // Filter logs for the recent session history breakdown
  const recentLogs = useMemo(() => {
    const logs = Array.isArray(rawStats?.sessionLogs) ? rawStats.sessionLogs : [];
    const valid = logs.filter(l => l && l.netWpm <= 260);
    if (selectedModeFilter === 'all') {
      return [...valid].reverse().slice(0, 8);
    }
    return valid.filter((l) => l.mode === selectedModeFilter).reverse().slice(0, 8);
  }, [rawStats, selectedModeFilter]);

  if (!report) {
    return (
      <div className="p-8 text-center text-slate-500">
        <p>No statistics logged yet. Complete a typing session to see your telemetry report.</p>
      </div>
    );
  }

  const { allTime, today, streaks, speedHistory, accuracyHistory, problematicKeys } = report;

  // Sorted missed keys
  const sortedProblemKeys = Object.entries(problematicKeys || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  // Chart math
  const chartPoints = (activeChartTab === 'speed' ? speedHistory : accuracyHistory) || [];
  const maxVal = chartPoints.length > 0
    ? (activeChartTab === 'speed' ? Math.max(70, Math.max(...chartPoints) + 10) : 100)
    : 100;

  return (
    <div className="space-y-6 select-none font-sans">
      {/* Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/60 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">Show statistics for:</span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto scroll-touch scrollbar-none pb-1 sm:pb-0 w-full sm:w-auto">
          {[
            { id: 'all', label: 'All Modes' },
            { id: 'medium', label: 'Intermediate' },
            { id: 'hard', label: 'Pro Arena' },
            { id: 'kids', label: 'Kids Discovery' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedModeFilter(m.id)}
              className={`px-3 min-h-[40px] sm:min-h-[30px] rounded-xl font-bold whitespace-nowrap shrink-0 transition-all ${
                selectedModeFilter === m.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: ALL TIME STATISTICS (6 Cards) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>All Time Statistics</span>
          </h3>
          <span className="text-[11px] font-bold text-slate-400">Total sessions: {allTime.lessons}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {/* 1. Time */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Time</span>
            <span className="text-lg sm:text-xl font-black font-mono text-slate-800 dark:text-slate-100">
              {allTime.timeFormatted}
            </span>
          </div>

          {/* 2. Lessons / Sessions */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Lessons</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-slate-800 dark:text-slate-100">
              {allTime.lessons}
            </span>
          </div>

          {/* 3. Top Speed */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Top Speed</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-blue-600 dark:text-blue-400">
              {allTime.topSpeed}
            </span>
          </div>

          {/* 4. Average Speed */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Average Speed</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">
              {allTime.avgSpeed}
            </span>
          </div>

          {/* 5. Top Accuracy */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Top Accuracy</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
              {allTime.topAccuracy}
            </span>
          </div>

          {/* 6. Average Accuracy */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Average Accuracy</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
              {allTime.avgAccuracy}
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 2: STATISTICS FOR TODAY (6 Cards) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span>Statistics for Today</span>
          </h3>
          <span className="text-[11px] font-bold text-slate-400">Activity on {todayDateLabel}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {/* 1. Time Today */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Time</span>
            <span className="text-lg sm:text-xl font-black font-mono text-slate-800 dark:text-slate-100">
              {today.timeFormatted}
            </span>
          </div>

          {/* 2. Lessons Today */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Lessons</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-slate-800 dark:text-slate-100">
              {today.lessons}
            </span>
          </div>

          {/* 3. Top Speed Today */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Top Speed</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-blue-600 dark:text-blue-400">
              {today.topSpeed}
            </span>
          </div>

          {/* 4. Average Speed Today */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Average Speed</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">
              {today.avgSpeed}
            </span>
          </div>

          {/* 5. Top Accuracy Today */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Top Accuracy</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
              {today.topAccuracy}
            </span>
          </div>

          {/* 6. Average Accuracy Today */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Average Accuracy</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
              {today.avgAccuracy}
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 3: ACCURACY STREAKS (Exact Match to Typing.com Screenshot) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Accuracy Streaks</span>
          </h4>
          <span className="text-[10px] text-slate-400 font-medium">Consecutive high-precision runs</span>
        </div>

        <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
          {/* Threshold 97% */}
          <div className="p-3 rounded-xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700/50">
            <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Accuracy threshold: <strong>97%</strong></span>
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap gap-x-4 gap-y-1">
              <span>Lessons: <strong className="text-slate-700 dark:text-slate-200">{streaks.streak97.streakCount}</strong></span>
              <span>Characters: <strong className="text-slate-700 dark:text-slate-200">{streaks.streak97.characters}</strong></span>
              <span>Top speed: <strong className="text-blue-600">{streaks.streak97.topSpeed} wpm</strong></span>
              <span>Average speed: <strong className="text-indigo-600">{streaks.streak97.avgSpeed} wpm</strong></span>
            </div>
          </div>

          {/* Threshold 95% */}
          <div className="p-3 rounded-xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700/50">
            <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Accuracy threshold: <strong>95%</strong></span>
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap gap-x-4 gap-y-1">
              <span>Lessons: <strong className="text-slate-700 dark:text-slate-200">{streaks.streak95.streakCount}</strong></span>
              <span>Characters: <strong className="text-slate-700 dark:text-slate-200">{streaks.streak95.characters}</strong></span>
              <span>Top speed: <strong className="text-blue-600">{streaks.streak95.topSpeed} wpm</strong></span>
              <span>Average speed: <strong className="text-indigo-600">{streaks.streak95.avgSpeed} wpm</strong></span>
            </div>
          </div>
        </div>

        <p className="text-[10px] text-slate-400 italic">
          Above are listed the longest continuous sequences of sessions with accuracy above a given threshold, along with stats about every such sequence. The longer the sequence, the better your muscle memory.
        </p>
      </div>

      {/* SECTION 4: PROGRESSION TIMELINE TABS (Speed vs Accuracy) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setActiveChartTab('speed');
                setSelectedBarIndex(null);
              }}
              className={`px-3 min-h-[40px] sm:min-h-[34px] rounded-xl font-bold text-xs transition-all ${
                activeChartTab === 'speed'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              Relative Typing Speed
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveChartTab('accuracy');
                setSelectedBarIndex(null);
              }}
              className={`px-3 min-h-[40px] sm:min-h-[34px] rounded-xl font-bold text-xs transition-all ${
                activeChartTab === 'accuracy'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              Relative Accuracy
            </button>
          </div>

          <div className="text-xs font-semibold text-slate-500 tabular-nums">
            {selectedBarIndex !== null && chartPoints.slice(-20)[selectedBarIndex] !== undefined
              ? `Selected Run #${selectedBarIndex + 1}: ${chartPoints.slice(-20)[selectedBarIndex]} ${activeChartTab === 'speed' ? 'WPM' : '%'}`
              : activeChartTab === 'speed'
              ? 'Recent Speed Progression (WPM)'
              : 'Recent Accuracy Precision (%)'}
          </div>
        </div>

        {/* Visual Chart */}
        {chartPoints.length > 0 ? (
          <div className="space-y-2">
            <div className="flex items-end gap-1.5 h-28 w-full pt-4 px-2 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              {chartPoints.slice(-20).map((val, idx) => {
                const heightPct = Math.max(8, Math.min(100, Math.round((val / maxVal) * 100)));
                const isSelected = selectedBarIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedBarIndex(isSelected ? null : idx)}
                    aria-label={`Session ${idx + 1}: ${val} ${activeChartTab === 'speed' ? 'WPM' : '%'}`}
                    className="flex-1 h-full flex flex-col justify-end items-center gap-1 group relative focus:outline-none"
                  >
                    {/* Tooltip */}
                    <div
                      className={`absolute -top-7 transition-opacity bg-slate-900 text-white text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-10 ${
                        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {val} {activeChartTab === 'speed' ? 'WPM' : '%'}
                    </div>

                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-md transition-all ${
                        isSelected ? 'ring-2 ring-slate-900 dark:ring-white ' : ''
                      }${
                        activeChartTab === 'speed'
                          ? 'bg-blue-500 hover:bg-blue-400 group-hover:brightness-110'
                          : 'bg-emerald-500 hover:bg-emerald-400 group-hover:brightness-110'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 px-1 font-mono">
              <span>Earlier runs</span>
              <span>Tap any bar to inspect</span>
              <span>Latest session</span>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-400">
            No history points yet. Complete typing runs to view your visual progression chart.
          </div>
        )}
      </div>

      {/* SECTION 5: MISSED KEYS HEATMAP */}
      {sortedProblemKeys.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-rose-500" />
              <span>Most Missed Keys</span>
            </h4>
            <span className="text-[10px] text-slate-400">Target for rapid improvement</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {sortedProblemKeys.map(([char, count]) => (
              <div
                key={char}
                className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex items-center justify-between"
              >
                <span className="font-mono text-base font-black text-rose-700 dark:text-rose-300 uppercase">
                  {char === ' ' ? 'Space' : char}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-200 dark:bg-rose-900 text-rose-800 dark:text-rose-200">
                  {count} {count === 1 ? 'err' : 'errs'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 6: RECENT SESSION LOGS */}
      {recentLogs.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-blue-500" />
              <span>Recent Session Logs</span>
            </h4>
            <span className="text-[10px] text-slate-400">Verified session history</span>
          </div>

          {/* Stacked Mobile Session Cards */}
          <div className="sm:hidden space-y-2.5">
            {recentLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                    {new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}{' '}
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold ${
                    log.mode === 'hard' ? 'bg-slate-800 text-sky-400' :
                    log.mode === 'kids' ? 'bg-amber-100 dark:bg-amber-950 text-amber-600' :
                    'bg-blue-100 dark:bg-blue-950 text-blue-600'
                  }`}>
                    {log.mode === 'hard' ? 'Pro' : log.mode === 'kids' ? 'Kids' : 'Inter'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 font-mono tabular-nums text-xs pt-1 border-t border-slate-200/60 dark:border-slate-800">
                  <div>
                    <span className="block text-[10px] font-sans text-slate-400">Net / Raw</span>
                    <strong className="text-blue-600 dark:text-blue-400">{log.netWpm}</strong>
                    <span className="text-slate-400"> / {log.rawWpm || log.netWpm}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-sans text-slate-400">Accuracy</span>
                    <strong className="text-emerald-600 dark:text-emerald-400">{log.accuracy}%</strong>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-sans text-slate-400">Duration</span>
                    <strong className="text-slate-700 dark:text-slate-300">{log.durationSeconds}s</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Aligned Desktop Table */}
          <div className="hidden sm:block overflow-x-auto scroll-touch">
            <table className="w-full text-left text-xs tabular-nums">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-bold text-slate-400">
                  <th className="pb-2">Date / Time</th>
                  <th className="pb-2">Section</th>
                  <th className="pb-2">Net Speed</th>
                  <th className="pb-2">Raw Speed</th>
                  <th className="pb-2">Accuracy</th>
                  <th className="pb-2">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                {recentLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-2 text-[11px] text-slate-500">
                      {new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}{' '}
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-2 text-xs font-bold font-sans">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold ${
                        log.mode === 'hard' ? 'bg-slate-800 text-sky-400' :
                        log.mode === 'kids' ? 'bg-amber-100 dark:bg-amber-950 text-amber-600' :
                        'bg-blue-100 dark:bg-blue-950 text-blue-600'
                      }`}>
                        {log.mode === 'hard' ? 'Pro' : log.mode === 'kids' ? 'Kids' : 'Inter'}
                      </span>
                    </td>
                    <td className="py-2 text-xs font-bold text-blue-600 dark:text-blue-400">
                      {log.netWpm} WPM
                    </td>
                    <td className="py-2 text-xs text-slate-500">
                      {log.rawWpm || log.netWpm} WPM
                    </td>
                    <td className="py-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {log.accuracy}%
                    </td>
                    <td className="py-2 text-xs text-slate-500">
                      {log.durationSeconds}s
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
