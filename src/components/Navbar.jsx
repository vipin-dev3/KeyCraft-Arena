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
import logoImg from '../assets/logo.jpg';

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
      icon: BookOpen,
      iconBg: 'bg-gradient-to-br from-amber-400 to-orange-400 text-slate-950 shadow-amber-400/25',
    },
    medium: {
      id: 'medium',
      title: 'Intermediate',
      icon: Zap,
      iconBg: 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-blue-500/25',
    },
    hard: {
      id: 'hard',
      title: 'Pro Developer',
      icon: Terminal,
      iconBg: 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 shadow-slate-900/25',
    },
  };

  const section = MODE_SECTIONS[currentMode] || MODE_SECTIONS.medium;
  const SectionIcon = section.icon;

  return (
    <header className="w-full max-w-6xl mx-auto mb-4 sm:mb-6 px-4 pt-3 sm:pt-5 select-none">
      <div className="flex items-center justify-between gap-3 p-2.5 sm:p-3 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-md">
        {/* Left: Home Button with Logo & Clean Section Title */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-bold text-xs border border-slate-200/80 dark:border-slate-700 shadow-2xs transition-all active:scale-95 group"
            title="Return to KeyCraft Arena Homepage"
          >
            <div className="w-5 h-5 rounded-lg overflow-hidden flex items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0">
              <img src={logoImg} alt="KeyCraft Arena" className="w-full h-full object-cover" />
            </div>
            <span>Home</span>
          </button>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />

          <div className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-xl flex items-center justify-center shadow-xs ${section.iconBg}`}>
              <SectionIcon className="w-3.5 h-3.5" />
            </div>
            <h1 className="text-sm sm:text-base font-black tracking-tight text-slate-900 dark:text-white">
              {section.title}
            </h1>
          </div>
        </div>

        {/* Right: Clean, Uncluttered Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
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
            <span className="max-w-[100px] truncate font-bold text-xs">
              {user?.username || 'Profile'}
            </span>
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
