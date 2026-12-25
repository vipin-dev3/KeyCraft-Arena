import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Target, Play, CheckCircle2 } from 'lucide-react';
import { getStoredStats } from '../../utils/storage';

export default function WeakKeyDrillModal({
  isOpen,
  onClose,
  onLaunchDrill,
}) {
  // Sort worst keys by error count
  const sortedWeakKeys = useMemo(() => {
    if (!isOpen) return [];
    const stats = getStoredStats();
    const problemKeys = stats.problematicKeys || {};
    return Object.entries(problemKeys)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, [isOpen]);

  // Generate drill passages focused on those keys
  const drillText = useMemo(() => {
    if (sortedWeakKeys.length === 0) {
      return "Practice makes precision. Fast typists maintain a calm posture and steady cadence across every row.";
    }

    const keys = sortedWeakKeys.map(([k]) => k);
    const words = [
      "quick", "lazy", "pixel", "exact", "complex", "zero", "syntax", "hazard", "zephyr",
      "puzzle", "jump", "quartz", "axiom", "flux", "matrix", "vivid", "jockey", "waltz"
    ];

    // Filter or construct sentences rich in target letters
    const matching = words.filter(w => keys.some(k => w.includes(k)));
    const selectedWords = matching.length > 0 ? matching : keys;

    let drill = "";
    for (let i = 0; i < 4; i++) {
      drill += selectedWords.join(' ') + " ";
    }
    return drill.trim();
  }, [sortedWeakKeys]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-slate-900/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] flex flex-col gap-5 max-h-[92dvh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center font-bold">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                  Targeted Weak-Key Drill Generator
                </h3>
                <p className="text-xs text-slate-500">
                  Custom drills tailored to your highest typo frequency keys
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Drill Generator"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Worst Keys List */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Detected Friction Keys
            </span>

            {sortedWeakKeys.length === 0 ? (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero major key flaws registered! You have excellent balanced finger discipline.</span>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {sortedWeakKeys.map(([k, count]) => (
                  <div
                    key={k}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200"
                  >
                    <span className="font-mono font-black text-sm uppercase">{k === ' ' ? 'Space' : k}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-200 dark:bg-rose-800 font-bold">
                      {count} typos
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Generated Drill Preview */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Generated Targeted Practice Pattern
            </span>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 font-mono text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              "{drillText}"
            </div>
          </div>

          {/* Launch Button */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onLaunchDrill(drillText);
                onClose();
              }}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm active:scale-95 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch Drill Session</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
