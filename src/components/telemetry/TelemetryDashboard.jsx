import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  RotateCcw,
  Trophy,
  Target,
  Gauge,
  Activity,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  BarChart2,
  Zap
} from 'lucide-react';

const CHART_HEIGHT = 180;
const CHART_WIDTH = 600;
const CHART_PADDING = { top: 24, right: 30, bottom: 32, left: 45 };

export default function TelemetryDashboard({
  stats = {
    netWpm: 0,
    rawWpm: 0,
    accuracy: 100,
    consistency: 95,
    durationSeconds: 60,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    errorKeystrokes: 0,
    timelineData: [], // [{ second: 1, wpm: 45, rawWpm: 50, errors: 0 }]
    errorKeys: {}, // { 'a': 3, ';': 2 }
    maxCombo: 1,
    mode: 'medium',
  },
  onRestart = () => {},
  onRetrySameText = null,
  onPracticeWeakKeys = null,
  onChangeMode = () => {},
  onOpenBadges = () => {},
  onOpenStats = null,
}) {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const {
    netWpm = 0,
    rawWpm = 0,
    accuracy = 100,
    consistency = 90,
    durationSeconds = 60,
    totalKeystrokes = 0,
    correctKeystrokes = 0,
    errorKeystrokes = 0,
    timelineData = [],
    errorKeys = {},
    maxCombo = 1,
    mode = 'medium',
  } = stats;

  // Prepare top problematic keys sorted by error count
  const sortedProblemKeys = useMemo(() => {
    return Object.entries(errorKeys)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [errorKeys]);

  // SVG Chart Geometry
  const chartHeight = CHART_HEIGHT;
  const chartWidth = CHART_WIDTH;
  const padding = CHART_PADDING;

  const chartPoints = useMemo(() => {
    if (!timelineData || timelineData.length === 0) {
      return [];
    }

    const maxWpm = Math.max(70, ...timelineData.map(d => Math.max(d.wpm || 0, d.rawWpm || 0))) + 10;
    const maxTime = Math.max(1, timelineData[timelineData.length - 1]?.second || durationSeconds);

    const innerWidth = CHART_WIDTH - CHART_PADDING.left - CHART_PADDING.right;
    const innerHeight = CHART_HEIGHT - CHART_PADDING.top - CHART_PADDING.bottom;

    return timelineData.map((d) => {
      const x = CHART_PADDING.left + (d.second / maxTime) * innerWidth;
      const yNet = CHART_PADDING.top + innerHeight - ((d.wpm || 0) / maxWpm) * innerHeight;
      const yRaw = CHART_PADDING.top + innerHeight - ((d.rawWpm || 0) / maxWpm) * innerHeight;
      return {
        ...d,
        x,
        yNet,
        yRaw,
        maxWpm,
      };
    });
  }, [timelineData, durationSeconds]);

  // Construct SVG paths
  const { netPath, rawPath, areaPath } = useMemo(() => {
    if (chartPoints.length === 0) return { netPath: '', rawPath: '', areaPath: '' };

    const first = chartPoints[0];
    let net = `M ${first.x},${first.yNet}`;
    let raw = `M ${first.x},${first.yRaw}`;

    for (let i = 1; i < chartPoints.length; i++) {
      const curr = chartPoints[i];
      net += ` L ${curr.x},${curr.yNet}`;
      raw += ` L ${curr.x},${curr.yRaw}`;
    }

    const last = chartPoints[chartPoints.length - 1];
    const zeroY = CHART_HEIGHT - CHART_PADDING.bottom;
    const area = `${net} L ${last.x},${zeroY} L ${first.x},${zeroY} Z`;

    return { netPath: net, rawPath: raw, areaPath: area };
  }, [chartPoints]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="w-full max-w-4xl mx-auto space-y-6"
    >
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Session Telemetry Completed</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="capitalize">{mode} Mode</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Performance Diagnostics
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          {onOpenStats && (
            <button
              type="button"
              onClick={onOpenStats}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-xs transition-all active:scale-95"
            >
              <BarChart2 className="w-4 h-4 text-blue-500" />
              <span>Statistics Dashboard</span>
            </button>
          )}

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
            <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 text-[10px] bg-blue-800/60 rounded">
              Tab+Enter
            </kbd>
          </button>
        </div>
      </div>

      {/* 4 Core Vital Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Net WPM */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Net Speed</span>
            <Gauge className="w-4 h-4 text-blue-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl sm:text-5xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">
              {netWpm}
            </span>
            <span className="text-sm font-medium text-slate-500">WPM</span>
          </div>
          <div className="mt-2 text-xs text-slate-500 flex items-center gap-1.5">
            <span>Raw:</span>
            <strong className="text-slate-700 dark:text-slate-300">{rawWpm} WPM</strong>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* Accuracy */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Accuracy</span>
            <Target className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl sm:text-5xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">
              {accuracy}%
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500 flex items-center gap-1.5">
            <span>Errors:</span>
            <strong className={errorKeystrokes > 0 ? "text-rose-500" : "text-emerald-600"}>
              {errorKeystrokes} typos
            </strong>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* Consistency */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Consistency</span>
            <Activity className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl sm:text-5xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tight">
              {consistency}%
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            <span>Even pace across run</span>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* Momentum / Combo */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Peak Combo</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl sm:text-5xl font-extrabold text-amber-500 tracking-tight">
              {maxCombo}x
            </span>
            <span className="text-sm font-medium text-slate-500">Streak</span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            <span>{correctKeystrokes} correct keystrokes</span>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
        </div>
      </div>

      {/* Speed Over Time Interactive SVG Chart */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              <span>Velocity Progression (WPM over Time)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive timeline comparing Net WPM and Raw Keystroke Pace
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-blue-500 rounded-full" />
              <span className="text-slate-700 dark:text-slate-300">Net WPM</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 border-b border-dashed border-slate-400" />
              <span className="text-slate-500">Raw Pace</span>
            </div>
          </div>
        </div>

        {/* SVG Chart Rendering */}
        <div className="relative w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-auto overflow-visible select-none"
          >
            <defs>
              <linearGradient id="wpmGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grid horizontal lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
              const y = padding.top + (chartHeight - padding.top - padding.bottom) * (1 - pct);
              const maxVal = chartPoints[0]?.maxWpm || 80;
              const val = Math.round(maxVal * pct);
              return (
                <g key={idx}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={chartWidth - padding.right}
                    y2={y}
                    stroke="currentColor"
                    className="text-slate-100 dark:text-slate-800"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={padding.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="text-[10px] fill-slate-400 font-mono"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Area Fill */}
            {areaPath && (
              <path d={areaPath} fill="url(#wpmGradient)" />
            )}

            {/* Raw WPM Dashed Line */}
            {rawPath && (
              <path
                d={rawPath}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            )}

            {/* Net WPM Primary Line */}
            {netPath && (
              <path
                d={netPath}
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Interactive Data Nodes */}
            {chartPoints.map((pt, i) => (
              <g key={i}>
                <circle
                  cx={pt.x}
                  cy={pt.yNet}
                  r="4.5"
                  className="fill-blue-600 dark:fill-blue-400 cursor-pointer hover:r-6 transition-all"
                  onMouseEnter={() => setHoveredPoint(pt)}
                  onMouseLeave={() => setHoveredPoint(null)}
                  onClick={() => setHoveredPoint(hoveredPoint?.second === pt.second ? null : pt)}
                />
                {pt.errors > 0 && (
                  <circle
                    cx={pt.x}
                    cy={pt.yNet}
                    r="6"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="1.5"
                  />
                )}
              </g>
            ))}

            {/* Time labels on X Axis */}
            {chartPoints.filter((_, idx) => idx % Math.max(1, Math.floor(chartPoints.length / 6)) === 0).map((pt, idx) => (
              <text
                key={idx}
                x={pt.x}
                y={chartHeight - 10}
                textAnchor="middle"
                className="text-[10px] fill-slate-400 font-mono"
              >
                {pt.second}s
              </text>
            ))}
          </svg>

          {/* Hover Tooltip Overlay */}
          {hoveredPoint && (
            <div
              className="absolute pointer-events-none bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg shadow-lg border border-slate-700 -translate-x-1/2 -translate-y-full mb-2"
              style={{
                left: `${(hoveredPoint.x / chartWidth) * 100}%`,
                top: `${(hoveredPoint.yNet / chartHeight) * 100}%`,
              }}
            >
              <div className="font-bold text-blue-400">{hoveredPoint.wpm} WPM</div>
              <div className="text-[10px] text-slate-300">
                At {hoveredPoint.second}s • Raw: {hoveredPoint.rawWpm}
                {hoveredPoint.errors > 0 && ` • ${hoveredPoint.errors} err`}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Heatmap & Problematic Keys Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Problematic Keys Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Problematic Keys Breakdown</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Keys that produced the highest typo rates during this trial
          </p>

          {sortedProblemKeys.length === 0 ? (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-sm">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-600" />
              <span>Flawless execution! Zero problematic keys detected during this session.</span>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {sortedProblemKeys.map(([char, count]) => (
                <div
                  key={char}
                  className="flex items-center justify-between p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200"
                >
                  <span className="font-mono text-base font-bold uppercase">
                    {char === ' ' ? 'Space' : char}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-200/80 dark:bg-rose-800/80 text-rose-900 dark:text-rose-100">
                    {count} {count === 1 ? 'error' : 'errors'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Milestone & Badges Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Achievement Unlocks</span>
              </h3>
              <button
                type="button"
                onClick={onOpenBadges}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                <span>View Trophy Drawer</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
              Your keystroke precision and speed count towards unlocking trophies
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 text-xs">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Session Duration</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{durationSeconds}s</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 text-xs">
                <span className="text-slate-600 dark:text-slate-300 font-medium">Total Keystrokes Logged</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{totalKeystrokes}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {typeof onRetrySameText === 'function' && (
                <button
                  type="button"
                  onClick={onRetrySameText}
                  className="px-3 min-h-[42px] sm:min-h-[34px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5"
                  title="Retry the exact same text to beat your score"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry Same Text</span>
                </button>
              )}

              {typeof onPracticeWeakKeys === 'function' && sortedProblemKeys.length > 0 && (
                <button
                  type="button"
                  onClick={() => onPracticeWeakKeys(sortedProblemKeys.map(k => k[0]))}
                  className="px-3 min-h-[42px] sm:min-h-[34px] rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900 text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5"
                  title="Generate a custom drill targeting the keys you missed"
                >
                  <Target className="w-3.5 h-3.5 text-rose-500" />
                  <span>Drill Missed Keys</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={onChangeMode}
                className="min-h-[42px] sm:min-h-[34px] px-2 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                Switch Tier
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="px-4 min-h-[44px] sm:min-h-[36px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all active:scale-95 flex items-center gap-1"
              >
                <span>Next Random Sprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
