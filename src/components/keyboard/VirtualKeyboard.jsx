import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { KEYBOARD_LAYOUTS } from './layouts';

// Finger zone mapping for touch-typing ergonomics
export const FINGER_ZONES = {
  LEFT_PINKY: {
    id: 'LP',
    hand: 'left',
    fingerName: 'Pinky',
    name: 'Left Pinky',
    color: 'bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200',
    targetClass: 'ring-4 ring-rose-400 bg-rose-500 text-white shadow-rose-300 shadow-lg scale-[1.06] z-10 animate-pulse',
    dotColor: '#F43F5E',
  },
  LEFT_RING: {
    id: 'LR',
    hand: 'left',
    fingerName: 'Ring',
    name: 'Left Ring',
    color: 'bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200',
    targetClass: 'ring-4 ring-amber-400 bg-amber-500 text-white shadow-amber-300 shadow-lg scale-[1.06] z-10 animate-pulse',
    dotColor: '#F59E0B',
  },
  LEFT_MIDDLE: {
    id: 'LM',
    hand: 'left',
    fingerName: 'Middle',
    name: 'Left Middle',
    color: 'bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200',
    targetClass: 'ring-4 ring-emerald-400 bg-emerald-500 text-white shadow-emerald-300 shadow-lg scale-[1.06] z-10 animate-pulse',
    dotColor: '#10B981',
  },
  LEFT_INDEX: {
    id: 'LI',
    hand: 'left',
    fingerName: 'Index',
    name: 'Left Index',
    color: 'bg-sky-100 border-sky-300 text-sky-800 dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-200',
    targetClass: 'ring-4 ring-sky-400 bg-sky-500 text-white shadow-sky-300 shadow-lg scale-[1.06] z-10 animate-pulse',
    dotColor: '#0EA5E9',
  },
  THUMBS: {
    id: 'TH',
    hand: 'both',
    fingerName: 'Thumb',
    name: 'Thumb (Space)',
    color: 'bg-yellow-100 border-yellow-300 text-yellow-800 dark:bg-yellow-950/40 dark:border-yellow-800 dark:text-yellow-200',
    targetClass: 'ring-4 ring-yellow-400 bg-yellow-500 text-slate-900 shadow-yellow-300 shadow-lg scale-[1.03] z-10 animate-pulse',
    dotColor: '#EAB308',
  },
  RIGHT_INDEX: {
    id: 'RI',
    hand: 'right',
    fingerName: 'Index',
    name: 'Right Index',
    color: 'bg-indigo-100 border-indigo-300 text-indigo-800 dark:bg-indigo-950/40 dark:border-indigo-800 dark:text-indigo-200',
    targetClass: 'ring-4 ring-indigo-400 bg-indigo-500 text-white shadow-indigo-300 shadow-lg scale-[1.06] z-10 animate-pulse',
    dotColor: '#6366F1',
  },
  RIGHT_MIDDLE: {
    id: 'RM',
    hand: 'right',
    fingerName: 'Middle',
    name: 'Right Middle',
    color: 'bg-violet-100 border-violet-300 text-violet-800 dark:bg-violet-950/40 dark:border-violet-800 dark:text-violet-200',
    targetClass: 'ring-4 ring-violet-400 bg-violet-500 text-white shadow-violet-300 shadow-lg scale-[1.06] z-10 animate-pulse',
    dotColor: '#8B5CF6',
  },
  RIGHT_RING: {
    id: 'RR',
    hand: 'right',
    fingerName: 'Ring',
    name: 'Right Ring',
    color: 'bg-fuchsia-100 border-fuchsia-300 text-fuchsia-800 dark:bg-fuchsia-950/40 dark:border-fuchsia-800 dark:text-fuchsia-200',
    targetClass: 'ring-4 ring-fuchsia-400 bg-fuchsia-500 text-white shadow-fuchsia-300 shadow-lg scale-[1.06] z-10 animate-pulse',
    dotColor: '#D946EF',
  },
  RIGHT_PINKY: {
    id: 'RP',
    hand: 'right',
    fingerName: 'Pinky',
    name: 'Right Pinky',
    color: 'bg-pink-100 border-pink-300 text-pink-800 dark:bg-pink-950/40 dark:border-pink-800 dark:text-pink-200',
    targetClass: 'ring-4 ring-pink-400 bg-pink-500 text-white shadow-pink-300 shadow-lg scale-[1.06] z-10 animate-pulse',
    dotColor: '#EC4899',
  },
};

// Interactive Visual Hands Guide
function HandsVisualGuide({ activeFingerId }) {
  const leftFingers = [
    { id: 'LP', label: 'Pinky', color: '#F43F5E' },
    { id: 'LR', label: 'Ring', color: '#F59E0B' },
    { id: 'LM', label: 'Middle', color: '#10B981' },
    { id: 'LI', label: 'Index', color: '#0EA5E9' },
    { id: 'TH', label: 'Thumb', color: '#EAB308' },
  ];

  const rightFingers = [
    { id: 'TH', label: 'Thumb', color: '#EAB308' },
    { id: 'RI', label: 'Index', color: '#6366F1' },
    { id: 'RM', label: 'Middle', color: '#8B5CF6' },
    { id: 'RR', label: 'Ring', color: '#D946EF' },
    { id: 'RP', label: 'Pinky', color: '#EC4899' },
  ];

  return (
    <div className="flex items-center justify-center gap-6 sm:gap-10 my-1 py-1.5 px-4 bg-white/90 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="flex flex-col items-center">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Left Hand</span>
        <div className="flex items-end gap-1.5 h-10 px-2 pt-1 bg-amber-50/60 dark:bg-slate-900/60 rounded-xl border border-amber-200/60">
          {leftFingers.map((f, i) => {
            const isMatch = activeFingerId === f.id;
            const heights = ['h-5', 'h-7', 'h-8', 'h-6', 'h-4'];
            return (
              <div key={i} className="flex flex-col items-center">
                <motion.div
                  animate={isMatch ? { y: [-3, 0, -3], scale: [1, 1.25, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className={`w-3.5 sm:w-4 ${heights[i]} rounded-t-full border transition-all ${
                    isMatch
                      ? 'ring-2 ring-current shadow-md scale-110 z-10'
                      : 'opacity-40'
                  }`}
                  style={{
                    backgroundColor: f.color,
                    borderColor: f.color,
                    color: f.color,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />

      <div className="flex flex-col items-center">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Right Hand</span>
        <div className="flex items-end gap-1.5 h-10 px-2 pt-1 bg-amber-50/60 dark:bg-slate-900/60 rounded-xl border border-amber-200/60">
          {rightFingers.map((f, i) => {
            const isMatch = activeFingerId === f.id;
            const heights = ['h-4', 'h-6', 'h-8', 'h-7', 'h-5'];
            return (
              <div key={i} className="flex flex-col items-center">
                <motion.div
                  animate={isMatch ? { y: [-3, 0, -3], scale: [1, 1.25, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  className={`w-3.5 sm:w-4 ${heights[i]} rounded-t-full border transition-all ${
                    isMatch
                      ? 'ring-2 ring-current shadow-md scale-110 z-10'
                      : 'opacity-40'
                  }`}
                  style={{
                    backgroundColor: f.color,
                    borderColor: f.color,
                    color: f.color,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function VirtualKeyboard({
  nextKey = '',
  activeKey = '',
  onKeyPress = () => {},
  showFingerZones = true,
  isKidsMode = false,
  layout = 'qwerty',
  onSelectLayout = null,
  showHeatmap = false,
  errorStats = {},
}) {
  const currentLayoutConfig = KEYBOARD_LAYOUTS[layout] || KEYBOARD_LAYOUTS.qwerty;
  const rows = currentLayoutConfig.rows;

  // Max errors for heatmap normalization
  const maxErrors = useMemo(() => {
    const counts = Object.values(errorStats || {});
    return counts.length > 0 ? Math.max(...counts, 1) : 1;
  }, [errorStats]);

  // Normalize next key for comparison
  const normalizedNextKey = useMemo(() => {
    if (!nextKey) return '';
    if (nextKey === ' ') return ' ';
    return nextKey.toLowerCase();
  }, [nextKey]);

  // Determine active finger instruction
  const currentFingerHint = useMemo(() => {
    if (!normalizedNextKey) return null;
    for (const row of rows) {
      for (const item of row) {
        if (
          item.key.toLowerCase() === normalizedNextKey ||
          (item.shiftKey && item.shiftKey.toLowerCase() === normalizedNextKey) ||
          (normalizedNextKey === ' ' && item.isSpace)
        ) {
          return FINGER_ZONES[item.finger] || null;
        }
      }
    }
    return null;
  }, [normalizedNextKey, rows]);

  return (
    <div className="w-full flex flex-col items-center select-none">
      {/* Top Bar for Virtual Keyboard: Layout selector & Heatmap badge */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-2 px-2 text-xs">
        {onSelectLayout && (
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase ml-1">Layout:</span>
            {['qwerty', 'dvorak', 'colemak'].map((layId) => (
              <button
                key={layId}
                type="button"
                onClick={() => onSelectLayout(layId)}
                className={`px-2 py-0.5 rounded-lg font-bold text-[11px] uppercase transition-all ${
                  layout === layId
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {layId}
              </button>
            ))}
          </div>
        )}

        {showHeatmap && (
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl text-rose-700 dark:text-rose-300 font-bold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span>Heatmap Overlay Active</span>
          </div>
        )}
      </div>

      {/* Finger Hint Banner & Visual Hand Guide for Kids */}
      {showFingerZones && currentFingerHint && (
        <div className="flex flex-col items-center mb-3">
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            key={currentFingerHint.name}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border shadow-sm ${currentFingerHint.color}`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full animate-ping inline-block"
              style={{ backgroundColor: currentFingerHint.dotColor }}
            />
            <span>Use: <strong>{currentFingerHint.name}</strong></span>
            {normalizedNextKey === ' ' ? (
              <span className="ml-1 bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded text-[11px] font-bold">Space</span>
            ) : (
              <span className="ml-1 bg-black/10 dark:bg-white/10 px-2.5 py-0.5 rounded font-mono uppercase font-black text-sm">
                {nextKey}
              </span>
            )}
          </motion.div>

          {isKidsMode && (
            <HandsVisualGuide activeFingerId={currentFingerHint.id} />
          )}
        </div>
      )}

      {/* Main Keyboard Matrix */}
      <div className={`w-full max-w-4xl p-2.5 sm:p-4 rounded-3xl border transition-colors shadow-sm ${
        isKidsMode
          ? 'bg-amber-50/80 border-amber-200/90 shadow-amber-100/50'
          : 'bg-slate-100/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800'
      }`}>
        <div className="flex flex-col gap-1.5 sm:gap-2">
          {rows.map((row, rowIdx) => (
            <div key={rowIdx} className="flex justify-center items-center gap-1 sm:gap-1.5 w-full">
              {row.map((item, keyIdx) => {
                const isTarget =
                  (normalizedNextKey && item.key.toLowerCase() === normalizedNextKey) ||
                  (item.shiftKey && item.shiftKey.toLowerCase() === normalizedNextKey) ||
                  (normalizedNextKey === ' ' && item.isSpace);

                const isPressed =
                  activeKey && (
                    activeKey.toLowerCase() === item.key.toLowerCase() ||
                    (item.shiftKey && activeKey.toLowerCase() === item.shiftKey.toLowerCase()) ||
                    (activeKey === ' ' && item.isSpace)
                  );

                const fingerZone = FINGER_ZONES[item.finger];

                // Heatmap logic
                const keyErrorCount = errorStats[item.key.toLowerCase()] || 0;
                let heatmapClass = '';
                if (showHeatmap && keyErrorCount > 0) {
                  const ratio = keyErrorCount / maxErrors;
                  if (ratio > 0.6) {
                    heatmapClass = 'bg-rose-500 text-white font-black shadow-rose-300 ring-2 ring-rose-400';
                  } else if (ratio > 0.3) {
                    heatmapClass = 'bg-amber-400 text-slate-900 font-bold ring-2 ring-amber-300';
                  } else {
                    heatmapClass = 'bg-yellow-200 text-yellow-900 font-bold';
                  }
                }

                return (
                  <button
                    type="button"
                    key={keyIdx}
                    onClick={() => onKeyPress(item.isSpace ? ' ' : item.key)}
                    className={`
                      relative flex flex-col items-center justify-center font-medium transition-all duration-75
                      h-10 sm:h-12 rounded-lg border text-xs sm:text-sm shadow-[0_2px_0_rgba(0,0,0,0.08)]
                      active:translate-y-0.5 active:shadow-none key-cap
                      ${item.width}
                      ${
                        isTarget
                          ? fingerZone?.targetClass || 'ring-4 ring-sky-500 bg-sky-500 text-white font-bold scale-[1.06] shadow-lg z-10 animate-pulse'
                          : isPressed
                          ? 'bg-emerald-500 text-white translate-y-0.5 shadow-none'
                          : showHeatmap && keyErrorCount > 0
                          ? heatmapClass
                          : showFingerZones && fingerZone
                          ? `${fingerZone.color} hover:brightness-95`
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
                      }
                      ${isKidsMode ? 'rounded-xl text-base' : ''}
                    `}
                  >
                    {/* Primary label */}
                    <span className={item.special ? 'text-[11px] sm:text-xs font-semibold' : 'uppercase font-bold'}>
                      {item.display || item.key}
                    </span>

                    {/* Secondary shift symbol */}
                    {item.shiftKey && !item.special && (
                      <span className="absolute top-0.5 right-1.5 text-[9px] opacity-60 font-mono">
                        {item.shiftKey}
                      </span>
                    )}

                    {/* Heatmap error badge */}
                    {showHeatmap && keyErrorCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 px-1 py-0.2 bg-rose-600 text-white text-[9px] font-black rounded-full shadow-sm z-20">
                        {keyErrorCount}
                      </span>
                    )}

                    {/* Homing bump dots for F and J (or U and H in Dvorak, T and N in Colemak) */}
                    {item.homing && !isTarget && !isPressed && (
                      <span className="w-1.5 h-0.5 bg-slate-400 dark:bg-slate-500 rounded-full mt-0.5 block" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend for Finger Zones */}
        {showFingerZones && (
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-center items-center gap-2 sm:gap-4 text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Finger Zones:</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span>Pinkies</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>Left Ring</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Left Middle</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <span>Left Index</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span>Right Index</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
              <span>Right Middle</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500" />
              <span>Right Ring</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <span>Thumbs (Space)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
