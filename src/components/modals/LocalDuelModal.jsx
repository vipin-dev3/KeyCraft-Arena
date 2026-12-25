import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  X,
  Swords,
  Trophy,
  User,
  Timer,
  CheckCircle2,
  RotateCcw,
  ArrowRight
} from 'lucide-react';
import soundEngine from '../../utils/soundEngine';

const DUEL_PROMPTS = [
  "The quick brown fox jumps over the lazy dog in a vibrant garden of ideas.",
  "Coding is not just about writing syntax; it is about crafting elegant solutions to complex puzzles.",
  "Consistent daily practice sharpens keystroke rhythm and unleashes peak cognitive speed.",
  "Bright sunlight illuminated the emerald forest where singing bluebirds welcomed the morning dew.",
  "Mechanical keyboards provide tactile confirmation with every precise character entered."
];

export default function LocalDuelModal({ isOpen, onClose, activeUser }) {
  if (!isOpen) return null;
  return <LocalDuelModalContent onClose={onClose} activeUser={activeUser} />;
}

function LocalDuelModalContent({ onClose, activeUser }) {
  // Phase: 'setup' | 'player1' | 'intermission' | 'player2' | 'results'
  const [phase, setPhase] = useState('setup');

  const [player1Name, setPlayer1Name] = useState(activeUser?.username || 'Player 1');
  const [player2Name, setPlayer2Name] = useState('Player 2');

  const [promptText] = useState(
    () => DUEL_PROMPTS[Math.floor(Math.random() * DUEL_PROMPTS.length)]
  );

  // Turn state
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [errorsCount, setErrorsCount] = useState(0);

  // Player telemetry records
  const [p1Stats, setP1Stats] = useState(null);
  const [p2Stats, setP2Stats] = useState(null);

  const inputRef = useRef(null);

  // Timer loop during typing phase
  useEffect(() => {
    let interval = null;
    if ((phase === 'player1' || phase === 'player2') && startTime) {
      interval = setInterval(() => {
        setElapsedTime((Date.now() - startTime) / 1000);
      }, 100);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [phase, startTime]);

  // Focus input automatically
  useEffect(() => {
    if (phase === 'player1' || phase === 'player2') {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [phase]);

  // Calculate live telemetry
  const computeLiveStats = (currentTyped, elapsedSec, totalErrors) => {
    const safeTime = Math.max(elapsedSec, 0.5);
    const minutes = safeTime / 60;
    const wordsTyped = currentTyped.length / 5;
    const rawWpm = Math.round(wordsTyped / minutes) || 0;
    const netWpm = Math.max(0, Math.round((wordsTyped - totalErrors) / minutes)) || 0;
    const accuracy = currentTyped.length > 0
      ? Math.max(0, Math.round(((currentTyped.length - totalErrors) / currentTyped.length) * 100))
      : 100;

    return { rawWpm, netWpm, accuracy, timeSec: Number(safeTime.toFixed(1)) };
  };

  const handleStartDuel = () => {
    soundEngine.playKeyClick('enter');
    setTypedText('');
    setStartTime(Date.now());
    setElapsedTime(0);
    setErrorsCount(0);
    setPhase('player1');
  };

  const handleStartPlayer2 = () => {
    soundEngine.playKeyClick('enter');
    setTypedText('');
    setStartTime(Date.now());
    setElapsedTime(0);
    setErrorsCount(0);
    setPhase('player2');
  };

  const handleTextInput = (e) => {
    const val = e.target.value;
    if (val.length > promptText.length) return;

    const lastIdx = val.length - 1;
    let newErrors = errorsCount;

    if (lastIdx >= 0 && val[lastIdx] !== promptText[lastIdx]) {
      newErrors += 1;
      setErrorsCount(newErrors);
      soundEngine.playErrorThud();
    } else {
      soundEngine.playKeyClick(val[lastIdx] === ' ' ? 'space' : 'normal');
    }

    setTypedText(val);

    // Completed the sentence!
    if (val.length === promptText.length) {
      const finalSec = (Date.now() - startTime) / 1000;
      const stats = computeLiveStats(val, finalSec, newErrors);

      if (phase === 'player1') {
        setP1Stats(stats);
        soundEngine.playSuccessFanfare();
        setPhase('intermission');
      } else if (phase === 'player2') {
        setP2Stats(stats);
        soundEngine.playSuccessFanfare();
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
        setPhase('results');
      }
    }
  };

  const liveStats = computeLiveStats(typedText, elapsedTime, errorsCount);

  // Determine winner
  const getWinner = () => {
    if (!p1Stats || !p2Stats) return null;
    if (p1Stats.netWpm > p2Stats.netWpm) return { winner: player1Name, stats: p1Stats, diff: p1Stats.netWpm - p2Stats.netWpm };
    if (p2Stats.netWpm > p1Stats.netWpm) return { winner: player2Name, stats: p2Stats, diff: p2Stats.netWpm - p1Stats.netWpm };
    if (p1Stats.accuracy > p2Stats.accuracy) return { winner: player1Name, stats: p1Stats, diff: 0 };
    if (p2Stats.accuracy > p1Stats.accuracy) return { winner: player2Name, stats: p2Stats, diff: 0 };
    return { winner: 'Tie', stats: p1Stats, diff: 0 };
  };

  const winnerInfo = phase === 'results' ? getWinner() : null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] pb-[env(safe-area-inset-bottom)]"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-500/20">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <span>Local 2-Player Duel</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                  Pass the Device
                </span>
              </h3>
              <p className="text-xs text-slate-500">
                Compete turn-based on the same prompt to see who types faster!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Duel Modal"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col justify-start sm:justify-center">
          {/* PHASE 1: SETUP */}
          {phase === 'setup' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
                  <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300 font-extrabold text-xs mb-2">
                    <User className="w-4 h-4" />
                    <span>PLAYER 1</span>
                  </div>
                  <input
                    type="text"
                    value={player1Name}
                    onChange={(e) => setPlayer1Name(e.target.value)}
                    placeholder="Player 1 Name"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-800 font-bold text-base sm:text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
                  <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-extrabold text-xs mb-2">
                    <User className="w-4 h-4" />
                    <span>PLAYER 2</span>
                  </div>
                  <input
                    type="text"
                    value={player2Name}
                    onChange={(e) => setPlayer2Name(e.target.value)}
                    placeholder="Player 2 Name"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-800 bg-white dark:bg-slate-800 font-bold text-base sm:text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
              </div>

              {/* Chosen Duel Prompt */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Duel Text Prompt
                </span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 italic">
                  "{promptText}"
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const next = DUEL_PROMPTS[(DUEL_PROMPTS.indexOf(promptText) + 1) % DUEL_PROMPTS.length];
                    setPromptText(next);
                    soundEngine.playKeyClick('normal');
                  }}
                  className="mt-2.5 min-h-[40px] sm:min-h-[32px] px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 inline-flex items-center transition-all"
                >
                  Change Prompt
                </button>
              </div>

              <button
                type="button"
                onClick={handleStartDuel}
                className="w-full min-h-[48px] py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow-lg shadow-rose-600/30 transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Start Duel ({player1Name} Goes First)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* PHASE 2 & 4: TYPING RACERS */}
          {(phase === 'player1' || phase === 'player2') && (
            <div className="space-y-5">
              {/* Player Turn Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full animate-ping ${phase === 'player1' ? 'bg-blue-500' : 'bg-rose-500'}`} />
                  <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {phase === 'player1' ? player1Name : player2Name}'s Turn
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono font-bold">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Timer className="w-3.5 h-3.5" />
                    {elapsedTime.toFixed(1)}s
                  </span>
                  <span className="text-blue-600 dark:text-blue-400">
                    {liveStats.netWpm} WPM
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {liveStats.accuracy}%
                  </span>
                </div>
              </div>

              {/* Text display with letter highlighting */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-base leading-relaxed tracking-wide select-none min-h-[100px]">
                {promptText.split('').map((char, i) => {
                  let cls = 'text-slate-400 dark:text-slate-600';
                  if (i < typedText.length) {
                    cls = typedText[i] === char
                      ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-100/50 dark:bg-emerald-950/40'
                      : 'text-rose-600 bg-rose-100 dark:bg-rose-950/60 underline decoration-rose-500';
                  } else if (i === typedText.length) {
                    cls = 'bg-blue-500 text-white rounded-xs';
                  }
                  return <span key={i} className={cls}>{char}</span>;
                })}
              </div>

              {/* Real Input */}
              <input
                ref={inputRef}
                type="text"
                value={typedText}
                onChange={handleTextInput}
                placeholder="Start typing the prompt above..."
                className="w-full px-4 py-3 rounded-2xl border-2 border-blue-500 dark:border-blue-400 bg-white dark:bg-slate-800 font-mono text-base text-slate-900 dark:text-white outline-none focus:ring-4 focus:ring-blue-500/20 shadow-sm"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck="false"
              />
            </div>
          )}

          {/* PHASE 3: INTERMISSION */}
          {phase === 'intermission' && (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-3xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 border border-blue-200 dark:border-blue-800 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-xl font-black text-slate-900 dark:text-white">
                  {player1Name} Finished!
                </h4>
                <div className="flex items-center justify-center gap-6 mt-3 font-mono">
                  <div className="text-center">
                    <span className="text-[10px] text-slate-500 uppercase block font-sans font-bold">Speed</span>
                    <strong className="text-xl font-black text-blue-600">{p1Stats?.netWpm} WPM</strong>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-slate-500 uppercase block font-sans font-bold">Accuracy</span>
                    <strong className="text-xl font-black text-emerald-600">{p1Stats?.accuracy}%</strong>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-slate-500 uppercase block font-sans font-bold">Time</span>
                    <strong className="text-xl font-black text-slate-700 dark:text-slate-300">{p1Stats?.timeSec}s</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 font-bold text-xs">
                Pass the keyboard or device to <span className="underline font-black">{player2Name}</span>!
              </div>

              <button
                type="button"
                onClick={handleStartPlayer2}
                className="w-full py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow-lg shadow-rose-600/30 transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <span>{player2Name}: Ready to Type!</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* PHASE 5: RESULTS PODIUM */}
          {phase === 'results' && winnerInfo && (
            <div className="space-y-6 text-center py-2">
              <div className="w-20 h-20 rounded-3xl bg-amber-400 text-slate-950 mx-auto flex items-center justify-center shadow-xl ring-8 ring-amber-100 dark:ring-amber-950">
                <Trophy className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white">
                  {winnerInfo.winner === 'Tie' ? "It's a Dead Heat Tie!" : `${winnerInfo.winner} Takes the Crown!`}
                </h4>
                {winnerInfo.diff > 0 && (
                  <p className="text-xs font-bold text-amber-600 dark:text-amber-400 mt-1">
                    Won by +{winnerInfo.diff} Net WPM!
                  </p>
                )}
              </div>

              {/* Side by side comparison */}
              <div className="grid grid-cols-2 gap-4 text-left">
                {/* Player 1 Card */}
                <div className={`p-4 rounded-2xl border ${
                  winnerInfo.winner === player1Name
                    ? 'border-amber-400 bg-amber-50/40 dark:bg-amber-950/20 ring-2 ring-amber-400'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-extrabold text-xs text-blue-600 dark:text-blue-400">
                      {player1Name}
                    </span>
                    {winnerInfo.winner === player1Name && (
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                        Winner
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-sans">Net Speed:</span>
                      <strong className="text-sm font-bold text-slate-900 dark:text-white">{p1Stats?.netWpm} WPM</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-sans">Accuracy:</span>
                      <strong className="text-emerald-600 dark:text-emerald-400">{p1Stats?.accuracy}%</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-sans">Time:</span>
                      <span className="text-slate-700 dark:text-slate-300">{p1Stats?.timeSec}s</span>
                    </div>
                  </div>
                </div>

                {/* Player 2 Card */}
                <div className={`p-4 rounded-2xl border ${
                  winnerInfo.winner === player2Name
                    ? 'border-amber-400 bg-amber-50/40 dark:bg-amber-950/20 ring-2 ring-amber-400'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-extrabold text-xs text-rose-600 dark:text-rose-400">
                      {player2Name}
                    </span>
                    {winnerInfo.winner === player2Name && (
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                        Winner
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-sans">Net Speed:</span>
                      <strong className="text-sm font-bold text-slate-900 dark:text-white">{p2Stats?.netWpm} WPM</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-sans">Accuracy:</span>
                      <strong className="text-emerald-600 dark:text-emerald-400">{p2Stats?.accuracy}%</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-sans">Time:</span>
                      <span className="text-slate-700 dark:text-slate-300">{p2Stats?.timeSec}s</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleStartDuel}
                  className="flex-1 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Rematch</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
