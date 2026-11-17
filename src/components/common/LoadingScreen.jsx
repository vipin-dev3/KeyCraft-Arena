import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import logoImg from '../../assets/logo.jpg';

export default function LoadingScreen({ onFinished = () => {} }) {
  const [progress, setProgress] = useState(15);
  const [statusText, setStatusText] = useState('Initializing mechanical switches...');

  useEffect(() => {
    const steps = [
      { pct: 35, text: 'Warming up procedural audio acoustics...', delay: 250 },
      { pct: 65, text: 'Loading multilingual corpora & vocabulary...', delay: 550 },
      { pct: 88, text: 'Calibrating precision telemetry engine...', delay: 850 },
      { pct: 100, text: 'Welcome to KeyCraft Arena!', delay: 1150 },
    ];

    const timeouts = steps.map((step) =>
      setTimeout(() => {
        setProgress(step.pct);
        setStatusText(step.text);
      }, step.delay)
    );

    const finishTimeout = setTimeout(() => {
      onFinished();
    }, 1450);

    return () => {
      timeouts.forEach(clearTimeout);
      clearTimeout(finishTimeout);
    };
  }, [onFinished]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white select-none overflow-hidden"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-fast" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Card Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-sm w-full space-y-6">
        {/* Glowing Logo Frame */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative"
        >
          {/* Animated Pulsing Ring */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-blue-500/30 via-sky-400/30 to-indigo-500/30 blur-xl animate-pulse" />

          {/* Logo Container */}
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden p-1 bg-gradient-to-br from-blue-500 via-sky-400 to-indigo-600 shadow-2xl shadow-blue-500/40">
            <img
              src={logoImg}
              alt="KeyCraft Arena Logo"
              className="w-full h-full object-cover rounded-full bg-white transition-transform duration-700 hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Brand Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-1.5"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-extrabold uppercase tracking-widest">
            <span>Adaptive Engine 2.0</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            KeyCraft Arena
          </h1>
          <p className="text-xs text-slate-400 font-medium">
            Multi-Tier Interactive Typing Platform
          </p>
        </motion.div>

        {/* Dynamic Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="w-full space-y-2 pt-2"
        >
          <div className="w-full h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden p-0.5 shadow-inner">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-500 shadow-md shadow-blue-500/50"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-0.5">
            <span className="truncate max-w-[220px] text-left text-slate-400">
              {statusText}
            </span>
            <span className="text-blue-400 font-bold shrink-0">{progress}%</span>
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom Credit */}
      <div className="absolute bottom-6 text-center text-[10px] text-slate-600 font-medium">
        Fast, Client-Side Private • Zero Latency Audio
      </div>
    </motion.div>
  );
}
