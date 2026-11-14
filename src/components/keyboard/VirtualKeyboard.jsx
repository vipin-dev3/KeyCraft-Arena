import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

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

// Keyboard layout definition
const KEYBOARD_ROWS = [
  [
    { key: '`', shiftKey: '~', finger: 'LEFT_PINKY', width: 'w-10 sm:w-11' },
    { key: '1', shiftKey: '!', finger: 'LEFT_PINKY', width: 'w-10 sm:w-11' },
    { key: '2', shiftKey: '@', finger: 'LEFT_RING', width: 'w-10 sm:w-11' },
    { key: '3', shiftKey: '#', finger: 'LEFT_MIDDLE', width: 'w-10 sm:w-11' },
    { key: '4', shiftKey: '$', finger: 'LEFT_INDEX', width: 'w-10 sm:w-11' },
    { key: '5', shiftKey: '%', finger: 'LEFT_INDEX', width: 'w-10 sm:w-11' },
    { key: '6', shiftKey: '^', finger: 'RIGHT_INDEX', width: 'w-10 sm:w-11' },
    { key: '7', shiftKey: '&', finger: 'RIGHT_INDEX', width: 'w-10 sm:w-11' },
    { key: '8', shiftKey: '*', finger: 'RIGHT_MIDDLE', width: 'w-10 sm:w-11' },
    { key: '9', shiftKey: '(', finger: 'RIGHT_RING', width: 'w-10 sm:w-11' },
    { key: '0', shiftKey: ')', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: '-', shiftKey: '_', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: '=', shiftKey: '+', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: 'Backspace', display: 'Bksp', finger: 'RIGHT_PINKY', width: 'w-16 sm:w-20', special: true },
  ],
  [
    { key: 'Tab', display: 'Tab', finger: 'LEFT_PINKY', width: 'w-14 sm:w-16', special: true },
    { key: 'q', shiftKey: 'Q', finger: 'LEFT_PINKY', width: 'w-10 sm:w-11' },
    { key: 'w', shiftKey: 'W', finger: 'LEFT_RING', width: 'w-10 sm:w-11' },
    { key: 'e', shiftKey: 'E', finger: 'LEFT_MIDDLE', width: 'w-10 sm:w-11' },
    { key: 'r', shiftKey: 'R', finger: 'LEFT_INDEX', width: 'w-10 sm:w-11' },
    { key: 't', shiftKey: 'T', finger: 'LEFT_INDEX', width: 'w-10 sm:w-11' },
    { key: 'y', shiftKey: 'Y', finger: 'RIGHT_INDEX', width: 'w-10 sm:w-11' },
    { key: 'u', shiftKey: 'U', finger: 'RIGHT_INDEX', width: 'w-10 sm:w-11' },
    { key: 'i', shiftKey: 'I', finger: 'RIGHT_MIDDLE', width: 'w-10 sm:w-11' },
    { key: 'o', shiftKey: 'O', finger: 'RIGHT_RING', width: 'w-10 sm:w-11' },
    { key: 'p', shiftKey: 'P', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: '[', shiftKey: '{', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: ']', shiftKey: '}', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: '\\', shiftKey: '|', finger: 'RIGHT_PINKY', width: 'w-12 sm:w-14' },
  ],
  [
    { key: 'CapsLock', display: 'Caps', finger: 'LEFT_PINKY', width: 'w-16 sm:w-20', special: true },
    { key: 'a', shiftKey: 'A', finger: 'LEFT_PINKY', width: 'w-10 sm:w-11', homing: true },
    { key: 's', shiftKey: 'S', finger: 'LEFT_RING', width: 'w-10 sm:w-11' },
    { key: 'd', shiftKey: 'D', finger: 'LEFT_MIDDLE', width: 'w-10 sm:w-11' },
    { key: 'f', shiftKey: 'F', finger: 'LEFT_INDEX', width: 'w-10 sm:w-11', homing: true },
    { key: 'g', shiftKey: 'G', finger: 'LEFT_INDEX', width: 'w-10 sm:w-11' },
    { key: 'h', shiftKey: 'H', finger: 'RIGHT_INDEX', width: 'w-10 sm:w-11' },
    { key: 'j', shiftKey: 'J', finger: 'RIGHT_INDEX', width: 'w-10 sm:w-11', homing: true },
    { key: 'k', shiftKey: 'K', finger: 'RIGHT_MIDDLE', width: 'w-10 sm:w-11' },
    { key: 'l', shiftKey: 'L', finger: 'RIGHT_RING', width: 'w-10 sm:w-11' },
    { key: ';', shiftKey: ':', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: "'", shiftKey: '"', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: 'Enter', display: 'Enter', finger: 'RIGHT_PINKY', width: 'w-18 sm:w-24', special: true },
  ],
  [
    { key: 'ShiftLeft', display: 'Shift', finger: 'LEFT_PINKY', width: 'w-20 sm:w-24', special: true },
    { key: 'z', shiftKey: 'Z', finger: 'LEFT_PINKY', width: 'w-10 sm:w-11' },
    { key: 'x', shiftKey: 'X', finger: 'LEFT_RING', width: 'w-10 sm:w-11' },
    { key: 'c', shiftKey: 'C', finger: 'LEFT_MIDDLE', width: 'w-10 sm:w-11' },
    { key: 'v', shiftKey: 'V', finger: 'LEFT_INDEX', width: 'w-10 sm:w-11' },
    { key: 'b', shiftKey: 'B', finger: 'LEFT_INDEX', width: 'w-10 sm:w-11' },
    { key: 'n', shiftKey: 'N', finger: 'RIGHT_INDEX', width: 'w-10 sm:w-11' },
    { key: 'm', shiftKey: 'M', finger: 'RIGHT_INDEX', width: 'w-10 sm:w-11' },
    { key: ',', shiftKey: '<', finger: 'RIGHT_MIDDLE', width: 'w-10 sm:w-11' },
    { key: '.', shiftKey: '>', finger: 'RIGHT_RING', width: 'w-10 sm:w-11' },
    { key: '/', shiftKey: '?', finger: 'RIGHT_PINKY', width: 'w-10 sm:w-11' },
    { key: 'ShiftRight', display: 'Shift', finger: 'RIGHT_PINKY', width: 'w-20 sm:w-24', special: true },
  ],
  [
    { key: 'CtrlLeft', display: 'Ctrl', finger: 'LEFT_PINKY', width: 'w-14 sm:w-16', special: true },
    { key: 'AltLeft', display: 'Alt', finger: 'THUMBS', width: 'w-12 sm:w-14', special: true },
    { key: ' ', display: 'SPACEBAR', finger: 'THUMBS', width: 'flex-1 max-w-sm sm:max-w-md', isSpace: true },
    { key: 'AltRight', display: 'Alt', finger: 'THUMBS', width: 'w-12 sm:w-14', special: true },
    { key: 'CtrlRight', display: 'Ctrl', finger: 'RIGHT_PINKY', width: 'w-14 sm:w-16', special: true },
  ]
];

// Interactive Visual Hands Guide for Kids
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
      {/* Left Hand */}
      <div className="flex flex-col items-center">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Left Hand</span>
        <div className="flex items-end gap-1.5 h-10 px-2 pt-1 bg-amber-50/60 dark:bg-slate-900/60 rounded-xl border border-amber-200/60">
          {leftFingers.map((f, i) => {
            const isMatch = activeFingerId === f.id;
            const heights = ['h-5', 'h-7', 'h-8', 'h-6', 'h-4']; // natural finger relative lengths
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

      {/* Center Divider / Active Key Callout */}
      <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />

      {/* Right Hand */}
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
}) {
  // Normalize next key for comparison
  const normalizedNextKey = useMemo(() => {
    if (!nextKey) return '';
    if (nextKey === ' ') return ' ';
    return nextKey.toLowerCase();
  }, [nextKey]);

  // Determine active finger instruction
  const currentFingerHint = useMemo(() => {
    if (!normalizedNextKey) return null;
    for (const row of KEYBOARD_ROWS) {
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
  }, [normalizedNextKey]);

  return (
    <div className="w-full flex flex-col items-center select-none">
      {/* Finger Hint Banner & Visual Hand Guide for Kids / Beginners */}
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

          {/* Interactive Visual Hands Guide in Kids Mode */}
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
          {KEYBOARD_ROWS.map((row, rowIdx) => (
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

                    {/* Homing bump dots for F and J */}
                    {item.homing && !isTarget && !isPressed && (
                      <span className="w-1.5 h-0.5 bg-slate-400 dark:bg-slate-500 rounded-full mt-0.5 block" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend for Finger Zones in Kids / Learning mode */}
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
