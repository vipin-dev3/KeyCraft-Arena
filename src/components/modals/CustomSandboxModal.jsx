import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Play, BookOpen, Terminal, AlignLeft } from 'lucide-react';
import { saveCustomSandboxContent } from '../../utils/storage';

export default function CustomSandboxModal({
  isOpen,
  onClose,
  onApplyCustomContent,
  activeMode = 'medium',
}) {
  const [inputText, setInputText] = useState('');
  const [targetTier, setTargetTier] = useState(activeMode);

  if (!isOpen) return null;

  // Preset templates for quick inspiration
  const loadPreset = (type) => {
    if (type === 'kids_spelling') {
      setInputText("CAT SUN DOG TREE STAR BOOK MOON FISH BIRD CAKE BOAT LION FROG RING RAIN");
      setTargetTier('kids');
    } else if (type === 'science') {
      setInputText("Photosynthesis allows green plants to convert sunlight and carbon dioxide into oxygen and glucose. Gravity pulls mass towards the planetary center of the Earth. Water molecules contain two hydrogen atoms covalently bonded to a single oxygen atom.");
      setTargetTier('medium');
    } else if (type === 'code_js') {
      setInputText(`function calculateVelocity(distance, time) {
  if (time <= 0) throw new Error("Time must be positive");
  const speed = distance / time;
  return Number(speed.toFixed(2));
}`);
      setTargetTier('hard');
    }
  };

  const handleLaunch = () => {
    if (!inputText.trim()) return;

    saveCustomSandboxContent(inputText);

    if (targetTier === 'kids') {
      // Split words and construct kids puzzle objects
      const words = inputText
        .split(/[\s,]+/)
        .map(w => w.trim().toUpperCase().replace(/[^A-Z]/g, ''))
        .filter(w => w.length >= 2);

      const items = words.map((w, idx) => {
        const missingIdx = Math.floor(Math.random() * w.length);
        const chars = w.split('');
        const displayWord = chars.map((c, i) => i === missingIdx ? '_' : c).join(' ');
        return {
          id: `custom-k-${idx}`,
          word: w,
          displaySentence: `Spell the custom word: ${displayWord}`,
          targetLetter: w[missingIdx],
          missingIndices: [missingIdx],
          fullSentence: `Great job! You spelled ${w}.`,
          clue: `Custom vocabulary practice word #${idx + 1}`,
          category: 'Custom List',
          iconName: 'BookOpen',
          difficulty: 'Custom',
        };
      });

      onApplyCustomContent(items, 'kids');
    } else if (targetTier === 'hard') {
      onApplyCustomContent([inputText], 'hard');
    } else {
      // Medium mode: split sentences or wrap text
      const sentences = inputText
        .split(/(?<=[.?!])\s+/)
        .filter(s => s.trim().length > 0);
      onApplyCustomContent(sentences.length > 0 ? sentences : [inputText], 'medium');
    }

    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  Custom Text Sandbox
                </h3>
                <p className="text-xs text-slate-500">
                  Paste custom homework, vocabulary, or code for an instant playable session
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Sandbox"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-6 space-y-5 overflow-y-auto flex-1">
            {/* Quick Preset Buttons */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Quick Preset Templates
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => loadPreset('kids_spelling')}
                  className="px-3 min-h-[40px] sm:min-h-[32px] rounded-xl text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200"
                >
                  Kids Spelling Bee List
                </button>
                <button
                  type="button"
                  onClick={() => loadPreset('science')}
                  className="px-3 min-h-[40px] sm:min-h-[32px] rounded-xl text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200"
                >
                  Science Paragraph
                </button>
                <button
                  type="button"
                  onClick={() => loadPreset('code_js')}
                  className="px-3 min-h-[40px] sm:min-h-[32px] rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700"
                >
                  JavaScript Function
                </button>
              </div>
            </div>

            {/* Target Tier Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Play In Game Tier
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setTargetTier('kids')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    targetTier === 'kids'
                      ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 ring-2 ring-amber-300'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <BookOpen className="w-5 h-5 mx-auto mb-1 text-amber-500" />
                  <span className="text-xs font-bold block">Kids Discovery</span>
                  <span className="text-[10px] text-slate-500 block">Word builder tiles</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTargetTier('medium')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    targetTier === 'medium'
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 ring-2 ring-blue-300'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <AlignLeft className="w-5 h-5 mx-auto mb-1 text-blue-500" />
                  <span className="text-xs font-bold block">Intermediate</span>
                  <span className="text-[10px] text-slate-500 block">Speed & sprint flow</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTargetTier('hard')}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    targetTier === 'hard'
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200 ring-2 ring-sky-300'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Terminal className="w-5 h-5 mx-auto mb-1 text-sky-500" />
                  <span className="text-xs font-bold block">Pro</span>
                  <span className="text-[10px] text-slate-500 block">Code & precision</span>
                </button>
              </div>
            </div>

            {/* Textarea Input */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                <label className="font-bold uppercase tracking-wider">
                  Paste or Type Text
                </label>
                <span>{inputText.length} characters • {inputText.trim().split(/\s+/).filter(Boolean).length} words</span>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type or paste words, spelling lists, educational paragraphs, or code blocks here..."
                rows={5}
                className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white font-mono text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 px-4 sm:px-6 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleLaunch}
              disabled={!inputText.trim()}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white shadow-sm hover:shadow active:scale-95 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch Custom Arena</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
