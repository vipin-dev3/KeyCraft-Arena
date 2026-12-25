import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Keyboard,
  BookOpen,
  Zap,
  Terminal,
  ArrowRight,
  UserPlus,
  User,
  Trophy,
  BarChart2,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  ShieldCheck,
  Flame,
  Award,
  CheckCircle2,
  FileEdit,
  Cat,
  Dog,
  Crown,
  Bird,
  Fish,
  Bug,
  Heart,
  Gamepad2,
  Music,
  Headphones,
  Compass,
  Code,
  Cpu,
  Binary,
  Database,
  Layers,
  GitBranch,
  Swords,
  Download,
  Globe,
  Menu,
  X
} from 'lucide-react';
import soundEngine from '../../utils/soundEngine';
import { ALL_AVATARS } from '../../utils/userAuth';
import { SUPPORTED_LANGUAGES } from '../../data/multilingualContent';
import useIsMobile from '../../utils/useIsMobile';
import logoImg from '../../assets/logo.jpg';

const AVATAR_ICON_MAP = {
  Cat,
  Dog,
  Crown,
  Bird,
  Fish,
  Bug,
  Sun,
  Heart,
  Zap,
  Flame,
  Gamepad2,
  Music,
  Headphones,
  Trophy,
  Compass,
  Code,
  Terminal,
  Cpu,
  Binary,
  Database,
  Layers,
  ShieldCheck,
  GitBranch,
};

export default function HomePage({
  onSelectTier = () => {},
  activeUser = null,
  onOpenProfile = () => {},
  onOpenRegistration = () => {},
  onOpenSandbox = () => {},
  onOpenTrophies = () => {},
  onOpenStats = () => {},
  onOpenDuel = () => {},
  selectedLanguage = 'en',
  onSelectLanguage = () => {},
  onInstallApp = () => {},
  unlockedBadgesCount = 1,
  isMuted = false,
  onToggleMute = () => {},
  isDarkMode = false,
  onToggleDarkMode = () => {},
}) {
  const isMobile = useIsMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeAvatarObj = ALL_AVATARS.find((a) => a.id === activeUser?.avatar);
  const AvatarIcon = AVATAR_ICON_MAP[activeAvatarObj?.icon] || User;

  // 3 Primary Skill Tiers
  const tiers = [
    {
      id: 'kids',
      modeKey: 'kids',
      title: 'Kids Discovery',
      badge: 'Easy • Ages 4–9',
      tagline: 'Playful phonics, storybook fill-in-the-blanks & sticker rewards',
      accentColor: 'from-amber-400 to-orange-400',
      borderHover: 'hover:border-amber-400 dark:hover:border-amber-500',
      badgeStyle: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300',
      buttonStyle: 'bg-amber-500 hover:bg-amber-600 text-slate-950 font-black shadow-amber-500/25',
      icon: BookOpen,
      iconBg: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400',
      preview: {
        type: 'word',
        clue: 'A furry pet that purrs and loves mice',
        letters: ['C', 'A', 'T'],
        blankIndex: 0,
      },
      features: [
        'A to Z Alphabets with illustrations & voice phonics (A for Apple)',
        'Spelling Bee: Listen & Type audio phonics challenges with letter flip animations',
        'Number Counting minigames with interactive tap-to-count items',
        'Multiplication Tables (1-12) with visual array dot grids',
        'Picture Math: visual addition & subtraction challenges',
        'Fill-in-the-blanks with 24 collectible stickers & album canvas',
      ],
      recommendedFor: 'Preschoolers, early readers, young learners & budding typists',
    },
    {
      id: 'medium',
      modeKey: 'medium',
      title: 'Intermediate',
      badge: 'Medium • Speed & Sprints',
      tagline: '60s timed sprints, dynamic momentum bars & combo multipliers',
      accentColor: 'from-blue-600 to-cyan-500',
      borderHover: 'hover:border-blue-500 dark:hover:border-blue-400',
      badgeStyle: 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-300',
      buttonStyle: 'bg-blue-600 hover:bg-blue-700 text-white font-black shadow-blue-500/30',
      icon: Zap,
      iconBg: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',
      preview: {
        type: 'combo',
        wpm: 68,
        multiplier: '4x',
        streak: 24,
      },
      features: [
        'Timed 60-second sentence and punctuation sprints',
        'Dynamic combo multipliers (1x, 2x, 4x) & screen shake on typo',
        'Live Ghost Racer track duel against custom target WPM pace',
        'Instant weak-key drill generator for highest-error characters',
        'Procedural mechanical switch sounds (Blue, Brown, Typewriter)',
      ],
      recommendedFor: 'Students, casual gamers, and typists leveling up their speed',
    },
    {
      id: 'pro',
      modeKey: 'hard',
      title: 'Pro',
      badge: 'Hard • Code & Precision',
      tagline: 'Multi-language code syntax, symbols & brackets, sudden death & telemetry',
      accentColor: 'from-slate-900 to-slate-700 dark:from-sky-500 dark:to-indigo-500',
      borderHover: 'hover:border-slate-800 dark:hover:border-sky-400',
      badgeStyle: 'bg-slate-200 text-slate-800 dark:bg-sky-950/80 dark:text-sky-300 border-slate-300 dark:border-sky-800',
      buttonStyle: 'bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 font-black shadow-slate-900/25',
      icon: Terminal,
      iconBg: 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-sky-400',
      preview: {
        type: 'code',
        snippet: 'const wpm = (chars / 5) / (seconds / 60);',
      },
      features: [
        'Multi-Language code syntax: TypeScript, Python, Rust, Go, SQL & Shell',
        'Dedicated Developer Symbols & Brackets submode ({}, [], (), =>, ?., ??)',
        'Strict 98% Accuracy Gate, Zen Blind Mode & Sudden Death challenge',
        'Authentic IDE Themes: VS Code, Matrix Phosphor, Dracula & Paperwhite',
        'Live Key Latency Telemetry (ms/key) & custom Caret Styles',
      ],
      recommendedFor: 'Software developers, professional writers, and speed test veterans',
    },
  ];

  const handleSelect = (tierKey) => {
    soundEngine.playKeyClick('enter');
    onSelectTier(tierKey);
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col overflow-x-clip font-sans select-none bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 pb-20 md:pb-0">
      {/* Top Header / Bar */}
      <header className="w-full max-w-7xl mx-auto px-3 sm:px-6 pt-[calc(0.75rem+env(safe-area-inset-top))] sm:pt-5 pb-3">
        <div className="flex items-center justify-between gap-2.5 sm:gap-4 p-3 sm:p-4 rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-sm">
          {/* Logo & Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl overflow-hidden shadow-md shadow-blue-500/20 border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center p-0.5 shrink-0">
              <img src={logoImg} alt="KeyCraft Arena Logo" className="w-full h-full object-cover rounded-xl" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-base sm:text-xl font-black tracking-tight text-slate-900 dark:text-white truncate">
                  KeyCraft Arena
                </span>
                <span className="hidden xs:inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  Adaptive Engine
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                Multi-Tier Interactive Typing Platform
              </p>
            </div>
          </div>

          {/* Mobile Compact Header Actions vs Full Desktop Bar */}
          {isMobile ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
                className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl border shadow-sm transition-all ${
                  isMuted
                    ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-500 border-rose-200 dark:border-rose-900'
                    : 'bg-white dark:bg-slate-800 text-emerald-600 border-slate-200 dark:border-slate-700'
                }`}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open Arena Menu"
                className="min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold shadow-sm active:scale-95 transition-all"
              >
                <Menu className="w-4 h-4" />
                <span>Menu</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center flex-wrap gap-2">
              {activeUser ? (
                <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={onOpenProfile}
                    className="flex items-center gap-2 px-2.5 min-h-[38px] rounded-xl text-xs font-bold hover:bg-white dark:hover:bg-slate-750 transition-all text-slate-800 dark:text-slate-200"
                    title="Edit profile & theme studio"
                  >
                    <div className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600">
                      <AvatarIcon className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs font-black truncate max-w-[90px]">
                        {activeUser.username}
                      </span>
                      <span className="block text-[9px] uppercase text-slate-400 font-semibold leading-none">
                        {activeUser.role} Tier
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenRegistration}
                    className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl hover:bg-white dark:hover:bg-slate-750 text-blue-600 dark:text-blue-400 transition-all"
                    title="Register new typist account"
                    aria-label="Register new typist account"
                  >
                    <UserPlus className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenRegistration}
                  className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/20 transition-all active:scale-95"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register Typist Profile</span>
                </button>
              )}

              {/* Statistics Dashboard Shortcut */}
              <button
                type="button"
                onClick={onOpenStats}
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-2xl bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold shadow-sm transition-all active:scale-95"
                title="Open Lifetime Typing Statistics Dashboard"
              >
                <BarChart2 className="w-4 h-4 text-blue-500" />
                <span>Dashboard</span>
              </button>

              {/* 2-Player Local Duel Shortcut */}
              <button
                type="button"
                onClick={onOpenDuel}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-2xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs font-bold shadow-sm transition-all active:scale-95"
                title="Pass-the-Keyboard 2-Player Race"
              >
                <Swords className="w-4 h-4 text-rose-500" />
                <span className="hidden sm:inline">2P Duel</span>
              </button>

              {/* Multilingual Selector */}
              <div className="relative flex items-center min-h-[44px] bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 px-2.5 shadow-sm">
                <Globe className="w-3.5 h-3.5 text-slate-400 mr-1.5 shrink-0" />
                <select
                  value={selectedLanguage}
                  onChange={(e) => onSelectLanguage(e.target.value)}
                  className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-200 outline-none pr-1 cursor-pointer min-h-[40px]"
                  title="Select practice language"
                  aria-label="Select practice language"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <option key={lang.id} value={lang.id} className="dark:bg-slate-800 text-slate-800 dark:text-white">
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Install PWA Button */}
              <button
                type="button"
                onClick={onInstallApp}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 shadow-sm transition-all active:scale-95"
                title="Install KeyCraft Arena (PWA)"
                aria-label="Install KeyCraft Arena (PWA)"
              >
                <Download className="w-4 h-4" />
              </button>

              {/* Sandbox Modal Shortcut */}
              <button
                type="button"
                onClick={onOpenSandbox}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-sm transition-all"
                title="Custom Vocabulary Sandbox"
                aria-label="Custom Vocabulary Sandbox"
              >
                <FileEdit className="w-4 h-4 text-blue-500" />
              </button>

              {/* Trophy Cabinet Shortcut */}
              <button
                type="button"
                onClick={onOpenTrophies}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold shadow-sm transition-all"
                title="Trophies & Badges"
              >
                <Trophy className="w-4 h-4 text-amber-500" />
                <span className="hidden sm:inline">Badges</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                  {unlockedBadgesCount}
                </span>
              </button>

              {/* Sound Toggle */}
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
                className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl border shadow-sm transition-all ${
                  isMuted
                    ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-500 border-rose-200 dark:border-rose-900'
                    : 'bg-white dark:bg-slate-800 text-emerald-600 border-slate-200 dark:border-slate-700'
                }`}
                title={isMuted ? 'Unmute Sound' : 'Mute Mechanical Switch Audio'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {/* Dark Mode Toggle */}
              <button
                type="button"
                onClick={onToggleDarkMode}
                aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-sm transition-all"
                title="Toggle Dark / Focus Mode"
              >
                {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hero Welcome Banner */}
      <section className="w-full max-w-5xl mx-auto px-4 pt-4 sm:pt-6 pb-5 sm:pb-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-extrabold shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Select Your Skill Tier to Enter KeyCraft Arena</span>
          </div>

          <h1 className="text-fluid-display font-black tracking-tight text-slate-900 dark:text-white max-w-3xl mx-auto">
            Choose How You Want to Type Today
          </h1>

          <p className="text-fluid-body text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Dynamic gameplay mechanics, color-coded virtual keyboards, procedural switch acoustics, and telemetry dashboards fine-tuned for every experience level.
          </p>
        </motion.div>
      </section>

      {/* Main 3 Tier Cards Grid */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {tiers.map((tier, idx) => {
            const TierIcon = tier.icon;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 ${tier.borderHover} shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between overflow-hidden relative group`}
              >
                {/* Top Ambient Accent Bar */}
                <div className={`h-2.5 w-full bg-gradient-to-r ${tier.accentColor}`} />

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  {/* Tier Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${tier.iconBg} flex items-center justify-center shadow-inner`}>
                      <TierIcon className="w-6 h-6" />
                    </div>

                    <span className={`text-[11px] font-black uppercase px-3 py-1 rounded-full border ${tier.badgeStyle}`}>
                      {tier.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1.5 tracking-tight">
                    {tier.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-5 leading-relaxed">
                    {tier.tagline}
                  </p>

                  {/* Interactive Preview Widget */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 mb-5">
                    {tier.preview.type === 'word' && (
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 italic">
                          "{tier.preview.clue}"
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-11 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center font-black text-lg text-amber-600 animate-pulse">
                            _
                          </div>
                          <div className="w-10 h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center font-black text-lg text-slate-700 dark:text-slate-200 shadow-sm">
                            A
                          </div>
                          <div className="w-10 h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center font-black text-lg text-slate-700 dark:text-slate-200 shadow-sm">
                            T
                          </div>
                        </div>
                      </div>
                    )}

                    {tier.preview.type === 'combo' && (
                      <div className="flex items-center justify-around text-center">
                        <div>
                          <span className="block text-[10px] font-extrabold text-slate-400 uppercase">Live Speed</span>
                          <strong className="text-xl font-black text-blue-600 dark:text-blue-400 font-mono">
                            {tier.preview.wpm} <span className="text-xs font-normal">WPM</span>
                          </strong>
                        </div>
                        <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" />
                        <div>
                          <span className="block text-[10px] font-extrabold text-slate-400 uppercase">Combo Multiplier</span>
                          <strong className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                            {tier.preview.multiplier}
                          </strong>
                        </div>
                        <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" />
                        <div>
                          <span className="block text-[10px] font-extrabold text-slate-400 uppercase">Streak</span>
                          <strong className="text-xl font-black text-amber-500 font-mono">
                            {tier.preview.streak}
                          </strong>
                        </div>
                      </div>
                    )}

                    {tier.preview.type === 'code' && (
                      <div className="font-mono text-xs text-left bg-slate-900 text-sky-300 p-2.5 rounded-xl overflow-x-auto shadow-inner">
                        <span className="text-slate-500 select-none mr-2">1</span>
                        <span>{tier.preview.snippet}</span>
                      </div>
                    )}
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2 mb-6 flex-1">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">
                      Included Mechanics
                    </span>
                    {tier.features.map((feat, fidx) => (
                      <div key={fidx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Recommended Note */}
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 italic mb-5">
                    Recommended for: {tier.recommendedFor}
                  </p>

                  {/* Select & Launch Tier Button */}
                  <button
                    type="button"
                    onClick={() => handleSelect(tier.modeKey)}
                    className={`w-full min-h-[48px] py-3.5 rounded-2xl ${tier.buttonStyle} text-sm flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all group-hover:shadow-xl`}
                  >
                    <span>Launch {tier.title.split(' ')[0]} Mode</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Local 2-Player Duel Banner */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-rose-500/10 via-amber-500/5 to-blue-500/10 border border-rose-200/80 dark:border-rose-900/50 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 rounded-3xl bg-rose-500 text-white flex items-center justify-center flex-shrink-0 shadow-lg shadow-rose-500/30">
              <Swords className="w-7 h-7" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-[10px] font-black uppercase tracking-wider mb-1">
                Pass-the-Keyboard Mode
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Local 2-Player Typing Race
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mt-0.5">
                Challenge a friend or classmate on the same keyboard! Each typist races the identical prompt turn-by-turn with side-by-side telemetry comparison.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenDuel}
            className="w-full md:w-auto min-h-[48px] px-6 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow-md shadow-rose-600/30 flex items-center justify-center gap-2 transition-transform active:scale-95 flex-shrink-0"
          >
            <Swords className="w-4 h-4" />
            <span>Launch 2-Player Duel</span>
          </button>
        </div>
      </section>

      {/* Feature Pillar Highlights Bar */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-8 pt-2">
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 p-4 sm:p-5 rounded-3xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 text-center">
          <div className="flex flex-col items-center p-2">
            <Volume2 className="w-5 h-5 text-blue-600 mb-1" />
            <strong className="text-xs font-black text-slate-900 dark:text-white">Web Audio Synthesizer</strong>
            <span className="text-[11px] text-slate-500">Mechanical switches & chime cues</span>
          </div>

          <div className="flex flex-col items-center p-2">
            <FileEdit className="w-5 h-5 text-amber-500 mb-1" />
            <strong className="text-xs font-black text-slate-900 dark:text-white">Custom Text Sandbox</strong>
            <span className="text-[11px] text-slate-500">Paste your own articles or vocabulary</span>
          </div>

          <div className="flex flex-col items-center p-2">
            <Keyboard className="w-5 h-5 text-emerald-500 mb-1" />
            <strong className="text-xs font-black text-slate-900 dark:text-white">Ergonomic Layouts</strong>
            <span className="text-[11px] text-slate-500">QWERTY, Dvorak & Colemak support</span>
          </div>

          <div className="flex flex-col items-center p-2">
            <Award className="w-5 h-5 text-purple-500 mb-1" />
            <strong className="text-xs font-black text-slate-900 dark:text-white">Telemetry & Certificates</strong>
            <span className="text-[11px] text-slate-500">Printable diplomas & CSV export</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      {isMobile && (
        <nav
          aria-label="Homepage mobile navigation"
          className="fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(15,23,42,0.08)]"
        >
          <div className="max-w-lg mx-auto flex items-center justify-around gap-1">
            <button
              type="button"
              onClick={activeUser ? onOpenProfile : onOpenRegistration}
              className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-slate-700 dark:text-slate-200 active:bg-slate-100 dark:active:bg-slate-800 px-1"
            >
              {activeUser ? (
                <>
                  <AvatarIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="truncate max-w-[68px]">{activeUser.username}</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Register</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenStats}
              className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-blue-600 dark:text-blue-400 active:bg-blue-50 dark:active:bg-blue-950/40 px-1"
            >
              <BarChart2 className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              onClick={onOpenTrophies}
              className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-slate-700 dark:text-slate-200 active:bg-slate-100 dark:active:bg-slate-800 px-1"
            >
              <div className="relative">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span className="absolute -top-1.5 -right-3 px-1 rounded-full text-[9px] font-black tabular-nums bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                  {unlockedBadgesCount}
                </span>
              </div>
              <span>Badges</span>
            </button>

            <button
              type="button"
              onClick={onOpenDuel}
              className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-rose-600 dark:text-rose-400 active:bg-rose-50 dark:active:bg-rose-950/40 px-1"
            >
              <Swords className="w-4 h-4" />
              <span>2P Duel</span>
            </button>
          </div>
        </nav>
      )}

      {/* Mobile Menu Bottom Sheet */}
      {isMobile && isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-3xl bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] space-y-4 shadow-2xl"
          >
            <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto" />
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-slate-900 dark:text-white">Quick Settings & Tools</h2>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close Arena Menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-blue-500" />
                  <span>Practice Language</span>
                </span>
                <select
                  value={selectedLanguage}
                  onChange={(e) => onSelectLanguage(e.target.value)}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 min-h-[44px] text-base sm:text-sm font-bold text-slate-800 dark:text-white"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <option key={lang.id} value={lang.id}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onToggleDarkMode();
                    setIsMobileMenuOpen(false);
                  }}
                  className="min-h-[48px] px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700"
                >
                  {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
                  <span>{isDarkMode ? 'Light Theme' : 'Dark Mode'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenSandbox();
                  }}
                  className="min-h-[48px] px-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center justify-center gap-2 border border-blue-200 dark:border-blue-800"
                >
                  <FileEdit className="w-4 h-4" />
                  <span>Custom Sandbox</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenRegistration();
                  }}
                  className="min-h-[48px] px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700"
                >
                  <UserPlus className="w-4 h-4 text-blue-500" />
                  <span>New Profile</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onInstallApp();
                  }}
                  className="min-h-[48px] px-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-center gap-2 border border-indigo-200 dark:border-indigo-800"
                >
                  <Download className="w-4 h-4" />
                  <span>Install App</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
