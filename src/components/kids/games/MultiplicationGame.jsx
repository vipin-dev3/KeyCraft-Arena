import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  RefreshCw,
  Trophy,
  Volume2,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Layers,
  Award
} from 'lucide-react';
import { MULTIPLICATION_TABLES } from '../../../data/kidsLearningContent';
import NumberKeypad from './NumberKeypad';
import soundEngine from '../../../utils/soundEngine';

export const MULTIPLICATION_LEVELS = [
  { id: 1, title: 'Level 1: 1, 2, 10', tables: [1, 2, 10], subtitle: 'Doubles & Tens' },
  { id: 2, title: 'Level 2: 3, 4, 5', tables: [3, 4, 5], subtitle: 'Core Foundations' },
  { id: 3, title: 'Level 3: 6, 7, 8', tables: [6, 7, 8], subtitle: 'Middle Ascent' },
  { id: 4, title: 'Level 4: 9, 11, 12', tables: [9, 11, 12], subtitle: 'Master Academy' },
  { id: 5, title: 'Level 5: Mixed 1-12', tables: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], subtitle: 'Grand Challenge' },
];

export default function MultiplicationGame() {
  // Selected Level & Table
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [selectedTable, setSelectedTable] = useState(2);
  const [multiplier, setMultiplier] = useState(4);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [streak, setStreak] = useState(0);
  const [problemCount, setProblemCount] = useState(1);
  const [showVisualArray, setShowVisualArray] = useState(true);

  const activeLevel = MULTIPLICATION_LEVELS.find(lvl => lvl.id === selectedLevelId) || MULTIPLICATION_LEVELS[0];

  // Generate next multiplication problem
  const generateProblem = useCallback(() => {
    let t = selectedTable;
    if (selectedTable === 'mixed' || selectedLevelId === 5) {
      const pool = activeLevel.tables;
      t = pool[Math.floor(Math.random() * pool.length)];
    }
    const m = Math.floor(Math.random() * 10) + 1; // 1 to 10
    setMultiplier(m);
    setTypedAnswer('');
    setIsSuccess(false);
    setIsError(false);
  }, [selectedTable, selectedLevelId, activeLevel]);

  // Switch table when level changes if table not in level
  useEffect(() => {
    if (selectedLevelId === 5) {
      setSelectedTable('mixed');
    } else if (!activeLevel.tables.includes(selectedTable) && selectedTable !== 'mixed') {
      setSelectedTable(activeLevel.tables[0]);
    }
  }, [selectedLevelId, activeLevel, selectedTable]);

  useEffect(() => {
    generateProblem();
  }, [generateProblem]);

  const activeBase = selectedTable === 'mixed' ? 3 : selectedTable;
  const targetAnswer = activeBase * multiplier;

  // Handle number input
  const handleDigit = (digit) => {
    if (typedAnswer.length >= 3) return;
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

    if (num === targetAnswer) {
      soundEngine.playSuccessFanfare();
      setIsSuccess(true);
      setStreak((prev) => prev + 1);
      setProblemCount((prev) => prev + 1);

      confetti({
        particleCount: 30,
        spread: 55,
        origin: { y: 0.6 },
        colors: ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'],
      });

      soundEngine.speakWord(`${activeBase} times ${multiplier} equals ${targetAnswer}!`);

      setTimeout(() => {
        generateProblem();
      }, 1800);
    } else {
      soundEngine.playErrorThud();
      setIsError(true);
      soundEngine.speakWord(`Not quite! Look at the dot rows.`);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-2 sm:p-4 font-sans select-none max-w-4xl mx-auto">
      {/* Level Selection Pill Bar */}
      <div className="w-full flex items-center justify-center gap-1.5 sm:gap-2 mb-4 p-1.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 flex-wrap">
        {MULTIPLICATION_LEVELS.map((lvl) => {
          const isSelected = selectedLevelId === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                setSelectedLevelId(lvl.id);
                soundEngine.playKeyClick('enter');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all active:scale-95 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60'
              }`}
            >
              <span>{lvl.title}</span>
            </button>
          );
        })}
      </div>

      {/* Table Selector Ribbon */}
      <div className="w-full mb-4">
        <div className="flex items-center justify-between mb-2 px-2">
          <span className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-blue-500" />
            <span>Select Times Table:</span>
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowVisualArray(!showVisualArray)}
              className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {showVisualArray ? 'Hide Dot Array' : 'Show Dot Array'}
            </button>

            {streak > 1 && (
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                ★ {streak} Correct
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Table Buttons */}
        <div className="flex items-center gap-1.5 p-1.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-x-auto">
          {MULTIPLICATION_TABLES.map((tableNum) => (
            <button
              key={tableNum}
              type="button"
              onClick={() => {
                soundEngine.playKeyClick('normal');
                setSelectedTable(tableNum);
              }}
              className={`px-3 py-1.5 rounded-xl font-black text-xs min-w-[40px] transition-all ${
                selectedTable === tableNum
                  ? 'bg-blue-600 text-white shadow-xs scale-105'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50'
              }`}
            >
              {tableNum}×
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              soundEngine.playKeyClick('normal');
              setSelectedTable('mixed');
            }}
            className={`px-3 py-1.5 rounded-xl font-black text-xs transition-all ${
              selectedTable === 'mixed'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-purple-50'
            }`}
          >
            Mixed
          </button>
        </div>
      </div>

      {/* Main Multiplication Card */}
      <div className="w-full bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200/90 dark:border-slate-800 shadow-xl p-5 sm:p-7 flex flex-col items-center text-center relative overflow-hidden">
        {/* Top Tagline */}
        <span className="text-[11px] font-black uppercase px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-200 mb-3">
          Table of {activeBase} • Problem #{problemCount}
        </span>

        {/* Problem Display: e.g. 3 x 4 = [ ? ] */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 my-2">
          <span className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white font-mono">
            {activeBase}
          </span>
          <span className="text-3xl sm:text-5xl font-black text-blue-600 dark:text-blue-400">
            ×
          </span>
          <span className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white font-mono">
            {multiplier}
          </span>
          <span className="text-3xl sm:text-5xl font-black text-slate-400">
            =
          </span>

          {/* Answer Box */}
          <div
            className={`w-24 sm:w-28 h-16 sm:h-20 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 flex items-center justify-center text-3xl sm:text-4xl font-black font-mono shadow-inner transition-all ${
              isError
                ? 'border-rose-500 ring-4 ring-rose-200 text-rose-600 animate-shake'
                : isSuccess
                ? 'border-emerald-500 ring-4 ring-emerald-200 text-emerald-600'
                : 'border-blue-500 ring-4 ring-blue-100 dark:ring-blue-900/50 text-slate-900 dark:text-white'
            }`}
          >
            {typedAnswer || <span className="text-slate-300 dark:text-slate-600">?</span>}
          </div>
        </div>

        {/* Visual Array Grid (e.g. 3 rows of 4 dots) */}
        {showVisualArray && (
          <div className="w-full max-w-md my-4 p-4 rounded-2xl bg-blue-50/60 dark:bg-slate-850/60 border border-blue-200/80 dark:border-slate-800 shadow-inner flex flex-col items-center">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-2">
              Visual Aid: {activeBase} rows of {multiplier} ({activeBase} × {multiplier})
            </span>

            <div className="flex flex-col gap-2 items-center justify-center p-2">
              {Array.from({ length: Math.min(activeBase, 12) }).map((_, rIdx) => (
                <div key={rIdx} className="flex items-center gap-2">
                  {Array.from({ length: Math.min(multiplier, 12) }).map((_, cIdx) => (
                    <motion.div
                      key={cIdx}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500 dark:bg-blue-400 shadow-xs flex items-center justify-center text-[10px] text-white font-bold"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="text-xs text-slate-400 mb-5">
          Type the answer using your keyboard number keys or tap the number pad below!
        </p>

        {/* Touch Keypad */}
        <div className="w-full max-w-xs">
          <NumberKeypad
            onDigit={handleDigit}
            onDelete={handleDeleteDigit}
            onSubmit={handleSubmitAnswer}
            currentValue={typedAnswer}
            maxDigits={3}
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
              Awesome! {activeBase} × {multiplier} = {targetAnswer}!
            </h3>
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
              Next multiplication puzzle...
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
