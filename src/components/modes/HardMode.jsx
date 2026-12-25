import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Clock,
  FileText,
  ShieldAlert,
  RotateCcw,
  Target,
  Activity,
  Keyboard,
  CheckCircle2,
  AlertTriangle,
  Award,
  Zap,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronLeft,
  Palette,
  Binary,
  Copy,
  Check,
  WrapText,
  Terminal,
  Moon
} from 'lucide-react';
import TelemetryDashboard from '../telemetry/TelemetryDashboard';
import VirtualKeyboard from '../keyboard/VirtualKeyboard';
import GhostRacerTrack from '../race/GhostRacerTrack';
import CertificateModal from '../modals/CertificateModal';
import WeakKeyDrillModal from '../telemetry/WeakKeyDrillModal';
import soundEngine from '../../utils/soundEngine';
import {
  hardProsePassages,
  hardCodeSnippets,
  PROGRAMMING_LANGUAGES,
  DEVELOPER_SYMBOLS_DRILLS,
  generateWeakKeyPracticeText
} from '../../data/typingContent';
import { recordSessionResult, getStoredStats } from '../../utils/storage';
import { userAuth } from '../../utils/userAuth';

// ----------------------------------------------------
// Pro IDE Themes Configuration
// ----------------------------------------------------
const IDE_THEMES = {
  vscode: {
    id: 'vscode',
    name: 'VS Code Dark Modern',
    icon: Code,
    swatch: 'bg-sky-500',
    canvasBg: 'bg-[#0d1117]',
    canvasBorder: 'border-[#30363d]',
    untyped: 'text-[#6e7681]',
    correct: 'text-[#e6edf3]',
    error: 'text-[#f85149] bg-[#490202]/90 underline decoration-[#f85149]',
    current: 'text-[#58a6ff]',
    tokens: {
      keyword: 'text-[#79c0ff]',
      operator: 'text-[#ffd700]',
      string: 'text-[#a5d6ff]',
      number: 'text-[#ffab70]',
      comment: 'text-[#8b949e] italic',
      default: 'text-[#8b949e]'
    },
    headerBg: 'bg-[#161b22] border-[#30363d]',
    caretColor: 'text-[#58a6ff]'
  },
  matrix: {
    id: 'matrix',
    name: 'Matrix Phosphor',
    icon: Terminal,
    swatch: 'bg-emerald-500',
    canvasBg: 'bg-[#040a05]',
    canvasBorder: 'border-[#166534]',
    untyped: 'text-[#14532d]',
    correct: 'text-[#22c55e] [text-shadow:0_0_8px_rgba(34,197,94,0.6)]',
    error: 'text-[#ef4444] bg-[#450a0a]/90 underline decoration-rose-500',
    current: 'text-[#4ade80] [text-shadow:0_0_10px_rgba(74,222,128,0.9)]',
    tokens: {
      keyword: 'text-[#4ade80] font-semibold',
      operator: 'text-[#86efac] font-bold',
      string: 'text-[#a7f3d0]',
      number: 'text-[#6ee7b7]',
      comment: 'text-[#166534] italic',
      default: 'text-[#15803d]'
    },
    headerBg: 'bg-[#061509] border-[#166534]',
    caretColor: 'text-[#4ade80]'
  },
  dracula: {
    id: 'dracula',
    name: 'Dracula Night',
    icon: Moon,
    swatch: 'bg-purple-500',
    canvasBg: 'bg-[#1e1e2e]',
    canvasBorder: 'border-[#313244]',
    untyped: 'text-[#585b70]',
    correct: 'text-[#cdd6f4]',
    error: 'text-[#f38ba8] bg-[#450a0a]/90 underline decoration-[#f38ba8]',
    current: 'text-[#f5c2e7]',
    tokens: {
      keyword: 'text-[#ff79c6]',
      operator: 'text-[#bd93f9]',
      string: 'text-[#f1fa8c]',
      number: 'text-[#ffb86c]',
      comment: 'text-[#6272a4] italic',
      default: 'text-[#6c7086]'
    },
    headerBg: 'bg-[#181825] border-[#313244]',
    caretColor: 'text-[#f5c2e7]'
  },
  paperwhite: {
    id: 'paperwhite',
    name: 'Paperwhite Editorial',
    icon: FileText,
    swatch: 'bg-slate-400',
    canvasBg: 'bg-[#fcfbf9]',
    canvasBorder: 'border-[#e2e8f0]',
    untyped: 'text-[#94a3b8]',
    correct: 'text-[#09090b] font-semibold',
    error: 'text-[#dc2626] bg-[#fee2e2] underline decoration-rose-600',
    current: 'text-[#2563eb]',
    tokens: {
      keyword: 'text-[#2563eb] font-semibold',
      operator: 'text-[#d97706] font-bold',
      string: 'text-[#059669]',
      number: 'text-[#7c3aed]',
      comment: 'text-[#94a3b8] italic',
      default: 'text-[#64748b]'
    },
    headerBg: 'bg-[#f1f5f9] border-[#cbd5e1]',
    caretColor: 'text-[#2563eb]'
  }
};

// ----------------------------------------------------
// Fast Syntax Tokenizer for Code & Symbol Snippets
// ----------------------------------------------------
function tokenizeSnippet(text) {
  if (!text) return [];
  const tokens = new Array(text.length).fill('default');

  // Comments: // ... or # ... or -- ...
  const commentRegex = /(\/\/[^\n]*|#[^\n]*|--[^\n]*)/g;
  let match;
  while ((match = commentRegex.exec(text)) !== null) {
    for (let i = match.index; i < match.index + match[0].length; i++) {
      tokens[i] = 'comment';
    }
  }

  // Strings: '...', "...", `...`
  const stringRegex = /('(?:\\'|[^'\n])*'|"(?:\\"|[^"\n])*"|`(?:\\`|[^`])*`)/g;
  while ((match = stringRegex.exec(text)) !== null) {
    for (let i = match.index; i < match.index + match[0].length; i++) {
      if (tokens[i] !== 'comment') tokens[i] = 'string';
    }
  }

  // Numbers
  const numRegex = /\b\d+(\.\d+)?\b/g;
  while ((match = numRegex.exec(text)) !== null) {
    for (let i = match.index; i < match.index + match[0].length; i++) {
      if (tokens[i] === 'default') tokens[i] = 'number';
    }
  }

  // Keywords
  const KEYWORDS = new Set([
    'import', 'export', 'from', 'default', 'function', 'return', 'const', 'let', 'var',
    'class', 'new', 'this', 'async', 'await', 'if', 'else', 'for', 'while', 'switch',
    'case', 'break', 'typeof', 'type', 'interface', 'extends', 'implements',
    'def', 'self', 'None', 'True', 'False', 'pub', 'fn', 'mut', 'impl', 'struct', 'enum',
    'match', 'package', 'SELECT', 'FROM', 'WHERE', 'JOIN', 'WITH', 'AS', 'ORDER', 'BY',
    'LIMIT', 'GROUP', 'OVER', 'PARTITION', 'val', 'int', 'str', 'bool', 'float', 'usize',
    'i64', 'Option', 'Result', 'Ok', 'Err', 'Arc', 'Mutex', 'echo', 'trap', 'curl'
  ]);
  const wordRegex = /\b[a-zA-Z_][a-zA-Z0-9_]*\b/g;
  while ((match = wordRegex.exec(text)) !== null) {
    if (KEYWORDS.has(match[0])) {
      for (let i = match.index; i < match.index + match[0].length; i++) {
        if (tokens[i] === 'default') tokens[i] = 'keyword';
      }
    }
  }

  // Brackets & Operators
  const bracketOps = /([{}()[\]]|=>|===|!==|==|!=|&&|\|\||\?\.|\?\?|->|::|;|,|\+|-|\*|\/|=|<|>)/g;
  while ((match = bracketOps.exec(text)) !== null) {
    for (let i = match.index; i < match.index + match[0].length; i++) {
      if (tokens[i] === 'default') tokens[i] = 'operator';
    }
  }

  return tokens;
}

export default function HardMode({
  customContent = null,
  onOpenBadges = () => {},
  onChangeMode = () => {},
  onNavigateHome: _onNavigateHome = () => {},
  onOpenStats = null,
  activeUser = null,
}) {
  const currentActiveUser = activeUser || userAuth.getActiveUser();

  // Sub-modes: 'timed', 'words', 'code', 'symbols'
  const [subMode, setSubMode] = useState('code');
  const [timedDuration, setTimedDuration] = useState(30);
  const [wordCountGoal, setWordCountGoal] = useState(25);
  const [codeLangFilter, setCodeLangFilter] = useState('all');
  const [codeIndex, setCodeIndex] = useState(0);
  const [symbolIndex, setSymbolIndex] = useState(0);

  // Pro IDE & Visual Themes
  const [ideTheme, setIdeTheme] = useState(() => {
    try {
      return localStorage.getItem('keycraft_pro_ide_theme') || 'vscode';
    } catch {
      return 'vscode';
    }
  });

  // Caret Styles: 'line', 'block', 'underline'
  const [caretStyle, setCaretStyle] = useState(() => {
    try {
      return localStorage.getItem('keycraft_pro_caret') || 'line';
    } catch {
      return 'line';
    }
  });

  // Pro Challenges: Strict 98% Gate, Zen Blind Mode, Sudden Death
  const [isStrictAccuracy, setIsStrictAccuracy] = useState(() => {
    try {
      return localStorage.getItem('keycraft_pro_strict_accuracy') === 'true';
    } catch {
      return false;
    }
  });
  const [isZenMode, setIsZenMode] = useState(() => {
    try {
      return localStorage.getItem('keycraft_pro_zen_mode') === 'true';
    } catch {
      return false;
    }
  });
  const [suddenDeath, setSuddenDeath] = useState(false);
  const [suddenDeathFailed, setSuddenDeathFailed] = useState(false);
  const [strictGateViolated, setStrictGateViolated] = useState(false);

  // Accurate Keystroke & Mistake Accounting (preserves mistakes even if corrected with Backspace)
  const [totalAttemptsCount, setTotalAttemptsCount] = useState(0);
  const [totalMistakesCount, setTotalMistakesCount] = useState(0);
  const totalAttemptsRef = useRef(0);
  const totalMistakesRef = useRef(0);

  // Layout & Heatmap
  const [keyboardLayout, setKeyboardLayout] = useState(activeUser?.keyboardLayout || 'qwerty');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [wrapCodeLines, setWrapCodeLines] = useState(true);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // Ghost Racer Setup (Pro Speeds: 80, 100, 120, 140 WPM)
  const PRO_SPEED_PRESETS = useMemo(() => [
    { label: 'Senior', wpm: 80 },
    { label: 'Staff', wpm: 100 },
    { label: 'Principal', wpm: 120 },
    { label: 'Grandmaster', wpm: 140 },
  ], []);

  const [ghostPacerWpm, setGhostPacerWpm] = useState(() => {
    try {
      const saved = localStorage.getItem('keycraft_pro_ghost_wpm');
      return saved ? parseInt(saved, 10) : 80;
    } catch {
      return 80;
    }
  });

  const PRO_PLAYER_AVATARS = useMemo(() => [
    { id: 'ninja', emoji: '🥷', label: 'Syntax Ninja' },
    { id: 'hacker', emoji: '💻', label: 'Hacker Console' },
    { id: 'falcon', emoji: '🦅', label: 'Terminal Falcon' },
    { id: 'jet', emoji: '✈️', label: 'Quantum Jet' },
    { id: 'runner', emoji: '🏃', label: 'Sprinter' },
  ], []);

  const PRO_GHOST_AVATARS = useMemo(() => [
    { id: 'bot', emoji: '🤖', label: 'Cyber Bot' },
    { id: 'lightning', emoji: '⚡', label: 'Volt Spark' },
    { id: 'alien', emoji: '👾', label: 'Bug Hunter' },
    { id: 'ghost', emoji: '👻', label: 'Phantom Ghost' },
  ], []);

  const [playerAvatar, setPlayerAvatar] = useState(() => {
    try {
      return localStorage.getItem('keycraft_pro_player_avatar') || '🥷';
    } catch {
      return '🥷';
    }
  });

  const [ghostAvatar, setGhostAvatar] = useState(() => {
    try {
      return localStorage.getItem('keycraft_pro_ghost_avatar') || '🤖';
    } catch {
      return '🤖';
    }
  });

  // Personal Best WPM from stored stats
  const storedUserStats = useMemo(() => getStoredStats(), []);
  const personalBestWpm = storedUserStats?.topNetWpm || 0;

  // Modals
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isDrillOpen, setIsDrillOpen] = useState(false);

  // Runtime typing states
  const [targetText, setTargetText] = useState(() => hardCodeSnippets[0]?.code || '');
  const [lastTargetText, setLastTargetText] = useState(() => hardCodeSnippets[0]?.code || '');
  const [snippetMeta, setSnippetMeta] = useState(() => ({
    title: hardCodeSnippets[0]?.title || 'Code Syntax',
    lang: hardCodeSnippets[0]?.langName || hardCodeSnippets[0]?.language || 'TypeScript',
  }));
  const [inputIndex, setInputIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [activeKey, setActiveKey] = useState('');

  // Live Key Latency Telemetry
  const [keystrokeLatencies, setKeystrokeLatencies] = useState([]);
  const [charLatencyMap, setCharLatencyMap] = useState({});
  const lastKeystrokeTimeRef = useRef(null);

  // Telemetry metrics
  const [timelineData, setTimelineData] = useState([]);
  const [errorKeysMap, setErrorKeysMap] = useState({});
  const [startTime, setStartTime] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const timerRef = useRef(null);
  const sampleRef = useRef(null);
  const hiddenInputRef = useRef(null);

  // Filtered code snippets based on selected language
  const filteredCodeSnippets = useMemo(() => {
    if (codeLangFilter === 'all') return hardCodeSnippets;
    return hardCodeSnippets.filter(s => s.language === codeLangFilter);
  }, [codeLangFilter]);

  // Generate target text based on active submode
  const generateTargetText = useCallback((overrides = {}) => {
    const activeSubMode = overrides.subMode ?? subMode;
    const activeTimed = overrides.timedDuration ?? timedDuration;
    const activeWords = overrides.wordCountGoal ?? wordCountGoal;
    const activeCodeFilter = overrides.codeLangFilter ?? codeLangFilter;
    const activeCodeIdx = overrides.codeIndex ?? codeIndex;
    const activeSymbolIdx = overrides.symbolIndex ?? symbolIndex;

    if (customContent && customContent.length > 0) {
      if (typeof customContent[0] === 'string') return customContent.join(' ');
      return customContent.map(c => c.code || c.fullSentence || c.word).join(' ');
    }

    if (activeSubMode === 'code') {
      const pool = activeCodeFilter === 'all'
        ? hardCodeSnippets
        : hardCodeSnippets.filter(s => s.language === activeCodeFilter);
      const list = pool.length > 0 ? pool : hardCodeSnippets;
      const snippet = list[activeCodeIdx % list.length];
      setSnippetMeta({ title: snippet.title, lang: snippet.langName || snippet.language });
      return snippet.code;
    }

    if (activeSubMode === 'symbols') {
      const drill = DEVELOPER_SYMBOLS_DRILLS[activeSymbolIdx % DEVELOPER_SYMBOLS_DRILLS.length];
      setSnippetMeta({ title: `Developer Symbols Drill #${(activeSymbolIdx % DEVELOPER_SYMBOLS_DRILLS.length) + 1}`, lang: 'Symbols & Brackets' });
      return drill;
    }

    if (activeSubMode === 'words') {
      const allWords = hardProsePassages.join(' ').split(/\s+/);
      const start = Math.floor(Math.random() * Math.max(1, allWords.length - activeWords - 10));
      setSnippetMeta({ title: `${activeWords}-Word Technical Sprint`, lang: 'Prose' });
      return allWords.slice(start, start + activeWords).join(' ');
    }

    const randomIndex = Math.floor(Math.random() * hardProsePassages.length);
    setSnippetMeta({ title: `${activeTimed}s Speed Sprint`, lang: 'Prose' });
    return hardProsePassages[randomIndex];
  }, [customContent, subMode, timedDuration, wordCountGoal, codeLangFilter, codeIndex, symbolIndex]);

  // Reset or Start Run
  const restartRun = useCallback((overrideText = null, overrides = {}) => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (sampleRef.current) clearInterval(sampleRef.current);

    const activeTimed = overrides.timedDuration ?? timedDuration;
    const text = typeof overrideText === 'string' ? overrideText : generateTargetText(overrides);
    setTargetText(text);
    setLastTargetText(text);
    setInputIndex(0);
    setHistory([]);
    setIsStarted(false);
    setIsFinished(false);
    setSuddenDeathFailed(false);
    setStrictGateViolated(false);
    setTimeLeft(activeTimed);
    setTimelineData([]);
    setErrorKeysMap({});
    setStartTime(null);
    setElapsedSeconds(0);
    setActiveKey('');
    setKeystrokeLatencies([]);
    setCharLatencyMap({});
    lastKeystrokeTimeRef.current = null;
    totalAttemptsRef.current = 0;
    totalMistakesRef.current = 0;
    setTotalAttemptsCount(0);
    setTotalMistakesCount(0);
  }, [generateTargetText, timedDuration]);

  // Compute live stats
  const stats = useMemo(() => {
    const activeElapsed = elapsedSeconds > 0 ? elapsedSeconds : 1;

    const totalTyped = history.length;
    const correctTyped = history.filter(h => h.isCorrect).length;
    const totalAttempted = Math.max(totalTyped, totalAttemptsCount);
    const mistakesCommitted = totalMistakesCount;

    // Accuracy score counts all mistakes, including any that were corrected afterwards
    const accuracy = totalAttempted > 0
      ? Math.max(0, Math.round(((totalAttempted - mistakesCommitted) / totalAttempted) * 100))
      : 100;
    const netWpm = totalAttempted > 0 ? Math.min(260, Math.max(0, Math.round((correctTyped / 5) / (activeElapsed / 60)))) : 0;
    const rawWpm = totalAttempted > 0 ? Math.min(260, Math.max(0, Math.round((totalAttempted / 5) / (activeElapsed / 60)))) : 0;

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

    const avgLatency = keystrokeLatencies.length > 0
      ? Math.round(keystrokeLatencies.reduce((a, b) => a + b, 0) / keystrokeLatencies.length)
      : 0;

    const slowestKeys = Object.entries(charLatencyMap)
      .filter(([, list]) => list.length >= 2)
      .map(([char, list]) => ({
        char,
        avg: Math.round(list.reduce((a, b) => a + b, 0) / list.length)
      }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 3);

    return {
      netWpm,
      rawWpm,
      accuracy,
      consistency,
      durationSeconds: activeElapsed,
      totalKeystrokes: totalAttempted,
      correctKeystrokes: correctTyped,
      errorKeystrokes: mistakesCommitted,
      timelineData,
      errorKeys: errorKeysMap,
      maxCombo: 1,
      mode: 'hard',
      isCodeMode: subMode === 'code' || subMode === 'symbols',
      isSuddenDeath: suddenDeath,
      avgLatency,
      slowestKeys,
    };
  }, [elapsedSeconds, history, timelineData, errorKeysMap, subMode, suddenDeath, keystrokeLatencies, charLatencyMap, totalAttemptsCount, totalMistakesCount]);

  // Ghost Racer Calculation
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

    // Check strict accuracy gate completion
    if (isStrictAccuracy && stats.accuracy < 98) {
      setStrictGateViolated(true);
    }

    recordSessionResult({
      mode: 'hard',
      netWpm: stats.netWpm,
      rawWpm: stats.rawWpm,
      accuracy: isFailedSuddenDeath ? Math.max(0, stats.accuracy - 10) : stats.accuracy,
      errorKeys: errorKeysMap,
      wordsCount: Math.round(stats.correctKeystrokes / 5),
      charactersCount: stats.totalKeystrokes,
      durationSeconds: stats.durationSeconds,
      isCodeMode: subMode === 'code' || subMode === 'symbols',
      isSuddenDeath: suddenDeath && !isFailedSuddenDeath,
      userId: currentActiveUser?.id,
    });
  }, [stats, errorKeysMap, subMode, suddenDeath, isStrictAccuracy, currentActiveUser]);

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
      setElapsedSeconds(elapsed);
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

    totalAttemptsRef.current += 1;
    setTotalAttemptsCount(prev => prev + 1);

    const now = performance.now();
    if (!isStarted) {
      setIsStarted(true);
      setStartTime(Date.now());
      lastKeystrokeTimeRef.current = now;
    } else if (lastKeystrokeTimeRef.current !== null) {
      const deltaMs = Math.round(now - lastKeystrokeTimeRef.current);
      if (deltaMs > 15 && deltaMs < 2500) {
        setKeystrokeLatencies(prev => [...prev.slice(-30), deltaMs]);
        const expected = targetText[inputIndex];
        if (expected) {
          setCharLatencyMap(prev => {
            const list = prev[expected] || [];
            return {
              ...prev,
              [expected]: [...list.slice(-10), deltaMs]
            };
          });
        }
      }
      lastKeystrokeTimeRef.current = now;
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
      totalMistakesRef.current += 1;
      setTotalMistakesCount(prev => prev + 1);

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

      // Strict 98% Accuracy Gate check
      if (isStrictAccuracy && history.length >= 15) {
        const total = history.length + 1;
        const correct = history.filter(h => h.isCorrect).length;
        const currentAcc = Math.round((correct / total) * 100);
        if (currentAcc < 98) {
          setStrictGateViolated(true);
        }
      }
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
    isStrictAccuracy,
    history,
    restartRun,
    handleFinish
  ]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Pre-tokenize code/symbol snippets for authentic IDE syntax coloration
  const syntaxTokens = useMemo(() => {
    return tokenizeSnippet(targetText);
  }, [targetText]);

  // Current active theme styles
  const activeTheme = IDE_THEMES[ideTheme] || IDE_THEMES.vscode;

  // Handle retry same text
  const handleRetrySameSnippet = () => {
    restartRun(lastTargetText || targetText);
  };

  // Handle weak-key practice drill
  const handlePracticeWeakKeys = (keys = null) => {
    const drillKeys = keys || Object.keys(errorKeysMap);
    const drillText = generateWeakKeyPracticeText(drillKeys);
    restartRun(drillText);
  };

  const nextChar = targetText[inputIndex] || '';

  // Finished view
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
          <div className="max-w-4xl mx-auto mb-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <div>
                <strong className="block text-sm">Sudden Death Failed</strong>
                <span className="text-xs opacity-90">Typo registered. Accuracy penalty applied.</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetrySameSnippet}
              className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 active:scale-95 transition-all"
            >
              Retry Snippet
            </button>
          </div>
        )}

        {isStrictAccuracy && (
          <div className={`max-w-4xl mx-auto mb-4 p-4 rounded-2xl flex items-center justify-between ${
            stats.accuracy >= 98
              ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
              : 'bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400'
          }`}>
            <div className="flex items-center gap-3">
              {stats.accuracy >= 98 ? (
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-500" />
              ) : (
                <ShieldAlert className="w-5 h-5 flex-shrink-0 text-amber-500" />
              )}
              <div>
                <strong className="block text-sm">
                  {stats.accuracy >= 98 ? 'Strict 98% Accuracy Gate Cleared' : 'Strict 98% Accuracy Gate Violated'}
                </strong>
                <span className="text-xs opacity-90">
                  {stats.accuracy >= 98
                    ? `Flawless discipline! Achieved ${stats.accuracy}% accuracy exceeding the 98% standard.`
                    : `Achieved ${stats.accuracy}% accuracy (Pro Gate threshold: 98%).`}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetrySameSnippet}
              className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 active:scale-95 transition-all"
            >
              Replay Snippet
            </button>
          </div>
        )}

        <TelemetryDashboard
          stats={stats}
          onRestart={() => restartRun()}
          onRetrySameText={handleRetrySameSnippet}
          onPracticeWeakKeys={handlePracticeWeakKeys}
          onChangeMode={onChangeMode}
          onOpenBadges={onOpenBadges}
          onOpenStats={onOpenStats}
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
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-4 font-mono select-none">
      {/* Strict 98% Accuracy Warning Banner (Live) */}
      <AnimatePresence>
        {strictGateViolated && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>
                <strong>Gate Warning:</strong> Accuracy has dipped to {stats.accuracy}%. Pro threshold is 98%.
              </span>
            </div>
            <button
              type="button"
              onClick={handleRetrySameSnippet}
              className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] hover:bg-amber-400 active:scale-95 transition-all"
            >
              Restart Snippet
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submode Navigation & Configuration Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-x-auto scroll-touch scrollbar-none w-full sm:w-auto">
          <button
            type="button"
            onClick={() => {
              setSubMode('code');
              restartRun(null, { subMode: 'code' });
            }}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[34px] rounded-lg font-bold whitespace-nowrap shrink-0 transition-all ${
              subMode === 'code'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-900 shadow-sm'
                : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Code Syntax</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubMode('symbols');
              restartRun(null, { subMode: 'symbols' });
            }}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[34px] rounded-lg font-bold whitespace-nowrap shrink-0 transition-all ${
              subMode === 'symbols'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-900 shadow-sm'
                : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Binary className="w-3.5 h-3.5" />
            <span>Symbols & Brackets</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubMode('timed');
              restartRun(null, { subMode: 'timed' });
            }}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[34px] rounded-lg font-bold whitespace-nowrap shrink-0 transition-all ${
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
            onClick={() => {
              setSubMode('words');
              restartRun(null, { subMode: 'words' });
            }}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[34px] rounded-lg font-bold whitespace-nowrap shrink-0 transition-all ${
              subMode === 'words'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-900 shadow-sm'
                : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Words</span>
          </button>
        </div>

        {/* Submode Contextual Controls */}
        <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto min-w-0">
          {subMode === 'timed' && (
            <div className="flex items-center gap-1 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 flex-wrap">
              {[10, 15, 30, 60].map(duration => (
                <button
                  key={duration}
                  type="button"
                  onClick={() => {
                    setTimedDuration(duration);
                    restartRun(null, { timedDuration: duration });
                  }}
                  className={`px-3 min-h-[40px] sm:min-h-[28px] rounded-lg font-bold text-[11px] whitespace-nowrap transition-all ${
                    timedDuration === duration
                      ? 'bg-sky-500 text-white dark:text-slate-900'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {duration === 10 ? '10s (Burst)' : `${duration}s`}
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
                  onClick={() => {
                    setWordCountGoal(words);
                    restartRun(null, { wordCountGoal: words });
                  }}
                  className={`px-3 min-h-[40px] sm:min-h-[28px] rounded-lg font-bold text-[11px] whitespace-nowrap transition-all ${
                    wordCountGoal === words
                      ? 'bg-sky-500 text-white dark:text-slate-900'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {words}w
                </button>
              ))}
            </div>
          )}

          {subMode === 'code' && (
            <div className="flex items-center gap-1.5 flex-wrap w-full">
              {/* Language Selector */}
              <div className="flex items-center gap-1 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-[11px] overflow-x-auto scroll-touch scrollbar-none max-w-full">
                {PROGRAMMING_LANGUAGES.map(lang => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => {
                      setCodeLangFilter(lang.id);
                      setCodeIndex(0);
                      restartRun(null, { codeLangFilter: lang.id, codeIndex: 0 });
                    }}
                    className={`min-w-[44px] px-3 min-h-[40px] sm:min-h-[28px] rounded-lg font-bold whitespace-nowrap shrink-0 flex items-center justify-center transition-all ${
                      codeLangFilter === lang.id
                        ? 'bg-sky-500 text-white dark:text-slate-900'
                        : 'hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {lang.id === 'all' ? 'All' : lang.name.split('/')[0].trim()}
                  </button>
                ))}
              </div>

              {/* Snippet Switcher */}
              <div className="flex items-center gap-1 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (codeIndex - 1 + filteredCodeSnippets.length) % filteredCodeSnippets.length;
                    setCodeIndex(nextIdx);
                    restartRun(null, { codeIndex: nextIdx });
                  }}
                  className="min-w-[40px] min-h-[40px] sm:min-w-[28px] sm:min-h-[28px] flex items-center justify-center rounded-lg hover:text-sky-500"
                  title="Previous Snippet"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>
                <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 max-w-[150px] truncate px-1" title={snippetMeta.title}>
                  {snippetMeta.title}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (codeIndex + 1) % filteredCodeSnippets.length;
                    setCodeIndex(nextIdx);
                    restartRun(null, { codeIndex: nextIdx });
                  }}
                  className="min-w-[40px] min-h-[40px] sm:min-w-[28px] sm:min-h-[28px] flex items-center justify-center rounded-lg hover:text-sky-500"
                  title="Next Snippet"
                >
                  <ChevronRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
            </div>
          )}

          {subMode === 'symbols' && (
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => {
                  const nextIdx = (symbolIndex - 1 + DEVELOPER_SYMBOLS_DRILLS.length) % DEVELOPER_SYMBOLS_DRILLS.length;
                  setSymbolIndex(nextIdx);
                  restartRun(null, { symbolIndex: nextIdx });
                }}
                className="min-w-[40px] min-h-[40px] sm:min-w-[28px] sm:min-h-[28px] flex items-center justify-center rounded-lg hover:text-sky-500"
                title="Previous Drill"
              >
                <ChevronLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              </button>
              <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                Drill #{(symbolIndex % DEVELOPER_SYMBOLS_DRILLS.length) + 1} of {DEVELOPER_SYMBOLS_DRILLS.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  const nextIdx = (symbolIndex + 1) % DEVELOPER_SYMBOLS_DRILLS.length;
                  setSymbolIndex(nextIdx);
                  restartRun(null, { symbolIndex: nextIdx });
                }}
                className="min-w-[40px] min-h-[40px] sm:min-w-[28px] sm:min-h-[28px] flex items-center justify-center rounded-lg hover:text-sky-500"
                title="Next Drill"
              >
                <ChevronRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Pro Toolbar: IDE Theme, Caret, Strict 98%, Zen Mode, Sudden Death */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Theme Selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
              <Palette className="w-3.5 h-3.5 text-sky-500" />
              <span>Theme:</span>
            </span>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700">
              {Object.values(IDE_THEMES).map(t => {
                const ThemeIcon = t.icon;
                return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setIdeTheme(t.id);
                    try { localStorage.setItem('keycraft_pro_ide_theme', t.id); } catch {}
                  }}
                  className={`min-w-[44px] px-2.5 min-h-[40px] sm:min-h-[28px] rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all ${
                    ideTheme === t.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title={t.name}
                >
                  <ThemeIcon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{t.name.split(' ')[0]}</span>
                </button>
                );
              })}
            </div>
          </div>

          {/* Caret Selector */}
          <div className="flex items-center gap-1.5 ml-1">
            <span className="text-[11px] font-bold text-slate-400">Caret:</span>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[11px] font-bold">
              {[
                { id: 'line', label: 'Line |' },
                { id: 'block', label: 'Block █' },
                { id: 'underline', label: 'Under _' },
              ].map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCaretStyle(c.id);
                    try { localStorage.setItem('keycraft_pro_caret', c.id); } catch {}
                  }}
                  className={`px-2.5 min-h-[40px] sm:min-h-[28px] rounded-lg whitespace-nowrap transition-all ${
                    caretStyle === c.id
                      ? 'bg-white dark:bg-slate-900 text-sky-500 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pro Challenge Toggles */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Strict 98% Accuracy Gate */}
          <button
            type="button"
            onClick={() => {
              const next = !isStrictAccuracy;
              setIsStrictAccuracy(next);
              try { localStorage.setItem('keycraft_pro_strict_accuracy', String(next)); } catch {}
            }}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[30px] rounded-xl border font-bold text-[11px] transition-all ${
              isStrictAccuracy
                ? 'bg-amber-500 text-slate-950 border-amber-600 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-amber-500'
            }`}
            title="Enforces strict 98% minimum accuracy gate"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Strict 98% Gate</span>
          </button>

          {/* Zen / Blind Mode */}
          <button
            type="button"
            onClick={() => {
              const next = !isZenMode;
              setIsZenMode(next);
              try { localStorage.setItem('keycraft_pro_zen_mode', String(next)); } catch {}
            }}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[30px] rounded-xl border font-bold text-[11px] transition-all ${
              isZenMode
                ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-indigo-500'
            }`}
            title="Blurs upcoming characters, testing cognitive typing memory"
          >
            {isZenMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>Zen Mode</span>
          </button>

          {/* Sudden Death */}
          <button
            type="button"
            onClick={() => setSuddenDeath(!suddenDeath)}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[30px] rounded-xl border font-bold text-[11px] transition-all ${
              suddenDeath
                ? 'bg-rose-500 text-white border-rose-600 shadow-xs animate-pulse'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-rose-500'
            }`}
            title="A single typo terminates run immediately. Backspace disabled."
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Sudden Death</span>
          </button>
        </div>
      </div>

      {/* Ghost Racer Duel Track with Pro Presets & Avatars */}
      <GhostRacerTrack
        playerProgress={playerProgress}
        ghostProgress={ghostProgress}
        playerWpm={stats.netWpm}
        ghostWpm={ghostPacerWpm}
        playerName={activeUser?.username || 'You'}
        isStarted={isStarted}
        personalBestWpm={personalBestWpm}
        speedPresets={PRO_SPEED_PRESETS}
        availablePlayerAvatars={PRO_PLAYER_AVATARS}
        availableGhostAvatars={PRO_GHOST_AVATARS}
        onSelectGhostWpm={(wpm) => {
          setGhostPacerWpm(wpm);
          try { localStorage.setItem('keycraft_pro_ghost_wpm', String(wpm)); } catch {}
        }}
        playerAvatar={playerAvatar}
        ghostAvatar={ghostAvatar}
        onChangePlayerAvatar={(av) => {
          setPlayerAvatar(av);
          try { localStorage.setItem('keycraft_pro_player_avatar', av); } catch {}
        }}
        onChangeGhostAvatar={(gav) => {
          setGhostAvatar(gav);
          try { localStorage.setItem('keycraft_pro_ghost_avatar', gav); } catch {}
        }}
      />

      {/* Telemetry Live Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs gap-3">
        <div className="flex items-center gap-4 sm:gap-5 flex-wrap tabular-nums">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">WPM:</span>
            <span className="text-lg font-bold text-sky-600 dark:text-sky-400 font-mono">
              {stats.netWpm}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">ACC:</span>
            <span className={`text-lg font-bold font-mono ${
              stats.accuracy >= 98
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-amber-600 dark:text-amber-400'
            }`}>
              {stats.accuracy}%
            </span>
          </div>

          {subMode === 'timed' && (
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">TIME:</span>
              <span className="text-lg font-bold text-slate-800 dark:text-slate-200 font-mono">
                {timeLeft}s
              </span>
            </div>
          )}

          {subMode === 'words' && (
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">PROGRESS:</span>
              <span className="text-lg font-bold text-slate-800 dark:text-slate-200 font-mono">
                {Math.round((inputIndex / targetText.length) * 100)}%
              </span>
            </div>
          )}

          {/* Keystroke Latency Badge */}
          {stats.avgLatency > 0 && (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]"
              title={
                stats.slowestKeys.length > 0
                  ? `Slowest Keys: ${stats.slowestKeys.map(k => `'${k.char}' (${k.avg}ms)`).join(', ')}`
                  : 'Average keystroke interval'
              }
            >
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-slate-400">LATENCY:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 font-mono">
                {stats.avgLatency}ms
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleRetrySameSnippet}
            aria-label="Replay Same Snippet"
            className="min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all"
            title="Replay Same Snippet (Tab / Esc)"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsDrillOpen(true)}
            aria-label="Targeted Weak-Key Drill"
            className="min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all"
            title="Targeted Weak-Key Drill"
          >
            <Target className="w-4 h-4 text-amber-500" />
          </button>
          <button
            type="button"
            onClick={() => setShowHeatmap(!showHeatmap)}
            aria-label="Toggle error heatmap"
            className={`min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-xl transition-all ${showHeatmap ? 'text-rose-500 bg-rose-50 dark:bg-rose-950/40' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            title="Toggle error heatmap on keyboard"
          >
            <Activity className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowKeyboard(!showKeyboard)}
            aria-label="Toggle virtual keyboard"
            className="min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all"
            title="Toggle keyboard"
          >
            <Keyboard className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Monospace Code / Prose Focus Canvas with IDE Header */}
      {!isStarted && (
        <div className="flex items-center justify-center -mb-1 select-none">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-500 dark:text-sky-400 text-xs font-mono font-bold animate-pulse shadow-xs text-center">
            <Keyboard className="w-3.5 h-3.5 shrink-0" />
            <span>Type on your physical keyboard or tap below to begin</span>
          </span>
        </div>
      )}

      <div
        onClick={() => hiddenInputRef.current?.focus()}
        className={`relative w-full rounded-3xl overflow-hidden border shadow-2xl transition-colors duration-200 cursor-text ${activeTheme.canvasBg} ${activeTheme.canvasBorder}`}
      >
        {/* Invisible input to capture soft keyboard on mobile / tablet without browser zoom */}
        <input
          ref={hiddenInputRef}
          type="text"
          inputMode="text"
          className="absolute opacity-0 pointer-events-none w-px h-px text-base"
          aria-hidden="true"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck="false"
          onChange={(e) => {
            const val = e.target.value;
            if (val) {
              const char = val[val.length - 1];
              const ev = new KeyboardEvent('keydown', { key: char });
              handleKeyDown(ev);
              e.target.value = '';
            }
          }}
        />

        {/* Authentic IDE Top File Bar */}
        <div className={`flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2.5 border-b text-[11px] select-none ${activeTheme.headerBg}`}>
          <div className="flex items-center gap-2 font-mono min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block shrink-0" />
            <span className="ml-1 font-bold opacity-85 truncate max-w-[165px] sm:max-w-none">
              {snippetMeta.title} • {snippetMeta.lang}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 font-mono text-[10px]">
            <span className="opacity-70 tabular-nums">
              Ln {Math.max(1, (targetText.slice(0, inputIndex).match(/\n/g) || []).length + 1)}, Col {inputIndex + 1}
            </span>
            <span className="hidden md:inline opacity-50">UTF-8</span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setWrapCodeLines((prev) => !prev);
              }}
              className="inline-flex items-center gap-1 px-2.5 min-h-[40px] sm:min-h-[26px] rounded-lg border border-slate-500/30 bg-slate-500/10 hover:bg-slate-500/20 font-bold text-[10px] transition-all"
              title={wrapCodeLines ? 'Switch to horizontal code scrolling' : 'Wrap long lines'}
            >
              <WrapText className="w-3 h-3" />
              <span>{wrapCodeLines ? 'Wrap' : 'Scroll'}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (navigator.clipboard?.writeText) {
                  navigator.clipboard.writeText(targetText).catch(() => {});
                }
                setCopiedSnippet(true);
                setTimeout(() => setCopiedSnippet(false), 1800);
              }}
              className="inline-flex items-center gap-1 px-2.5 min-h-[40px] sm:min-h-[26px] rounded-lg border border-slate-500/30 bg-slate-500/10 hover:bg-slate-500/20 font-bold text-[10px] transition-all"
              title="Copy snippet text"
            >
              {copiedSnippet ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedSnippet ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Code Canvas Characters */}
        <div
          className={`p-5 sm:p-9 font-mono text-sm sm:text-lg leading-relaxed break-normal overflow-x-auto scroll-touch selection:bg-transparent min-h-[160px] ${
            wrapCodeLines ? 'whitespace-pre-wrap' : 'whitespace-pre'
          }`}
        >
          {targetText.split('').map((char, idx) => {
            const isTyped = idx < inputIndex;
            const isCurrent = idx === inputIndex;
            const hist = history[idx];
            const tokenType = syntaxTokens[idx] || 'default';

            let charColorClass = activeTheme.untyped;
            if (isTyped) {
              charColorClass = hist?.isCorrect ? activeTheme.correct : activeTheme.error;
            } else if (isCurrent) {
              charColorClass = activeTheme.current;
            } else if (subMode === 'code' || subMode === 'symbols') {
              charColorClass = activeTheme.tokens[tokenType] || activeTheme.untyped;
            }

            // Zen Blind Mode: blur upcoming characters that are more than 5 characters ahead
            const isZenBlurred = isZenMode && idx > inputIndex + 5;

            return (
              <span
                key={idx}
                className={`relative transition-colors duration-75 ${charColorClass}`}
                style={{
                  filter: isZenBlurred ? 'blur(6px)' : 'none',
                  opacity: isZenBlurred ? 0.15 : 1,
                }}
              >
                {/* Switchable Caret Indicator */}
                {isCurrent && (
                  <>
                    {caretStyle === 'line' && (
                      <span className={`inline-block w-[2px] h-[1.15em] ${activeTheme.caretColor} bg-current align-middle animate-pulse -ml-[1px] mr-[1px] shadow-sm`} />
                    )}
                    {caretStyle === 'block' && (
                      <span className={`inline-block w-[0.6em] h-[1.15em] ${activeTheme.caretColor} bg-current opacity-70 align-middle animate-pulse -ml-[1px] mr-[1px]`} />
                    )}
                    {caretStyle === 'underline' && (
                      <span className={`inline-block w-[0.6em] h-[3px] ${activeTheme.caretColor} bg-current align-baseline animate-pulse -ml-[1px] mr-[1px]`} />
                    )}
                  </>
                )}

                {char === '\n' ? (
                  <>
                    <span className="opacity-40 text-xs font-bold">↵</span>
                    {'\n'}
                  </>
                ) : (
                  char
                )}
              </span>
            );
          })}
        </div>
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
