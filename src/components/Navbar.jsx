import React from 'react';
import {
  Volume2,
  VolumeX,
  Trophy,
  BarChart2,
  FileEdit,
  Sun,
  Moon,
  Keyboard,
  Zap,
  BookOpen,
  Terminal,
  User,
  UserPlus,
  Home,
  Cat,
  Dog,
  Crown,
  Bird,
  Fish,
  Bug,
  Heart,
  Flame,
  Gamepad2,
  Music,
  Headphones,
  Compass,
  Code,
  Cpu,
  Binary,
  Database,
  Layers,
  ShieldCheck,
  GitBranch,
  Swords,
  Download,
  Globe,
  LogOut,
  Sparkles,
  Gauge
} from 'lucide-react';
import { userAuth, ALL_AVATARS } from '../utils/userAuth';
import { SUPPORTED_LANGUAGES } from '../data/multilingualContent';
import soundEngine from '../utils/soundEngine';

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
  Gauge,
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

export default function Navbar({
  currentMode = 'medium',
  onSelectMode = () => {},
  onNavigateHome = () => {},
  isMuted = false,
  onToggleMute = () => {},
  isDarkMode = false,
  onToggleDarkMode = () => {},
  onOpenSandbox = () => {},
  onOpenTrophies = () => {},
  onOpenStats = () => {},
  onOpenProfile = () => {},
  onOpenRegistration = () => {},
  onOpenDuel = () => {},
  selectedLanguage = 'en',
  onSelectLanguage = () => {},
  onInstallApp = () => {},
  unlockedBadgesCount = 1,
  activeUser = null,
}) {
  const user = activeUser || userAuth.getActiveUser();
  const activeAvatarObj = ALL_AVATARS.find((a) => a.id === user?.avatar);
  const AvatarIcon = AVATAR_ICON_MAP[activeAvatarObj?.icon] || User;

  const MODE_SECTIONS = {
    kids: {
      id: 'kids',
      title: 'Kids Discovery',
      badge: 'Ages 4–9',
      badgeStyle: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-700',
      subtitle: 'Storybook Phonics, Counting & Math Games',
      icon: BookOpen,
      iconBg: 'bg-gradient-to-br from-amber-400 to-orange-400 text-slate-950 shadow-amber-400/25',
      activePillStyle: 'bg-amber-400 text-slate-950 font-black',
      containerStyle: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
      sectionName: 'Kids Discovery',
    },
    medium: {
      id: 'medium',
      title: 'Intermediate',
      badge: 'Speed & Sprints',
      badgeStyle: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 border-blue-300 dark:border-blue-700',
      subtitle: '60s Sprints, Ghost Racers & Combo Multipliers',
      icon: Zap,
      iconBg: 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-blue-500/25',
      activePillStyle: 'bg-blue-600 text-white font-black',
      containerStyle: 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800',
      sectionName: 'Intermediate',
    },
    hard: {
      id: 'hard',
      title: 'Pro',
      badge: 'Code & Precision',
      badgeStyle: 'bg-slate-200 text-slate-900 dark:bg-sky-950 dark:text-sky-300 border-slate-300 dark:border-sky-800',
      subtitle: 'Multi-Language Syntax, Sudden Death & Deep Telemetry',
      icon: Terminal,
      iconBg: 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 shadow-slate-900/25',
      activePillStyle: 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 font-mono font-black',
      containerStyle: 'bg-slate-100 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800',
      sectionName: 'Pro Arena',
    },
  };

  const section = MODE_SECTIONS[currentMode] || MODE_SECTIONS.medium;
  const SectionIcon = section.icon;

  return (
    <header className="w-full max-w-6xl mx-auto mb-6 px-4 pt-4 sm:pt-6 select-none">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-3.5 p-3 sm:p-3.5 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-md">
        {/* Left: Home Button & Current Mode Identity */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-start">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-bold text-xs border border-slate-200/80 dark:border-slate-700 shadow-2xs transition-all active:scale-95 group"
            title="Return to KeyCraft Arena Homepage"
          >
            <Home className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
            <span>Home</span>
          </button>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-xs ${section.iconBg}`}>
              <SectionIcon className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white">
                {section.title}
              </h1>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${section.badgeStyle}`}>
                {section.badge}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Isolated Section Brand Pill */}
        <div className="hidden md:inline-flex items-center">
          {currentMode === 'kids' && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-amber-100/90 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-black shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
              <span>Kids Discovery World</span>
              <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-200/80 dark:bg-amber-900/60 px-2 py-0.5 rounded-full">
                Isolated Section
              </span>
            </div>
          )}
          {currentMode === 'medium' && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-blue-100/90 dark:bg-blue-950/60 border border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200 text-xs font-black shadow-2xs">
              <Zap className="w-3.5 h-3.5 text-blue-600" />
              <span>Intermediate Sprints</span>
              <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-200/80 dark:bg-blue-900/60 px-2 py-0.5 rounded-full">
                Speed & Cadence
              </span>
            </div>
          )}
          {currentMode === 'hard' && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-slate-200/90 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs font-black shadow-2xs font-mono">
              <Terminal className="w-3.5 h-3.5 text-sky-500" />
              <span>Pro Developer Arena</span>
              <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-950 px-2 py-0.5 rounded-full">
                Code & Telemetry
              </span>
            </div>
          )}
        </div>

        {/* Right: Controls, Tools & Profile (Cleanly isolated per mode) */}
        <div className="flex items-center gap-2 w-full lg:w-auto justify-end flex-wrap sm:flex-nowrap">
          {/* User Profile Pill */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-100 text-xs font-bold shadow-2xs transition-all active:scale-95"
            title="Open profile, theme editor & switch users"
          >
            <div className={`w-5 h-5 rounded-lg flex items-center justify-center ${
              currentMode === 'kids'
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-600'
                : currentMode === 'hard'
                ? 'bg-slate-800 text-sky-400'
                : 'bg-blue-100 dark:bg-blue-950 text-blue-600'
            }`}>
              <AvatarIcon className="w-3.5 h-3.5" />
            </div>
            <span className="max-w-[85px] truncate font-bold">
              {user?.username || 'Profile'}
            </span>
            {user?.isGuest && (
              <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-amber-200 dark:bg-amber-900 text-amber-800 dark:text-amber-200 uppercase">
                Guest
              </span>
            )}
          </button>

          {/* Badges / Rewards Cabinet */}
          <button
            type="button"
            onClick={onOpenTrophies}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-2xs transition-all active:scale-95"
            title="View unlocked badges and high scores"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden md:inline text-xs">{currentMode === 'kids' ? 'Rewards' : 'Badges'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
              {unlockedBadgesCount}
            </span>
          </button>

          {/* Statistics Dashboard Shortcut */}
          <button
            type="button"
            onClick={onOpenStats}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border shadow-2xs transition-all active:scale-95 ${
              currentMode === 'kids'
                ? 'bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/60 dark:hover:bg-amber-900/80 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800'
                : 'bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800'
            }`}
            title="View statistics dashboard"
          >
            {currentMode === 'kids' ? (
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            ) : (
              <BarChart2 className="w-3.5 h-3.5 text-blue-500" />
            )}
            <span className="hidden sm:inline">
              {currentMode === 'kids' ? 'Kids Dashboard' : 'Dashboard'}
            </span>
          </button>

          {/* Custom Sandbox (Pro only) */}
          {currentMode === 'hard' && (
            <button
              type="button"
              onClick={onOpenSandbox}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-2xs transition-all active:scale-95"
              title="Custom Text / Code Sandbox"
            >
              <FileEdit className="w-3.5 h-3.5 text-blue-500" />
            </button>
          )}

          {/* 2-Player Local Duel (Intermediate only) */}
          {currentMode === 'medium' && (
            <button
              type="button"
              onClick={onOpenDuel}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 shadow-2xs transition-all active:scale-95"
              title="Local 2-Player Duel: Pass the Keyboard"
            >
              <Swords className="w-3.5 h-3.5 text-rose-500" />
              <span className="hidden sm:inline">2P Duel</span>
            </button>
          )}

          {/* Multilingual Selector */}
          <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 px-2 py-1 shadow-2xs">
            <Globe className="w-3.5 h-3.5 text-slate-400 mr-1" />
            <select
              value={selectedLanguage}
              onChange={(e) => onSelectLanguage(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-200 outline-none pr-1 cursor-pointer"
              title="Select practice language"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id} className="dark:bg-slate-800 text-slate-800 dark:text-white">
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleMute}
            className={`p-2 rounded-xl border shadow-2xs transition-all active:scale-95 ${
              isMuted
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-500 border-rose-200 dark:border-rose-900'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
            title={isMuted ? 'Sound Muted' : `Procedural Sound: ${soundEngine.getSwitchProfile()}`}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-500" />}
          </button>

          {/* Dark / Light Theme Toggle */}
          {currentMode !== 'kids' && (
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 shadow-2xs transition-all active:scale-95"
              title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Focus Theme'}
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-400" />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
