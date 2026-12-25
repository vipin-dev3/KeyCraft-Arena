import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Volume2,
  RotateCcw,
  CheckCircle2,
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
  Palette,
  Layers,
  Heart,
  Train,
  Car,
  Music,
  Flower2,
  Leaf,
  CloudSun,
  ChevronDown,
  Speaker,
  Eye,
  EyeOff,
  Calculator,
  Hash,
  Type,
  Grid,
  LogOut
} from 'lucide-react';
import VirtualKeyboard from '../keyboard/VirtualKeyboard';
import { FINGER_ZONES } from '../keyboard/layouts';
import StickerAlbumModal from '../kids/StickerAlbumModal';
import AlphabetGame from '../kids/games/AlphabetGame';
import CountingGame from '../kids/games/CountingGame';
import MultiplicationGame from '../kids/games/MultiplicationGame';
import PictureMathGame from '../kids/games/PictureMathGame';
import SpellingBeeGame from '../kids/games/SpellingBeeGame';
import soundEngine from '../../utils/soundEngine';
import { userAuth } from '../../utils/userAuth';
import { kidsContent, kidsLevels, kidsStickersCatalog } from '../../data/typingContent';
import {
  recordSessionResult,
  unlockSticker,
  getUnlockedStickers,
  getKidsHintsEnabled,
  saveKidsHintsEnabled
} from '../../utils/storage';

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
  Heart,
  Train,
  Car,
  Music,
  Flower2,
  Leaf,
  CloudSun,
};

export default function KidsMode({
  customContent = null,
  onOpenBadges = () => {},
  selectedLanguage = 'en',
  onNavigateHome = () => {},
  onOpenStats = null,
  activeUser = null,
}) {
  const currentActiveUser = activeUser || userAuth.getActiveUser();
  // Kids Active Learning Activity: 'words' | 'alphabets' | 'counting' | 'multiplication' | 'math'
  const [kidsActivity, setKidsActivity] = useState('words');

  const speechLocale = selectedLanguage === 'es' ? 'es-ES' : selectedLanguage === 'fr' ? 'fr-FR' : selectedLanguage === 'de' ? 'de-DE' : 'en-US';

  // Current active difficulty level (1 to 4)
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [isLevelSelectorOpen, setIsLevelSelectorOpen] = useState(false);

  // Sticker Album Modal state
  const [isStickerAlbumOpen, setIsStickerAlbumOpen] = useState(false);
  const [newlyUnlockedSticker, setNewlyUnlockedSticker] = useState(null);
  const [unlockedStickersCount, setUnlockedStickersCount] = useState(getUnlockedStickers().length);

  // Learning Hints / Suggestions: Enable / Disable Mode
  const [hintsEnabled, setHintsEnabled] = useState(getKidsHintsEnabled());
  const [peekHint, setPeekHint] = useState(false); // Temporary 3.5s peek if hints are disabled
  const [voiceGender, setVoiceGender] = useState(soundEngine.getVoiceGender());
  const [currentWordMistakes, setCurrentWordMistakes] = useState(0);

  // Sync voiceGender from soundEngine
  useEffect(() => {
    const unsub = soundEngine.subscribe((data) => {
      if (data?.voiceGender) {
        setVoiceGender(data.voiceGender);
      }
    });
    return unsub;
  }, []);

  // Filter content by selected level
  const levelFilteredContent = useMemo(() => {
    if (customContent && customContent.length > 0) {
      return customContent;
    }
    const filtered = kidsContent.filter(item => item.level === selectedLevelId);
    return filtered.length > 0 ? filtered : kidsContent;
  }, [customContent, selectedLevelId]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [typedLetters, setTypedLetters] = useState({});
  const [activeKey, setActiveKey] = useState('');
  const [, setCompletedWordsCount] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [balloonAltitude, setBalloonAltitude] = useState(1);
  const [steppingStoneIndex, setSteppingStoneIndex] = useState(0);
  const [isSuccessAnimated, setIsSuccessAnimated] = useState(false);
  const [levelCleared, setLevelCleared] = useState(false);

  // Toggle hints enable/disable mode
  const handleToggleHints = () => {
    const nextVal = !hintsEnabled;
    setHintsEnabled(nextVal);
    saveKidsHintsEnabled(nextVal);
    soundEngine.playKeyClick('enter');
  };

  // Temporary peek helper when hints are disabled
  const handleTriggerPeek = () => {
    setPeekHint(true);
    soundEngine.playKeyClick('normal');
    setTimeout(() => {
      setPeekHint(false);
    }, 3500);
  };

  // Active hint visibility: either permanently enabled OR temporarily peeking
  const isHintVisible = hintsEnabled || peekHint;

  // Reset puzzle state when switching difficulty level
  const selectLevel = useCallback((nextLevelId) => {
    setSelectedLevelId(nextLevelId);
    setCurrentIndex(0);
    setTypedLetters({});
    setIsSuccessAnimated(false);
    setLevelCleared(false);
    setPeekHint(false);
  }, []);

  const currentItem = levelFilteredContent[currentIndex] || levelFilteredContent[0];
  const targetWord = currentItem ? currentItem.word.toUpperCase() : "CAT";
  const missingIndices = useMemo(() => currentItem?.missingIndices || [0], [currentItem]);

  // Identify next missing letter index
  const nextMissingIndex = useMemo(() => {
    for (const idx of missingIndices) {
      if (!typedLetters[idx]) {
        return idx;
      }
    }
    return -1;
  }, [missingIndices, typedLetters]);

  const expectedKey = nextMissingIndex !== -1 ? targetWord[nextMissingIndex] : '';
  const CurrentIcon = ICON_COMPONENTS[currentItem?.iconName] || Star;
  const currentLevelInfo = kidsLevels.find(l => l.id === selectedLevelId) || kidsLevels[0];

  // Determine finger information for the expected key
  const activeFingerZone = useMemo(() => {
    if (!expectedKey) return null;
    const lowerKey = expectedKey.toLowerCase();
    
    if (['1','q','a','z'].includes(lowerKey)) return FINGER_ZONES.LEFT_PINKY;
    if (['2','w','s','x'].includes(lowerKey)) return FINGER_ZONES.LEFT_RING;
    if (['3','e','d','c'].includes(lowerKey)) return FINGER_ZONES.LEFT_MIDDLE;
    if (['4','5','r','t','f','g','v','b'].includes(lowerKey)) return FINGER_ZONES.LEFT_INDEX;
    if (['6','7','y','u','h','j','n','m'].includes(lowerKey)) return FINGER_ZONES.RIGHT_INDEX;
    if (['8','i','k',','].includes(lowerKey)) return FINGER_ZONES.RIGHT_MIDDLE;
    if (['9','o','l','.'].includes(lowerKey)) return FINGER_ZONES.RIGHT_RING;
    if (['0','p','-','=','[',']',';',"'",'/', 'enter', 'backspace'].includes(lowerKey)) return FINGER_ZONES.RIGHT_PINKY;
    return FINGER_ZONES.THUMBS;
  }, [expectedKey]);

  // Pronounce word using Web Speech API
  const handleSpeakWord = useCallback(() => {
    if (isSpeaking || !currentItem) return;
    setIsSpeaking(true);
    soundEngine.speakWord(currentItem.word, speechLocale, () => {
      setIsSpeaking(false);
    });
  }, [currentItem, isSpeaking, speechLocale]);

  // Pronounce single target letter
  const handleSpeakLetter = useCallback((e) => {
    e?.stopPropagation();
    if (!expectedKey) return;
    soundEngine.speakWord(`Letter ${expectedKey}`);
  }, [expectedKey]);

  // Navigate to next puzzle
  const goToNextWord = useCallback(() => {
    setTypedLetters({});
    setIsSuccessAnimated(false);
    setNewlyUnlockedSticker(null);
    setPeekHint(false);
    setCurrentWordMistakes(0);

    const nextIdx = currentIndex + 1;
    if (nextIdx >= levelFilteredContent.length) {
      setLevelCleared(true);
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899'],
      });
    } else {
      setCurrentIndex(nextIdx);
    }
  }, [currentIndex, levelFilteredContent.length]);

  // Process key input
  const processKey = useCallback((pressedChar) => {
    if (!pressedChar || !currentItem) return;

    // Handle Backspace / Delete from on-screen or physical keyboard
    if (
      pressedChar === 'Backspace' ||
      pressedChar === 'Delete' ||
      pressedChar === 'Bksp' ||
      pressedChar === '⌫'
    ) {
      soundEngine.playKeyClick('backspace');
      const filledIndices = missingIndices.filter(idx => typedLetters[idx]);
      if (filledIndices.length > 0) {
        const lastIdx = filledIndices[filledIndices.length - 1];
        const updated = { ...typedLetters };
        delete updated[lastIdx];
        setTypedLetters(updated);
        setIsSuccessAnimated(false);
        setNewlyUnlockedSticker(null);
      }
      return;
    }

    const char = pressedChar.toUpperCase();
    setActiveKey(char);
    setTimeout(() => setActiveKey(''), 180);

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

      const stillMissing = missingIndices.some(idx => !updatedTyped[idx]);

      if (!stillMissing) {
        // Complete word celebration!
        setIsSuccessAnimated(true);
        soundEngine.playSuccessFanfare();
        soundEngine.speakWord(currentItem.word);

        setBalloonAltitude(prev => Math.min(20, prev + 1));
        setSteppingStoneIndex(prev => (prev + 1) % 6);
        setCompletedWordsCount(prev => prev + 1);

        // Check for sticker reward
        if (currentItem.stickerReward) {
          const { newlyUnlocked } = unlockSticker(currentItem.stickerReward);
          if (newlyUnlocked) {
            const stickerData = kidsStickersCatalog.find(s => s.id === currentItem.stickerReward);
            setNewlyUnlockedSticker(stickerData || null);
            setUnlockedStickersCount(getUnlockedStickers().length);
          }
        }

        const lettersCount = Math.max(1, targetWord.length);
        const totalAttempts = lettersCount + currentWordMistakes;
        const wordAccuracy = Math.round((lettersCount / Math.max(1, totalAttempts)) * 100);

        recordSessionResult({
          mode: 'kids',
          wordsCount: 1,
          accuracy: wordAccuracy,
          userId: currentActiveUser?.id,
        });

        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#38BDF8', '#FB7185', '#FBBF24', '#34D399'],
        });
      }
    } else {
      setCurrentWordMistakes(prev => prev + 1);
      soundEngine.playErrorThud();
    }
  }, [nextMissingIndex, targetWord, typedLetters, missingIndices, currentItem, goToNextWord, currentActiveUser, currentWordMistakes]);

  // Physical keyboard listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (kidsActivity !== 'words') return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'Tab') return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        soundEngine.playKeyClick('backspace');
        const filledIndices = missingIndices.filter(idx => typedLetters[idx]);
        if (filledIndices.length > 0) {
          const lastIdx = filledIndices[filledIndices.length - 1];
          const updated = { ...typedLetters };
          delete updated[lastIdx];
          setTypedLetters(updated);
          setIsSuccessAnimated(false);
          setNewlyUnlockedSticker(null);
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
  }, [kidsActivity, processKey, nextMissingIndex, missingIndices, typedLetters, goToNextWord]);

  return (
    <div className="w-full flex flex-col items-center gap-5 max-w-4xl mx-auto font-kids px-2 sm:px-0">
      {/* 5-Activity Navigation Bar for Kids */}
      <div className="w-full p-1.5 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-3xl border border-amber-200/90 dark:border-amber-900/60 shadow-sm flex items-center gap-1.5 overflow-x-auto scroll-touch scrollbar-none select-none">
        {[
          { id: 'words', label: 'Word Builder', sub: 'Stories & Levels', icon: Layers, color: 'text-amber-600' },
          { id: 'alphabets', label: 'Alphabets A-Z', sub: 'A for Apple', icon: Type, color: 'text-rose-600' },
          { id: 'spelling', label: 'Listen & Type', sub: 'Spelling Bee', icon: Volume2, color: 'text-purple-600' },
          { id: 'counting', label: 'Count Items', sub: 'How Many?', icon: Hash, color: 'text-blue-600' },
          { id: 'multiplication', label: 'Times Tables', sub: '3 × 4 = ?', icon: Grid, color: 'text-indigo-600' },
          { id: 'math', label: 'Picture Math', sub: 'Add & Subtract', icon: Calculator, color: 'text-emerald-600' },
        ].map((act) => {
          const Icon = act.icon;
          const isActive = kidsActivity === act.id;

          return (
            <button
              key={act.id}
              type="button"
              onClick={() => {
                soundEngine.playKeyClick('enter');
                setKidsActivity(act.id);
              }}
              className={`shrink-0 py-2 px-3 min-h-[46px] rounded-2xl transition-all flex items-center gap-2 text-left active:scale-95 ${
                isActive
                  ? 'bg-amber-400 text-slate-950 shadow-sm font-black scale-[1.02]'
                  : 'hover:bg-amber-100/50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isActive ? 'bg-white text-slate-900 shadow-xs' : 'bg-slate-100 dark:bg-slate-800 ' + act.color
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-black truncate leading-tight">{act.label}</div>
                <div className="text-[10px] opacity-75 font-bold truncate leading-tight">{act.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Render Active Mini-Game */}
      {kidsActivity === 'alphabets' && <AlphabetGame />}
      {kidsActivity === 'spelling' && (
        <SpellingBeeGame
          selectedLanguage={selectedLanguage}
          onUnlockedSticker={(stk) => {
            setNewlyUnlockedSticker(stk);
            setUnlockedStickersCount(getUnlockedStickers().length);
          }}
        />
      )}
      {kidsActivity === 'counting' && <CountingGame />}
      {kidsActivity === 'multiplication' && <MultiplicationGame />}
      {kidsActivity === 'math' && <PictureMathGame />}

      {/* Primary Word Builder & Island Levels Mode */}
      {kidsActivity === 'words' && (
        <>
          {/* Top Banner: Level Switcher, Sticker Book, Listen, and Learning Hints Mode Switch */}
          <div className="w-full flex flex-wrap items-center justify-between gap-3 px-3.5 sm:px-5 py-3.5 bg-amber-50/90 border border-amber-200/90 rounded-3xl shadow-sm text-slate-800">
        {/* Level Switcher */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsLevelSelectorOpen(!isLevelSelectorOpen)}
            className="flex items-center gap-2.5 px-3 min-h-[44px] py-1.5 rounded-2xl bg-white hover:bg-amber-100/60 border border-amber-200 shadow-sm transition-all text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-300 flex items-center justify-center text-amber-700">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
                {currentLevelInfo.title}
              </div>
              <div className="text-xs font-bold text-slate-700 flex items-center gap-1">
                <span>{currentLevelInfo.subtitle}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          </button>

          {/* Level Dropdown Menu */}
          <AnimatePresence>
            {isLevelSelectorOpen && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute top-full left-0 mt-2 w-72 max-w-[calc(100vw-2rem)] bg-white rounded-3xl border-2 border-amber-200 shadow-xl p-2 z-30 space-y-1"
              >
                {kidsLevels.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      selectLevel(lvl.id);
                      setIsLevelSelectorOpen(false);
                      soundEngine.playKeyClick('enter');
                    }}
                    className={`w-full p-2.5 rounded-2xl text-left transition-all flex items-center justify-between ${
                      selectedLevelId === lvl.id
                        ? 'bg-amber-100/80 border border-amber-300 text-amber-900 font-bold'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{lvl.title}</div>
                      <div className="text-[11px] text-slate-500">{lvl.subtitle}</div>
                    </div>
                    {selectedLevelId === lvl.id && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Sticker Album */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playKeyClick('normal');
              setIsStickerAlbumOpen(true);
            }}
            className="inline-flex items-center gap-2 px-3 min-h-[42px] sm:min-h-[36px] rounded-2xl text-xs font-extrabold bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 text-slate-900 border border-amber-400 shadow-sm hover:shadow transition-all active:scale-95"
            title="Open Kids Sticker Album & Canvas"
          >
            <Palette className="w-4 h-4 text-slate-900" />
            <span>Stickers</span>
            <span className="px-1.5 py-0.2 rounded-full bg-white/80 text-[10px] font-black text-amber-900">
              {unlockedStickersCount}
            </span>
          </button>

          {/* Kids Star Dashboard */}
          {onOpenStats && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick('normal');
                onOpenStats();
              }}
              className="inline-flex items-center gap-1.5 px-3 min-h-[42px] sm:min-h-[36px] rounded-2xl text-xs font-extrabold bg-white hover:bg-amber-100/70 text-amber-900 border border-amber-300 shadow-sm transition-all active:scale-95"
              title="Open Kids Discovery Stars & Sticker Dashboard"
            >
              <Star className="w-4 h-4 text-amber-500" />
              <span>Dashboard</span>
            </button>
          )}

          {/* Audio Pronunciation */}
          <button
            type="button"
            onClick={handleSpeakWord}
            disabled={isSpeaking}
            className={`inline-flex items-center justify-center gap-1.5 px-3 min-w-[42px] min-h-[42px] sm:min-h-[36px] rounded-2xl text-xs font-bold border transition-all active:scale-95 shadow-sm ${
              isSpeaking
                ? 'bg-sky-100 text-sky-700 border-sky-300 animate-pulse'
                : 'bg-white text-slate-700 hover:bg-sky-50 border-slate-200'
            }`}
            title="Pronounce word out loud"
          >
            <Volume2 className="w-4 h-4 text-sky-500" />
            <span className="hidden sm:inline">Listen</span>
          </button>

          {/* Quick Spoken Voice Persona Switch */}
          <button
            type="button"
            onClick={() => {
              const next = soundEngine.toggleVoiceGender();
              setVoiceGender(next);
              soundEngine.speakWord(
                next === 'female' ? 'Female voice active' : 'Male voice active',
                speechLocale
              );
            }}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[42px] sm:min-h-[36px] rounded-2xl text-xs font-bold border transition-all active:scale-95 shadow-sm ${
              voiceGender === 'female'
                ? 'bg-pink-50 text-pink-700 hover:bg-pink-100 border-pink-200'
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200'
            }`}
            title="Toggle between Female and Male voice"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{voiceGender === 'female' ? 'Female Voice' : 'Male Voice'}</span>
          </button>

          {/* Prominent Learning Hints Enable / Disable Toggle Switch */}
          <div
            onClick={handleToggleHints}
            className={`cursor-pointer select-none flex items-center gap-2 px-3 py-1.5 rounded-2xl border transition-all shadow-sm active:scale-95 ${
              hintsEnabled
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-slate-200 text-slate-600'
            }`}
            title={hintsEnabled ? 'Hints are ON: Click to disable hints' : 'Hints are OFF: Click to enable hints'}
          >
            {hintsEnabled ? (
              <Eye className="w-4 h-4 text-emerald-600" />
            ) : (
              <EyeOff className="w-4 h-4 text-slate-400" />
            )}

            <div className="flex flex-col text-left">
              <span className="text-[9px] uppercase font-extrabold tracking-wider text-slate-400 leading-none">
                Hints
              </span>
              <span className={`text-xs font-black leading-tight ${hintsEnabled ? 'text-emerald-700' : 'text-slate-500'}`}>
                {hintsEnabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>

            {/* Sliding Pill Toggle Switch */}
            <div className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
              hintsEnabled ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
            }`}>
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="w-4 h-4 rounded-full bg-white shadow-sm"
              />
            </div>
          </div>

          {/* Trophies */}
          <button
            type="button"
            onClick={onOpenBadges}
            className="min-w-[42px] min-h-[42px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-amber-600 transition-all active:scale-95"
            title="Trophy Cabinet"
          >
            <Trophy className="w-4 h-4" />
          </button>

          {/* Exit to Home */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 px-3 min-h-[42px] sm:min-h-[36px] rounded-2xl text-xs font-black bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 shadow-sm transition-all active:scale-95"
            title="Exit Kids Section and return to main Home"
          >
            <LogOut className="w-4 h-4 text-rose-500" />
            <span>Exit</span>
          </button>
        </div>
      </div>

      {/* Stepping Stones Adventure Progress */}
      <div className="w-full bg-white/90 border border-amber-100 rounded-3xl p-5 shadow-sm overflow-hidden relative">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-3 px-2">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>Island Trail: Puzzle {currentIndex + 1} of {levelFilteredContent.length}</span>
          </span>
          <span className="text-sky-600 font-bold">Altitude: {balloonAltitude * 100}m</span>
        </div>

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

          <div className="absolute top-[34px] left-8 right-8 h-1 bg-amber-200/80 -z-0 rounded-full" />
        </div>
      </div>

      {/* Level Cleared Screen */}
      {levelCleared ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full bg-gradient-to-b from-amber-100 via-white to-sky-100 border-2 border-amber-300 rounded-3xl p-8 sm:p-12 shadow-lg flex flex-col items-center text-center"
        >
          <div className="w-20 h-20 rounded-3xl bg-amber-400 text-slate-900 flex items-center justify-center shadow-lg mb-4 ring-8 ring-amber-100">
            <Crown className="w-10 h-10 animate-bounce" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
            {currentLevelInfo.title} Conquered!
          </h3>
          <p className="text-slate-600 max-w-md text-sm sm:text-base mb-6">
            Fantastic typing! You solved all words in this island and earned new stickers for your collection!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {selectedLevelId < kidsLevels.length ? (
              <button
                type="button"
                onClick={() => {
                  selectLevel(selectedLevelId + 1);
                  soundEngine.playSuccessFanfare();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold bg-blue-600 hover:bg-blue-700 text-white shadow-md active:scale-95 transition-all text-base"
              >
                <span>Advance to Level {selectedLevelId + 1}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  selectLevel(1);
                  soundEngine.playSuccessFanfare();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold bg-emerald-500 hover:bg-emerald-600 text-white shadow-md active:scale-95 transition-all text-base"
              >
                <span>Play From Level 1</span>
                <RotateCcw className="w-5 h-5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsStickerAlbumOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold bg-amber-400 hover:bg-amber-500 text-slate-900 shadow-sm active:scale-95 transition-all text-base"
            >
              <Palette className="w-5 h-5" />
              <span>View Sticker Album</span>
            </button>
          </div>
        </motion.div>
      ) : (
        /* Main Storybook Puzzle Canvas */
        <motion.div
          layout
          className="w-full bg-gradient-to-b from-amber-50/80 via-white to-sky-50/50 border-2 border-amber-200/70 rounded-3xl p-6 sm:p-10 shadow-md flex flex-col items-center text-center relative overflow-hidden"
        >
          {/* Animated Mascot / Icon */}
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
            <CurrentIcon className="w-14 h-14 text-sky-500" />
          </motion.div>

          {/* Word Clue */}
          <div className="max-w-lg mb-6">
            <p className="text-base sm:text-lg text-slate-600 font-medium">
              "{currentItem?.clue}"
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
                    w-12 h-14 sm:w-16 sm:h-20 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-black border-2 shadow-sm transition-all relative
                    ${
                      isMissingSlot
                        ? isFilled
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                          : isNextTarget
                          ? isHintVisible
                            ? `${activeFingerZone?.color || 'bg-sky-50 border-sky-400 text-sky-800'} ring-4 ring-offset-2 ring-current animate-pulse`
                            : 'bg-amber-50 border-amber-300 text-amber-700 ring-2 ring-amber-200'
                          : 'bg-amber-50 border-amber-300 text-amber-700'
                        : 'bg-white border-slate-200 text-slate-800'
                    }
                  `}
                >
                  {isMissingSlot ? (
                    isFilled ? (
                      typedLetters[charIdx]
                    ) : isHintVisible ? (
                      /* Ghost letter suggestion when hints are active */
                      <span className="opacity-30 font-mono font-bold animate-pulse text-current">
                        {char}
                      </span>
                    ) : (
                      /* Clean blank when hints are disabled */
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
          <div className="text-base sm:text-xl font-semibold text-slate-700 mb-5 bg-white/80 px-6 py-3 rounded-2xl border border-amber-100 shadow-sm">
            {isSuccessAnimated ? (
              <span className="text-emerald-700 font-bold">{currentItem?.fullSentence}</span>
            ) : (
              <span>{currentItem?.displaySentence}</span>
            )}
          </div>

          {/* Interactive Suggestion / Tip Box (Only when Hints are Enabled or Peeking) */}
          <AnimatePresence>
            {isHintVisible && nextMissingIndex !== -1 && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                className={`mb-6 p-4 rounded-3xl border-2 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 max-w-lg w-full transition-all ${
                  activeFingerZone
                    ? `${activeFingerZone.color} border-current/30`
                    : 'bg-amber-100/80 border-amber-300 text-amber-900'
                }`}
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-2xl bg-white/90 shadow-sm flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-black font-mono uppercase text-slate-900">
                      {expectedKey}
                    </span>
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-80 flex items-center gap-1.5">
                      <span>Suggestion & Helper</span>
                      {peekHint && (
                        <span className="px-1.5 py-0.2 rounded-full bg-black/10 text-[9px] font-bold">
                          Peeking
                        </span>
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900">
                      Press <strong className="uppercase underline decoration-2">{expectedKey}</strong> with your <span className="font-extrabold">{activeFingerZone?.name || 'finger'}</span>
                    </div>
                  </div>
                </div>

                {/* Speak Letter Button */}
                <button
                  type="button"
                  onClick={handleSpeakLetter}
                  className="px-3 min-h-[40px] sm:min-h-[32px] rounded-xl bg-white/90 hover:bg-white text-slate-800 font-extrabold text-xs shadow-sm flex items-center gap-1.5 active:scale-95 transition-all flex-shrink-0"
                  title="Hear how this letter sounds"
                >
                  <Speaker className="w-3.5 h-3.5 text-blue-500" />
                  <span>Hear "{expectedKey}"</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Peek Hint Banner when Hints are Disabled */}
          {!hintsEnabled && !peekHint && nextMissingIndex !== -1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-5 flex items-center gap-2 text-xs text-slate-500"
            >
              <span>Hints are disabled (Challenge Mode).</span>
              <button
                type="button"
                onClick={handleTriggerPeek}
                className="inline-flex items-center gap-1 px-3 min-h-[40px] sm:min-h-[30px] rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold active:scale-95 transition-all"
              >
                <Eye className="w-3.5 h-3.5 text-amber-700" />
                <span>Peek Hint (3s)</span>
              </button>
            </motion.div>
          )}

          {/* Newly Unlocked Sticker Reward Alert */}
          <AnimatePresence>
            {newlyUnlockedSticker && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mb-6 p-4 rounded-3xl bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-200 border-2 border-amber-400 flex items-center gap-3 shadow-md max-w-md w-full"
              >
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                  <Palette className="w-6 h-6 text-amber-600 animate-bounce" />
                </div>
                <div className="text-left flex-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 block">
                    Sticker Unlocked!
                  </span>
                  <strong className="text-sm font-black text-slate-900 block">
                    {newlyUnlockedSticker.name} ({newlyUnlockedSticker.category})
                  </strong>
                  <span className="text-xs text-slate-700">"{newlyUnlockedSticker.quote}"</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsStickerAlbumOpen(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 font-black text-xs text-white shadow-sm"
                >
                  View
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success or Callout Footer */}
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
                onClick={() => {
                  setTypedLetters({});
                  setIsSuccessAnimated(false);
                  setNewlyUnlockedSticker(null);
                  setPeekHint(false);
                }}
                className="p-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-600"
                title="Replay word"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </motion.div>
          ) : (
            <div className="text-xs text-slate-500 flex items-center gap-1.5 font-sans">
              <span>Tap the big keys below or type on your keyboard</span>
            </div>
          )}
        </motion.div>
      )}

      {/* Visual Keyboard: Next-key and finger hints respect the enabled/disabled state */}
      {!levelCleared && (
        <VirtualKeyboard
          nextKey={isHintVisible ? expectedKey : (nextMissingIndex === -1 ? 'Enter' : '')}
          activeKey={activeKey}
          onKeyPress={(key) => processKey(key)}
          showFingerZones={isHintVisible}
          isKidsMode={true}
        />
      )}
        </>
      )}

      {/* Collectible Sticker Album & Canvas Modal */}
      <StickerAlbumModal
        isOpen={isStickerAlbumOpen}
        onClose={() => {
          setIsStickerAlbumOpen(false);
          setUnlockedStickersCount(getUnlockedStickers().length);
        }}
        newlyUnlockedSticker={newlyUnlockedSticker}
      />
    </div>
  );
}
