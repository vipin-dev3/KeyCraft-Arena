import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Volume2,
  HelpCircle,
  Award,
  CheckCircle2,
  ArrowRight,
  Ear,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronLeft,
  Music
} from 'lucide-react';
import soundEngine from '../../../utils/soundEngine';
import { unlockSticker, recordDailyActivity } from '../../../utils/storage';
import { MULTILINGUAL_DATA } from '../../../data/multilingualContent';

const SPELLING_LEVELS = [
  {
    id: 1,
    title: 'Level 1: 3 Letters',
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300',
    words: [
      { word: 'CAT', hint: 'A furry pet that purrs and meows', icon: '🐱', sticker: 'sticker-cat' },
      { word: 'DOG', hint: 'A loyal pet with a wagging tail that barks', icon: '🐶', sticker: 'sticker-dog' },
      { word: 'SUN', hint: 'The bright star that lights up our daytime sky', icon: '☀️', sticker: 'sticker-sun' },
      { word: 'PIG', hint: 'A pink farm animal that loves rolling in mud', icon: '🐷', sticker: 'sticker-pig' },
      { word: 'COW', hint: 'A gentle dairy farm friend that says moo', icon: '🐮', sticker: 'sticker-cow' },
      { word: 'FOX', hint: 'A clever reddish animal with a bushy tail', icon: '🦊', sticker: 'sticker-fox' },
      { word: 'HEN', hint: 'A feathered mother bird that lays eggs', icon: '🐔', sticker: 'sticker-hen' },
      { word: 'BUS', hint: 'A big yellow vehicle that drives kids to school', icon: '🚌', sticker: 'sticker-bus' },
    ]
  },
  {
    id: 2,
    title: 'Level 2: 4 Letters',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300',
    words: [
      { word: 'BIRD', hint: 'A feathered creature with wings that sings and flies', icon: '🐦', sticker: 'sticker-owl' },
      { word: 'FISH', hint: 'An aquatic animal that swims in water', icon: '🐟', sticker: 'sticker-fish' },
      { word: 'STAR', hint: 'A twinkling point of light high in the night sky', icon: '⭐', sticker: 'sticker-star' },
      { word: 'LION', hint: 'The majestic king of the jungle with a golden mane', icon: '🦁', sticker: 'sticker-lion' },
      { word: 'BEAR', hint: 'A big furry animal that loves berries and honey', icon: '🐻', sticker: 'sticker-bear' },
      { word: 'DUCK', hint: 'A water bird with webbed feet that says quack', icon: '🦆', sticker: 'sticker-duck' },
      { word: 'FROG', hint: 'An amphibious green jumper that catches flies', icon: '🐸', sticker: 'sticker-frog' },
      { word: 'MOON', hint: 'The glowing orb that lights up the dark night sky', icon: '🌙', sticker: 'sticker-moon' },
    ]
  },
  {
    id: 3,
    title: 'Level 3: 5 Letters',
    badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border-sky-300',
    words: [
      { word: 'APPLE', hint: 'A sweet crunchy fruit that can be red or green', icon: '🍎', sticker: 'sticker-apple' },
      { word: 'TIGER', hint: 'A powerful orange big cat with fierce black stripes', icon: '🐯', sticker: 'sticker-tiger' },
      { word: 'PANDA', hint: 'A gentle black and white bear that munches on bamboo', icon: '🐼', sticker: 'sticker-panda' },
      { word: 'TRAIN', hint: 'A locomotive on tracks that goes choo-choo', icon: '🚂', sticker: 'sticker-train' },
      { word: 'HORSE', hint: 'A strong noble animal with hooves that gallops fast', icon: '🐴', sticker: 'sticker-horse' },
      { word: 'ZEBRA', hint: 'A wild African animal with black and white stripes', icon: '🦓', sticker: 'sticker-zebra' },
      { word: 'SHARK', hint: 'A swift ocean predator with a pointed dorsal fin', icon: '🦈', sticker: 'sticker-shark' },
    ]
  },
  {
    id: 4,
    title: 'Level 4: 6 Letters',
    badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-300',
    words: [
      { word: 'MONKEY', hint: 'A playful tree-climber that loves bananas', icon: '🐒', sticker: 'sticker-monkey' },
      { word: 'RABBIT', hint: 'A soft hopper with long twitchy ears and whiskers', icon: '🐰', sticker: 'sticker-rabbit' },
      { word: 'TURTLE', hint: 'A slow-moving reptile with a tough protective shell', icon: '🐢', sticker: 'sticker-turtle' },
      { word: 'DRAGON', hint: 'A mythical winged creature from enchanted fairytales', icon: '🐲', sticker: 'sticker-dragon' },
      { word: 'CASTLE', hint: 'A grand stone fortress with towers and banners', icon: '🏰', sticker: 'sticker-castle' },
      { word: 'ROCKET', hint: 'A powerful space vehicle that blasts into orbit', icon: '🚀', sticker: 'sticker-rocket' },
    ]
  },
  {
    id: 5,
    title: 'Level 5: 7-8 Letters',
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300',
    words: [
      { word: 'RAINBOW', hint: 'Seven glowing colors arched across the sky', icon: '🌈', sticker: 'sticker-rainbow' },
      { word: 'DOLPHIN', hint: 'A super-smart ocean swimmer that clicks and whistles', icon: '🐬', sticker: 'sticker-dolphin' },
      { word: 'ELEPHANT', hint: 'A giant mammal with big floppy ears and a long trunk', icon: '🐘', sticker: 'sticker-elephant' },
      { word: 'BUTTERFLY', hint: 'A colorful insect that transformed from a caterpillar', icon: '🦋', sticker: 'sticker-butterfly' },
      { word: 'DINOSAUR', hint: 'An awesome prehistoric creature from ancient times', icon: '🦖', sticker: 'sticker-dinosaur' },
    ]
  }
];

export default function SpellingBeeGame({ onUnlockedSticker, selectedLanguage = 'en' }) {
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [wordIndex, setWordIndex] = useState(0);
  const [typedLetters, setTypedLetters] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showPeek, setShowPeek] = useState(false);
  const [showClue] = useState(true);
  const [shakeError, setShakeError] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [voiceGender, setVoiceGender] = useState(soundEngine.getVoiceGender());

  // Keep voiceGender synced with soundEngine updates
  useEffect(() => {
    const unsub = soundEngine.subscribe((data) => {
      if (data?.voiceGender) {
        setVoiceGender(data.voiceGender);
      }
    });
    return unsub;
  }, []);

  const handleToggleVoice = () => {
    const next = soundEngine.toggleVoiceGender();
    setVoiceGender(next);
    soundEngine.speakWord(
      next === 'female' ? 'Female voice selected' : 'Male voice selected',
      speechLocale
    );
  };

  // Current Level Data
  const currentLevelData = useMemo(
    () => SPELLING_LEVELS.find(lvl => lvl.id === selectedLevelId) || SPELLING_LEVELS[0],
    [selectedLevelId]
  );

  // Compute active words based on selected language
  const activeWordsList = useMemo(() => {
    if (selectedLanguage !== 'en' && MULTILINGUAL_DATA[selectedLanguage]?.words) {
      return MULTILINGUAL_DATA[selectedLanguage].words.map((item, idx) => ({
        word: item.word,
        hint: item.clue,
        icon: currentLevelData.words[idx % currentLevelData.words.length].icon,
        sticker: currentLevelData.words[idx % currentLevelData.words.length].sticker
      }));
    }
    return currentLevelData.words;
  }, [selectedLanguage, currentLevelData]);

  const currentItem = useMemo(
    () => activeWordsList[wordIndex % activeWordsList.length],
    [activeWordsList, wordIndex]
  );
  const targetWord = (currentItem?.word || 'CAT').toUpperCase();

  const speechLocale = selectedLanguage === 'es' ? 'es-ES' : selectedLanguage === 'fr' ? 'fr-FR' : selectedLanguage === 'de' ? 'de-DE' : 'en-US';

  // Speak word aloud
  const handleSpeak = useCallback((customPhrase) => {
    setIsSpeaking(true);
    const phrase = customPhrase || targetWord;
    soundEngine.speakWord(phrase, speechLocale, () => {
      setIsSpeaking(false);
    });
  }, [targetWord, speechLocale]);

  // Phonics Letter-by-letter pronounce
  const handleSpellOut = useCallback(() => {
    setIsSpeaking(true);
    const lettersSpelled = targetWord.split('').join('. ');
    soundEngine.speakWord(lettersSpelled, speechLocale, () => {
      setIsSpeaking(false);
    });
  }, [targetWord, speechLocale]);

  // Pronounce word automatically on first load or when word changes
  useEffect(() => {
    const timer = setTimeout(() => {
      soundEngine.speakWord(targetWord, speechLocale);
    }, 250);

    return () => clearTimeout(timer);
  }, [wordIndex, targetWord, speechLocale]);

  // Handle typing a character
  const handleInputChar = useCallback((char) => {
    if (isCompleted) return;

    const upperChar = char.toUpperCase();
    const nextExpected = targetWord[typedLetters.length];

    if (upperChar === nextExpected) {
      soundEngine.playKeyClick('normal');
      const nextTyped = [...typedLetters, upperChar];
      setTypedLetters(nextTyped);

      // Check if word is finished
      if (nextTyped.length === targetWord.length) {
        setIsCompleted(true);
        soundEngine.playSuccessFanfare();
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });

        // Record daily activity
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
          soundEngine.speakWord(`Great job! You spelled ${targetWord}!`, speechLocale);
        }, 400);
      }
    } else {
      // Wrong character
      soundEngine.playErrorThud();
      setShakeError(true);
      setTimeout(() => setShakeError(false), 400);
    }
  }, [typedLetters, targetWord, isCompleted, currentItem, onUnlockedSticker, speechLocale]);

  // Handle backspace
  const handleBackspace = useCallback(() => {
    if (typedLetters.length > 0 && !isCompleted) {
      soundEngine.playKeyClick('backspace');
      setTypedLetters(prev => prev.slice(0, prev.length - 1));
    }
  }, [typedLetters, isCompleted]);

  // Next word
  const handleNextWord = useCallback(() => {
    soundEngine.playKeyClick('enter');
    setTypedLetters([]);
    setShowPeek(false);
    setIsCompleted(false);
    setShakeError(false);
    setWordIndex((prev) => (prev + 1) % activeWordsList.length);
  }, [activeWordsList.length]);

  // Previous word
  const handlePrevWord = useCallback(() => {
    soundEngine.playKeyClick('enter');
    setTypedLetters([]);
    setShowPeek(false);
    setIsCompleted(false);
    setShakeError(false);
    setWordIndex((prev) => (prev - 1 + activeWordsList.length) % activeWordsList.length);
  }, [activeWordsList.length]);

  // Reset current word
  const handleResetCurrent = () => {
    soundEngine.playKeyClick('backspace');
    setTypedLetters([]);
    setIsCompleted(false);
  };

  // Keyboard listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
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
  }, [handleInputChar, handleBackspace, isCompleted, handleSpeak, handleNextWord]);

  const ALPHABET_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  return (
    <div className="w-full flex flex-col items-center gap-4 max-w-3xl mx-auto font-kids px-2 select-none">
      {/* Level Selection Pill Bar */}
      <div className="w-full flex items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900 flex-wrap">
        {SPELLING_LEVELS.map((lvl) => {
          const isSelected = selectedLevelId === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                setSelectedLevelId(lvl.id);
                setTypedLetters([]);
                setShowPeek(false);
                setIsCompleted(false);
                setShakeError(false);
                setWordIndex(0);
                soundEngine.playKeyClick('enter');
              }}
              className={`px-3 min-h-[40px] sm:min-h-[32px] rounded-xl text-xs font-black transition-all active:scale-95 ${
                isSelected
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/60'
              }`}
            >
              <span>{lvl.title}</span>
            </button>
          );
        })}
      </div>

      {/* Top Banner Navigation */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900 rounded-3xl shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
            <Ear className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-purple-950 dark:text-purple-200">
              Listen & Type • Spelling Bee
            </h3>
            <p className="text-[11px] text-purple-700 dark:text-purple-400">
              Listen to the voice, then spell out the word!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Word Switcher */}
          <div className="flex items-center bg-white dark:bg-purple-900/40 rounded-2xl border border-purple-200 dark:border-purple-800 p-0.5">
            <button
              type="button"
              onClick={handlePrevWord}
              className="min-w-[40px] min-h-[40px] sm:min-w-[30px] sm:min-h-[30px] flex items-center justify-center rounded-xl hover:bg-purple-100 dark:hover:bg-purple-800 text-purple-700 dark:text-purple-300 transition-colors"
              title="Previous word"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-mono font-extrabold text-xs text-purple-900 dark:text-purple-200">
              {wordIndex + 1} / {activeWordsList.length}
            </span>
            <button
              type="button"
              onClick={handleNextWord}
              className="min-w-[40px] min-h-[40px] sm:min-w-[30px] sm:min-h-[30px] flex items-center justify-center rounded-xl hover:bg-purple-100 dark:hover:bg-purple-800 text-purple-700 dark:text-purple-300 transition-colors"
              title="Next word"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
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
        className="w-full p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-purple-200 dark:border-purple-900 shadow-xl flex flex-col items-center gap-5 relative overflow-hidden"
      >
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-purple-200/40 dark:bg-purple-800/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-amber-200/40 dark:bg-amber-800/10 rounded-full blur-2xl pointer-events-none" />

        {/* Big Illustration Avatar */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-purple-100 dark:bg-purple-900/40 border-2 border-purple-300 dark:border-purple-800 flex items-center justify-center text-5xl sm:text-6xl shadow-inner select-none transition-transform hover:scale-105">
            {currentItem?.icon || '🐱'}
          </div>

          {/* Sound Controls Row */}
          <div className="flex items-center gap-2 mt-2">
            <button
              type="button"
              onClick={() => handleSpeak()}
              className={`px-5 py-2.5 rounded-2xl font-black text-sm flex items-center gap-2 shadow-md transition-all active:scale-95 ${
                isSpeaking
                  ? 'bg-purple-600 text-white ring-4 ring-purple-300 dark:ring-purple-900 animate-pulse'
                  : 'bg-purple-600 hover:bg-purple-700 text-white'
              }`}
            >
              <Volume2 className="w-5 h-5" />
              <span>{isSpeaking ? 'Listening...' : 'Hear Word'}</span>
            </button>

            <button
              type="button"
              onClick={handleSpellOut}
              className="px-3.5 py-2.5 rounded-2xl bg-purple-100 dark:bg-purple-900/50 hover:bg-purple-200 dark:hover:bg-purple-800 text-purple-800 dark:text-purple-200 font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95"
              title="Spell out letter-by-letter"
            >
              <Music className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>Spell Aloud</span>
            </button>

            {/* Voice Switcher Toggle */}
            <button
              type="button"
              onClick={handleToggleVoice}
              className={`px-3.5 py-2.5 rounded-2xl border font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95 shadow-xs ${
                voiceGender === 'female'
                  ? 'bg-pink-50 dark:bg-pink-950/40 border-pink-300 dark:border-pink-800 text-pink-700 dark:text-pink-300 hover:bg-pink-100'
                  : 'bg-blue-50 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-100'
              }`}
              title="Toggle between Female and Male voice"
            >
              <span>{voiceGender === 'female' ? '👩 Female Voice' : '👨 Male Voice'}</span>
            </button>
          </div>
        </div>

        {/* Clue and Word Peek Row */}
        <div className="w-full max-w-md flex flex-col items-center gap-1.5">
          {showClue && currentItem?.hint && (
            <div className="px-4 py-2 rounded-2xl bg-purple-50/80 dark:bg-purple-950/30 border border-purple-200/80 dark:border-purple-900/60 text-purple-900 dark:text-purple-200 text-xs font-bold text-center flex items-center justify-center gap-2">
              <HelpCircle className="w-3.5 h-3.5 flex-shrink-0 text-purple-600" />
              <span>{currentItem.hint}</span>
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPeek(!showPeek)}
              className="px-3 min-h-[40px] sm:min-h-[30px] rounded-xl bg-purple-50 dark:bg-purple-950/40 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-300 flex items-center gap-1.5 transition-colors"
            >
              {showPeek ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showPeek ? 'Hide Word' : 'Peek Word'}</span>
            </button>

            {showPeek && (
              <span className="font-mono font-black text-sm text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/60 px-2 py-0.5 rounded-lg">
                {targetWord}
              </span>
            )}
          </div>
        </div>

        {/* Letter Slots */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 my-1">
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
                    ? 'bg-purple-600 text-white shadow-md border-b-4 border-purple-800'
                    : isCurrent
                    ? 'bg-purple-50 dark:bg-purple-950/50 border-2 border-dashed border-purple-500 text-purple-500 animate-pulse'
                    : 'bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-400'
                }`}
              >
                {isTyped ? typedLetters[idx] : showPeek ? letter : isCurrent ? '?' : '_'}
              </motion.div>
            );
          })}
        </div>

        {/* Victory Banner */}
        {isCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col sm:flex-row items-center gap-3 pt-1"
          >
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Hooray! You spelled {targetWord}!</span>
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

      {/* On-screen Kid Alphabet Keypad for Touch & Mouse */}
      <div className="w-full p-4 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col items-center gap-2 shadow-sm select-none">
        <div className="w-full flex items-center justify-between px-2 mb-0.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Interactive Alphabet Keypad
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetCurrent}
              disabled={typedLetters.length === 0}
              className="px-3 min-h-[40px] sm:min-h-[30px] rounded-xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 disabled:opacity-40 transition-all active:scale-95"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              disabled={typedLetters.length === 0 || isCompleted}
              className="px-3 min-h-[40px] sm:min-h-[30px] rounded-xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 disabled:opacity-40 transition-all active:scale-95"
            >
              Backspace
            </button>
          </div>
        </div>

        {ALPHABET_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex justify-center gap-1.5 sm:gap-2 w-full">
            {row.map((letter) => {
              const nextExpected = targetWord[typedLetters.length];
              const isHintLetter = letter === nextExpected && showPeek;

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
