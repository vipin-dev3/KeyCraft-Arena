import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Timer,
  Zap,
  Target,
  Gauge,
  RotateCcw,
  Keyboard,
  CheckCircle2,
  BarChart2,
  Award,
  Activity,
  Music,
  BookOpen,
  Hash,
  Quote,
  Shuffle
} from 'lucide-react';
import VirtualKeyboard from '../keyboard/VirtualKeyboard';
import TelemetryDashboard from '../telemetry/TelemetryDashboard';
import GhostRacerTrack from '../race/GhostRacerTrack';
import CertificateModal from '../modals/CertificateModal';
import WeakKeyDrillModal from '../telemetry/WeakKeyDrillModal';
import soundEngine from '../../utils/soundEngine';
import {
  intermediateSentences,
  TOP_200_WORDS,
  INTERMEDIATE_QUOTES,
  PUNCTUATION_DRILLS,
  generateWeakKeyPracticeText
} from '../../data/typingContent';
import { recordSessionResult, getStoredStats } from '../../utils/storage';
import { userAuth } from '../../utils/userAuth';

const CONTENT_CATEGORIES = [
  { id: 'standard', label: 'Balanced Sentences', icon: BookOpen, desc: 'Engaging real-world prose and narrative sentences' },
  { id: 'top200', label: 'Top 200 Core Words', icon: Zap, desc: 'Highest frequency English vocabulary for rapid muscle memory' },
  { id: 'quotes', label: 'Quotes & Lore', icon: Quote, desc: 'Famous cinema, literature, and motivational wisdom' },
  { id: 'punctuation', label: 'Numbers & Symbols', icon: Hash, desc: 'Dexterity drill with dates, currency, brackets, and quotes' },
  { id: 'weak_keys', label: 'Weak-Key Drill', icon: Target, desc: 'Custom text targeting your most missed letters' },
];

function buildSprintText(customContent, category, dur, weakKeys) {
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
    return generateWeakKeyPracticeText(weakKeys || []);
  }

  const shuffled = [...intermediateSentences].sort(() => 0.5 - Math.random());
  const count = isUntimed ? 4 : dur <= 15 ? 2 : dur <= 30 ? 3 : dur === 120 ? 7 : 4;
  return shuffled.slice(0, count).join(' ');
}

export default function MediumMode({
  customContent = null,
  onOpenBadges = () => {},
  onChangeMode = () => {},
  onOpenStats = null,
  activeUser = null,
}) {
  const currentActiveUser = activeUser || userAuth.getActiveUser();
  const profileStats = getStoredStats(currentActiveUser?.id);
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
  const [, setStartTime] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const startTimeRef = useRef(null);

  // Layout & Heatmap state
  const [keyboardLayout, setKeyboardLayout] = useState(activeUser?.keyboardLayout || 'qwerty');
  const [showHeatmap, setShowHeatmap] = useState(false);

  // Modals
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isDrillOpen, setIsDrillOpen] = useState(false);

  // Text content generation & history
  const [targetText, setTargetText] = useState(() =>
    buildSprintText(customContent, contentCategory, sprintDuration, [])
  );
  const [lastTargetText, setLastTargetText] = useState(targetText);
  const [inputCharIndex, setInputCharIndex] = useState(0);
  const [historyChars, setHistoryChars] = useState([]);
  const [recentWeakKeys, setRecentWeakKeys] = useState([]);
  // Accurate Keystroke & Mistake Accounting (preserves mistakes even if corrected with Backspace)
  const [totalAttemptsCount, setTotalAttemptsCount] = useState(0);
  const [totalMistakesCount, setTotalMistakesCount] = useState(0);
  const totalAttemptsRef = useRef(0);
  const totalMistakesRef = useRef(0);

  // Combo & Momentum mechanics
  const [maxComboAchieved, setMaxComboAchieved] = useState(1);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [screenShake, setScreenShake] = useState(false);

  // Performance telemetry states
  const [timelineData, setTimelineData] = useState([]);
  const [errorKeysMap, setErrorKeysMap] = useState({});
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [activeKey, setActiveKey] = useState('');
  const [finishedStats, setFinishedStats] = useState(null);
  const [stopOnMistake] = useState(() => {
    try {
      return localStorage.getItem('keycraft_medium_stop_on_mistake') === 'true';
    } catch {
      return false;
    }
  });

  // Ghost Racer & Cadence Metronome settings (Starts at min 10 WPM up to max 100 WPM)
  const [ghostPacerWpm, setGhostPacerWpm] = useState(10);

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
    return buildSprintText(customContent, category, dur, customKeys || recentWeakKeys);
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

    setMaxComboAchieved(1);
    setCurrentStreak(0);
    setScreenShake(false);

    setTimelineData([]);
    setErrorKeysMap({});
    setActiveKey('');
    setFinishedStats(null);
    totalAttemptsRef.current = 0;
    totalMistakesRef.current = 0;
    setTotalAttemptsCount(0);
    setTotalMistakesCount(0);

    // Focus container for keyboard capturing
    if (hiddenInputRef.current) {
      hiddenInputRef.current.focus();
    }
  }, [generateSprintText, sprintDuration, contentCategory]);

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
    const currentElapsed = elapsedSeconds > 0 ? elapsedSeconds : 1;

    const totalTyped = historyChars.length;
    const correctTyped = historyChars.filter(c => c.isCorrect).length;
    const totalAttempted = Math.max(totalTyped, totalAttemptsCount);
    const mistakesCommitted = totalMistakesCount;

    // Accuracy score counts all mistakes, including any that were corrected afterwards
    const accuracy = totalAttempted > 0
      ? Math.max(0, Math.round(((totalAttempted - mistakesCommitted) / totalAttempted) * 100))
      : 100;
    const minutes = Math.max(0.016, currentElapsed / 60);

    const netWpm = totalAttempted > 0
      ? Math.min(260, Math.max(0, Math.round((correctTyped / 5) / minutes)))
      : 0;
    const rawWpm = totalAttempted > 0
      ? Math.min(260, Math.max(0, Math.round((totalAttempted / 5) / minutes)))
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
      totalKeystrokes: totalAttempted,
      correctKeystrokes: correctTyped,
      errorKeystrokes: mistakesCommitted,
      timelineData,
      errorKeys: errorKeysMap,
      maxCombo: maxComboAchieved,
      mode: 'medium',
    };
  }, [elapsedSeconds, historyChars, timelineData, errorKeysMap, maxComboAchieved, totalAttemptsCount, totalMistakesCount]);

  // Ghost Racer Progress Math
  const playerProgress = targetText.length > 0 ? (inputCharIndex / targetText.length) * 100 : 0;
  const currentElapsedSec = isStarted
    ? Math.max(0, elapsedSeconds)
    : (sprintDuration > 0 ? (sprintDuration - timeLeft) : elapsedSeconds);
  const totalTargetWords = Math.max(1, targetText.split(/\s+/).length);
  const ghostWordsTyped = (currentElapsedSec / 60) * ghostPacerWpm;
  const ghostProgress = Math.min(100, (ghostWordsTyped / totalTargetWords) * 100);

  // Finish Sprint logic
  const handleFinishSprint = useCallback((overrideHistory = null, overrideErrors = null) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsFinished(true);
    soundEngine.playSuccessFanfare();

    const finishTime = Date.now();
    const startT = startTimeRef.current || (finishTime - 1000);
    const totalDurationSec = Math.max(1, (finishTime - startT) / 1000);

    const activeHistory = overrideHistory || historyChars;
    const totalTyped = activeHistory.length;
    const correctTyped = activeHistory.filter(c => c.isCorrect).length;
    const totalAttempted = Math.max(totalTyped, totalAttemptsRef.current);
    const mistakesCommitted = totalMistakesRef.current;

    // Accuracy takes all mistakes into account, even if corrected later with Backspace!
    const finalAccuracy = totalAttempted > 0
      ? Math.max(0, Math.round(((totalAttempted - mistakesCommitted) / totalAttempted) * 100))
      : 100;
    const finalNetWpm = totalAttempted > 0
      ? Math.min(260, Math.max(0, Math.round((correctTyped / 5) / (totalDurationSec / 60))))
      : 0;
    const finalRawWpm = totalAttempted > 0
      ? Math.min(260, Math.max(0, Math.round((totalAttempted / 5) / (totalDurationSec / 60))))
      : 0;

    const activeErrors = overrideErrors || errorKeysMap;
    const errorList = Object.keys(activeErrors);
    if (errorList.length > 0) {
      setRecentWeakKeys(errorList);
    }

    const finalStats = {
      netWpm: finalNetWpm,
      rawWpm: finalRawWpm,
      accuracy: finalAccuracy,
      consistency: stats?.consistency || 90,
      durationSeconds: Math.max(1, Math.round(totalDurationSec)),
      totalKeystrokes: totalAttempted,
      correctKeystrokes: correctTyped,
      errorKeystrokes: mistakesCommitted,
      timelineData: timelineData.length > 0 ? timelineData : [{ second: 1, wpm: finalNetWpm, rawWpm: finalRawWpm, errors: mistakesCommitted }],
      errorKeys: activeErrors,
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
      errorKeys: activeErrors,
      wordsCount: Math.round(correctTyped / 5),
      charactersCount: totalAttempted,
      durationSeconds: Math.round(totalDurationSec),
      userId: currentActiveUser?.id,
    });
  }, [historyChars, errorKeysMap, currentActiveUser, stats?.consistency, timelineData, maxComboAchieved]);

  // Keep refs for interval callbacks to avoid teardown on every keystroke
  const handleFinishRef = useRef(handleFinishSprint);
  const statsRef = useRef(stats);

  useEffect(() => {
    handleFinishRef.current = handleFinishSprint;
    statsRef.current = stats;
  }, [handleFinishSprint, stats]);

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

    let typedChar = e.key;
    const expectedChar = targetText[inputCharIndex];

    // If expected char is newline, accept Enter key, otherwise ignore Enter during prose typing
    if (e.key === 'Enter') {
      if (expectedChar === '\n') {
        typedChar = '\n';
      } else {
        e.preventDefault();
        return;
      }
    }

    if (typedChar.length !== 1) return;
    e.preventDefault();

    totalAttemptsRef.current += 1;
    setTotalAttemptsCount(prev => prev + 1);

    if (!isStarted) {
      const now = Date.now();
      startTimeRef.current = now;
      setStartTime(now);
      setIsStarted(true);
    }

    setActiveKey(typedChar === '\n' ? 'Enter' : typedChar);
    setTimeout(() => setActiveKey(''), 150);

    const isMatch = typedChar === expectedChar;

    if (isMatch) {
      soundEngine.playKeyClick(typedChar === ' ' ? 'space' : 'normal');
      setCurrentStreak(prev => prev + 1);

      const nextHistory = [
        ...historyChars,
        { char: typedChar, expected: expectedChar, isCorrect: true, timestamp: Date.now() }
      ];
      setHistoryChars(nextHistory);

      const nextIndex = inputCharIndex + 1;
      setInputCharIndex(nextIndex);

      if (nextIndex >= targetText.length) {
        handleFinishSprint(nextHistory);
      }
    } else {
      totalMistakesRef.current += 1;
      setTotalMistakesCount(prev => prev + 1);

      // Typo made: play error feedback, record typo, reset streak, and advance without restarting
      soundEngine.playErrorThud();
      setScreenShake(true);
      setTimeout(() => setScreenShake(false), 300);
      setCurrentStreak(0);

      const errChar = (expectedChar || 'other').toLowerCase();
      const updatedErrors = {
        ...errorKeysMap,
        [errChar]: (errorKeysMap[errChar] || 0) + 1
      };
      setErrorKeysMap(updatedErrors);

      const newHistory = [
        ...historyChars,
        { char: typedChar, expected: expectedChar, isCorrect: false, timestamp: Date.now() }
      ];
      setHistoryChars(newHistory);

      // Only abort run if user explicitly enabled "Stop on Typo" modifier
      if (stopOnMistake) {
        handleFinishSprint(newHistory, updatedErrors);
        return;
      }

      // Normal typing: advance character so the typo shows in red, and continue typing smoothly
      const nextIndex = inputCharIndex + 1;
      setInputCharIndex(nextIndex);

      if (nextIndex >= targetText.length) {
        handleFinishSprint(newHistory, updatedErrors);
      }
    }
  }, [
    isFinished,
    isStarted,
    inputCharIndex,
    targetText,
    historyChars,
    errorKeysMap,
    stopOnMistake,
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
          onOpenStats={onOpenStats}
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
          <div className="flex items-center gap-1.5 overflow-x-auto scroll-touch scrollbar-none pb-1 sm:pb-0 w-full">
            {CONTENT_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = contentCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleChangeCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-3.5 min-h-[42px] sm:min-h-[36px] rounded-2xl text-xs font-bold transition-all active:scale-95 whitespace-nowrap shrink-0 ${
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
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Timer className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden xs:inline">Sprint Time</span>
            </span>

            <div className="inline-flex flex-wrap rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700">
              {[15, 30, 60, 120].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleChangeDuration(sec)}
                  className={`px-3 min-h-[40px] sm:min-h-[30px] rounded-lg text-xs font-bold transition-all ${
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
                className={`px-3 min-h-[40px] sm:min-h-[30px] rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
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

          {/* Right: Modifiers (Metronome & Dashboard) */}
          <div className="flex items-center gap-2 ml-auto flex-wrap">
            {/* Cadence Metronome Toggle */}
            <button
              type="button"
              onClick={handleToggleMetronome}
              className={`px-3 min-h-[40px] sm:min-h-[34px] rounded-xl font-bold border transition-all active:scale-95 flex items-center gap-1.5 ${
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

            {/* Full Statistics Dashboard Shortcut */}
            {onOpenStats && (
              <button
                type="button"
                onClick={onOpenStats}
                className="px-3 min-h-[40px] sm:min-h-[34px] rounded-xl font-bold border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 transition-all active:scale-95 flex items-center gap-1.5"
                title="Open comprehensive lifetime statistics dashboard"
              >
                <BarChart2 className="w-3.5 h-3.5 text-blue-500" />
                <span>View Dashboard</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Top Arcade HUD */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-2.5 sm:gap-3">
          <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center shrink-0 ${
            sprintDuration === 0
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-900 text-emerald-600 dark:text-emerald-400'
              : 'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-900 text-blue-600 dark:text-blue-400'
          }`}>
            <Timer className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {sprintDuration === 0 ? 'Elapsed Time' : 'Time Left'}
            </div>
            <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
              {sprintDuration === 0 ? `${elapsedSeconds}s` : `${timeLeft}s`}
            </div>
          </div>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
            <Gauge className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Current WPM
            </div>
            <div className="text-xl sm:text-2xl font-black text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
              {stats.netWpm}
            </div>
          </div>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
            <Target className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Accuracy
            </div>
            <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
              {stats.accuracy}%
            </div>
          </div>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Clean Streak
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono tabular-nums flex items-baseline gap-1">
              <span>{currentStreak}</span>
              <span className="text-xs font-semibold text-slate-400">keys</span>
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
        personalBestWpm={personalBestWpm <= 100 ? personalBestWpm : 0}
        onSelectGhostWpm={(wpm) => {
          const clamped = Math.min(100, Math.max(10, wpm));
          setGhostPacerWpm(clamped);
        }}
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

      {/* Main Text Sprint Box */}
      <div
        onClick={() => hiddenInputRef.current?.focus()}
        className="w-full rounded-3xl p-4 sm:p-10 shadow-sm relative transition-all cursor-text bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
      >
        {/* Invisible input to capture soft keyboard on mobile / tablet without browser zoom */}
        <input
          ref={hiddenInputRef}
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck="false"
          className="absolute opacity-0 pointer-events-none w-px h-px text-base"
          aria-hidden="true"
          onChange={(e) => {
            const val = e.target.value;
            if (val) {
              const char = val[val.length - 1];
              handleKeyDown(new KeyboardEvent('keydown', { key: char }));
              e.target.value = '';
            }
          }}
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

        {/* Controls footer */}
        <div className="mt-6 sm:mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            {isStarted && inputCharIndex > 0 && (
              <button
                type="button"
                onClick={() => handleFinishSprint()}
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[42px] sm:min-h-[34px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all active:scale-95 shadow-sm"
                title="Finish session and view full statistics report"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Finish Run</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => startNewSprint()}
              className="inline-flex items-center gap-1.5 px-3 min-h-[42px] sm:min-h-[34px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold transition-all active:scale-95"
              title="Generate new random sprint (Tab)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Next Random</span>
            </button>

            <button
              type="button"
              onClick={handleRetrySameText}
              className="inline-flex items-center gap-1.5 px-3 min-h-[42px] sm:min-h-[34px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold transition-all active:scale-95"
              title="Restart from beginning with the exact same text"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Retry Same Text</span>
            </button>

            <button
              type="button"
              onClick={() => setShowKeyboard(!showKeyboard)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[42px] sm:min-h-[34px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold transition-all"
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>{showKeyboard ? 'Hide Keys' : 'Show Keys'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`inline-flex items-center gap-1 px-3 min-h-[42px] sm:min-h-[34px] rounded-xl font-semibold transition-all ${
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
              className="inline-flex items-center gap-1 px-3 min-h-[42px] sm:min-h-[34px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold transition-all"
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
