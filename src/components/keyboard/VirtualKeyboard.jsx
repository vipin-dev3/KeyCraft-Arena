import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { KEYBOARD_LAYOUTS } from './layouts';
import { Delete, CornerDownLeft, Smartphone, Keyboard } from 'lucide-react';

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

// Fast lookup for key letter to finger zone
export const LETTER_FINGER_MAP = {
  Q: 'LEFT_PINKY', A: 'LEFT_PINKY', Z: 'LEFT_PINKY',
  W: 'LEFT_RING', S: 'LEFT_RING', X: 'LEFT_RING',
  E: 'LEFT_MIDDLE', D: 'LEFT_MIDDLE', C: 'LEFT_MIDDLE',
  R: 'LEFT_INDEX', F: 'LEFT_INDEX', V: 'LEFT_INDEX', T: 'LEFT_INDEX', G: 'LEFT_INDEX', B: 'LEFT_INDEX',
  Y: 'RIGHT_INDEX', H: 'RIGHT_INDEX', N: 'RIGHT_INDEX', U: 'RIGHT_INDEX', J: 'RIGHT_INDEX', M: 'RIGHT_INDEX',
  I: 'RIGHT_MIDDLE', K: 'RIGHT_MIDDLE',
  O: 'RIGHT_RING', L: 'RIGHT_RING',
  P: 'RIGHT_PINKY',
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

// Comfortable Big-Key Mobile Touch Keyboard for Kids Discovery
function KidsMobileKeyboard({
  nextKey = '',
  activeKey = '',
  onKeyPress = () => {},
  showFingerZones = true,
  kidsOrder = 'qwerty',
  onToggleKidsOrder = () => {},
  onSwitchToDesktop = () => {},
}) {
  const normalizedNext = (nextKey || '').toLowerCase();
  const normalizedActive = (activeKey || '').toLowerCase();

  const QWERTY_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
  ];

  const ABC_ROWS = [
    ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
    ['H', 'I', 'J', 'K', 'L', 'M', 'N'],
    ['O', 'P', 'Q', 'R', 'S', 'T', 'U'],
    ['V', 'W', 'X', 'Y', 'Z'],
  ];

  const isBackspacePressed =
    normalizedActive === 'backspace' ||
    normalizedActive === 'bksp' ||
    normalizedActive === 'delete' ||
    normalizedActive === '⌫';
  const isEnterPressed = normalizedActive === 'enter' || normalizedActive === '↵';
  const isEnterTarget = normalizedNext === 'enter';
  const isSpacePressed = normalizedActive === ' ';
  const isSpaceTarget = normalizedNext === ' ';

  return (
    <div className="w-full max-w-xl mx-auto p-2 sm:p-3.5 bg-gradient-to-b from-amber-50 to-orange-50/60 dark:from-slate-900 dark:to-slate-850 rounded-3xl border-2 border-amber-200/90 dark:border-amber-900/60 shadow-md select-none touch-manipulation">
      {kidsOrder === 'qwerty' ? (
        <div className="flex flex-col gap-1.5 sm:gap-2">
          {/* Row 1: 10 Keys */}
          <div className="flex justify-center items-center gap-1 sm:gap-1.5 w-full">
            {QWERTY_ROWS[0].map((letter) => {
              const lower = letter.toLowerCase();
              const isTarget = lower === normalizedNext;
              const isPressed = lower === normalizedActive;
              const fingerZoneId = LETTER_FINGER_MAP[letter];
              const fingerZone = FINGER_ZONES[fingerZoneId];

              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => onKeyPress(letter)}
                  className={`
                    relative flex-1 min-w-0 h-12 sm:h-14
                    flex flex-col items-center justify-center
                    rounded-xl sm:rounded-2xl font-kids font-black text-lg sm:text-2xl
                    transition-all duration-75 touch-manipulation select-none
                    ${
                      isTarget
                        ? 'bg-gradient-to-b from-amber-300 to-amber-400 text-slate-950 border-2 border-amber-500 border-b-4 border-b-amber-600 ring-4 ring-amber-300/90 shadow-md shadow-amber-300/50 scale-[1.06] z-10 animate-bounce'
                        : isPressed
                        ? 'bg-emerald-400 text-white border-2 border-emerald-500 border-b-2 translate-y-1 shadow-inner ring-2 ring-emerald-300'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-2 border-amber-200 dark:border-slate-700 border-b-4 border-b-amber-300 dark:border-b-slate-900 active:border-b-2 active:translate-y-1 shadow-xs hover:bg-amber-50 dark:hover:bg-slate-750'
                    }
                  `}
                >
                  <span className="leading-none">{letter}</span>
                  {showFingerZones && fingerZone && !isTarget && (
                    <span
                      className="w-2.5 h-1 sm:h-1.5 rounded-full mt-0.5 opacity-70"
                      style={{ backgroundColor: fingerZone.dotColor }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Row 2: 9 Keys (inset to align nicely) */}
          <div className="flex justify-center items-center gap-1 sm:gap-1.5 w-full px-2 sm:px-3">
            {QWERTY_ROWS[1].map((letter) => {
              const lower = letter.toLowerCase();
              const isTarget = lower === normalizedNext;
              const isPressed = lower === normalizedActive;
              const fingerZoneId = LETTER_FINGER_MAP[letter];
              const fingerZone = FINGER_ZONES[fingerZoneId];

              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => onKeyPress(letter)}
                  className={`
                    relative flex-1 min-w-0 h-12 sm:h-14
                    flex flex-col items-center justify-center
                    rounded-xl sm:rounded-2xl font-kids font-black text-lg sm:text-2xl
                    transition-all duration-75 touch-manipulation select-none
                    ${
                      isTarget
                        ? 'bg-gradient-to-b from-amber-300 to-amber-400 text-slate-950 border-2 border-amber-500 border-b-4 border-b-amber-600 ring-4 ring-amber-300/90 shadow-md shadow-amber-300/50 scale-[1.06] z-10 animate-bounce'
                        : isPressed
                        ? 'bg-emerald-400 text-white border-2 border-emerald-500 border-b-2 translate-y-1 shadow-inner ring-2 ring-emerald-300'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-2 border-amber-200 dark:border-slate-700 border-b-4 border-b-amber-300 dark:border-b-slate-900 active:border-b-2 active:translate-y-1 shadow-xs hover:bg-amber-50 dark:hover:bg-slate-750'
                    }
                  `}
                >
                  <span className="leading-none">{letter}</span>
                  {showFingerZones && fingerZone && !isTarget && (
                    <span
                      className="w-2.5 h-1 sm:h-1.5 rounded-full mt-0.5 opacity-70"
                      style={{ backgroundColor: fingerZone.dotColor }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Row 3: Backspace + 7 Letters + Enter */}
          <div className="flex justify-center items-center gap-1 sm:gap-1.5 w-full">
            {/* Backspace Button */}
            <button
              type="button"
              onClick={() => onKeyPress('Backspace')}
              className={`
                relative flex-[1.3] sm:flex-[1.1] min-w-[42px] sm:min-w-[56px] h-12 sm:h-14
                flex items-center justify-center gap-1
                rounded-xl sm:rounded-2xl font-kids font-bold text-xs sm:text-sm
                bg-rose-100 hover:bg-rose-200 dark:bg-rose-950/60 dark:hover:bg-rose-900/80
                text-rose-700 dark:text-rose-300 border-2 border-rose-300 dark:border-rose-800
                border-b-4 border-b-rose-400 dark:border-b-rose-700
                active:border-b-2 active:translate-y-1 shadow-xs transition-all touch-manipulation
                ${isBackspacePressed ? 'bg-rose-300 translate-y-1 border-b-2' : ''}
              `}
              title="Backspace (Erase last letter)"
            >
              <Delete className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">Del</span>
            </button>

            {/* Z to M keys */}
            {QWERTY_ROWS[2].map((letter) => {
              const lower = letter.toLowerCase();
              const isTarget = lower === normalizedNext;
              const isPressed = lower === normalizedActive;
              const fingerZoneId = LETTER_FINGER_MAP[letter];
              const fingerZone = FINGER_ZONES[fingerZoneId];

              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => onKeyPress(letter)}
                  className={`
                    relative flex-1 min-w-0 h-12 sm:h-14
                    flex flex-col items-center justify-center
                    rounded-xl sm:rounded-2xl font-kids font-black text-lg sm:text-2xl
                    transition-all duration-75 touch-manipulation select-none
                    ${
                      isTarget
                        ? 'bg-gradient-to-b from-amber-300 to-amber-400 text-slate-950 border-2 border-amber-500 border-b-4 border-b-amber-600 ring-4 ring-amber-300/90 shadow-md shadow-amber-300/50 scale-[1.06] z-10 animate-bounce'
                        : isPressed
                        ? 'bg-emerald-400 text-white border-2 border-emerald-500 border-b-2 translate-y-1 shadow-inner ring-2 ring-emerald-300'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-2 border-amber-200 dark:border-slate-700 border-b-4 border-b-amber-300 dark:border-b-slate-900 active:border-b-2 active:translate-y-1 shadow-xs hover:bg-amber-50 dark:hover:bg-slate-750'
                    }
                  `}
                >
                  <span className="leading-none">{letter}</span>
                  {showFingerZones && fingerZone && !isTarget && (
                    <span
                      className="w-2.5 h-1 sm:h-1.5 rounded-full mt-0.5 opacity-70"
                      style={{ backgroundColor: fingerZone.dotColor }}
                    />
                  )}
                </button>
              );
            })}

            {/* Enter Button */}
            <button
              type="button"
              onClick={() => onKeyPress('Enter')}
              className={`
                relative flex-[1.3] sm:flex-[1.1] min-w-[42px] sm:min-w-[56px] h-12 sm:h-14
                flex items-center justify-center gap-1
                rounded-xl sm:rounded-2xl font-kids font-bold text-xs sm:text-sm
                bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/80
                text-emerald-700 dark:text-emerald-300 border-2 border-emerald-300 dark:border-emerald-800
                border-b-4 border-b-emerald-400 dark:border-b-emerald-700
                active:border-b-2 active:translate-y-1 shadow-xs transition-all touch-manipulation
                ${
                  isEnterTarget
                    ? 'ring-4 ring-emerald-400 animate-bounce bg-emerald-400 text-white font-black scale-105 z-10'
                    : ''
                }
                ${isEnterPressed ? 'bg-emerald-300 translate-y-1 border-b-2' : ''}
              `}
              title="Enter / Next Word"
            >
              <CornerDownLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">Go</span>
            </button>
          </div>

          {/* Row 4: Controls & Big Spacebar */}
          <div className="flex justify-between items-center gap-2 mt-1 px-1">
            <button
              type="button"
              onClick={() => onToggleKidsOrder('abc')}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-amber-300/80 dark:border-amber-800/80 bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 text-[11px] sm:text-xs font-bold hover:bg-amber-50 active:scale-95 transition-all flex items-center gap-1 shadow-xs"
              title="Switch to ABC Alphabetical Order"
            >
              <span className="text-amber-600 font-extrabold">ABC</span>
              <span className="hidden sm:inline opacity-75">Order</span>
            </button>

            {/* Spacebar */}
            <button
              type="button"
              onClick={() => onKeyPress(' ')}
              className={`
                relative flex-1 max-w-[220px] sm:max-w-xs h-11 sm:h-12
                flex items-center justify-center
                rounded-xl sm:rounded-2xl font-kids font-black text-xs sm:text-sm tracking-wider uppercase
                bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/50
                text-amber-900 dark:text-amber-200 border-2 border-amber-300 dark:border-amber-800
                border-b-4 border-b-amber-400 dark:border-b-amber-700
                active:border-b-2 active:translate-y-1 shadow-xs transition-all touch-manipulation
                ${isSpaceTarget ? 'ring-4 ring-amber-400 animate-pulse bg-amber-400 text-slate-950 font-black' : ''}
                ${isSpacePressed ? 'bg-emerald-400 text-white translate-y-1 border-b-2' : ''}
              `}
            >
              SPACE ␣
            </button>

            <button
              type="button"
              onClick={onSwitchToDesktop}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-400 text-[11px] sm:text-xs font-bold hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-1.5 shadow-xs"
              title="Switch to Full Desktop Keyboard"
            >
              <Keyboard className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
          </div>
        </div>
      ) : (
        /* ABC Order View for Kids */
        <div className="flex flex-col gap-1.5 sm:gap-2">
          {/* ABC Rows 1, 2, 3 */}
          {ABC_ROWS.slice(0, 3).map((rowLetters, rIdx) => (
            <div key={rIdx} className="flex justify-center items-center gap-1 sm:gap-1.5 w-full">
              {rowLetters.map((letter) => {
                const lower = letter.toLowerCase();
                const isTarget = lower === normalizedNext;
                const isPressed = lower === normalizedActive;
                const fingerZoneId = LETTER_FINGER_MAP[letter];
                const fingerZone = FINGER_ZONES[fingerZoneId];

                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => onKeyPress(letter)}
                    className={`
                      relative flex-1 min-w-0 h-12 sm:h-14
                      flex flex-col items-center justify-center
                      rounded-xl sm:rounded-2xl font-kids font-black text-lg sm:text-2xl
                      transition-all duration-75 touch-manipulation select-none
                      ${
                        isTarget
                          ? 'bg-gradient-to-b from-amber-300 to-amber-400 text-slate-950 border-2 border-amber-500 border-b-4 border-b-amber-600 ring-4 ring-amber-300/90 shadow-md shadow-amber-300/50 scale-[1.06] z-10 animate-bounce'
                          : isPressed
                          ? 'bg-emerald-400 text-white border-2 border-emerald-500 border-b-2 translate-y-1 shadow-inner ring-2 ring-emerald-300'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-2 border-amber-200 dark:border-slate-700 border-b-4 border-b-amber-300 dark:border-b-slate-900 active:border-b-2 active:translate-y-1 shadow-xs hover:bg-amber-50 dark:hover:bg-slate-750'
                      }
                    `}
                  >
                    <span className="leading-none">{letter}</span>
                    {showFingerZones && fingerZone && !isTarget && (
                      <span
                        className="w-2.5 h-1 sm:h-1.5 rounded-full mt-0.5 opacity-70"
                        style={{ backgroundColor: fingerZone.dotColor }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}

          {/* ABC Row 4: Backspace + V W X Y Z + Enter */}
          <div className="flex justify-center items-center gap-1 sm:gap-1.5 w-full">
            <button
              type="button"
              onClick={() => onKeyPress('Backspace')}
              className={`
                relative flex-[1.2] min-w-[42px] sm:min-w-[56px] h-12 sm:h-14
                flex items-center justify-center gap-1
                rounded-xl sm:rounded-2xl font-kids font-bold text-xs sm:text-sm
                bg-rose-100 hover:bg-rose-200 dark:bg-rose-950/60 dark:hover:bg-rose-900/80
                text-rose-700 dark:text-rose-300 border-2 border-rose-300 dark:border-rose-800
                border-b-4 border-b-rose-400 dark:border-b-rose-700
                active:border-b-2 active:translate-y-1 shadow-xs transition-all touch-manipulation
                ${isBackspacePressed ? 'bg-rose-300 translate-y-1 border-b-2' : ''}
              `}
              title="Backspace (Erase last letter)"
            >
              <Delete className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">Del</span>
            </button>

            {ABC_ROWS[3].map((letter) => {
              const lower = letter.toLowerCase();
              const isTarget = lower === normalizedNext;
              const isPressed = lower === normalizedActive;
              const fingerZoneId = LETTER_FINGER_MAP[letter];
              const fingerZone = FINGER_ZONES[fingerZoneId];

              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => onKeyPress(letter)}
                  className={`
                    relative flex-1 min-w-0 h-12 sm:h-14
                    flex flex-col items-center justify-center
                    rounded-xl sm:rounded-2xl font-kids font-black text-lg sm:text-2xl
                    transition-all duration-75 touch-manipulation select-none
                    ${
                      isTarget
                        ? 'bg-gradient-to-b from-amber-300 to-amber-400 text-slate-950 border-2 border-amber-500 border-b-4 border-b-amber-600 ring-4 ring-amber-300/90 shadow-md shadow-amber-300/50 scale-[1.06] z-10 animate-bounce'
                        : isPressed
                        ? 'bg-emerald-400 text-white border-2 border-emerald-500 border-b-2 translate-y-1 shadow-inner ring-2 ring-emerald-300'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-2 border-amber-200 dark:border-slate-700 border-b-4 border-b-amber-300 dark:border-b-slate-900 active:border-b-2 active:translate-y-1 shadow-xs hover:bg-amber-50 dark:hover:bg-slate-750'
                    }
                  `}
                >
                  <span className="leading-none">{letter}</span>
                  {showFingerZones && fingerZone && !isTarget && (
                    <span
                      className="w-2.5 h-1 sm:h-1.5 rounded-full mt-0.5 opacity-70"
                      style={{ backgroundColor: fingerZone.dotColor }}
                    />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onKeyPress('Enter')}
              className={`
                relative flex-[1.2] min-w-[42px] sm:min-w-[56px] h-12 sm:h-14
                flex items-center justify-center gap-1
                rounded-xl sm:rounded-2xl font-kids font-bold text-xs sm:text-sm
                bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/80
                text-emerald-700 dark:text-emerald-300 border-2 border-emerald-300 dark:border-emerald-800
                border-b-4 border-b-emerald-400 dark:border-b-emerald-700
                active:border-b-2 active:translate-y-1 shadow-xs transition-all touch-manipulation
                ${
                  isEnterTarget
                    ? 'ring-4 ring-emerald-400 animate-bounce bg-emerald-400 text-white font-black scale-105 z-10'
                    : ''
                }
                ${isEnterPressed ? 'bg-emerald-300 translate-y-1 border-b-2' : ''}
              `}
              title="Enter / Next Word"
            >
              <CornerDownLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">Go</span>
            </button>
          </div>

          {/* Row 5: Controls & Big Spacebar */}
          <div className="flex justify-between items-center gap-2 mt-1 px-1">
            <button
              type="button"
              onClick={() => onToggleKidsOrder('qwerty')}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-amber-300/80 dark:border-amber-800/80 bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 text-[11px] sm:text-xs font-bold hover:bg-amber-50 active:scale-95 transition-all flex items-center gap-1 shadow-xs"
              title="Switch to QWERTY Order"
            >
              <span className="text-amber-600 font-extrabold">QWERTY</span>
              <span className="hidden sm:inline opacity-75">Order</span>
            </button>

            <button
              type="button"
              onClick={() => onKeyPress(' ')}
              className={`
                relative flex-1 max-w-[220px] sm:max-w-xs h-11 sm:h-12
                flex items-center justify-center
                rounded-xl sm:rounded-2xl font-kids font-black text-xs sm:text-sm tracking-wider uppercase
                bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/50
                text-amber-900 dark:text-amber-200 border-2 border-amber-300 dark:border-amber-800
                border-b-4 border-b-amber-400 dark:border-b-amber-700
                active:border-b-2 active:translate-y-1 shadow-xs transition-all touch-manipulation
                ${isSpaceTarget ? 'ring-4 ring-amber-400 animate-pulse bg-amber-400 text-slate-950 font-black' : ''}
                ${isSpacePressed ? 'bg-emerald-400 text-white translate-y-1 border-b-2' : ''}
              `}
            >
              SPACE ␣
            </button>

            <button
              type="button"
              onClick={onSwitchToDesktop}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-400 text-[11px] sm:text-xs font-bold hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-1.5 shadow-xs"
              title="Switch to Full Desktop Keyboard"
            >
              <Keyboard className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
          </div>
        </div>
      )}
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
  // Kids-specific mobile keyboard state (only used when isKidsMode is true)
  const [kidsKbMode, setKidsKbMode] = useState(() => {
    try {
      return localStorage.getItem('keycraft_kids_kb_type') || 'touch';
    } catch {
      return 'touch';
    }
  });

  const [kidsOrder, setKidsOrder] = useState(() => {
    try {
      return localStorage.getItem('keycraft_kids_kb_order') || 'qwerty';
    } catch {
      return 'qwerty';
    }
  });

  const handleToggleKidsKbMode = (mode) => {
    setKidsKbMode(mode);
    try {
      localStorage.setItem('keycraft_kids_kb_type', mode);
    } catch {
      // ignore
    }
  };

  const handleToggleKidsOrder = (order) => {
    setKidsOrder(order);
    try {
      localStorage.setItem('keycraft_kids_kb_order', order);
    } catch {
      // ignore
    }
  };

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
    if (normalizedNextKey === 'enter') return FINGER_ZONES.RIGHT_PINKY;
    if (normalizedNextKey === 'backspace' || normalizedNextKey === 'bksp') return FINGER_ZONES.RIGHT_PINKY;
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
      {/* Top Bar for Desktop Virtual Keyboard (Intermediate & Pro) */}
      {!isKidsMode && (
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
      )}

      {/* Finger Hint Banner & Visual Hand Guide for Kids */}
      {showFingerZones && currentFingerHint && (
        <div className="flex flex-col items-center mb-2.5">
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
            <span>
              Use: <strong>{currentFingerHint.name}</strong>
            </span>
            {normalizedNextKey === ' ' ? (
              <span className="ml-1 bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded text-[11px] font-bold">Space</span>
            ) : normalizedNextKey === 'enter' ? (
              <span className="ml-1 bg-black/10 dark:bg-white/10 px-2.5 py-0.5 rounded font-mono uppercase font-black text-sm">
                Enter
              </span>
            ) : (
              <span className="ml-1 bg-black/10 dark:bg-white/10 px-2.5 py-0.5 rounded font-mono uppercase font-black text-sm">
                {nextKey}
              </span>
            )}
          </motion.div>

          {isKidsMode && <HandsVisualGuide activeFingerId={currentFingerHint.id} />}
        </div>
      )}

      {/* Conditionally render Kids Touch Keyboard OR Desktop Keyboard */}
      {isKidsMode && kidsKbMode === 'touch' ? (
        <KidsMobileKeyboard
          nextKey={nextKey}
          activeKey={activeKey}
          onKeyPress={onKeyPress}
          showFingerZones={showFingerZones}
          kidsOrder={kidsOrder}
          onToggleKidsOrder={handleToggleKidsOrder}
          onSwitchToDesktop={() => handleToggleKidsKbMode('desktop')}
        />
      ) : (
        /* Standard Full Desktop Matrix */
        <div
          className={`w-full max-w-4xl p-2.5 sm:p-4 rounded-3xl border transition-colors shadow-sm ${
            isKidsMode
              ? 'bg-amber-50/80 border-amber-200/90 shadow-amber-100/50'
              : 'bg-slate-100/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800'
          }`}
        >
          {/* Kids Mode Switch Back Pill when on Desktop Layout */}
          {isKidsMode && (
            <div className="w-full flex items-center justify-between mb-2.5 px-1">
              <span className="text-xs font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1.5">
                <Keyboard className="w-4 h-4 text-amber-600" />
                <span>Full Desktop Layout</span>
              </span>
              <button
                type="button"
                onClick={() => handleToggleKidsKbMode('touch')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl font-bold text-xs bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-sm active:scale-95 transition-all"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Switch to Kids Big Keys (Mobile)</span>
              </button>
            </div>
          )}

          <div className="flex flex-col gap-1.5 sm:gap-2">
            {rows.map((row, rowIdx) => (
              <div key={rowIdx} className="flex justify-center items-center gap-1 sm:gap-1.5 w-full">
                {row.map((item, keyIdx) => {
                  const isTarget =
                    (normalizedNextKey && item.key.toLowerCase() === normalizedNextKey) ||
                    (item.shiftKey && item.shiftKey.toLowerCase() === normalizedNextKey) ||
                    (normalizedNextKey === ' ' && item.isSpace);

                  const isPressed =
                    activeKey &&
                    (activeKey.toLowerCase() === item.key.toLowerCase() ||
                      (item.shiftKey && activeKey.toLowerCase() === item.shiftKey.toLowerCase()) ||
                      (activeKey === ' ' && item.isSpace));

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
                            ? fingerZone?.targetClass ||
                              'ring-4 ring-sky-500 bg-sky-500 text-white font-bold scale-[1.06] shadow-lg z-10 animate-pulse'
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
      )}
    </div>
  );
}
