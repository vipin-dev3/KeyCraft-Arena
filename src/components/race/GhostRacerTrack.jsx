import React from 'react';
import { motion } from 'framer-motion';
import { Flag, Zap, Trophy, User } from 'lucide-react';

export default function GhostRacerTrack({
  playerProgress = 0, // 0 to 100%
  ghostProgress = 0,  // 0 to 100%
  playerWpm = 0,
  ghostWpm = 60,
  playerName = 'You',
  isStarted = false,
}) {
  const isPlayerLeading = playerProgress >= ghostProgress;
  const leadDiff = Math.abs(Math.round(playerProgress - ghostProgress));

  return (
    <div className="w-full p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden select-none">
      {/* Race Status Header */}
      <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-500" />
          <span className="text-slate-900 dark:text-white uppercase tracking-wider font-extrabold text-[11px]">
            Ghost Pacer Duel
          </span>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <span className={isPlayerLeading ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}>
            {isStarted ? (isPlayerLeading ? `+${leadDiff}% Ahead` : `${leadDiff}% Behind`) : 'Ready to Sprint'}
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <span className="text-blue-600 font-bold">{playerName}: {playerWpm} WPM</span>
          <span className="text-slate-400">Target Ghost: {ghostWpm} WPM</span>
        </div>
      </div>

      {/* Dual Race Tracks */}
      <div className="space-y-2 relative pt-2">
        {/* Track 1: Player */}
        <div className="relative h-6 bg-slate-100 dark:bg-slate-800 rounded-full overflow-visible flex items-center px-1">
          <motion.div
            animate={{ left: `${Math.min(94, Math.max(0, playerProgress))}%` }}
            transition={{ ease: 'easeOut', duration: 0.15 }}
            className="absolute -top-1 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md font-bold text-[10px] z-20 border-2 border-white dark:border-slate-900"
          >
            🏃
          </motion.div>
          <div
            className="h-2 rounded-full bg-blue-500/30 transition-all"
            style={{ width: `${playerProgress}%` }}
          />
        </div>

        {/* Track 2: Ghost Pacer */}
        <div className="relative h-6 bg-slate-100 dark:bg-slate-800 rounded-full overflow-visible flex items-center px-1">
          <motion.div
            animate={{ left: `${Math.min(94, Math.max(0, ghostProgress))}%` }}
            transition={{ ease: 'linear', duration: 0.2 }}
            className="absolute -top-1 w-8 h-8 rounded-full bg-slate-700/80 text-white flex items-center justify-center shadow-md font-bold text-[10px] z-10 border-2 border-slate-300 opacity-75 backdrop-blur-sm"
          >
            👻
          </motion.div>
          <div
            className="h-2 rounded-full bg-slate-400/20 transition-all"
            style={{ width: `${ghostProgress}%` }}
          />
        </div>

        {/* Finish Line Flag */}
        <div className="absolute top-0 right-2 bottom-0 flex flex-col items-center justify-center pointer-events-none z-30">
          <Flag className="w-5 h-5 text-amber-500 drop-shadow-sm" />
        </div>
      </div>
    </div>
  );
}
