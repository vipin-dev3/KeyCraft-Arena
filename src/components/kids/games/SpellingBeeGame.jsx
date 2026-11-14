import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Award,
  CheckCircle2,
  ArrowRight,
  Ear,
  Shuffle
} from 'lucide-react';
import soundEngine from '../../../utils/soundEngine';
import { unlockSticker, recordDailyActivity } from '../../../utils/storage';
import { MULTILINGUAL_DATA } from '../../../data/multilingualContent';

const DEFAULT_SPELLING_WORDS = [
  { word: 'CAT', hint: 'A furry pet that purrs and meows', icon: '🐱', sticker: 'sticker-cat' },
  { word: 'DOG', hint: 'A loyal pet with a wagging tail that barks', icon: '🐶', sticker: 'sticker-dog' },
  { word: 'SUN', hint: 'The bright star that lights up our daytime sky', icon: '☀️', sticker: 'sticker-sun' },
  { word: 'BIRD', hint: 'A feathered creature with wings that sings and flies', icon: '🐦', sticker: 'sticker-owl' },
  { word: 'FISH', hint: 'An aquatic animal that swims in water', icon: '🐟', sticker: 'sticker-fish' },
  { word: 'STAR', hint: 'A twinkling point of light high in the night sky', icon: '⭐', sticker: 'sticker-star' },
  { word: 'LION', hint: 'The majestic king of the jungle with a golden mane', icon: '🦁', sticker: 'sticker-lion' },
  { word: 'BEAR', hint: 'A big furry animal that loves berries and honey', icon: '🐻', sticker: 'sticker-bear' },
  { word: 'DUCK', hint: 'A water bird with webbed feet that says quack', icon: '🦆', sticker: 'sticker-duck' },
  { word: 'FROG', hint: 'An amphibious green jumper that catches flies', icon: '🐸', sticker: 'sticker-frog' },
  { word: 'APPLE', hint: 'A sweet crunchy fruit that can be red or green', icon: '🍎', sticker: 'sticker-apple' },
  { word: 'TIGER', hint: 'A powerful orange big cat with fierce black stripes', icon: '🐯', sticker: 'sticker-tiger' },
  { word: 'PANDA', hint: 'A gentle black and white bear that munches on bamboo', icon: '🐼', sticker: 'sticker-panda' },
  { word: 'TRAIN', hint: 'A locomotive on tracks that goes choo-choo', icon: '🚂', sticker: 'sticker-train' },
];

export default function SpellingBeeGame({ onUnlockedSticker, selectedLanguage = 'en' }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [typedLetters, setTypedLetters] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [shakeError, setShakeError] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const activeWordsList = (selectedLanguage !== 'en' && MULTILINGUAL_DATA[selectedLanguage]?.words)
    ? MULTILINGUAL_DATA[selectedLanguage].words.map((item, idx) => ({
        word: item.word,
        hint: item.clue,
        icon: DEFAULT_SPELLING_WORDS[idx % DEFAULT_SPELLING_WORDS.length].icon,
        sticker: DEFAULT_SPELLING_WORDS[idx % DEFAULT_SPELLING_WORDS.length].sticker
      }))
    : DEFAULT_SPELLING_WORDS;

  const currentItem = activeWordsList[wordIndex % activeWordsList.length];
  const targetWord = currentItem.word;

  const speechLocale = selectedLanguage === 'es' ? 'es-ES' : selectedLanguage === 'fr' ? 'fr-FR' : selectedLanguage === 'de' ? 'de-DE' : 'en-US';

  // Speak word aloud
  const handleSpeak = useCallback((customPhrase) => {
    setIsSpeaking(true);
    const phrase = customPhrase || targetWord;
    soundEngine.speakWord(phrase, speechLocale, () => {
      setIsSpeaking(false);
    });
  }, [targetWord, speechLocale]);

  // Read word on first load or when word changes
  useEffect(() => {
    setTypedLetters([]);
    setShowHint(false);
    setIsCompleted(false);
    setShakeError(false);

    const timer = setTimeout(() => {
      handleSpeak();
    }, 300);

    return () => clearTimeout(timer);
  }, [wordIndex, handleSpeak]);

  // Handle typing a character
  const handleInputChar = useCallback((char) => {
    if (isCompleted) return;

    const upperChar = char.toUpperCase();
    const nextExpected = targetWord[typedLetters.length];

    if (upperChar === nextExpected) {
      soundEngine.playKeyClick('normal');
      const nextTyped = [...typedLetters, upperChar];
      setTypedLetters(nextTyped);

      // Check if finished
      if (nextTyped.length === targetWord.length) {
        setIsCompleted(true);
        soundEngine.playSuccessFanfare();
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });

        // Record daily practice
        recordDailyActivity();

        // Unlock sticker if defined
        if (currentItem.sticker) {
          const res = unlockSticker(currentItem.sticker);
          if (res?.newlyUnlocked && onUnlockedSticker) {
            onUnlockedSticker(currentItem.sticker);
          }
        }

        setSolvedCount(prev => prev + 1);

        setTimeout(() => {
          soundEngine.speakWord(`Great job! You spelled ${targetWord}!`);
        }, 300);
      }
    } else {
      // Wrong character
      soundEngine.playErrorThud();
      setShakeError(true);
      setTimeout(() => setShakeError(false), 400);
    }
  }, [typedLetters, targetWord, isCompleted, currentItem, onUnlockedSticker]);

  // Handle backspace
  const handleBackspace = useCallback(() => {
    if (typedLetters.length > 0 && !isCompleted) {
      soundEngine.playKeyClick('backspace');
      setTypedLetters(prev => prev.slice(0, prev.length - 1));
    }
  }, [typedLetters, isCompleted]);

  // Next word
  const handleNextWord = () => {
    soundEngine.playKeyClick('enter');
    setWordIndex((prev) => (prev + 1) % SPELLING_WORDS.length);
  };

  // Keyboard listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter') {
        if (isCompleted) {
          handleNextWord();
        } else {
          handleSpeak();
        }
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleInputChar(e.key);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleInputChar, handleBackspace, isCompleted, handleSpeak]);

  const ALPHABET_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  return (
    <div className="w-full flex flex-col items-center gap-5 max-w-3xl mx-auto font-kids">
      {/* Top Banner */}
      <div className="w-full flex items-center justify-between px-5 py-3.5 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 rounded-3xl shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-500 text-white flex items-center justify-center shadow-xs">
            <Ear className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-purple-950 dark:text-purple-200">
              Listen & Type • Spelling Bee
            </h3>
            <p className="text-[11px] text-purple-700 dark:text-purple-400">
              Hear the spoken word, then spell it out letter by letter!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-2xl bg-white dark:bg-purple-900/40 border border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-300 font-extrabold text-xs">
            Word {wordIndex + 1} of {SPELLING_WORDS.length}
          </div>
          {solvedCount > 0 && (
            <div className="px-3 py-1.5 rounded-2xl bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1 shadow-xs">
              <Award className="w-3.5 h-3.5" />
              <span>{solvedCount} Solved</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Bee Interactive Card */}
      <motion.div
        animate={shakeError ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
        transition={{ duration: 0.35 }}
        className="w-full p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-purple-200 dark:border-purple-900 shadow-xl flex flex-col items-center gap-6 relative overflow-hidden"
      >
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-200/30 dark:bg-purple-800/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-200/30 dark:bg-amber-800/10 rounded-full blur-2xl pointer-events-none" />

        {/* Big Illustration Avatar */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-purple-100 dark:bg-purple-900/40 border-2 border-purple-300 dark:border-purple-800 flex items-center justify-center text-5xl sm:text-6xl shadow-inner select-none transition-transform hover:scale-105">
            {currentItem.icon}
          </div>

          {/* Sound play button */}
          <button
            type="button"
            onClick={() => handleSpeak()}
            className={`mt-2 px-5 py-2.5 rounded-2xl font-black text-sm flex items-center gap-2 shadow-md transition-all active:scale-95 ${
              isSpeaking
                ? 'bg-purple-600 text-white animate-pulse ring-4 ring-purple-200 dark:ring-purple-900'
                : 'bg-purple-500 hover:bg-purple-600 text-white'
            }`}
          >
            <Volume2 className="w-5 h-5" />
            <span>{isSpeaking ? 'Listening...' : 'Hear Word Again'}</span>
          </button>
        </div>

        {/* Letter Slots */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 my-2">
          {targetWord.split('').map((letter, idx) => {
            const isTyped = idx < typedLetters.length;
            const isCurrent = idx === typedLetters.length && !isCompleted;

            return (
              <motion.div
                key={idx}
                animate={isTyped ? { scale: [0.85, 1.1, 1] } : {}}
                transition={{ duration: 0.25 }}
                className={`w-12 h-14 sm:w-14 sm:h-16 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-black font-mono transition-all ${
                  isTyped
                    ? 'bg-purple-500 text-white shadow-md border-b-4 border-purple-700'
                    : isCurrent
                    ? 'bg-purple-50 dark:bg-purple-950/40 border-2 border-dashed border-purple-400 text-purple-400 animate-pulse'
                    : 'bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-transparent'
                }`}
              >
                {isTyped ? typedLetters[idx] : isCurrent ? '?' : '_'}
              </motion.div>
            );
          })}
        </div>

        {/* Clue / Hint Drawer */}
        <div className="w-full max-w-md flex flex-col items-center">
          {showHint ? (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-bold text-center flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4 flex-shrink-0 text-amber-600" />
              <span>{currentItem.hint}</span>
            </motion.div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setShowHint(true);
                soundEngine.playKeyClick('normal');
              }}
              className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-300 flex items-center gap-1.5 transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Need a clue? Tap for meaning hint</span>
            </button>
          )}
        </div>

        {/* Victory Notification & Next Button */}
        {isCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col sm:flex-row items-center gap-3"
          >
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Perfect! You spelled {targetWord}!</span>
            </div>
            <button
              type="button"
              onClick={handleNextWord}
              className="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm shadow-md flex items-center gap-2 transition-transform active:scale-95"
            >
              <span>Next Word</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* On-screen Kid Alphabet Keypad for Touch / Mouse */}
      <div className="w-full p-4 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col items-center gap-2 shadow-sm select-none">
        <div className="w-full flex items-center justify-between px-2 mb-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Touch Keypad
          </span>
          <button
            type="button"
            onClick={handleBackspace}
            disabled={typedLetters.length === 0 || isCompleted}
            className="px-3 py-1 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 disabled:opacity-40 transition-all active:scale-95"
          >
            Backspace
          </button>
        </div>

        {ALPHABET_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex justify-center gap-1.5 sm:gap-2 w-full">
            {row.map((letter) => {
              const nextExpected = targetWord[typedLetters.length];
              const isHintLetter = letter === nextExpected && showHint;

              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => handleInputChar(letter)}
                  className={`w-8 h-10 sm:w-11 sm:h-12 rounded-xl sm:rounded-2xl font-bold font-mono text-sm sm:text-base transition-all active:scale-90 flex items-center justify-center shadow-xs ${
                    isHintLetter
                      ? 'bg-amber-300 text-slate-950 font-black ring-2 ring-amber-400'
                      : 'bg-white dark:bg-slate-800 hover:bg-purple-100 dark:hover:bg-purple-950/50 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
