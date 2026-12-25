import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flag, Zap, ChevronDown } from 'lucide-react';

const RACER_AVATARS = [
  { id: 'ninja', emoji: '🥷', label: 'Syntax Ninja' },
  { id: 'runner', emoji: '🏃', label: 'Sprinter' },
  { id: 'hacker', emoji: '💻', label: 'Hacker Console' },
  { id: 'jet', emoji: '✈️', label: 'Cyber Jet' },
  { id: 'rocket', emoji: '🚀', label: 'Rocket' },
  { id: 'falcon', emoji: '🦅', label: 'Falcon' },
  { id: 'cheetah', emoji: '🐆', label: 'Cheetah' },
];

const GHOST_AVATARS = [
  { id: 'bot', emoji: '🤖', label: 'Cyber AI Bot' },
  { id: 'ghost', emoji: '👻', label: 'Phantom Ghost' },
  { id: 'lightning', emoji: '⚡', label: 'Volt Spark' },
  { id: 'alien', emoji: '👾', label: 'Bug Hunter' },
  { id: 'racecar', emoji: '🏎️', label: 'Speedster' },
];

export default function GhostRacerTrack({
  playerProgress = 0, // 0 to 100%
  ghostProgress = 0,  // 0 to 100%
  playerWpm = 0,
  ghostWpm = 60,
  playerName = 'You',
  isStarted = false,
  personalBestWpm = 0,
  onSelectGhostWpm = () => {},
  playerAvatar = '🏃',
  ghostAvatar = '👻',
  onChangePlayerAvatar = () => {},
  onChangeGhostAvatar = () => {},
  speedPresets = null,
  availablePlayerAvatars = null,
  availableGhostAvatars = null,
}) {
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  const isPlayerLeading = playerProgress >= ghostProgress;
  const leadDiff = Math.abs(Math.round(playerProgress - ghostProgress));

  const basePresets = speedPresets || [
    { label: 'Min', wpm: 10 },
    { label: 'Novice', wpm: 25 },
    { label: 'Inter', wpm: 50 },
    { label: 'Pro', wpm: 75 },
    { label: 'Max', wpm: 100 },
  ];

  const SPEED_PRESETS = [...basePresets];
  if (personalBestWpm >= 10 && personalBestWpm <= 100 && !SPEED_PRESETS.some(p => p.wpm === personalBestWpm)) {
    SPEED_PRESETS.push({ label: 'My Best', wpm: personalBestWpm, isPB: true });
  }

  const activePlayerAvatars = availablePlayerAvatars || RACER_AVATARS;
  const activeGhostAvatars = availableGhostAvatars || GHOST_AVATARS;

  return (
    <div className="w-full p-3.5 sm:p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden select-none">
      {/* Race Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-bold text-slate-500 mb-2.5 gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Zap className="w-4 h-4 text-amber-500 shrink-0" />
          <span className="text-slate-900 dark:text-white uppercase tracking-wider font-extrabold text-[11px]">
            Ghost Pacer Duel
          </span>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <span className={`tabular-nums font-extrabold ${isPlayerLeading ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}`}>
            {isStarted ? (isPlayerLeading ? `+${leadDiff}% Ahead` : `${leadDiff}% Behind`) : 'Ready to Sprint'}
          </span>
        </div>

        {/* Speed presets chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto scroll-touch scrollbar-none pb-1 sm:pb-0 w-full sm:w-auto">
          <span className="text-[10px] uppercase font-bold text-slate-400 mr-1 hidden sm:inline shrink-0">Pacer:</span>

          {/* Stepper for fine-tuning target WPM between 10 and 100 */}
          <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700 shrink-0">
            <button
              type="button"
              onClick={() => onSelectGhostWpm(Math.max(10, ghostWpm - 5))}
              disabled={ghostWpm <= 10}
              aria-label="Decrease ghost pacer WPM"
              className="min-w-[40px] min-h-[40px] sm:min-w-[28px] sm:min-h-[28px] flex items-center justify-center text-xs font-black text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 rounded-lg disabled:opacity-30 transition-all cursor-pointer"
              title="Decrease target WPM (Min 10)"
            >
              -
            </button>
            <span className="px-2 text-[11px] font-mono tabular-nums font-bold text-slate-800 dark:text-slate-200">
              {ghostWpm}
            </span>
            <button
              type="button"
              onClick={() => onSelectGhostWpm(Math.min(100, ghostWpm + 5))}
              disabled={ghostWpm >= 100}
              aria-label="Increase ghost pacer WPM"
              className="min-w-[40px] min-h-[40px] sm:min-w-[28px] sm:min-h-[28px] flex items-center justify-center text-xs font-black text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 rounded-lg disabled:opacity-30 transition-all cursor-pointer"
              title="Increase target WPM (Max 100)"
            >
              +
            </button>
          </div>

          {SPEED_PRESETS.map((preset) => {
            const isSelected = ghostWpm === preset.wpm;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onSelectGhostWpm(preset.wpm)}
                className={`px-3 min-h-[40px] sm:min-h-[28px] rounded-lg text-[10px] font-extrabold whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
                title={`Set Ghost Pacer to ${preset.wpm} WPM`}
              >
                {preset.label} ({preset.wpm})
              </button>
            );
          })}

          {/* Avatar selector toggle */}
          <button
            type="button"
            onClick={() => setShowAvatarPicker(!showAvatarPicker)}
            aria-label="Choose Racer Avatars"
            className="min-w-[36px] min-h-[32px] px-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-xs flex items-center justify-center gap-0.5 shrink-0"
            title="Choose Racer Avatars"
          >
            <span>{playerAvatar}</span>
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Avatar selection popup */}
      <AnimatePresence>
        {showAvatarPicker && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-3 mb-2 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <div>
              <span className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Your Racer Icon:</span>
              <div className="flex gap-1">
                {activePlayerAvatars.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => {
                      onChangePlayerAvatar(av.emoji);
                    }}
                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-sm transition-all ${
                      playerAvatar === av.emoji ? 'bg-blue-600 text-white shadow-xs' : 'hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                    title={av.label}
                  >
                    {av.emoji}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Ghost Icon:</span>
              <div className="flex gap-1">
                {activeGhostAvatars.map((gav) => (
                  <button
                    key={gav.id}
                    type="button"
                    onClick={() => {
                      onChangeGhostAvatar(gav.emoji);
                    }}
                    className={`min-w-[40px] min-h-[40px] sm:min-w-[28px] sm:min-h-[28px] rounded-xl flex items-center justify-center text-sm transition-all ${
                      ghostAvatar === gav.emoji ? 'bg-slate-700 text-white shadow-xs' : 'hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                    title={gav.label}
                  >
                    {gav.emoji}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Track Header stats */}
      <div className="flex items-center justify-between text-[11px] mb-1.5 px-1 tabular-nums">
        <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1 truncate mr-2">
          <span>{playerAvatar}</span>
          <span className="truncate">{playerName}: {playerWpm} WPM</span>
        </span>
        <span className="text-slate-400 flex items-center gap-1 shrink-0">
          <span>{ghostAvatar}</span>
          <span>Target Pacer: {ghostWpm} WPM</span>
        </span>
      </div>

      {/* Dual Race Tracks */}
      <div className="space-y-2.5 relative pt-1">
        {/* Track 1: Player */}
        <div className="relative h-7 bg-slate-100 dark:bg-slate-800 rounded-full overflow-visible flex items-center px-1">
          <motion.div
            animate={{ left: `${Math.min(94, Math.max(0, playerProgress))}%` }}
            transition={{ ease: 'easeOut', duration: 0.15 }}
            className="absolute -top-1 w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md font-bold text-sm z-20 border-2 border-white dark:border-slate-900"
          >
            {playerAvatar}
          </motion.div>
          <div
            className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all shadow-xs"
            style={{ width: `${playerProgress}%` }}
          />
        </div>

        {/* Track 2: Ghost Pacer */}
        <div className="relative h-7 bg-slate-100 dark:bg-slate-800 rounded-full overflow-visible flex items-center px-1">
          <motion.div
            animate={{ left: `${Math.min(94, Math.max(0, ghostProgress))}%` }}
            transition={{ ease: 'linear', duration: 0.2 }}
            className="absolute -top-1 w-9 h-9 rounded-full bg-slate-700/80 text-white flex items-center justify-center shadow-md font-bold text-sm z-10 border-2 border-slate-300 opacity-80 backdrop-blur-sm"
          >
            {ghostAvatar}
          </motion.div>
          <div
            className="h-2 rounded-full bg-slate-400/30 transition-all"
            style={{ width: `${ghostProgress}%` }}
          />
        </div>

        {/* Finish Line Flag */}
        <div className="absolute top-0 right-2 bottom-0 flex flex-col items-center justify-center pointer-events-none z-30">
          <Flag className={`w-5 h-5 drop-shadow-sm ${playerProgress >= 100 && isPlayerLeading ? 'text-emerald-500 animate-bounce' : 'text-amber-500'}`} />
        </div>
      </div>
    </div>
  );
}
