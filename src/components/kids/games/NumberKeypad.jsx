import React, { useEffect } from 'react';
import { Delete, Check } from 'lucide-react';
import soundEngine from '../../../utils/soundEngine';

export default function NumberKeypad({
  onDigit = () => {},
  onDelete = () => {},
  onSubmit = () => {},
  maxDigits: _maxDigits = 3,
  currentValue = '',
}) {
  // Listen for physical keyboard input as well
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Prevent handling if modifier keys are pressed
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        soundEngine.playKeyClick('normal');
        onDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        soundEngine.playKeyClick('backspace');
        onDelete();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        soundEngine.playKeyClick('enter');
        onSubmit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onDigit, onDelete, onSubmit]);

  const handlePadClick = (digit) => {
    soundEngine.playKeyClick('normal');
    onDigit(digit);
  };

  const handleBackspace = () => {
    soundEngine.playKeyClick('backspace');
    onDelete();
  };

  const handleEnter = () => {
    soundEngine.playKeyClick('enter');
    onSubmit();
  };

  return (
    <div className="w-full max-w-xs mx-auto p-2 sm:p-3 bg-white/90 dark:bg-slate-900/90 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md select-none">
      <div className="grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handlePadClick(num)}
            className="h-12 sm:h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/50 active:scale-95 active:bg-blue-100 text-slate-800 dark:text-slate-100 font-black text-xl sm:text-2xl border border-slate-200 dark:border-slate-700 shadow-xs transition-all flex items-center justify-center"
          >
            {num}
          </button>
        ))}

        {/* Bottom Row: Backspace, 0, Submit/Check */}
        <button
          type="button"
          onClick={handleBackspace}
          className="h-12 sm:h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 active:scale-95 text-rose-600 dark:text-rose-400 font-bold border border-rose-200 dark:border-rose-900 shadow-xs transition-all flex items-center justify-center"
          title="Delete number"
        >
          <Delete className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={() => handlePadClick('0')}
          className="h-12 sm:h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/50 active:scale-95 text-slate-800 dark:text-slate-100 font-black text-xl sm:text-2xl border border-slate-200 dark:border-slate-700 shadow-xs transition-all flex items-center justify-center"
        >
          0
        </button>

        <button
          type="button"
          onClick={handleEnter}
          disabled={!currentValue}
          className="h-12 sm:h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-30 disabled:pointer-events-none active:scale-95 text-white font-black border border-emerald-600 shadow-xs transition-all flex items-center justify-center"
          title="Check answer"
        >
          <Check className="w-6 h-6 stroke-[3]" />
        </button>
      </div>
    </div>
  );
}
