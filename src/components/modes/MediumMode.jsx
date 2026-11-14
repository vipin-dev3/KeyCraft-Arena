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
  AlertCircle
} from 'lucide-react';
import VirtualKeyboard from '../keyboard/VirtualKeyboard';
import TelemetryDashboard from '../telemetry/TelemetryDashboard';
import soundEngine from '../../utils/soundEngine';
import { intermediateSentences, intermediateParagraphs } from '../../data/typingContent';
import { recordSessionResult } from '../../utils/storage';

export default function MediumMode({
  customContent = null,
  onOpenBadges = () => {},
  onChangeMode = () => {},
}) {
  // Configurable sprint duration: 60s (default) or 30s
  const [sprintDuration, setSprintDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Text content generation
  const [sentencePool, setSentencePool] = useState([]);
  const [targetText, setTargetText] = useState('');
  const [inputCharIndex, setInputCharIndex] = useState(0);
  const [historyChars, setHistoryChars] = useState([]); // [{ char, expected, isCorrect, timestamp }]

  // Combo & Momentum mechanics
  const [comboMultiplier, setComboMultiplier] = useState(1); // 1x, 2x, 4x
  const [consecutiveCleanWords, setConsecutiveCleanWords] = useState(0);
  const [momentumProgress, setMomentumProgress] = useState(0); // 0 to 100%
  const [maxComboAchieved, setMaxComboAchieved] = useState(1);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [screenShake, setScreenShake] = useState(false);

  // Performance telemetry states
  const [timelineData, setTimelineData] = useState([]); // [{ second, wpm, rawWpm, errors }]
  const [errorKeysMap, setErrorKeysMap] = useState({});
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [activeKey, setActiveKey] = useState('');

  const timerRef = useRef(null);
  const sampleIntervalRef = useRef(null);
  const containerRef = useRef(null);

  // Initialize randomized sentence corpus
  const generateSprintText = useCallback(() => {
    if (customContent && customContent.length > 0) {
      if (typeof customContent[0] === 'string') {
        return customContent.join(' ');
      }
      return customContent.map(c => c.fullSentence || c.word).join(' ');
    }

    // Shuffle and join 4 varied sentences
    const shuffled = [...intermediateSentences].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4).join(' ');
  }, [customContent]);

  // Reset or Start Sprint
  const startNewSprint = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (sampleIntervalRef.current) clearInterval(sampleIntervalRef.current);

    const newText = generateSprintText();
    setTargetText(newText);
    setInputCharIndex(0);
    setHistoryChars([]);
    setTimeLeft(sprintDuration);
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
  }, [generateSprintText, sprintDuration]);

  // Initial mount
  useEffect(() => {
    startNewSprint();
  }, [startNewSprint]);

  // Live real-time stats calculation
  const stats = useMemo(() => {
    const elapsedSeconds = Math.max(1, sprintDuration - timeLeft);
    const totalTyped = historyChars.length;
    const correctTyped = historyChars.filter(c => c.isCorrect).length;
    const errorCount = totalTyped - correctTyped;

    const accuracy = totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;
    // Standard WPM: (correct keystrokes / 5) / (elapsedMinutes)
    const netWpm = Math.max(0, Math.round((correctTyped / 5) / (elapsedSeconds / 60)));
    const rawWpm = Math.max(0, Math.round((totalTyped / 5) / (elapsedSeconds / 60)));

    // Consistency formula based on timeline pace variation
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
      durationSeconds: elapsedSeconds,
      totalKeystrokes: totalTyped,
      correctKeystrokes: correctTyped,
      errorKeystrokes: errorCount,
      timelineData,
      errorKeys: errorKeysMap,
      maxCombo: maxComboAchieved,
      mode: 'medium',
    };
  }, [sprintDuration, timeLeft, historyChars, timelineData, errorKeysMap, maxComboAchieved]);

  // Finish Sprint logic
  const handleFinishSprint = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (sampleIntervalRef.current) clearInterval(sampleIntervalRef.current);
    setIsFinished(true);
    soundEngine.playSuccessFanfare();

    // Record session into persistent storage
    recordSessionResult({
      mode: 'medium',
      netWpm: stats.netWpm,
      rawWpm: stats.rawWpm,
      accuracy: stats.accuracy,
      maxCombo: maxComboAchieved,
      errorKeys: errorKeysMap,
      wordsCount: Math.round(stats.correctKeystrokes / 5),
    });
  }, [stats, maxComboAchieved, errorKeysMap]);

  // Timer Tick
  useEffect(() => {
    if (!isStarted || isFinished) return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleFinishSprint();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Timeline telemetry sampling every second
    sampleIntervalRef.current = setInterval(() => {
      setTimelineData(prev => {
        const currentElapsed = sprintDuration - (timeLeft - 1);
        return [
          ...prev,
          {
            second: Math.max(1, currentElapsed),
            wpm: stats.netWpm,
            rawWpm: stats.rawWpm,
            errors: stats.errorKeystrokes,
          }
        ];
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (sampleIntervalRef.current) clearInterval(sampleIntervalRef.current);
    };
  }, [isStarted, isFinished, sprintDuration, timeLeft, stats.netWpm, stats.rawWpm, stats.errorKeystrokes, handleFinishSprint]);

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

    // Handle Backspace
    if (e.key === 'Backspace') {
      e.preventDefault();
      if (inputCharIndex > 0) {
        soundEngine.playKeyClick('backspace');
        setInputCharIndex(prev => prev - 1);
        setHistoryChars(prev => prev.slice(0, prev.length - 1));
      }
      return;
    }

    // Only process single printable characters
    if (e.key.length !== 1) return;
    e.preventDefault();

    // Start timer on very first keystroke
    if (!isStarted) {
      setIsStarted(true);
    }

    const typedChar = e.key;
    const expectedChar = targetText[inputCharIndex];

    setActiveKey(typedChar);
    setTimeout(() => setActiveKey(''), 150);

    const isMatch = typedChar === expectedChar;

    if (isMatch) {
      // Correct keystroke!
      soundEngine.playKeyClick(typedChar === ' ' ? 'space' : 'normal');

      setCurrentStreak(prev => prev + 1);

      // Advance combo and momentum on spacebar / end of word
      if (typedChar === ' ' || inputCharIndex === targetText.length - 1) {
        setConsecutiveCleanWords(prevWords => {
          const nextCount = prevWords + 1;
          // Momentum steps: 3 words -> 2x, 7 words -> 4x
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
      // Mistake / Typo!
      soundEngine.playErrorThud();

      // Trigger subtle screen shake & reset combo
      setScreenShake(true);
      setTimeout(() => setScreenShake(false), 300);

      setComboMultiplier(1);
      setConsecutiveCleanWords(0);
      setMomentumProgress(0);
      setCurrentStreak(0);

      // Record problematic key
      setErrorKeysMap(prev => ({
        ...prev,
        [expectedChar.toLowerCase()]: (prev[expectedChar.toLowerCase()] || 0) + 1
      }));

      setHistoryChars(prev => [
        ...prev,
        { char: typedChar, expected: expectedChar, isCorrect: false, timestamp: Date.now() }
      ]);
    }

    const nextIndex = inputCharIndex + 1;
    setInputCharIndex(nextIndex);

    // Check if entire text completed
    if (nextIndex >= targetText.length) {
      handleFinishSprint();
    }
  }, [
    isFinished,
    isStarted,
    inputCharIndex,
    targetText,
    comboMultiplier,
    startNewSprint,
    handleFinishSprint
  ]);

  // Window key listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Next expected char for virtual keyboard
  const nextChar = targetText[inputCharIndex] || '';

  // Render Telemetry Dashboard if session finished
  if (isFinished) {
    return (
      <TelemetryDashboard
        stats={stats}
        onRestart={startNewSprint}
        onChangeMode={onChangeMode}
        onOpenBadges={onOpenBadges}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={`w-full max-w-4xl mx-auto flex flex-col gap-6 transition-transform duration-75 ${
        screenShake ? 'animate-shake' : ''
      }`}
    >
      {/* Top Arcade HUD */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Timer */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Timer className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Time Left
            </div>
            <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">
              {timeLeft}s
            </div>
          </div>
        </div>

        {/* Live WPM */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Current WPM
            </div>
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
              {stats.netWpm}
            </div>
          </div>
        </div>

        {/* Live Accuracy */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Accuracy
            </div>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
              {stats.accuracy}%
            </div>
          </div>
        </div>

        {/* Combo Multiplier & Streak */}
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

      {/* Momentum Energy Bar */}
      <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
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

        {/* Progress track */}
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
          <motion.div
            animate={{ width: `${momentumProgress}%` }}
            transition={{ ease: 'easeOut', duration: 0.2 }}
            className={`h-full rounded-full transition-colors ${
              comboMultiplier >= 4
                ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500'
                : comboMultiplier >= 2
                ? 'bg-gradient-to-r from-blue-500 to-emerald-400'
                : 'bg-blue-500'
            }`}
          />
        </div>
      </div>

      {/* Text Sprint Stream Box */}
      <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm relative focus-within:ring-2 focus-within:ring-blue-500/20">
        {!isStarted && (
          <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            <span>Type any key to begin 60s sprint</span>
          </div>
        )}

        <div className="font-sans text-xl sm:text-2xl leading-relaxed tracking-wide select-none">
          {targetText.split('').map((char, index) => {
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
                {/* Smooth Animated Caret Indicator */}
                {isCurrent && (
                  <span className="caret-smooth text-blue-600 dark:text-blue-400 -ml-0.5 mr-0.5" />
                )}
                {char}
              </span>
            );
          })}
        </div>

        {/* Controls footer */}
        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={startNewSprint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Sprint</span>
              <kbd className="text-[10px] opacity-70 bg-black/5 dark:bg-white/10 px-1 rounded">Tab</kbd>
            </button>

            <button
              type="button"
              onClick={() => setShowKeyboard(!showKeyboard)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold transition-all"
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>{showKeyboard ? 'Hide Keyboard' : 'Show Keyboard'}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span>Duration:</span>
            <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
              <button
                type="button"
                onClick={() => { setSprintDuration(30); setTimeLeft(30); }}
                className={`px-2.5 py-1 text-xs font-semibold ${sprintDuration === 30 ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
              >
                30s
              </button>
              <button
                type="button"
                onClick={() => { setSprintDuration(60); setTimeLeft(60); }}
                className={`px-2.5 py-1 text-xs font-semibold ${sprintDuration === 60 ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
              >
                60s
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Virtual Keyboard for Finger Training */}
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
        />
      )}
    </div>
  );
}
