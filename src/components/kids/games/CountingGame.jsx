import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  RefreshCw,
  RotateCcw
} from 'lucide-react';
import { COUNTING_ITEM_TYPES } from '../../../data/kidsLearningContent';
import NumberKeypad from './NumberKeypad';
import soundEngine from '../../../utils/soundEngine';

const COUNTING_LEVELS = [
  { id: 1, title: 'Level 1: 1 to 5', label: '1 - 5', subtitle: 'Starter Numbers', min: 1, max: 5 },
  { id: 2, title: 'Level 2: 1 to 10', label: '1 - 10', subtitle: 'Meadow Count', min: 4, max: 10 },
  { id: 3, title: 'Level 3: 10 to 20', label: '10 - 20', subtitle: 'Double Digits', min: 10, max: 20 },
  { id: 4, title: 'Level 4: 15 to 30', label: '15 - 30', subtitle: 'Big Bunch', min: 15, max: 30 },
  { id: 5, title: 'Level 5: 20 to 50', label: '20 - 50', subtitle: 'Master Grid', min: 20, max: 50 },
];

export default function CountingGame() {
  // Current active level (1 to 5)
  const [selectedLevelId, setSelectedLevelId] = useState(2);

  // Current problem state
  const [itemType, setItemType] = useState(
    () => COUNTING_ITEM_TYPES[Math.floor(Math.random() * COUNTING_ITEM_TYPES.length)]
  );
  const [targetCount, setTargetCount] = useState(
    () => Math.floor(Math.random() * (COUNTING_LEVELS[1].max - COUNTING_LEVELS[1].min + 1)) + COUNTING_LEVELS[1].min
  );
  const [tappedIndices, setTappedIndices] = useState(new Set());
  const [typedAnswer, setTypedAnswer] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [streak, setStreak] = useState(0);

  const activeLevel = COUNTING_LEVELS.find(lvl => lvl.id === selectedLevelId) || COUNTING_LEVELS[1];

  // Generate new problem
  const generateProblem = useCallback((levelOverride = null) => {
    const levelObj = levelOverride || activeLevel;
    const randomType = COUNTING_ITEM_TYPES[Math.floor(Math.random() * COUNTING_ITEM_TYPES.length)];
    const min = levelObj.min;
    const max = levelObj.max;

    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    setItemType(randomType);
    setTargetCount(count);
    setTappedIndices(new Set());
    setTypedAnswer('');
    setIsSuccess(false);
    setIsError(false);
  }, [activeLevel]);

  // Handle tapping an individual item to count out loud
  const handleTapItem = (index) => {
    soundEngine.playKeyClick('normal');
    setTappedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
        const currentCount = next.size;
        soundEngine.speakWord(`${currentCount}`);
      }
      return next;
    });
  };

  // Handle digit input from Keypad or keyboard
  const handleDigit = (digit) => {
    if (typedAnswer.length >= 2) return;
    setTypedAnswer((prev) => prev + digit);
    setIsError(false);
  };

  const handleDeleteDigit = () => {
    setTypedAnswer((prev) => prev.slice(0, -1));
    setIsError(false);
  };

  // Check the answer
  const handleSubmitAnswer = () => {
    if (!typedAnswer) return;
    const num = parseInt(typedAnswer, 10);

    if (num === targetCount) {
      soundEngine.playSuccessFanfare();
      setIsSuccess(true);
      setStreak((prev) => prev + 1);

      confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899'],
      });

      soundEngine.speakWord(`Great job! There are ${targetCount} ${itemType.label}!`);

      setTimeout(() => {
        generateProblem();
      }, 2000);
    } else {
      soundEngine.playErrorThud();
      setIsError(true);
      soundEngine.speakWord(`Try again! Count carefully.`);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-2 sm:p-4 font-sans select-none max-w-4xl mx-auto">
      {/* Level Selection Pill Bar */}
      <div className="w-full flex items-center justify-center gap-1.5 sm:gap-2 mb-4 p-1.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 flex-wrap">
        {COUNTING_LEVELS.map((lvl) => {
          const isSelected = selectedLevelId === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                setSelectedLevelId(lvl.id);
                generateProblem(lvl);
                soundEngine.playKeyClick('enter');
              }}
              className={`px-3 min-h-[40px] sm:min-h-[32px] rounded-xl text-xs font-black transition-all active:scale-95 ${
                isSelected
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60'
              }`}
            >
              <span>{lvl.title}</span>
            </button>
          );
        })}
      </div>

      {/* Top Header Controls */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 px-2">
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-black px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-300">
            {activeLevel.subtitle} • Count the Items
          </span>
          {streak > 1 && (
            <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 animate-bounce">
              ★ Streak: {streak}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={generateProblem}
            className="min-w-[42px] min-h-[42px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-xs active:scale-95 transition-all"
            title="New problem"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="w-full bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200/90 dark:border-slate-800 shadow-xl p-5 sm:p-7 flex flex-col items-center text-center relative overflow-hidden">
        {/* Question Title */}
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-1">
          How many <span className={itemType.color}>{itemType.label}</span> are there?
        </h2>
        <p className="text-xs text-slate-400 mb-5">
          Tap items to count them out loud, then type or enter your answer below!
        </p>

        {/* Countable Items Interactive Canvas Grid */}
        <div className="w-full min-h-[160px] p-4 sm:p-6 rounded-3xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6 shadow-inner">
          {Array.from({ length: targetCount }).map((_, idx) => {
            const isTapped = tappedIndices.has(idx);

            return (
              <motion.button
                key={idx}
                type="button"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleTapItem(idx)}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shadow-sm border transition-all ${
                  isTapped
                    ? 'bg-amber-100 dark:bg-amber-950 border-amber-400 ring-4 ring-amber-300/60 scale-105'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                }`}
                title={`Tap to count this ${itemType.label.slice(0, -1)}`}
              >
                <span>{itemType.emoji}</span>

                {/* Number Badge on tapped items */}
                {isTapped && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-500 text-white font-black text-xs flex items-center justify-center shadow-md animate-pulse">
                    ✓
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Tapped Items Counter Info */}
        <div className="flex items-center gap-2 mb-4 text-xs font-bold text-slate-500 dark:text-slate-400">
          <span>You counted: <strong>{tappedIndices.size}</strong></span>
          {tappedIndices.size > 0 && (
            <button
              type="button"
              onClick={() => setTappedIndices(new Set())}
              className="text-[11px] font-bold text-rose-500 hover:underline flex items-center gap-1 ml-2"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Count</span>
            </button>
          )}
        </div>

        {/* Answer Display Field */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-base font-extrabold text-slate-700 dark:text-slate-300">
            Total Count =
          </span>
          <div
            className={`w-24 h-14 rounded-2xl bg-white dark:bg-slate-800 border-2 flex items-center justify-center text-3xl font-black text-slate-900 dark:text-white shadow-inner transition-all ${
              isError
                ? 'border-rose-500 ring-4 ring-rose-200 text-rose-600 animate-shake'
                : isSuccess
                ? 'border-emerald-500 ring-4 ring-emerald-200 text-emerald-600'
                : 'border-blue-500 ring-2 ring-blue-100'
            }`}
          >
            {typedAnswer || <span className="text-slate-300 dark:text-slate-600">?</span>}
          </div>
        </div>

        {/* Interactive Number Keypad */}
        <div className="w-full max-w-xs">
          <NumberKeypad
            onDigit={handleDigit}
            onDelete={handleDeleteDigit}
            onSubmit={handleSubmitAnswer}
            currentValue={typedAnswer}
            maxDigits={2}
          />
        </div>

        {/* Success Overlay */}
        {isSuccess && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center z-20 gap-3"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Spot On! There are {targetCount} {itemType.label}!
            </h3>
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
              Loading next count challenge...
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
