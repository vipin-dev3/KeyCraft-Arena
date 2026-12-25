import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Volume2,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  CheckCircle2
} from 'lucide-react';
import { ALPHABET_DATA } from '../../../data/kidsLearningContent';
import soundEngine from '../../../utils/soundEngine';

/**
 * Rich Vector SVG Illustrations for A to Z
 */
function AlphabetIllustration({ iconKey, className = "w-36 h-36" }) {
  switch (iconKey) {
    case 'apple':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M50 22 C48 10 56 6 56 6 C56 6 52 14 50 22" stroke="#65A30D" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M53 14 C60 12 66 16 66 16 C66 16 62 21 53 18" fill="#84CC16" />
          <path d="M50 25 C38 18 20 24 18 42 C16 62 30 84 48 85 C50 85 52 82 54 85 C70 84 84 62 82 42 C80 24 62 18 50 25 Z" fill="#EF4444" />
          <ellipse cx="38" cy="38" rx="8" ry="14" fill="#F87171" transform="rotate(-20 38 38)" opacity="0.6" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="38" fill="#3B82F6" />
          <path d="M22 36 Q50 48 78 36" stroke="#FFFFFF" strokeWidth="4" fill="none" />
          <path d="M22 64 Q50 52 78 64" stroke="#FFFFFF" strokeWidth="4" fill="none" />
          <path d="M36 22 Q48 50 36 78" stroke="#EF4444" strokeWidth="4" fill="none" />
          <path d="M64 22 Q52 50 64 78" stroke="#F59E0B" strokeWidth="4" fill="none" />
          <circle cx="50" cy="50" r="10" fill="#10B981" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M26 35 L32 18 L44 30 Z" fill="#F97316" />
          <path d="M74 35 L68 18 L56 30 Z" fill="#F97316" />
          <circle cx="50" cy="52" r="30" fill="#FB923C" />
          <circle cx="40" cy="48" r="5" fill="#1E293B" />
          <circle cx="60" cy="48" r="5" fill="#1E293B" />
          <polygon points="50,56 46,52 54,52" fill="#F43F5E" />
          <path d="M44 60 Q50 64 56 60" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
          <line x1="24" y1="52" x2="38" y2="52" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="24" y1="58" x2="38" y2="56" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="76" y1="52" x2="62" y2="52" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="76" y1="58" x2="62" y2="56" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );
    case 'dog':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <ellipse cx="28" cy="42" rx="10" ry="20" fill="#92400E" transform="rotate(-15 28 42)" />
          <ellipse cx="72" cy="42" rx="10" ry="20" fill="#92400E" transform="rotate(15 72 42)" />
          <circle cx="50" cy="52" r="28" fill="#D97706" />
          <circle cx="42" cy="46" r="4.5" fill="#1E293B" />
          <circle cx="58" cy="46" r="4.5" fill="#1E293B" />
          <ellipse cx="50" cy="56" rx="7" ry="5" fill="#1E293B" />
          <path d="M50 61 L50 67 Q46 72 50 76 Q54 72 50 67" fill="#EF4444" />
        </svg>
      );
    case 'elephant':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="48" cy="48" r="30" fill="#94A3B8" />
          <ellipse cx="24" cy="45" rx="14" ry="22" fill="#64748B" />
          <ellipse cx="74" cy="45" rx="14" ry="22" fill="#64748B" />
          <circle cx="40" cy="44" r="4" fill="#0F172A" />
          <circle cx="58" cy="44" r="4" fill="#0F172A" />
          <path d="M48 50 C48 68 36 72 38 78 C42 80 54 70 54 50 Z" fill="#64748B" />
          <path d="M38 60 Q42 66 46 60" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M56 60 Q52 66 48 60" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M82 50 C65 24 35 30 20 50 C35 70 65 76 82 50 Z" fill="#06B6D4" />
          <polygon points="20,50 6,32 10,50 6,68" fill="#0891B2" />
          <circle cx="70" cy="46" r="4.5" fill="#0F172A" />
          <circle cx="71" cy="44" r="1.5" fill="#FFFFFF" />
          <path d="M48 38 Q56 50 48 62" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.7" />
          <path d="M38 42 Q44 50 38 58" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.7" />
        </svg>
      );
    case 'grapes':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M50 20 C50 10 58 12 60 8" stroke="#65A30D" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="42" cy="32" r="11" fill="#8B5CF6" />
          <circle cx="58" cy="32" r="11" fill="#7C3AED" />
          <circle cx="34" cy="48" r="11" fill="#6D28D9" />
          <circle cx="50" cy="48" r="11" fill="#8B5CF6" />
          <circle cx="66" cy="48" r="11" fill="#7C3AED" />
          <circle cx="42" cy="64" r="11" fill="#6D28D9" />
          <circle cx="58" cy="64" r="11" fill="#8B5CF6" />
          <circle cx="50" cy="78" r="10" fill="#5B21B6" />
        </svg>
      );
    case 'hat':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M12 72 Q50 62 88 72 Q50 82 12 72 Z" fill="#F59E0B" />
          <path d="M30 68 C30 40 40 32 50 32 C60 32 70 40 70 68 Z" fill="#FBBF24" />
          <rect x="30" y="60" width="40" height="8" fill="#EF4444" rx="2" />
        </svg>
      );
    case 'icecream':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <polygon points="34,46 66,46 50,86" fill="#D97706" />
          <line x1="38" y1="52" x2="58" y2="72" stroke="#B45309" strokeWidth="2" />
          <line x1="62" y1="52" x2="42" y2="72" stroke="#B45309" strokeWidth="2" />
          <circle cx="50" cy="36" r="18" fill="#EC4899" />
          <circle cx="50" cy="18" r="5" fill="#EF4444" />
        </svg>
      );
    case 'juice':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <rect x="34" y="32" width="32" height="50" rx="6" fill="#F97316" />
          <rect x="40" y="42" width="20" height="28" rx="3" fill="#FB923C" />
          <line x1="50" y1="32" x2="58" y2="12" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'kite':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <polygon points="50,14 74,48 50,82 26,48" fill="#0EA5E9" />
          <polygon points="50,14 74,48 50,48" fill="#38BDF8" />
          <polygon points="26,48 50,48 50,82" fill="#0284C7" />
          <line x1="50" y1="14" x2="50" y2="82" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="26" y1="48" x2="74" y2="48" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M50 82 Q42 90 56 94" stroke="#F43F5E" strokeWidth="2.5" fill="none" />
        </svg>
      );
    case 'lion':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="35" fill="#F59E0B" />
          <circle cx="50" cy="52" r="24" fill="#FCD34D" />
          <circle cx="43" cy="46" r="3.5" fill="#1E293B" />
          <circle cx="57" cy="46" r="3.5" fill="#1E293B" />
          <polygon points="50,54 46,50 54,50" fill="#B45309" />
          <path d="M46 58 Q50 62 54 58" stroke="#1E293B" strokeWidth="2.5" fill="none" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M68 20 A34 34 0 1 0 68 80 A26 26 0 1 1 68 20 Z" fill="#FACC15" />
          <circle cx="74" cy="24" r="3" fill="#60A5FA" />
          <circle cx="82" cy="45" r="2.5" fill="#60A5FA" />
        </svg>
      );
    case 'nest':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <ellipse cx="42" cy="42" rx="9" ry="12" fill="#BAE6FD" />
          <ellipse cx="58" cy="42" rx="9" ry="12" fill="#BAE6FD" />
          <path d="M16 48 Q50 84 84 48 Q50 68 16 48 Z" fill="#92400E" />
          <line x1="22" y1="52" x2="78" y2="56" stroke="#B45309" strokeWidth="3" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="54" r="32" fill="#F97316" />
          <path d="M50 22 C48 14 56 12 56 12" stroke="#65A30D" strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="42" cy="44" rx="5" ry="8" fill="#FB923C" opacity="0.6" />
        </svg>
      );
    case 'penguin':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <ellipse cx="50" cy="52" rx="26" ry="34" fill="#0F172A" />
          <ellipse cx="50" cy="56" rx="18" ry="24" fill="#FFFFFF" />
          <circle cx="43" cy="38" r="3.5" fill="#0F172A" />
          <circle cx="57" cy="38" r="3.5" fill="#0F172A" />
          <polygon points="50,44 45,41 55,41" fill="#F59E0B" />
          <ellipse cx="40" cy="85" rx="7" ry="4" fill="#F59E0B" />
          <ellipse cx="60" cy="85" rx="7" ry="4" fill="#F59E0B" />
        </svg>
      );
    case 'queen':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="62" r="22" fill="#FDE047" />
          <path d="M26 42 L34 26 L50 36 L66 26 L74 42 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <circle cx="34" cy="24" r="3.5" fill="#EF4444" />
          <circle cx="50" cy="34" r="3.5" fill="#3B82F6" />
          <circle cx="66" cy="24" r="3.5" fill="#10B981" />
          <circle cx="43" cy="58" r="3" fill="#1E293B" />
          <circle cx="57" cy="58" r="3" fill="#1E293B" />
          <path d="M46 68 Q50 72 54 68" stroke="#EF4444" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'rainbow':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="80" r="44" stroke="#EF4444" strokeWidth="7" fill="none" />
          <circle cx="50" cy="80" r="37" stroke="#F59E0B" strokeWidth="7" fill="none" />
          <circle cx="50" cy="80" r="30" stroke="#10B981" strokeWidth="7" fill="none" />
          <circle cx="50" cy="80" r="23" stroke="#3B82F6" strokeWidth="7" fill="none" />
          <circle cx="50" cy="80" r="16" stroke="#8B5CF6" strokeWidth="7" fill="none" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="24" fill="#F59E0B" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <line
              key={i}
              x1="50"
              y1="16"
              x2="50"
              y2="6"
              stroke="#FBBF24"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${angle} 50 50)`}
            />
          ))}
          <circle cx="44" cy="46" r="3" fill="#1E293B" />
          <circle cx="56" cy="46" r="3" fill="#1E293B" />
          <path d="M44 54 Q50 60 56 54" stroke="#1E293B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'train':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <rect x="24" y="32" width="46" height="38" rx="6" fill="#3B82F6" />
          <rect x="52" y="24" width="18" height="14" fill="#2563EB" />
          <rect x="30" y="40" width="16" height="16" rx="3" fill="#BAE6FD" />
          <circle cx="36" cy="74" r="8" fill="#1E293B" />
          <circle cx="58" cy="74" r="8" fill="#1E293B" />
          <circle cx="78" cy="74" r="6" fill="#1E293B" />
          <line x1="16" y1="84" x2="84" y2="84" stroke="#64748B" strokeWidth="3" />
        </svg>
      );
    case 'umbrella':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M16 54 C16 30 84 30 84 54 Z" fill="#10B981" />
          <line x1="50" y1="26" x2="50" y2="76" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M50 76 Q54 84 60 78" stroke="#1E293B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'violin':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <ellipse cx="50" cy="62" rx="16" ry="22" fill="#B45309" />
          <ellipse cx="50" cy="42" rx="11" ry="14" fill="#B45309" />
          <rect x="48" y="16" width="4" height="24" fill="#1E293B" />
          <line x1="32" y1="78" x2="68" y2="22" stroke="#F59E0B" strokeWidth="2.5" />
        </svg>
      );
    case 'whale':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <path d="M82 56 C78 36 45 36 24 52 C35 68 70 70 82 56 Z" fill="#0284C7" />
          <polygon points="24,52 10,40 14,52 10,64" fill="#0369A1" />
          <circle cx="70" cy="50" r="3.5" fill="#FFFFFF" />
          <circle cx="71" cy="50" r="1.5" fill="#0F172A" />
          <path d="M60 36 Q64 24 62 20" stroke="#38BDF8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M60 36 Q56 24 58 20" stroke="#38BDF8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'xylophone':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <rect x="20" y="32" width="10" height="38" rx="2" fill="#EF4444" />
          <rect x="33" y="36" width="10" height="34" rx="2" fill="#F59E0B" />
          <rect x="46" y="40" width="10" height="30" rx="2" fill="#10B981" />
          <rect x="59" y="44" width="10" height="26" rx="2" fill="#0EA5E9" />
          <rect x="72" y="48" width="10" height="22" rx="2" fill="#8B5CF6" />
        </svg>
      );
    case 'yoyo':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="52" r="24" fill="#EF4444" />
          <circle cx="50" cy="52" r="14" fill="#F59E0B" />
          <path d="M50 28 C50 14 62 16 62 10" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'zebra':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="52" r="28" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
          <line x1="32" y1="42" x2="48" y2="42" stroke="#0F172A" strokeWidth="4" />
          <line x1="30" y1="52" x2="46" y2="52" stroke="#0F172A" strokeWidth="4" />
          <line x1="54" y1="42" x2="70" y2="42" stroke="#0F172A" strokeWidth="4" />
          <line x1="56" y1="52" x2="72" y2="52" stroke="#0F172A" strokeWidth="4" />
          <circle cx="42" cy="62" r="3" fill="#0F172A" />
          <circle cx="58" cy="62" r="3" fill="#0F172A" />
        </svg>
      );
    default:
      return <div className="text-5xl font-black text-amber-500">★</div>;
  }
}

const ALPHABET_LEVELS = [
  {
    id: 1,
    title: 'Level 1: Vowels',
    subtitle: 'A, E, I, O, U',
    letters: ['A', 'E', 'I', 'O', 'U'],
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300',
  },
  {
    id: 2,
    title: 'Level 2: Home Row',
    subtitle: 'A, S, D, F, G, H, J, K, L',
    letters: ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300',
  },
  {
    id: 3,
    title: 'Level 3: Top Row',
    subtitle: 'Q, W, E, R, T, Y, U, I, O, P',
    letters: ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300',
  },
  {
    id: 4,
    title: 'Level 4: Bottom Row',
    subtitle: 'Z, X, C, V, B, N, M',
    letters: ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
    badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border-sky-300',
  },
  {
    id: 5,
    title: 'Level 5: All A–Z',
    subtitle: 'Full 26 Letters',
    letters: null,
    badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-300',
  },
];

export default function AlphabetGame({ onBack: _onBack = null }) {
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [streak, setStreak] = useState(0);

  const currentLevelData = ALPHABET_LEVELS.find(lvl => lvl.id === selectedLevelId) || ALPHABET_LEVELS[0];

  const filteredAlphabetItems = React.useMemo(() => {
    if (!currentLevelData.letters) return ALPHABET_DATA;
    return ALPHABET_DATA.filter(item => currentLevelData.letters.includes(item.letter));
  }, [currentLevelData]);

  const currentItem = filteredAlphabetItems[currentIndex % filteredAlphabetItems.length] || ALPHABET_DATA[0];

  // Speak word using speech synthesis
  const speakCurrentWord = useCallback(() => {
    soundEngine.speakWord(`${currentItem.letter} is for ${currentItem.word}! ${currentItem.word}`);
  }, [currentItem]);

  // Handle letter typing
  const handleKeyInput = useCallback((keyChar) => {
    if (!keyChar) return;
    const lowerInput = keyChar.toLowerCase();
    const targetLower = currentItem.lowercase;

    if (lowerInput === targetLower) {
      // Correct letter!
      soundEngine.playKeyClick('enter');
      setIsSuccess(true);
      setStreak((prev) => prev + 1);

      // Confetti burst
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.65 },
        colors: ['#F59E0B', '#EF4444', '#10B981', '#3B82F6', '#8B5CF6'],
      });

      // Pronounce word
      speakCurrentWord();

      // Automatically advance after a short joyful celebration
      setTimeout(() => {
        setIsSuccess(false);
        setCurrentIndex((prev) => (prev + 1) % filteredAlphabetItems.length);
      }, 1500);
    } else {
      soundEngine.playErrorThud();
    }
  }, [currentItem, speakCurrentWord, filteredAlphabetItems.length]);

  // Global physical keyboard listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleKeyInput(e.key);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        soundEngine.playKeyClick('normal');
        setCurrentIndex((prev) => (prev + 1) % filteredAlphabetItems.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        soundEngine.playKeyClick('normal');
        setCurrentIndex((prev) => (prev - 1 + filteredAlphabetItems.length) % filteredAlphabetItems.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyInput, filteredAlphabetItems.length]);

  return (
    <div className="w-full flex flex-col items-center justify-center p-2 sm:p-4 font-sans select-none max-w-4xl mx-auto">
      {/* Level Selection Pill Bar */}
      <div className="w-full flex items-center justify-center gap-1.5 sm:gap-2 mb-4 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex-wrap">
        {ALPHABET_LEVELS.map((lvl) => {
          const isSelected = selectedLevelId === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                setSelectedLevelId(lvl.id);
                setCurrentIndex(0);
                soundEngine.playKeyClick('enter');
              }}
              className={`px-3 min-h-[40px] sm:min-h-[32px] rounded-xl text-xs font-black transition-all active:scale-95 ${
                isSelected
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <span>{lvl.title}</span>
            </button>
          );
        })}
      </div>

      {/* Top Controls Header */}
      <div className="w-full flex items-center justify-between gap-3 mb-4 px-2">
        <div className="flex items-center gap-2">
          <span className={`text-xs sm:text-sm font-extrabold px-3 py-1 rounded-full border ${currentLevelData.badgeColor}`}>
            Letter {currentIndex + 1} of {filteredAlphabetItems.length}
          </span>
          {streak > 1 && (
            <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 animate-bounce">
              ★ Streak: {streak}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={speakCurrentWord}
            className="inline-flex items-center justify-center gap-1.5 px-3 min-w-[42px] min-h-[42px] sm:min-h-[34px] rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs active:scale-95 transition-all"
            title="Pronounce word"
          >
            <Volume2 className="w-4 h-4 text-blue-500" />
            <span className="hidden sm:inline">Say "{currentItem.word}"</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playKeyClick('normal');
              const randomIdx = Math.floor(Math.random() * filteredAlphabetItems.length);
              setCurrentIndex(randomIdx);
            }}
            className="min-w-[42px] min-h-[42px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-xs active:scale-95 transition-all"
            title="Random letter"
          >
            <Shuffle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Letter Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentItem.letter}
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -15 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className={`w-full bg-white dark:bg-slate-900 rounded-3xl border-2 ${currentItem.borderColor} shadow-xl p-5 sm:p-8 flex flex-col items-center text-center relative overflow-hidden`}
        >
          {/* Ambient card top ribbon */}
          <div className={`absolute top-0 left-0 right-0 h-3 bg-gradient-to-r ${currentItem.color}`} />

          {/* Letter Banner & Phonics Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between w-full mb-4 px-2 gap-2">
            <div className="flex items-baseline gap-2">
              <span className={`text-6xl sm:text-7xl font-black ${currentItem.textColor} tracking-tight`}>
                {currentItem.letter}
              </span>
              <span className="text-4xl sm:text-5xl font-black text-slate-400 dark:text-slate-500">
                {currentItem.lowercase}
              </span>
            </div>

            <div className="text-right">
              <span className="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 block mb-0.5">
                {currentItem.phonics}
              </span>
              <span className="text-xs font-bold text-slate-400">
                Key Finger: <strong className="text-blue-600 dark:text-blue-400">{currentItem.finger}</strong>
              </span>
            </div>
          </div>

          {/* Visual Illustration & Clue */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleKeyInput(currentItem.letter)}
            className="my-3 cursor-pointer p-4 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 shadow-inner flex flex-col items-center group transition-all"
            title={`Tap to type '${currentItem.letter}' for ${currentItem.word}`}
          >
            <AlphabetIllustration iconKey={currentItem.iconKey} className="w-32 h-32 sm:w-44 sm:h-44 transition-transform group-hover:scale-105 duration-200" />
            <span className="mt-2 text-xs font-bold text-slate-400 group-hover:text-blue-500">
              Tap illustration or type on keyboard
            </span>
          </motion.div>

          {/* Word & Sentence Clue */}
          <div className="space-y-1 mt-1 mb-4">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              <span className={`underline decoration-4 underline-offset-4 ${currentItem.textColor}`}>
                {currentItem.letter}
              </span>
              {currentItem.word.slice(1)}
            </h2>
            <p className="text-sm sm:text-base font-bold text-slate-600 dark:text-slate-300">
              "{currentItem.sentence}"
            </p>
            <p className="text-xs text-slate-400 max-w-md mx-auto italic">
              {currentItem.clue}
            </p>
          </div>

          {/* Type Action Button / Helper Prompt */}
          <div className="w-full max-w-sm mt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleKeyInput(currentItem.letter)}
              className={`w-full py-3.5 rounded-2xl bg-gradient-to-r ${currentItem.color} hover:opacity-95 text-white font-black text-sm shadow-md active:scale-95 transition-all flex items-center justify-center gap-2`}
            >
              <span>Press Key "{currentItem.letter}" on Keyboard</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>

          {/* Success Overlay Animation */}
          {isSuccess && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="absolute inset-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center z-20 gap-3"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Super Job! {currentItem.letter} is for {currentItem.word}!
              </h3>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                Advancing to next letter...
              </p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows & Next/Prev Controls */}
      <div className="w-full flex items-center justify-between gap-4 mt-4 px-2">
        <button
          type="button"
          onClick={() => {
            soundEngine.playKeyClick('normal');
            setCurrentIndex((prev) => (prev - 1 + ALPHABET_DATA.length) % ALPHABET_DATA.length);
          }}
          className="flex items-center gap-1.5 px-4 min-h-[44px] sm:min-h-[38px] rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-black shadow-xs transition-all active:scale-95 text-slate-700 dark:text-slate-200"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Letter</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playKeyClick('normal');
            setCurrentIndex((prev) => (prev + 1) % ALPHABET_DATA.length);
          }}
          className="flex items-center gap-1.5 px-5 min-h-[44px] sm:min-h-[38px] rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-black shadow-xs transition-all active:scale-95"
        >
          <span>Next Letter</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* A to Z Letter Scrubber Carousel at Bottom */}
      <div className="w-full mt-6 p-2.5 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 overflow-x-auto scroll-touch scrollbar-none shadow-inner">
        <div className="flex items-center gap-1.5 min-w-max">
          {ALPHABET_DATA.map((item, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={item.letter}
                type="button"
                onClick={() => {
                  soundEngine.playKeyClick('normal');
                  setCurrentIndex(idx);
                }}
                className={`w-10 h-10 sm:w-8 sm:h-8 rounded-xl font-black text-xs transition-all flex items-center justify-center ${
                  isCurrent
                    ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-500 scale-110 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-amber-100 hover:text-slate-900'
                }`}
              >
                {item.letter}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
