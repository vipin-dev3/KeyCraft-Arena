import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { generatePictureMathProblem } from '../../../data/kidsLearningContent';
import NumberKeypad from './NumberKeypad';
import soundEngine from '../../../utils/soundEngine';

const PICTURE_MATH_LEVELS = [
  { id: 1, title: 'Level 1: Up to 5', subtitle: 'Starter Sums' },
  { id: 2, title: 'Level 2: Up to 10', subtitle: 'Meadow Math' },
  { id: 3, title: 'Level 3: Up to 20', subtitle: 'Teen Numbers' },
  { id: 4, title: 'Level 4: Up to 30', subtitle: 'Double Trouble' },
];

export default function PictureMathGame() {
  // Mode: 'mixed' | 'add' | 'sub'
  const [selectedLevelId, setSelectedLevelId] = useState(2);
  const [mathMode, setMathMode] = useState('mixed');
  const [problem, setProblem] = useState(() => generatePictureMathProblem('mixed', 2));
  const [typedAnswer, setTypedAnswer] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [streak, setStreak] = useState(0);

  // Generate new problem
  const nextProblem = useCallback((overrideMode = mathMode, overrideLevelId = selectedLevelId) => {
    const modeToUse = typeof overrideMode === 'string' ? overrideMode : mathMode;
    const levelToUse = typeof overrideLevelId === 'number' ? overrideLevelId : selectedLevelId;
    const prob = generatePictureMathProblem(modeToUse, levelToUse);
    setProblem(prob);
    setTypedAnswer('');
    setIsSuccess(false);
    setIsError(false);
  }, [mathMode, selectedLevelId]);

  // Handle number input
  const handleDigit = (digit) => {
    if (typedAnswer.length >= 2) return;
    setTypedAnswer((prev) => prev + digit);
    setIsError(false);
  };

  const handleDeleteDigit = () => {
    setTypedAnswer((prev) => prev.slice(0, -1));
    setIsError(false);
  };

  // Submit answer
  const handleSubmitAnswer = () => {
    if (!typedAnswer) return;
    const num = parseInt(typedAnswer, 10);

    if (num === problem.answer) {
      soundEngine.playSuccessFanfare();
      setIsSuccess(true);
      setStreak((prev) => prev + 1);

      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#10B981', '#F59E0B', '#3B82F6', '#EC4899'],
      });

      const opWord = problem.isAddition ? 'plus' : 'minus';
      soundEngine.speakWord(
        `${problem.num1} ${problem.itemType.label} ${opWord} ${problem.num2} equals ${problem.answer}! Excellent!`
      );

      setTimeout(() => {
        nextProblem();
      }, 2000);
    } else {
      soundEngine.playErrorThud();
      setIsError(true);
      soundEngine.speakWord(`Oops! Try counting the visual items again.`);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-2 sm:p-4 font-sans select-none max-w-4xl mx-auto">
      {/* Level Selection Pill Bar */}
      <div className="w-full flex items-center justify-center gap-1.5 sm:gap-2 mb-4 p-1.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 flex-wrap">
        {PICTURE_MATH_LEVELS.map((lvl) => {
          const isSelected = selectedLevelId === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                setSelectedLevelId(lvl.id);
                nextProblem(mathMode, lvl.id);
                soundEngine.playKeyClick('enter');
              }}
              className={`px-3 min-h-[40px] sm:min-h-[32px] rounded-xl text-xs font-black transition-all active:scale-95 ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
              }`}
            >
              <span>{lvl.title}</span>
            </button>
          );
        })}
      </div>

      {/* Top Controls Header */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 px-2">
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-black px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-300">
            Picture Math: {problem.isAddition ? 'Addition' : 'Subtraction'}
          </span>
          {streak > 1 && (
            <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
              ★ Streak: {streak}
            </span>
          )}
        </div>

        {/* Operation Mode Selector: All / Addition / Subtraction */}
        <div className="flex items-center gap-2">
          <div className="flex items-center flex-wrap p-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs gap-1">
            {[
              { id: 'mixed', label: 'Mixed (+ / −)' },
              { id: 'add', label: 'Addition (+)' },
              { id: 'sub', label: 'Subtraction (−)' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMathMode(m.id);
                  nextProblem(m.id, selectedLevelId);
                }}
                className={`px-3 min-h-[40px] sm:min-h-[30px] rounded-xl text-xs font-bold transition-all ${
                  mathMode === m.id
                    ? 'bg-emerald-500 text-white font-black shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={nextProblem}
            className="min-w-[42px] min-h-[42px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-xs active:scale-95 transition-all"
            title="New problem"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Math Card */}
      <div className="w-full bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200/90 dark:border-slate-800 shadow-xl p-5 sm:p-7 flex flex-col items-center text-center relative overflow-hidden">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
          Solve the {problem.itemType.label} Equation!
        </h2>

        {/* Visual Math Groups Display */}
        <div className="w-full p-4 sm:p-6 rounded-3xl bg-slate-50 dark:bg-slate-850/60 border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 mb-6 shadow-inner">
          {/* Group 1 */}
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white mb-2 font-mono">
              {problem.num1}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-w-[100px] min-h-[70px]">
              {Array.from({ length: problem.num1 }).map((_, idx) => (
                <motion.span
                  key={`g1-${idx}`}
                  whileHover={{ scale: 1.25 }}
                  className="text-2xl sm:text-3xl cursor-pointer"
                  title={`${problem.itemType.label.slice(0, -1)} ${idx + 1}`}
                >
                  {problem.itemType.emoji}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Operator Badge (+ or -) */}
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center justify-center text-2xl font-black shadow-xs">
            {problem.operator}
          </div>

          {/* Group 2 */}
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white mb-2 font-mono">
              {problem.num2}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-w-[100px] min-h-[70px]">
              {Array.from({ length: problem.num2 }).map((_, idx) => (
                <motion.span
                  key={`g2-${idx}`}
                  whileHover={{ scale: 1.25 }}
                  className={`text-2xl sm:text-3xl cursor-pointer ${
                    !problem.isAddition ? 'opacity-60 relative line-through' : ''
                  }`}
                  title={`${problem.itemType.label.slice(0, -1)} ${idx + 1}`}
                >
                  {problem.itemType.emoji}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Equal Sign */}
          <div className="text-3xl font-black text-slate-400">=</div>

          {/* Answer Box */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-slate-400 mb-1">Answer</span>
            <div
              className={`w-20 sm:w-24 h-16 sm:h-20 rounded-2xl bg-white dark:bg-slate-800 border-2 flex items-center justify-center text-3xl sm:text-4xl font-black font-mono shadow-inner transition-all ${
                isError
                  ? 'border-rose-500 ring-4 ring-rose-200 text-rose-600 animate-shake'
                  : isSuccess
                  ? 'border-emerald-500 ring-4 ring-emerald-200 text-emerald-600'
                  : 'border-emerald-500 ring-4 ring-emerald-100 dark:ring-emerald-950 text-slate-900 dark:text-white'
              }`}
            >
              {typedAnswer || <span className="text-slate-300 dark:text-slate-600">?</span>}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 mb-5">
          Count the {problem.itemType.label} and enter the final result below!
        </p>

        {/* Touch Keypad */}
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
              Brilliant! {problem.num1} {problem.operator} {problem.num2} = {problem.answer}!
            </h3>
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
              Loading next picture math challenge...
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
