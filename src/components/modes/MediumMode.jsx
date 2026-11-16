import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Timer,
  Zap,
  Target,
  Gauge,
  RotateCcw,
  Flame,
  Volume2,
  VolumeX,
  Keyboard,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  ShieldAlert,
  BarChart2,
  Award,
  FileSpreadsheet,
  Activity,
  Layers,
  Sparkles,
  Music,
  BookOpen,
  Hash,
  Quote,
  Shuffle,
  ChevronRight
} from 'lucide-react';
import VirtualKeyboard from '../keyboard/VirtualKeyboard';
import TelemetryDashboard from '../telemetry/TelemetryDashboard';
import GhostRacerTrack, { RACER_AVATARS, GHOST_AVATARS } from '../race/GhostRacerTrack';
import CertificateModal from '../modals/CertificateModal';
import WeakKeyDrillModal from '../telemetry/WeakKeyDrillModal';
import soundEngine from '../../utils/soundEngine';
import {
  intermediateSentences,
  intermediateParagraphs,
  TOP_200_WORDS,
  INTERMEDIATE_QUOTES,
  PUNCTUATION_DRILLS,
  generateWeakKeyPracticeText
} from '../../data/typingContent';
import { recordSessionResult, getStoredStats } from '../../utils/storage';
import { userAuth } from '../../utils/userAuth';

export const CONTENT_CATEGORIES = [
  { id: 'standard', label: 'Balanced Sentences', icon: BookOpen, desc: 'Engaging real-world prose and narrative sentences' },
  { id: 'top200', label: 'Top 200 Core Words', icon: Zap, desc: 'Highest frequency English vocabulary for rapid muscle memory' },
  { id: 'quotes', label: 'Quotes & Lore', icon: Quote, desc: 'Famous cinema, literature, and motivational wisdom' },
  { id: 'punctuation', label: 'Numbers & Symbols', icon: Hash, desc: 'Dexterity drill with dates, currency, brackets, and quotes' },
  { id: 'weak_keys', label: 'Weak-Key Drill', icon: Target, desc: 'Custom text targeting your most missed letters' },
];

export default function MediumMode({
  customContent = null,
  onOpenBadges = () => {},
  onChangeMode = () => {},
}) {
  const activeUser = userAuth.getActiveUser();
  const profileStats = getStoredStats(activeUser?.id);
  const personalBestWpm = profileStats?.topNetWpm || 0;

  // Content Category selection
  const [contentCategory, setContentCategory] = useState(() => {
    try {
      return localStorage.getItem('keycraft_medium_category') || 'standard';
    } catch {
      return 'standard';
    }
  });

  // Sprint duration: 15s | 30s | 60s (default) | 120s | 0 (No Timer)
  const [sprintDuration, setSprintDuration] = useState(() => {
    try {
      const saved = localStorage.getItem('keycraft_medium_duration');
      return saved !== null ? Number(saved) : 60;
    } catch {
      return 60;
    }
  });

  const [timeLeft, setTimeLeft] = useState(sprintDuration);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const startTimeRef = useRef(null);

  // Layout & Heatmap state
  const [keyboardLayout, setKeyboardLayout] = useState(activeUser?.keyboardLayout || 'qwerty');
  const [showHeatmap, setShowHeatmap] = useState(false);

  // Modals
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isDrillOpen, setIsDrillOpen] = useState(false);

  // Text content generation & history
  const [targetText, setTargetText] = useState('');
  const [lastTargetText, setLastTargetText] = useState('');
  const [inputCharIndex, setInputCharIndex] = useState(0);
  const [historyChars, setHistoryChars] = useState([]);
  const [recentWeakKeys, setRecentWeakKeys] = useState([]);

  // Combo & Momentum mechanics
  const [comboMultiplier, setComboMultiplier] = useState(1);
  const [consecutiveCleanWords, setConsecutiveCleanWords] = useState(0);
  const [momentumProgress, setMomentumProgress] = useState(0);
  const [maxComboAchieved, setMaxComboAchieved] = useState(1);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [screenShake, setScreenShake] = useState(false);

  // Performance telemetry states
  const [timelineData, setTimelineData] = useState([]);
  const [errorKeysMap, setErrorKeysMap] = useState({});
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [activeKey, setActiveKey] = useState('');
  const [finishedStats, setFinishedStats] = useState(null);
  const [lastTypo, setLastTypo] = useState(null);
  const [stopOnMistake, setStopOnMistake] = useState(() => {
    try {
      return localStorage.getItem('keycraft_medium_stop_on_mistake') === 'true';
    } catch {
      return false;
    }
  });

  const toggleStopOnMistake = () => {
    setStopOnMistake(prev => {
      const next = !prev;
      try {
        localStorage.setItem('keycraft_medium_stop_on_mistake', String(next));
      } catch {}
      return next;
    });
  };

  // Ghost Racer & Cadence Metronome settings
  const [ghostPacerWpm, setGhostPacerWpm] = useState(() => {
    return activeUser?.ghostPacerWpm || 60;
  });

  const [playerAvatar, setPlayerAvatar] = useState(() => {
    try {
      return localStorage.getItem('keycraft_medium_player_avatar') || '🏃';
    } catch {
      return '🏃';
    }
  });

  const [ghostAvatar, setGhostAvatar] = useState(() => {
    try {
      return localStorage.getItem('keycraft_medium_ghost_avatar') || '👻';
    } catch {
      return '👻';
    }
  });

  const [cadenceMetronomeEnabled, setCadenceMetronomeEnabled] = useState(() => {
    try {
      return localStorage.getItem('keycraft_medium_metronome') === 'true';
    } catch {
      return false;
    }
  });

  const timerRef = useRef(null);
  const containerRef = useRef(null);
  const hiddenInputRef = useRef(null);

  // Initialize randomized sentence corpus
  const generateSprintText = useCallback((category = contentCategory, customKeys = null, dur = sprintDuration) => {
    if (customContent && customContent.length > 0) {
      if (typeof customContent[0] === 'string') {
        return customContent.join(' ');
      }
      return customContent.map(c => c.fullSentence || c.word).join(' ');
    }

    const isUntimed = dur === 0;

    if (category === 'top200') {
      const shuffled = [...TOP_200_WORDS].sort(() => 0.5 - Math.random());
      const count = isUntimed ? 32 : dur <= 15 ? 12 : dur <= 30 ? 22 : dur === 120 ? 60 : 36;
      return shuffled.slice(0, count).join(' ');
    }

    if (category === 'quotes') {
      const shuffled = [...INTERMEDIATE_QUOTES].sort(() => 0.5 - Math.random());
      const count = isUntimed ? 3 : dur <= 30 ? 2 : dur === 120 ? 6 : 3;
      return shuffled.slice(0, count).join(' ');
    }

    if (category === 'punctuation') {
      const shuffled = [...PUNCTUATION_DRILLS].sort(() => 0.5 - Math.random());
      const count = isUntimed ? 3 : dur <= 30 ? 2 : dur === 120 ? 5 : 3;
      return shuffled.slice(0, count).join(' ');
    }

    if (category === 'weak_keys') {
      const keysToUse = customKeys || recentWeakKeys;
      return generateWeakKeyPracticeText(keysToUse);
    }

    // Default 'standard'
    const shuffled = [...intermediateSentences].sort(() => 0.5 - Math.random());
    const count = isUntimed ? 4 : dur <= 15 ? 2 : dur <= 30 ? 3 : dur === 120 ? 7 : 4;
    return shuffled.slice(0, count).join(' ');
  }, [customContent, contentCategory, sprintDuration, recentWeakKeys]);

  // Reset or Start Sprint
  const startNewSprint = useCallback((overrideText = null, newCategory = null, overrideDuration = null) => {
    if (timerRef.current) clearInterval(timerRef.current);

    const activeCat = newCategory || contentCategory;
    const activeDur = overrideDuration !== null ? overrideDuration : sprintDuration;
    const newText = typeof overrideText === 'string' && overrideText.trim()
      ? overrideText.trim()
      : generateSprintText(activeCat, null, activeDur);

    setTargetText(newText);
    setLastTargetText(newText);
    setInputCharIndex(0);
    setHistoryChars([]);
    setTimeLeft(activeDur);
    setElapsedSeconds(0);
    setStartTime(null);
    startTimeRef.current = null;
    setIsStarted(false);
    setIsFinished(false);

    setComboMultiplier(1);
    setConsecutiveCleanWords(0);
    setMomentumProgress(0);
    setMaxComboAchieved(1);
    setCurrentStreak(0);
    setScreenShake(false);

    setTimelineData([]);
    setErrorKeysMap({});
    setActiveKey('');
    setFinishedStats(null);
    setLastTypo(null);

    // Focus container for keyboard capturing
    if (hiddenInputRef.current) {
      hiddenInputRef.current.focus();
    }
  }, [generateSprintText, sprintDuration, contentCategory]);

  useEffect(() => {
    startNewSprint();
  }, [startNewSprint]);

  // Group text into words and whitespace so words NEVER break across lines mid-word
  const textWords = useMemo(() => {
    const tokens = [];
    let currentWordChars = [];

    for (let i = 0; i < targetText.length; i++) {
      const char = targetText[i];
      if (char === ' ') {
        if (currentWordChars.length > 0) {
          tokens.push({ type: 'word', chars: currentWordChars });
          currentWordChars = [];
        }
        tokens.push({ type: 'space', chars: [{ char: ' ', index: i }] });
      } else if (char === '\n') {
        if (currentWordChars.length > 0) {
          tokens.push({ type: 'word', chars: currentWordChars });
          currentWordChars = [];
        }
        tokens.push({ type: 'newline', chars: [{ char: '\n', index: i }] });
      } else {
        currentWordChars.push({ char, index: i });
      }
    }
    if (currentWordChars.length > 0) {
      tokens.push({ type: 'word', chars: currentWordChars });
    }
    return tokens;
  }, [targetText]);

  // Handle changing duration
  const handleChangeDuration = (seconds) => {
    setSprintDuration(seconds);
    setTimeLeft(seconds);
    try {
      localStorage.setItem('keycraft_medium_duration', String(seconds));
    } catch {
      // ignore
    }
    startNewSprint(null, null, seconds);
  };

  // Handle changing category
  const handleChangeCategory = (catId) => {
    setContentCategory(catId);
    try {
      localStorage.setItem('keycraft_medium_category', catId);
    } catch {
      // ignore
    }
    startNewSprint(null, catId);
  };

  // Handle Metronome toggle
  const handleToggleMetronome = () => {
    const next = !cadenceMetronomeEnabled;
    setCadenceMetronomeEnabled(next);
    try {
      localStorage.setItem('keycraft_medium_metronome', String(next));
    } catch {
      // ignore
    }
    if (next) {
      soundEngine.playMetronomeTick(true);
    }
  };

  // Cadence Metronome Tick Timer
  useEffect(() => {
    if (!cadenceMetronomeEnabled || !isStarted || isFinished) return;

    const targetWpm = ghostPacerWpm || 60;
    const intervalMs = Math.max(200, Math.round(60000 / targetWpm));

    let beatCounter = 0;
    const metronomeTimer = setInterval(() => {
      beatCounter++;
      soundEngine.playMetronomeTick(beatCounter % 4 === 1);
    }, intervalMs);

    return () => clearInterval(metronomeTimer);
  }, [cadenceMetronomeEnabled, isStarted, isFinished, ghostPacerWpm]);

  // Live real-time stats calculation
  const stats = useMemo(() => {
    let currentElapsed = 1;
    if (startTime) {
      currentElapsed = Math.max(0.5, (Date.now() - startTime) / 1000);
    } else if (elapsedSeconds > 0) {
      currentElapsed = elapsedSeconds;
    }

    const totalTyped = historyChars.length;
    const correctTyped = historyChars.filter(c => c.isCorrect).length;
    const errorCount = totalTyped - correctTyped;

    const accuracy = totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;
    const minutes = Math.max(0.016, currentElapsed / 60);

    const netWpm = totalTyped > 0
      ? Math.min(260, Math.max(0, Math.round((correctTyped / 5) / minutes)))
      : 0;
    const rawWpm = totalTyped > 0
      ? Math.min(260, Math.max(0, Math.round((totalTyped / 5) / minutes)))
      : 0;

    let consistency = 95;
    if (timelineData.length >= 3) {
      const wpms = timelineData.map(d => d.wpm);
      const mean = wpms.reduce((a, b) => a + b, 0) / wpms.length;
      if (mean > 5) {
        const variance = wpms.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / wpms.length;
        const stdDev = Math.sqrt(variance);
        consistency = Math.max(40, Math.min(100, Math.round(100 - (stdDev / mean) * 80)));
      }
    }

    return {
      netWpm,
      rawWpm,
      accuracy,
      consistency,
      durationSeconds: Math.round(currentElapsed),
      totalKeystrokes: totalTyped,
      correctKeystrokes: correctTyped,
      errorKeystrokes: errorCount,
      timelineData,
      errorKeys: errorKeysMap,
      maxCombo: maxComboAchieved,
      mode: 'medium',
    };
  }, [startTime, elapsedSeconds, historyChars, timelineData, errorKeysMap, maxComboAchieved]);

  // Ghost Racer Progress Math
  const playerProgress = targetText.length > 0 ? (inputCharIndex / targetText.length) * 100 : 0;
  const currentElapsedSec = startTime
    ? Math.max(0, (Date.now() - startTime) / 1000)
    : (sprintDuration > 0 ? (sprintDuration - timeLeft) : elapsedSeconds);
  const totalTargetWords = Math.max(1, targetText.split(/\s+/).length);
  const ghostWordsTyped = (currentElapsedSec / 60) * ghostPacerWpm;
  const ghostProgress = Math.min(100, (ghostWordsTyped / totalTargetWords) * 100);

  // Finish Sprint logic
  const handleFinishSprint = useCallback((overrideHistory = null) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsFinished(true);
    soundEngine.playSuccessFanfare();

    const finishTime = Date.now();
    const totalDurationSec = startTimeRef.current
      ? Math.max(1, (finishTime - startTimeRef.current) / 1000)
      : (sprintDuration > 0 ? Math.max(1, sprintDuration - timeLeft) : 1);

    const activeHistory = overrideHistory || historyChars;
    const totalTyped = activeHistory.length;
    const correctTyped = activeHistory.filter(c => c.isCorrect).length;
    const errorCount = totalTyped - correctTyped;
    const finalAccuracy = totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;
    const finalNetWpm = totalTyped > 0
      ? Math.min(260, Math.max(0, Math.round((correctTyped / 5) / (totalDurationSec / 60))))
      : 0;
    const finalRawWpm = totalTyped > 0
      ? Math.min(260, Math.max(0, Math.round((totalTyped / 5) / (totalDurationSec / 60))))
      : 0;

    // Cache problematic keys for weak-key drill shortcut
    const errorList = Object.keys(errorKeysMap);
    if (errorList.length > 0) {
      setRecentWeakKeys(errorList);
    }

    const finalStats = {
      netWpm: finalNetWpm,
      rawWpm: finalRawWpm,
      accuracy: finalAccuracy,
      consistency: stats.consistency || 95,
      durationSeconds: Math.max(1, Math.round(totalDurationSec)),
      totalKeystrokes: totalTyped,
      correctKeystrokes: correctTyped,
      errorKeystrokes: errorCount,
      timelineData: timelineData.length > 0 ? timelineData : [{ second: 1, wpm: finalNetWpm, rawWpm: finalRawWpm, errors: errorCount }],
      errorKeys: errorKeysMap,
      maxCombo: maxComboAchieved,
      mode: 'medium',
    };
    setFinishedStats(finalStats);

    recordSessionResult({
      mode: 'medium',
      netWpm: finalNetWpm,
      rawWpm: finalRawWpm,
      accuracy: finalAccuracy,
      maxCombo: maxComboAchieved,
      errorKeys: errorKeysMap,
      wordsCount: Math.round(correctTyped / 5),
      charactersCount: totalTyped,
      durationSeconds: Math.round(totalDurationSec),
      userId: activeUser?.id,
    });
  }, [historyChars, sprintDuration, timeLeft, maxComboAchieved, errorKeysMap, activeUser, stats.consistency, timelineData]);

  // Keep refs for interval callbacks to avoid teardown on every keystroke
  const handleFinishRef = useRef(handleFinishSprint);
  handleFinishRef.current = handleFinishSprint;

  const statsRef = useRef(stats);
  statsRef.current = stats;

  // Timer Tick & Timeline Sampling (Never interrupted by keystrokes)
  useEffect(() => {
    if (!isStarted || isFinished) return;

    timerRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = startTimeRef.current
        ? Math.max(1, Math.round((now - startTimeRef.current) / 1000))
        : 1;

      setElapsedSeconds(elapsed);

      // If timed sprint, decrement countdown
      if (sprintDuration > 0) {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleFinishRef.current?.();
            return 0;
          }
          return prev - 1;
        });
      }

      // Sample timeline data for telemetry graph
      setTimelineData(prev => [
        ...prev,
        {
          second: elapsed,
          wpm: statsRef.current.netWpm,
          rawWpm: statsRef.current.rawWpm,
          errors: statsRef.current.errorKeystrokes,
        }
      ]);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isStarted, isFinished, sprintDuration]);

  // Keystroke Processor
  const handleKeyDown = useCallback((e) => {
    if (isFinished) {
      if (e.key === 'Enter') {
        e.preventDefault();
        startNewSprint();
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      startNewSprint();
      return;
    }

    // Allow Enter key to finish run and generate statistics report immediately
    if (e.key === 'Enter') {
      e.preventDefault();
      if (isStarted && inputCharIndex > 0) {
        handleFinishSprint();
      }
      return;
    }

    if (e.ctrlKey || e.altKey || e.metaKey) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (inputCharIndex > 0) {
        soundEngine.playKeyClick('backspace');
        setInputCharIndex(prev => prev - 1);
        setHistoryChars(prev => prev.slice(0, prev.length - 1));
      }
      return;
    }

    if (e.key.length !== 1) return;
    e.preventDefault();

    if (!isStarted) {
      const now = Date.now();
      startTimeRef.current = now;
      setStartTime(now);
      setIsStarted(true);
    }

    const typedChar = e.key;
    const expectedChar = targetText[inputCharIndex];

    setActiveKey(typedChar);
    setTimeout(() => setActiveKey(''), 150);

    const isMatch = typedChar === expectedChar;

    if (isMatch) {
      const pitchMultiplier = comboMultiplier >= 4 ? 1.25 : comboMultiplier >= 2 ? 1.12 : 1.0;
      soundEngine.playKeyClick(typedChar === ' ' ? 'space' : 'normal', pitchMultiplier);
      setCurrentStreak(prev => prev + 1);

      if (typedChar === ' ' || inputCharIndex === targetText.length - 1) {
        setConsecutiveCleanWords(prevWords => {
          const nextCount = prevWords + 1;
          let newMultiplier = 1;
          let progress = 0;

          if (nextCount >= 7) {
            newMultiplier = 4;
            progress = 100;
          } else if (nextCount >= 3) {
            newMultiplier = 2;
            progress = 50 + ((nextCount - 3) / 4) * 50;
          } else {
            newMultiplier = 1;
            progress = (nextCount / 3) * 50;
          }

          if (newMultiplier > comboMultiplier) {
            soundEngine.playComboChime(newMultiplier);
            setMaxComboAchieved(curr => Math.max(curr, newMultiplier));
          }

          setComboMultiplier(newMultiplier);
          setMomentumProgress(progress);
          return nextCount;
        });
      }

      setHistoryChars(prev => [
        ...prev,
        { char: typedChar, expected: expectedChar, isCorrect: true, timestamp: Date.now() }
      ]);
    } else {
      soundEngine.playErrorThud();
      setScreenShake(true);
      setTimeout(() => setScreenShake(false), 300);

      setComboMultiplier(1);
      setConsecutiveCleanWords(0);
      setMomentumProgress(0);
      setCurrentStreak(0);

      setErrorKeysMap(prev => ({
        ...prev,
        [expectedChar.toLowerCase()]: (prev[expectedChar.toLowerCase()] || 0) + 1
      }));

      const newHistory = [
        ...historyChars,
        { char: typedChar, expected: expectedChar, isCorrect: false, timestamp: Date.now() }
      ];
      setHistoryChars(newHistory);
      setLastTypo({ typed: typedChar, expected: expectedChar, index: inputCharIndex });

      // Sudden-death / Stop on Mistake mode: immediately finish and show telemetry
      if (stopOnMistake) {
        handleFinishSprint(newHistory);
        return;
      }
    }

    const nextIndex = inputCharIndex + 1;
    setInputCharIndex(nextIndex);

    if (nextIndex >= targetText.length) {
      handleFinishSprint();
    }
  }, [
    isFinished,
    isStarted,
    inputCharIndex,
    targetText,
    comboMultiplier,
    stopOnMistake,
    historyChars,
    startNewSprint,
    handleFinishSprint
  ]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const nextChar = targetText[inputCharIndex] || '';

  // Retry the exact same text
  const handleRetrySameText = () => {
    startNewSprint(lastTargetText);
  };

  // Launch targeted drill with missed keys
  const handlePracticeWeakKeys = (keys = null) => {
    const drillKeys = keys || Object.keys(errorKeysMap);
    setRecentWeakKeys(drillKeys);
    setContentCategory('weak_keys');
    const drillText = generateWeakKeyPracticeText(drillKeys);
    startNewSprint(drillText, 'weak_keys');
  };

  // Finished sprint view
  if (isFinished) {
    return (
      <div className="w-full space-y-4">
        <div className="flex items-center justify-end gap-2 max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => setIsCertificateOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-xl font-bold text-xs shadow-sm active:scale-95 transition-all"
          >
            <Award className="w-4 h-4" />
            <span>Generate Milestone Certificate</span>
          </button>
        </div>

        <TelemetryDashboard
          stats={finishedStats || stats}
          onRestart={() => startNewSprint()}
          onRetrySameText={handleRetrySameText}
          onPracticeWeakKeys={handlePracticeWeakKeys}
          onChangeMode={onChangeMode}
          onOpenBadges={onOpenBadges}
        />

        <CertificateModal
          isOpen={isCertificateOpen}
          onClose={() => setIsCertificateOpen(false)}
          latestStats={finishedStats || stats}
          activeMode="medium"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`w-full max-w-4xl mx-auto flex flex-col gap-4 transition-transform duration-75 select-none ${
        screenShake ? 'animate-shake' : ''
      }`}
    >
      {/* Top Arcade Mode Toolbar: Professionally Ordered 2-Tier Configuration Dock */}
      <div className="flex flex-col gap-2.5 p-3 sm:p-3.5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        {/* Tier 1: Practice Material Selector */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none w-full">
            {CONTENT_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = contentCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleChangeCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all active:scale-95 whitespace-nowrap ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                  title={cat.desc}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp subtle separator */}
        <div className="h-px w-full bg-slate-100 dark:bg-slate-800/80" />

        {/* Tier 2: Timing, Pace & Modifiers */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs">
          {/* Left: Duration Selector */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Timer className="w-3.5 h-3.5 text-slate-400" />
              <span>Sprint Time</span>
            </span>

            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700">
              {[15, 30, 60, 120].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleChangeDuration(sec)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    sprintDuration === sec
                      ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                  title={`Set sprint to ${sec} seconds`}
                >
                  {sec}s
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleChangeDuration(0)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                  sprintDuration === 0
                    ? 'bg-emerald-500 text-white shadow-xs font-extrabold'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
                title="No timer: practice at your own pace without countdown"
              >
                <span>∞</span>
                <span>No Timer</span>
              </button>
            </div>
          </div>

          {/* Right: Modifiers (Metronome & Stop on Typo) */}
          <div className="flex items-center gap-2 ml-auto flex-wrap">
            {/* Cadence Metronome Toggle */}
            <button
              type="button"
              onClick={handleToggleMetronome}
              className={`px-3 py-1.5 rounded-xl font-bold border transition-all active:scale-95 flex items-center gap-1.5 ${
                cadenceMetronomeEnabled
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-750'
              }`}
              title={cadenceMetronomeEnabled ? 'Cadence Metronome: ON (Click to disable)' : 'Cadence Metronome: OFF (Click to enable rhythmic audio clicks)'}
            >
              <Music className="w-3.5 h-3.5 text-indigo-500" />
              <span>Cadence</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono uppercase ${
                cadenceMetronomeEnabled
                  ? 'bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
              }`}>
                {cadenceMetronomeEnabled ? 'ON' : 'OFF'}
              </span>
            </button>

            {/* Stop on Typo Toggle */}
            <button
              type="button"
              onClick={toggleStopOnMistake}
              className={`px-3 py-1.5 rounded-xl font-bold border transition-all active:scale-95 flex items-center gap-1.5 ${
                stopOnMistake
                  ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 shadow-xs'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-750'
              }`}
              title="Stop immediately on error and generate statistics report"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
              <span>Stop on Typo</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono uppercase ${
                stopOnMistake
                  ? 'bg-rose-200 dark:bg-rose-900 text-rose-800 dark:text-rose-200'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
              }`}>
                {stopOnMistake ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Arcade Overdrive Banner Surge */}
      <AnimatePresence>
        {comboMultiplier >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="p-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 font-black text-xs flex items-center justify-between shadow-lg shadow-amber-500/20 border-2 border-amber-300 animate-pulse"
          >
            <div className="flex items-center gap-2">
              <span className="text-base">⚡</span>
              <span className="uppercase tracking-wider">Overdrive 4x Activated! High Resonance Pitch</span>
            </div>
            <span className="text-[10px] bg-slate-950 text-amber-300 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider">
              Maximum Multiplier
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Arcade HUD */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
            sprintDuration === 0
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-900 text-emerald-600 dark:text-emerald-400'
              : 'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-900 text-blue-600 dark:text-blue-400'
          }`}>
            <Timer className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {sprintDuration === 0 ? 'Elapsed Time' : 'Time Left'}
            </div>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">
              {sprintDuration === 0 ? `${elapsedSeconds}s` : `${timeLeft}s`}
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Current WPM
            </div>
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 font-mono">
              {stats.netWpm}
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Accuracy
            </div>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
              {stats.accuracy}%
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3 relative overflow-hidden">
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
            comboMultiplier >= 4
              ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
              : comboMultiplier >= 2
              ? 'bg-blue-600 text-white border-blue-700'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
          }`}>
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Combo Multiplier
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-1.5">
              <span className={comboMultiplier >= 4 ? 'text-amber-500' : comboMultiplier >= 2 ? 'text-blue-600 dark:text-blue-400' : ''}>
                {comboMultiplier}x
              </span>
              <span className="text-xs font-semibold text-slate-400">({currentStreak} streak)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ghost Racer Interactive Duel Track */}
      <GhostRacerTrack
        playerProgress={playerProgress}
        ghostProgress={ghostProgress}
        playerWpm={stats.netWpm}
        ghostWpm={ghostPacerWpm}
        playerName={activeUser?.username || 'You'}
        isStarted={isStarted}
        personalBestWpm={personalBestWpm}
        onSelectGhostWpm={(wpm) => setGhostPacerWpm(wpm)}
        playerAvatar={playerAvatar}
        ghostAvatar={ghostAvatar}
        onChangePlayerAvatar={(av) => {
          setPlayerAvatar(av);
          try { localStorage.setItem('keycraft_medium_player_avatar', av); } catch {}
        }}
        onChangeGhostAvatar={(gav) => {
          setGhostAvatar(gav);
          try { localStorage.setItem('keycraft_medium_ghost_avatar', gav); } catch {}
        }}
      />

      {/* Momentum Energy Bar */}
      <div className={`w-full bg-white dark:bg-slate-900 border rounded-2xl p-4 shadow-sm transition-all ${
        comboMultiplier >= 4
          ? 'border-amber-400 bg-amber-50/20 dark:bg-amber-950/20 ring-2 ring-amber-400/40 shadow-amber-500/10'
          : 'border-slate-200 dark:border-slate-800'
      }`}>
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
          <div className="flex items-center gap-1.5">
            <Flame className={`w-4 h-4 ${comboMultiplier >= 4 ? 'text-amber-500 animate-bounce' : 'text-blue-500'}`} />
            <span>Momentum Charge</span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
              comboMultiplier >= 4
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-600 border border-amber-300'
                : comboMultiplier >= 2
                ? 'bg-blue-100 dark:bg-blue-950 text-blue-600 border border-blue-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
            }`}>
              {comboMultiplier === 4 ? 'Overdrive 4x' : comboMultiplier === 2 ? 'Active 2x' : 'Base 1x'}
            </span>
          </div>
        </div>

        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
          <motion.div
            animate={{ width: `${momentumProgress}%` }}
            transition={{ ease: 'easeOut', duration: 0.2 }}
            className={`h-full rounded-full transition-colors ${
              comboMultiplier >= 4
                ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 shadow-sm'
                : comboMultiplier >= 2
                ? 'bg-gradient-to-r from-blue-500 to-emerald-400'
                : 'bg-blue-500'
            }`}
          />
        </div>
      </div>

      {/* Main Text Sprint Box with Overdrive Accent */}
      <div
        onClick={() => hiddenInputRef.current?.focus()}
        className={`w-full rounded-3xl p-6 sm:p-10 shadow-sm relative transition-all cursor-text ${
          comboMultiplier >= 4
            ? 'bg-amber-50/20 dark:bg-slate-900 border-2 border-amber-400 ring-4 ring-amber-400/20 shadow-lg shadow-amber-500/10'
            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
        }`}
      >
        {/* Invisible input to capture soft keyboard on mobile / tablet */}
        <input
          ref={hiddenInputRef}
          type="text"
          className="absolute opacity-0 pointer-events-none w-0 h-0"
          aria-hidden="true"
        />

        {!isStarted && (
          <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            <span>
              {sprintDuration === 0
                ? 'Type any key to begin untimed session at your own pace'
                : `Type any key to begin ${sprintDuration}s sprint against ${ghostPacerWpm} WPM pacer`}
            </span>
          </div>
        )}

        <div className="font-sans text-xl sm:text-2xl leading-relaxed tracking-wide select-none break-normal">
          {textWords.map((token, tokenIdx) => {
            if (token.type === 'newline') {
              return <br key={`nl_${tokenIdx}`} />;
            }

            if (token.type === 'space') {
              const spaceChar = token.chars[0];
              const isTyped = spaceChar.index < inputCharIndex;
              const isCurrent = spaceChar.index === inputCharIndex;
              const historyItem = historyChars[spaceChar.index];

              let spaceBg = '';
              if (isTyped && !historyItem?.isCorrect) {
                spaceBg = 'bg-rose-500/40 text-rose-500 rounded';
              }

              return (
                <span
                  key={`sp_${spaceChar.index}`}
                  className={`relative whitespace-pre text-slate-400 dark:text-slate-600 ${spaceBg}`}
                >
                  {isCurrent && (
                    <span className="caret-smooth text-blue-600 dark:text-blue-400 -ml-0.5 mr-0.5" />
                  )}
                  {' '}
                </span>
              );
            }

            // Word token: strict atomic inline-block with whitespace-nowrap prevents words splitting across lines
            return (
              <span key={`w_${tokenIdx}`} className="inline-block whitespace-nowrap">
                {token.chars.map(({ char, index }) => {
                  const isTyped = index < inputCharIndex;
                  const isCurrent = index === inputCharIndex;
                  const historyItem = historyChars[index];

                  let charColor = 'text-slate-400 dark:text-slate-600';
                  let bgHighlight = '';

                  if (isTyped) {
                    if (historyItem?.isCorrect) {
                      charColor = 'text-slate-900 dark:text-slate-100 font-semibold';
                    } else {
                      charColor = 'text-rose-600 dark:text-rose-400 bg-rose-100/70 dark:bg-rose-950/60 rounded px-0.5';
                    }
                  } else if (isCurrent) {
                    charColor = 'text-blue-600 dark:text-blue-400 font-bold';
                  }

                  return (
                    <span key={index} className={`relative ${charColor} ${bgHighlight}`}>
                      {isCurrent && (
                        <span className="caret-smooth text-blue-600 dark:text-blue-400 -ml-0.5 mr-0.5" />
                      )}
                      {char}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </div>

        {/* Instant typo alert banner for mistake report generation */}
        {lastTypo && isStarted && !isFinished && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>
                Typo on <span className="font-mono font-bold uppercase underline">'{lastTypo.expected}'</span> (you typed <span className="font-mono font-bold">'{lastTypo.typed}'</span>).
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleFinishSprint()}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center gap-1.5"
              >
                <BarChart2 className="w-3.5 h-3.5" />
                <span>Generate Statistics Report (Enter)</span>
              </button>
              <button
                type="button"
                onClick={() => setLastTypo(null)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
                title="Dismiss alert"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Controls footer */}
        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            {isStarted && inputCharIndex > 0 && (
              <button
                type="button"
                onClick={() => handleFinishSprint()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all active:scale-95 shadow-sm"
                title="Finish session and view full statistics report (Press Enter)"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Finish Run (Enter)</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => startNewSprint()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold transition-all active:scale-95"
              title="Generate new random sprint (Tab)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Next Random</span>
            </button>

            <button
              type="button"
              onClick={handleRetrySameText}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold transition-all active:scale-95"
              title="Restart from beginning with the exact same text"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Retry Same Text</span>
            </button>

            <button
              type="button"
              onClick={() => setShowKeyboard(!showKeyboard)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold transition-all"
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>{showKeyboard ? 'Hide Keys' : 'Show Keys'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold transition-all ${
                showHeatmap
                  ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 border border-rose-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Heatmap</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDrillOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold transition-all"
            >
              <Target className="w-3.5 h-3.5 text-amber-500" />
              <span>Weak-Key Drill</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400">
              Shortcut: <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-[10px]">Tab</kbd> to restart
            </span>
          </div>
        </div>
      </div>

      {/* Virtual Keyboard with Layout & Heatmap Integration */}
      {showKeyboard && (
        <VirtualKeyboard
          nextKey={nextChar}
          activeKey={activeKey}
          onKeyPress={(k) => {
            const ev = new KeyboardEvent('keydown', { key: k });
            handleKeyDown(ev);
          }}
          showFingerZones={true}
          isKidsMode={false}
          layout={keyboardLayout}
          onSelectLayout={(lay) => setKeyboardLayout(lay)}
          showHeatmap={showHeatmap}
          errorStats={getStoredStats().problematicKeys || {}}
        />
      )}

      {/* Weak Key Drill Modal */}
      <WeakKeyDrillModal
        isOpen={isDrillOpen}
        onClose={() => setIsDrillOpen(false)}
        onLaunchDrill={(drillText) => startNewSprint(drillText)}
      />
    </div>
  );
}
