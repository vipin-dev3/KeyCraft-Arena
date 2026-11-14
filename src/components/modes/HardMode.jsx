import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Clock,
  FileText,
  ShieldAlert,
  RotateCcw,
  Gauge,
  Target,
  Activity,
  Terminal,
  Moon,
  Sun,
  Keyboard,
  CheckCircle2,
  AlertTriangle,
  Award
} from 'lucide-react';
import TelemetryDashboard from '../telemetry/TelemetryDashboard';
import VirtualKeyboard from '../keyboard/VirtualKeyboard';
import GhostRacerTrack from '../race/GhostRacerTrack';
import CertificateModal from '../modals/CertificateModal';
import WeakKeyDrillModal from '../telemetry/WeakKeyDrillModal';
import soundEngine from '../../utils/soundEngine';
import { hardProsePassages, hardCodeSnippets } from '../../data/typingContent';
import { recordSessionResult, getStoredStats } from '../../utils/storage';
import { userAuth } from '../../utils/userAuth';

export default function HardMode({
  customContent = null,
  onOpenBadges = () => {},
  onChangeMode = () => {},
}) {
  const activeUser = userAuth.getActiveUser();

  // Sub-modes: 'timed', 'words', 'code'
  const [subMode, setSubMode] = useState('timed');
  const [timedDuration, setTimedDuration] = useState(30);
  const [wordCountGoal, setWordCountGoal] = useState(25);
  const [codeIndex, setCodeIndex] = useState(0);

  // Hardcore / Sudden death toggle
  const [suddenDeath, setSuddenDeath] = useState(false);
  const [suddenDeathFailed, setSuddenDeathFailed] = useState(false);

  // Layout & Heatmap
  const [keyboardLayout, setKeyboardLayout] = useState(activeUser?.keyboardLayout || 'qwerty');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);

  // Modals
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isDrillOpen, setIsDrillOpen] = useState(false);

  // Runtime typing states
  const [targetText, setTargetText] = useState('');
  const [inputIndex, setInputIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [activeKey, setActiveKey] = useState('');

  // Telemetry metrics
  const [timelineData, setTimelineData] = useState([]);
  const [errorKeysMap, setErrorKeysMap] = useState({});
  const [startTime, setStartTime] = useState(null);

  const timerRef = useRef(null);
  const sampleRef = useRef(null);

  // Text generator based on active submode
  const generateTargetText = useCallback(() => {
    if (customContent && customContent.length > 0) {
      if (typeof customContent[0] === 'string') return customContent.join(' ');
      return customContent.map(c => c.code || c.fullSentence || c.word).join(' ');
    }

    if (subMode === 'code') {
      const snippet = hardCodeSnippets[codeIndex % hardCodeSnippets.length];
      return snippet.code;
    }

    if (subMode === 'words') {
      const allWords = hardProsePassages.join(' ').split(/\s+/);
      const start = Math.floor(Math.random() * Math.max(1, allWords.length - wordCountGoal - 10));
      return allWords.slice(start, start + wordCountGoal).join(' ');
    }

    const randomIndex = Math.floor(Math.random() * hardProsePassages.length);
    return hardProsePassages[randomIndex];
  }, [customContent, subMode, codeIndex, wordCountGoal]);

  // Reset or Start Run
  const restartRun = useCallback((overrideText = null) => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (sampleRef.current) clearInterval(sampleRef.current);

    const text = typeof overrideText === 'string' ? overrideText : generateTargetText();
    setTargetText(text);
    setInputIndex(0);
    setHistory([]);
    setIsStarted(false);
    setIsFinished(false);
    setSuddenDeathFailed(false);
    setTimeLeft(timedDuration);
    setTimelineData([]);
    setErrorKeysMap({});
    setStartTime(null);
    setActiveKey('');
  }, [generateTargetText, timedDuration]);

  useEffect(() => {
    restartRun();
  }, [restartRun, subMode, timedDuration, wordCountGoal, codeIndex]);

  // Compute live stats
  const stats = useMemo(() => {
    const elapsedSeconds = startTime
      ? Math.max(1, Math.round((Date.now() - startTime) / 1000))
      : 1;

    const totalTyped = history.length;
    const correctTyped = history.filter(h => h.isCorrect).length;
    const errorCount = totalTyped - correctTyped;

    const accuracy = totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;
    const netWpm = Math.max(0, Math.round((correctTyped / 5) / (elapsedSeconds / 60)));
    const rawWpm = Math.max(0, Math.round((totalTyped / 5) / (elapsedSeconds / 60)));

    let consistency = 96;
    if (timelineData.length >= 3) {
      const wpms = timelineData.map(d => d.wpm);
      const mean = wpms.reduce((a, b) => a + b, 0) / wpms.length;
      if (mean > 5) {
        const variance = wpms.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / wpms.length;
        const stdDev = Math.sqrt(variance);
        consistency = Math.max(35, Math.min(100, Math.round(100 - (stdDev / mean) * 80)));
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
      maxCombo: 1,
      mode: 'hard',
      isCodeMode: subMode === 'code',
      isSuddenDeath: suddenDeath,
    };
  }, [startTime, history, timelineData, errorKeysMap, subMode, suddenDeath]);

  // Ghost Racer Calculation
  const ghostPacerWpm = activeUser?.ghostPacerWpm || 75;
  const playerProgress = targetText.length > 0 ? (inputIndex / targetText.length) * 100 : 0;
  const totalTargetWords = Math.max(1, targetText.split(/\s+/).length);
  const ghostWordsTyped = (stats.durationSeconds / 60) * ghostPacerWpm;
  const ghostProgress = isStarted ? Math.min(100, (ghostWordsTyped / totalTargetWords) * 100) : 0;

  // Complete Run
  const handleFinish = useCallback((isFailedSuddenDeath = false) => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (sampleRef.current) clearInterval(sampleRef.current);
    setIsFinished(true);

    if (isFailedSuddenDeath) {
      setSuddenDeathFailed(true);
      soundEngine.playErrorThud();
    } else {
      soundEngine.playSuccessFanfare();
    }

    recordSessionResult({
      mode: 'hard',
      netWpm: stats.netWpm,
      rawWpm: stats.rawWpm,
      accuracy: isFailedSuddenDeath ? Math.max(0, stats.accuracy - 10) : stats.accuracy,
      errorKeys: errorKeysMap,
      wordsCount: Math.round(stats.correctKeystrokes / 5),
      isCodeMode: subMode === 'code',
      isSuddenDeath: suddenDeath && !isFailedSuddenDeath,
    });
  }, [stats, errorKeysMap, subMode, suddenDeath]);

  // Timer Tick
  useEffect(() => {
    if (!isStarted || isFinished || subMode !== 'timed') return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleFinish(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isStarted, isFinished, subMode, handleFinish]);

  // Telemetry Timeline Sampling
  useEffect(() => {
    if (!isStarted || isFinished) return;

    sampleRef.current = setInterval(() => {
      const elapsed = startTime ? Math.max(1, Math.round((Date.now() - startTime) / 1000)) : 1;
      setTimelineData(prev => [
        ...prev,
        {
          second: elapsed,
          wpm: stats.netWpm,
          rawWpm: stats.rawWpm,
          errors: stats.errorKeystrokes,
        }
      ]);
    }, 1000);

    return () => {
      if (sampleRef.current) clearInterval(sampleRef.current);
    };
  }, [isStarted, isFinished, startTime, stats.netWpm, stats.rawWpm, stats.errorKeystrokes]);

  // Key Event Processor
  const handleKeyDown = useCallback((e) => {
    if (isFinished) {
      if (e.key === 'Enter') {
        e.preventDefault();
        restartRun();
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      restartRun();
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      restartRun();
      return;
    }

    if (e.ctrlKey || e.altKey || e.metaKey) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (suddenDeath) {
        soundEngine.playErrorThud();
        return;
      }
      if (inputIndex > 0) {
        soundEngine.playKeyClick('backspace');
        setInputIndex(prev => prev - 1);
        setHistory(prev => prev.slice(0, prev.length - 1));
      }
      return;
    }

    let typedChar = e.key;
    if (e.key === 'Enter') {
      typedChar = '\n';
    }

    if (typedChar.length !== 1) return;
    e.preventDefault();

    if (!isStarted) {
      setIsStarted(true);
      setStartTime(Date.now());
    }

    const expectedChar = targetText[inputIndex];
    setActiveKey(typedChar === '\n' ? 'Enter' : typedChar);
    setTimeout(() => setActiveKey(''), 150);

    const isMatch = typedChar === expectedChar;

    if (isMatch) {
      if (typedChar === ' ') soundEngine.playKeyClick('space');
      else if (typedChar === '\n') soundEngine.playKeyClick('enter');
      else soundEngine.playKeyClick('normal');

      setHistory(prev => [
        ...prev,
        { char: typedChar, expected: expectedChar, isCorrect: true, timestamp: Date.now() }
      ]);
    } else {
      soundEngine.playErrorThud();

      if (suddenDeath) {
        setHistory(prev => [
          ...prev,
          { char: typedChar, expected: expectedChar, isCorrect: false, timestamp: Date.now() }
        ]);
        handleFinish(true);
        return;
      }

      setErrorKeysMap(prev => ({
        ...prev,
        [expectedChar]: (prev[expectedChar] || 0) + 1
      }));

      setHistory(prev => [
        ...prev,
        { char: typedChar, expected: expectedChar, isCorrect: false, timestamp: Date.now() }
      ]);
    }

    const nextIdx = inputIndex + 1;
    setInputIndex(nextIdx);

    if (nextIdx >= targetText.length) {
      handleFinish(false);
    }
  }, [
    isFinished,
    isStarted,
    inputIndex,
    targetText,
    suddenDeath,
    restartRun,
    handleFinish
  ]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const nextChar = targetText[inputIndex] || '';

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

        {suddenDeathFailed && (
          <div className="max-w-4xl mx-auto mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <div>
                <strong className="block text-sm">Sudden Death Failed</strong>
                <span className="text-xs opacity-90">Typo registered. Accuracy penalty applied.</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => restartRun()}
              className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
            >
              Retry
            </button>
          </div>
        )}

        <TelemetryDashboard
          stats={stats}
          onRestart={() => restartRun()}
          onChangeMode={onChangeMode}
          onOpenBadges={onOpenBadges}
        />

        <CertificateModal
          isOpen={isCertificateOpen}
          onClose={() => setIsCertificateOpen(false)}
          latestStats={stats}
          activeMode="hard"
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-5 font-mono select-none">
      {/* Submode Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setSubMode('timed')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              subMode === 'timed'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-900 shadow-sm'
                : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Timed</span>
          </button>

          <button
            type="button"
            onClick={() => setSubMode('words')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              subMode === 'words'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-900 shadow-sm'
                : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Words</span>
          </button>

          <button
            type="button"
            onClick={() => setSubMode('code')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              subMode === 'code'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-900 shadow-sm'
                : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Code Syntax</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          {subMode === 'timed' && (
            <div className="flex items-center gap-1 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              {[15, 30, 60].map(duration => (
                <button
                  key={duration}
                  type="button"
                  onClick={() => setTimedDuration(duration)}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] ${
                    timedDuration === duration
                      ? 'bg-sky-500 text-white dark:text-slate-900'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {duration}s
                </button>
              ))}
            </div>
          )}

          {subMode === 'words' && (
            <div className="flex items-center gap-1 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              {[25, 50, 100].map(words => (
                <button
                  key={words}
                  type="button"
                  onClick={() => setWordCountGoal(words)}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] ${
                    wordCountGoal === words
                      ? 'bg-sky-500 text-white dark:text-slate-900'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {words}
                </button>
              ))}
            </div>
          )}

          {subMode === 'code' && (
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-[11px] text-slate-500">Snippet:</span>
              <button
                type="button"
                onClick={() => setCodeIndex(prev => (prev + 1) % hardCodeSnippets.length)}
                className="font-bold text-sky-600 dark:text-sky-400 hover:underline"
              >
                {hardCodeSnippets[codeIndex % hardCodeSnippets.length].title}
              </button>
            </div>
          )}

          {/* Sudden Death */}
          <button
            type="button"
            onClick={() => setSuddenDeath(!suddenDeath)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-bold text-xs transition-all ${
              suddenDeath
                ? 'bg-rose-500 text-white border-rose-600 shadow-sm animate-pulse'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-rose-500'
            }`}
            title="Typo ends run immediately, Backspace disabled"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Sudden Death</span>
          </button>
        </div>
      </div>

      {/* Ghost Racer Duel Track */}
      <GhostRacerTrack
        playerProgress={playerProgress}
        ghostProgress={ghostProgress}
        playerWpm={stats.netWpm}
        ghostWpm={ghostPacerWpm}
        playerName={activeUser?.username || 'You'}
        isStarted={isStarted}
      />

      {/* Telemetry Live Bar */}
      <div className="flex items-center justify-between px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">WPM:</span>
            <span className="text-lg font-bold text-sky-600 dark:text-sky-400 font-mono">
              {stats.netWpm}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400">ACC:</span>
            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 font-mono">
              {stats.accuracy}%
            </span>
          </div>

          {subMode === 'timed' && (
            <div className="flex items-center gap-2">
              <span className="text-slate-400">TIME:</span>
              <span className="text-lg font-bold text-slate-800 dark:text-slate-200 font-mono">
                {timeLeft}s
              </span>
            </div>
          )}

          {subMode === 'words' && (
            <div className="flex items-center gap-2">
              <span className="text-slate-400">PROGRESS:</span>
              <span className="text-lg font-bold text-slate-800 dark:text-slate-200 font-mono">
                {Math.round((inputIndex / targetText.length) * 100)}%
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsDrillOpen(true)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            title="Targeted Weak-Key Drill"
          >
            <Target className="w-4 h-4 text-amber-500" />
          </button>
          <button
            type="button"
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`p-1.5 rounded-lg ${showHeatmap ? 'text-rose-500 bg-rose-50 dark:bg-rose-950/40' : 'text-slate-500'}`}
            title="Toggle error heatmap on keyboard"
          >
            <Activity className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => restartRun()}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            title="Reset test (Tab or Esc)"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowKeyboard(!showKeyboard)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            title="Toggle keyboard"
          >
            <Keyboard className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Monospace Code / Prose Focus Canvas */}
      <div className="relative w-full p-8 rounded-3xl bg-slate-950 text-slate-100 border border-slate-800 shadow-2xl font-mono text-base sm:text-lg leading-relaxed overflow-x-auto whitespace-pre-wrap selection:bg-transparent">
        {targetText.split('').map((char, idx) => {
          const isTyped = idx < inputIndex;
          const isCurrent = idx === inputIndex;
          const hist = history[idx];

          let colorClass = 'text-slate-600';
          if (isTyped) {
            colorClass = hist?.isCorrect ? 'text-slate-100' : 'text-rose-400 bg-rose-950/80 underline';
          } else if (isCurrent) {
            colorClass = 'text-sky-400';
          }

          return (
            <span key={idx} className={`relative ${colorClass}`}>
              {isCurrent && (
                <span className="caret-smooth text-sky-400 -ml-0.5 mr-0.5" />
              )}
              {char === '\n' ? (
                <>
                  <span className="opacity-30 text-xs">↵</span>
                  {'\n'}
                </>
              ) : (
                char
              )}
            </span>
          );
        })}
      </div>

      {/* Virtual Keyboard */}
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
        onLaunchDrill={(drillText) => restartRun(drillText)}
      />
    </div>
  );
}
