import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// Finger zone mapping for touch-typing ergonomics
export const FINGER_ZONES = {
  LEFT_PINKY: { id: 'LP', name: 'Left Pinky', color: 'bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200' },
  LEFT_RING: { id: 'LR', name: 'Left Ring', color: 'bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200' },
  LEFT_MIDDLE: { id: 'LM', name: 'Left Middle', color: 'bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200' },
  LEFT_INDEX: { id: 'LI', name: 'Left Index', color: 'bg-sky-100 border-sky-300 text-sky-800 dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-200' },
  THUMBS: { id: 'TH', name: 'Thumbs', color: 'bg-yellow-100 border-yellow-300 text-yellow-800 dark:bg-yellow-950/40 dark:border-yellow-800 dark:text-yellow-200' },
  RIGHT_INDEX: { id: 'RI', name: 'Right Index', color: 'bg-indigo-100 border-indigo-300 text-indigo-800 dark:bg-indigo-950/40 dark:border-indigo-800 dark:text-indigo-200' },
  RIGHT_MIDDLE: { id: 'RM', name: 'Right Middle', color: 'bg-violet-100 border-violet-300 text-violet-800 dark:bg-violet-950/40 dark:border-violet-800 dark:text-violet-200' },
  RIGHT_RING: { id: 'RR', name: 'Right Ring', color: 'bg-fuchsia-100 border-fuchsia-300 text-fuchsia-800 dark:bg-fuchsia-950/40 dark:border-fuchsia-800 dark:text-fuchsia-200' },
  RIGHT_PINKY: { id: 'RP', name: 'Right Pinky', color: 'bg-pink-100 border-pink-300 text-pink-800 dark:bg-pink-950/40 dark:border-pink-800 dark:text-pink-200' },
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
    { key: ' ', display: 'Spacebar', finger: 'THUMBS', width: 'flex-1 max-w-sm sm:max-w-md', isSpace: true },
    { key: 'AltRight', display: 'Alt', finger: 'THUMBS', width: 'w-12 sm:w-14', special: true },
    { key: 'CtrlRight', display: 'Ctrl', finger: 'RIGHT_PINKY', width: 'w-14 sm:w-16', special: true },
  ]
];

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
      {/* Finger Hint Banner for Kids / Guidance */}
      {showFingerZones && currentFingerHint && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          key={currentFingerHint.name}
          className={`mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border shadow-sm ${currentFingerHint.color}`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-current opacity-80 animate-ping inline-block" />
          <span>Use: <strong>{currentFingerHint.name}</strong></span>
          {normalizedNextKey === ' ' ? (
            <span className="ml-1 bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded text-[11px]">Space</span>
          ) : (
            <span className="ml-1 bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded font-mono uppercase font-bold text-[12px]">
              {nextKey}
            </span>
          )}
        </motion.div>
      )}

      {/* Main Keyboard Matrix */}
      <div className={`w-full max-w-4xl p-2.5 sm:p-4 rounded-2xl border transition-colors shadow-sm ${
        isKidsMode
          ? 'bg-amber-50/70 border-amber-200/80 shadow-amber-100/50'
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
                          ? 'ring-2 ring-sky-500 dark:ring-sky-400 bg-sky-500 text-white font-bold scale-[1.04] shadow-md z-10 animate-pulse'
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
                    <span className={item.special ? 'text-[11px] sm:text-xs font-semibold' : 'uppercase font-semibold'}>
                      {item.display || item.key}
                    </span>

                    {/* Secondary shift symbol for numbers/punctuations */}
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
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span>Pinkies</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span>Left Ring</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Left Middle</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span>Left Index</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
              <span>Right Index</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
              <span>Right Middle</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-400" />
              <span>Right Ring</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span>Thumbs (Space)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
