import React from 'react';
import {
  Volume2,
  VolumeX,
  Trophy,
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
  LogOut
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
      title: 'KeyCraft Kids',
      badge: 'Kids Discovery • Ages 4–9',
      badgeStyle: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-700',
      subtitle: 'Storybook Phonics, Counting & Math Games',
      icon: BookOpen,
      iconBg: 'bg-gradient-to-br from-amber-400 to-orange-400 text-slate-950 shadow-amber-400/25',
      activePillStyle: 'bg-amber-400 text-slate-950 font-black',
      containerStyle: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
      sectionName: 'Kids Discovery Section',
    },
    medium: {
      id: 'medium',
      title: 'KeyCraft Arcade',
      badge: 'Arcade Flow • Youth & Speed',
      badgeStyle: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 border-blue-300 dark:border-blue-700',
      subtitle: '60s Sprints, Ghost Racers & Combo Multipliers',
      icon: Zap,
      iconBg: 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-blue-500/25',
      activePillStyle: 'bg-blue-600 text-white font-black',
      containerStyle: 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800',
      sectionName: 'Arcade Flow Section',
    },
    hard: {
      id: 'hard',
      title: 'KeyCraft Pro',
      badge: 'Precision Pro • Adults & Code',
      badgeStyle: 'bg-slate-200 text-slate-900 dark:bg-sky-950 dark:text-sky-300 border-slate-300 dark:border-sky-800',
      subtitle: 'JavaScript/Python Syntax, Sudden Death & Deep Telemetry',
      icon: Terminal,
      iconBg: 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 shadow-slate-900/25',
      activePillStyle: 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 font-mono font-black',
      containerStyle: 'bg-slate-100 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800',
      sectionName: 'Precision Pro Section',
    },
  };

  const section = MODE_SECTIONS[currentMode] || MODE_SECTIONS.medium;
  const SectionIcon = section.icon;

  return (
    <header className="w-full max-w-6xl mx-auto mb-6 px-4 pt-4 sm:pt-6 select-none">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-3.5 sm:p-4 rounded-3xl bg-white/85 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-md">
        {/* Brand & App Title - Clickable to return Home */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex items-center gap-3 text-left hover:opacity-90 transition-all cursor-pointer group"
          title={`Return to KeyCraft Arena Homepage (Exit ${section.title})`}
        >
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-md transition-transform group-hover:scale-105 ${section.iconBg}`}>
            <SectionIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {section.title}
              </h1>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${section.badgeStyle}`}>
                {section.badge}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {section.subtitle}
            </p>
          </div>
        </button>

        {/* Dedicated Section Mode Navigation: Completely separate for each mode */}
        <div className={`flex items-center gap-2 p-1.5 rounded-2xl border ${section.containerStyle}`}>
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-black text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-xs transition-all active:scale-95"
            title="Exit this mode and return to main Home"
          >
            <LogOut className="w-3.5 h-3.5 text-rose-500" />
            <span>Exit to Home</span>
          </button>

          <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs shadow-xs ${section.activePillStyle}`}>
            <SectionIcon className="w-4 h-4" />
            <span>{section.sectionName}</span>
          </div>
        </div>

        {/* Control Tools */}
        <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-end">
          {/* User Profile Pill */}
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-0.5 shadow-sm">
            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-100 transition-all active:scale-95"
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
              <span className="max-w-[90px] truncate hidden sm:inline">
                {user?.username || 'Profile'}
              </span>
            </button>
          </div>

          {/* Custom Sandbox - Hard / Pro Mode Only */}
          {currentMode === 'hard' && (
            <button
              type="button"
              onClick={onOpenSandbox}
              className="p-2.5 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm transition-all active:scale-95"
              title="Paste custom text or vocabulary"
            >
              <FileEdit className="w-4 h-4 text-blue-500" />
            </button>
          )}

          {/* Trophy / Badges Cabinet */}
          <button
            type="button"
            onClick={onOpenTrophies}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm transition-all active:scale-95"
            title="View unlocked badges and high scores"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="hidden md:inline">{currentMode === 'kids' ? 'Rewards' : 'Badges'}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
              {unlockedBadgesCount}
            </span>
          </button>

          {/* 2-Player Local Duel - Arcade Mode */}
          {currentMode === 'medium' && (
            <button
              type="button"
              onClick={onOpenDuel}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 shadow-sm transition-all active:scale-95"
              title="Local 2-Player Duel: Pass the Keyboard"
            >
              <Swords className="w-4 h-4 text-rose-500" />
              <span className="hidden sm:inline">2P Duel</span>
            </button>
          )}

          {/* Multilingual Selector */}
          <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-1 shadow-sm">
            <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1" />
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
            className={`p-2.5 rounded-2xl border shadow-sm transition-all active:scale-95 ${
              isMuted
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-500 border-rose-200 dark:border-rose-900'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
            title={isMuted ? 'Sound Muted' : `Procedural Sound: ${soundEngine.getSwitchProfile()}`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-500" />}
          </button>

          {/* Dark / Focus Mode Toggle (Non-kids) */}
          {currentMode !== 'kids' && (
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="p-2.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 shadow-sm transition-all active:scale-95"
              title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Focus Theme'}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>
          )}

          {/* Dedicated Exit Button for all modes */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-black bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 shadow-sm transition-all active:scale-95"
            title="Exit this mode and return to main Home"
          >
            <LogOut className="w-4 h-4 text-rose-500" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </div>
    </header>
  );
}
