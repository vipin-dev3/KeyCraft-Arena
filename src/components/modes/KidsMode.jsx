import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Trophy,
  ArrowRight,
  Sun,
  Cat,
  Dog,
  Trees,
  Star,
  BookOpen,
  Moon,
  Fish,
  Feather,
  Cake,
  Ship,
  Crown,
  Bug,
  Circle,
  CloudRain,
  Flame,
  Award
} from 'lucide-react';
import VirtualKeyboard from '../keyboard/VirtualKeyboard';
import soundEngine from '../../utils/soundEngine';
import { kidsContent } from '../../data/typingContent';
import { recordSessionResult } from '../../utils/storage';

// Icon dictionary mapped cleanly to Kids Mode content
const ICON_COMPONENTS = {
  Cat,
  Sun,
  Dog,
  Trees,
  Star,
  BookOpen,
  Moon,
  Fish,
  Feather,
  Cake,
  Ship,
  Crown,
  Bug,
  Circle,
  CloudRain,
};

export default function KidsMode({ customContent = null, onOpenBadges = () => {} }) {
  const contentList = useMemo(() => {
    if (customContent && customContent.length > 0) {
      return customContent;
    }
    return kidsContent;
  }, [customContent]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [typedLetters, setTypedLetters] = useState({});
  const [activeKey, setActiveKey] = useState('');
  const [completedWordsCount, setCompletedWordsCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [balloonAltitude, setBalloonAltitude] = useState(1);
  const [steppingStoneIndex, setSteppingStoneIndex] = useState(0);
  const [isSuccessAnimated, setIsSuccessAnimated] = useState(false);

  const currentItem = contentList[currentIndex] || contentList[0];
  const targetWord = currentItem.word.toUpperCase();
  const missingIndices = currentItem.missingIndices || [0];

  // Identify next missing letter index that needs to be typed
  const nextMissingIndex = useMemo(() => {
    for (const idx of missingIndices) {
      if (!typedLetters[idx]) {
        return idx;
      }
    }
    return -1; // all missing letters typed
  }, [missingIndices, typedLetters]);

  const expectedKey = nextMissingIndex !== -1 ? targetWord[nextMissingIndex] : '';

  // Icon component lookup
  const CurrentIcon = ICON_COMPONENTS[currentItem.iconName] || Star;

  // Pronounce word using Web Speech API
  const handleSpeakWord = useCallback(() => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    soundEngine.speakWord(currentItem.word, () => {
      setIsSpeaking(false);
    });
  }, [currentItem.word, isSpeaking]);

  // Handle keystroke input (from physical keyboard or virtual keyboard)
  const processKey = useCallback((pressedChar) => {
    if (!pressedChar) return;
    const char = pressedChar.toUpperCase();
    setActiveKey(char);
    setTimeout(() => setActiveKey(''), 180);

    // If word is already completed, allow enter or space to advance
    if (nextMissingIndex === -1) {
      if (char === 'ENTER' || char === ' ' || pressedChar === 'Enter') {
        goToNextWord();
      }
      return;
    }

    const expected = targetWord[nextMissingIndex];

    if (char === expected) {
      // Correct letter!
      soundEngine.playKeyClick('normal');
      const updatedTyped = { ...typedLetters, [nextMissingIndex]: char };
      setTypedLetters(updatedTyped);

      // Check if all missing letters are now filled
      const stillMissing = missingIndices.some(idx => !updatedTyped[idx]);

      if (!stillMissing) {
        // Complete word celebration!
        setIsSuccessAnimated(true);
        soundEngine.playSuccessFanfare();
        soundEngine.speakWord(currentItem.word);

        // Advance visual stepping stone / hot-air balloon
        setBalloonAltitude(prev => Math.min(10, prev + 1));
        setSteppingStoneIndex(prev => (prev + 1) % 6);
        setCompletedWordsCount(prev => prev + 1);

        // Record in statistics
        recordSessionResult({
          mode: 'kids',
          wordsCount: 1,
          accuracy: 100,
          netWpm: 15,
          rawWpm: 15,
        });

        // Trigger celebratory confetti
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#38BDF8', '#FB7185', '#FBBF24', '#34D399'],
        });
      }
    } else {
      // Incorrect letter
      soundEngine.playErrorThud();
    }
  }, [nextMissingIndex, targetWord, typedLetters, missingIndices, currentItem.word]);

  // Physical keyboard event listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'Tab') return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        soundEngine.playKeyClick('backspace');
        // Clear last filled missing letter
        const filledIndices = missingIndices.filter(idx => typedLetters[idx]);
        if (filledIndices.length > 0) {
          const lastIdx = filledIndices[filledIndices.length - 1];
          const updated = { ...typedLetters };
          delete updated[lastIdx];
          setTypedLetters(updated);
          setIsSuccessAnimated(false);
        }
        return;
      }

      if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
        e.preventDefault();
        processKey(e.key);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (nextMissingIndex === -1) {
          goToNextWord();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [processKey, nextMissingIndex, missingIndices, typedLetters]);

  // Navigate to next puzzle
  const goToNextWord = () => {
    setTypedLetters({});
    setShowHint(false);
    setIsSuccessAnimated(false);
    setCurrentIndex(prev => (prev + 1) % contentList.length);
  };

  // Reset current word
  const handleResetWord = () => {
    setTypedLetters({});
    setShowHint(false);
    setIsSuccessAnimated(false);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6 max-w-4xl mx-auto font-kids">
      {/* Top Banner: Progress Stepper & Gentle Helpers */}
      <div className="w-full flex items-center justify-between px-5 py-3.5 bg-amber-50/90 border border-amber-200/90 rounded-2xl shadow-sm text-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300 flex items-center justify-center text-amber-700">
            <CurrentIcon className="w-6 h-6 animate-bounce-short" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Kids Discovery • Puzzle {currentIndex + 1} of {contentList.length}
            </div>
            <div className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <span>Category: <strong>{currentItem.category}</strong></span>
              <span>•</span>
              <span className="text-amber-800 font-bold">{completedWordsCount} Solved</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Audio Pronunciation Button */}
          <button
            type="button"
            onClick={handleSpeakWord}
            disabled={isSpeaking}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all active:scale-95 shadow-sm ${
              isSpeaking
                ? 'bg-sky-100 text-sky-700 border-sky-300 animate-pulse'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-slate-200'
            }`}
            title="Pronounce word out loud"
          >
            <Volume2 className="w-4 h-4 text-sky-500" />
            <span className="hidden sm:inline">Listen</span>
          </button>

          {/* Hint Button */}
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-amber-100/50 text-slate-700 border border-slate-200 transition-all active:scale-95"
          >
            <HelpCircle className="w-4 h-4 text-amber-500" />
            <span className="hidden sm:inline">Hint</span>
          </button>

          {/* Trophy Drawer Link */}
          <button
            type="button"
            onClick={onOpenBadges}
            className="p-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-amber-600 transition-all active:scale-95"
            title="Trophy Cabinet"
          >
            <Trophy className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stepping Stones / Adventure Progress Visualizer */}
      <div className="w-full bg-white/90 border border-amber-100 rounded-3xl p-5 shadow-sm overflow-hidden relative">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-3 px-2">
          <span>Adventure Journey</span>
          <span className="text-sky-600 font-bold">Altitude: {balloonAltitude * 100} meters</span>
        </div>

        {/* Stepping Stones Interactive Track */}
        <div className="flex items-center justify-between relative px-4 py-3 bg-amber-50/50 rounded-2xl border border-amber-100">
          {[0, 1, 2, 3, 4, 5].map((stoneIdx) => {
            const isCurrent = steppingStoneIndex === stoneIdx;
            const isCompleted = steppingStoneIndex > stoneIdx;

            return (
              <div key={stoneIdx} className="flex flex-col items-center relative z-10">
                <motion.div
                  animate={isCurrent ? { y: [-2, 2, -2], scale: [1, 1.08, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm border-2 transition-all ${
                    isCurrent
                      ? 'bg-amber-400 text-slate-900 border-amber-500 shadow-md ring-4 ring-amber-200'
                      : isCompleted
                      ? 'bg-emerald-400 text-white border-emerald-500'
                      : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5 text-white" /> : stoneIdx + 1}
                </motion.div>
                <span className="text-[10px] font-semibold text-slate-500 mt-1">
                  Island {stoneIdx + 1}
                </span>
              </div>
            );
          })}

          {/* Connection line between stones */}
          <div className="absolute top-[34px] left-8 right-8 h-1 bg-amber-200/80 -z-0 rounded-full" />
        </div>
      </div>

      {/* Main Storybook Puzzle Canvas */}
      <motion.div
        layout
        className="w-full bg-gradient-to-b from-amber-50/80 via-white to-sky-50/50 border-2 border-amber-200/70 rounded-3xl p-6 sm:p-10 shadow-md flex flex-col items-center text-center relative overflow-hidden"
      >
        {/* Animated Flying Balloon / Stepping mascot */}
        <motion.div
          animate={{
            y: [-4, 4, -4],
            rotate: [-1, 1, -1]
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut"
          }}
          className="mb-4 inline-flex p-4 rounded-3xl bg-white shadow-md border border-amber-100 text-sky-500"
        >
          <CurrentIcon className="w-14 h-14 text-sky-500 animate-pulse-fast" />
        </motion.div>

        {/* Word Clue Banner */}
        <div className="max-w-lg mb-6">
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            "{currentItem.clue}"
          </p>
        </div>

        {/* Fill-In-The-Blank Word Tiles */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
          {targetWord.split('').map((char, charIdx) => {
            const isMissingSlot = missingIndices.includes(charIdx);
            const isFilled = typedLetters[charIdx];
            const isNextTarget = charIdx === nextMissingIndex;

            return (
              <motion.div
                key={charIdx}
                animate={isFilled ? { scale: [1, 1.15, 1], rotate: [0, -3, 0] } : {}}
                transition={{ duration: 0.3 }}
                className={`
                  w-14 h-16 sm:w-16 sm:h-20 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-black border-2 shadow-sm transition-all
                  ${
                    isMissingSlot
                      ? isFilled
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                        : isNextTarget
                        ? 'bg-sky-50 border-sky-400 text-sky-800 ring-4 ring-sky-200 animate-pulse'
                        : 'bg-amber-50 border-amber-300 text-amber-700'
                      : 'bg-white border-slate-200 text-slate-800'
                  }
                `}
              >
                {isMissingSlot ? (
                  isFilled ? (
                    typedLetters[charIdx]
                  ) : (
                    <span className="text-slate-300 font-mono">_</span>
                  )
                ) : (
                  char
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Sentence Context Clue */}
        <div className="text-base sm:text-xl font-semibold text-slate-700 mb-6 bg-white/80 px-6 py-3 rounded-2xl border border-amber-100 shadow-sm">
          {isSuccessAnimated ? (
            <span className="text-emerald-700 font-bold">{currentItem.fullSentence}</span>
          ) : (
            <span>{currentItem.displaySentence}</span>
          )}
        </div>

        {/* Hint Disclosure */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 p-4 rounded-2xl bg-amber-100/70 border border-amber-300 text-amber-900 text-sm font-semibold max-w-md"
            >
              Tip: Press the letter <strong className="text-sky-700 font-mono text-base uppercase">"{expectedKey}"</strong> to complete the word!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success Action or Word Feedback */}
        {isSuccessAnimated ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3"
          >
            <button
              type="button"
              onClick={goToNextWord}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-md active:scale-95 transition-all text-base"
            >
              <span>Awesome! Next Word</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleResetWord}
              className="p-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-600"
              title="Replay word"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </motion.div>
        ) : (
          <div className="text-xs text-slate-500 flex items-center gap-1.5 font-sans">
            <span>Type on your physical keyboard or tap the keys below</span>
          </div>
        )}
      </motion.div>

      {/* Visual Keyboard with Highlighted Next Key & Color-Coded Finger Zones */}
      <VirtualKeyboard
        nextKey={expectedKey}
        activeKey={activeKey}
        onKeyPress={(key) => processKey(key)}
        showFingerZones={true}
        isKidsMode={true}
      />
    </div>
  );
}
