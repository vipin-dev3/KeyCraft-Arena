import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Trophy,
  BarChart2,
  FileEdit,
  Sun,
  Moon,
  Zap,
  BookOpen,
  Terminal,
  User,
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
  Globe,
  Sparkles,
  Gauge,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { userAuth, ALL_AVATARS } from '../utils/userAuth';
import { SUPPORTED_LANGUAGES } from '../data/multilingualContent';
import soundEngine from '../utils/soundEngine';
import useIsMobile from '../utils/useIsMobile';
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
  onSelectMode: _onSelectMode = () => {},
  onNavigateHome = () => {},
  isMuted = false,
  onToggleMute = () => {},
  isDarkMode = false,
  onToggleDarkMode = () => {},
  onOpenSandbox = () => {},
  onOpenTrophies = () => {},
  onOpenStats = () => {},
  onOpenProfile = () => {},
  onOpenRegistration: _onOpenRegistration = () => {},
  onOpenDuel = () => {},
  selectedLanguage = 'en',
  onSelectLanguage = () => {},
  onInstallApp: _onInstallApp = () => {},
  unlockedBadgesCount = 1,
  activeUser = null,
}) {
  const isMobile = useIsMobile();
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);

  const user = activeUser || userAuth.getActiveUser();
  const activeAvatarObj = ALL_AVATARS.find((a) => a.id === user?.avatar);
  const AvatarIcon = AVATAR_ICON_MAP[activeAvatarObj?.icon] || User;

  const MODE_SECTIONS = {
    kids: {
      id: 'kids',
      title: 'Kids Discovery',
      mobileTitle: 'Kids Arena',
      icon: BookOpen,
      iconBg: 'bg-gradient-to-br from-amber-400 to-orange-400 text-slate-950 shadow-amber-400/25',
    },
    medium: {
      id: 'medium',
      title: 'Intermediate',
      mobileTitle: 'Intermediate',
      icon: Zap,
      iconBg: 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-blue-500/25',
    },
    hard: {
      id: 'hard',
      title: 'Pro Developer',
      mobileTitle: 'Pro Arena',
      icon: Terminal,
      iconBg: 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 shadow-slate-900/25',
    },
  };

  const section = MODE_SECTIONS[currentMode] || MODE_SECTIONS.medium;
  const SectionIcon = section.icon;

  return (
    <>
      <header className="w-full max-w-6xl mx-auto mb-3 sm:mb-6 px-3 sm:px-4 pt-[calc(0.65rem+env(safe-area-inset-top))] sm:pt-5 select-none relative z-30">
        <div className="flex items-center justify-between gap-1.5 sm:gap-3 p-2 sm:p-3 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur-md">
          {/* Left: Home Button with Logo & Clean Section Title */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-bold text-xs border border-slate-200/80 dark:border-slate-700 shadow-2xs transition-all active:scale-95 shrink-0"
              title="Return to KeyCraft Arena Homepage"
            >
              <div className="w-6 h-6 rounded-lg overflow-hidden flex items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0">
                <img src={logoImg} alt="KeyCraft Arena" className="w-full h-full object-cover" />
              </div>
              <span>Home</span>
            </button>

            <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block shrink-0" />

            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <div className={`w-7 h-7 rounded-xl flex items-center justify-center shadow-xs shrink-0 ${section.iconBg}`}>
                <SectionIcon className="w-3.5 h-3.5" />
              </div>
              <h1 className="text-[13px] sm:text-base font-black tracking-tight text-slate-900 dark:text-white truncate">
                {isMobile ? section.mobileTitle : section.title}
              </h1>
            </div>
          </div>

          {/* Right: Desktop Controls or Compact Mobile Controls */}
          {isMobile ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
                className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border shadow-2xs transition-all active:scale-95 ${
                  isMuted
                    ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-500 border-rose-200 dark:border-rose-900'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-500" />}
              </button>

              <button
                type="button"
                onClick={() => setIsMobileSheetOpen(true)}
                aria-label="Open Mode Controls"
                className="min-w-[44px] min-h-[44px] px-2.5 sm:px-3 flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold active:scale-95 transition-all"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden min-[390px]:inline">Tools</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* User Profile Pill */}
              <button
                type="button"
                onClick={onOpenProfile}
                className="inline-flex items-center gap-2 px-2.5 min-h-[44px] rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-slate-100 text-xs font-bold shadow-2xs transition-all active:scale-95"
                title="Open profile, theme editor & switch users"
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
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
                className="inline-flex items-center gap-1.5 px-2.5 min-h-[44px] rounded-xl text-xs font-bold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-2xs transition-all active:scale-95"
                title="View unlocked badges and high scores"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden lg:inline text-xs">{currentMode === 'kids' ? 'Rewards' : 'Badges'}</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                  {unlockedBadgesCount}
                </span>
              </button>

              {/* Statistics Dashboard Shortcut */}
              <button
                type="button"
                onClick={onOpenStats}
                className={`inline-flex items-center gap-1.5 px-2.5 min-h-[44px] rounded-xl text-xs font-bold border shadow-2xs transition-all active:scale-95 ${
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
                <span>{currentMode === 'kids' ? 'Kids Dashboard' : 'Dashboard'}</span>
              </button>

              {/* Custom Sandbox (Pro only) */}
              {currentMode === 'hard' && (
                <button
                  type="button"
                  onClick={onOpenSandbox}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-2xs transition-all active:scale-95"
                  title="Custom Text / Code Sandbox"
                  aria-label="Custom Text / Code Sandbox"
                >
                  <FileEdit className="w-4 h-4 text-blue-500" />
                </button>
              )}

              {/* 2-Player Local Duel (Intermediate only) */}
              {currentMode === 'medium' && (
                <button
                  type="button"
                  onClick={onOpenDuel}
                  className="inline-flex items-center gap-1.5 px-2.5 min-h-[44px] rounded-xl text-xs font-bold bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 shadow-2xs transition-all active:scale-95"
                  title="Local 2-Player Duel: Pass the Keyboard"
                >
                  <Swords className="w-3.5 h-3.5 text-rose-500" />
                  <span className="hidden lg:inline">2P Duel</span>
                </button>
              )}

              {/* Multilingual Selector */}
              <div className="relative flex items-center min-h-[44px] bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 shadow-2xs">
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

              {/* Sound Toggle */}
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Sound Muted' : 'Sound Active'}
                className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border shadow-2xs transition-all active:scale-95 ${
                  isMuted
                    ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-500 border-rose-200 dark:border-rose-900'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                }`}
                title={isMuted ? 'Sound Muted' : `Procedural Sound: ${soundEngine.getSwitchProfile()}`}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-500" />}
              </button>

              {/* Dark / Light Theme Toggle */}
              {currentMode !== 'kids' && (
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  aria-label={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Focus Theme'}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 shadow-2xs transition-all active:scale-95"
                  title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Focus Theme'}
                >
                  {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Mobile Thumb-First Bottom Navigation Bar */}
      {isMobile && (
        <nav
          aria-label="Mobile quick navigation"
          className="fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(15,23,42,0.08)]"
        >
          <div className="max-w-lg mx-auto flex items-center justify-around gap-1">
            <button
              type="button"
              onClick={onOpenProfile}
              className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-slate-700 dark:text-slate-200 active:bg-slate-100 dark:active:bg-slate-800 px-1"
            >
              <AvatarIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="truncate max-w-[68px]">{user?.username || 'Profile'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenTrophies}
              className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-slate-700 dark:text-slate-200 active:bg-slate-100 dark:active:bg-slate-800 px-1 relative"
            >
              <div className="relative">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span className="absolute -top-1.5 -right-3 px-1 rounded-full text-[9px] font-black tabular-nums bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                  {unlockedBadgesCount}
                </span>
              </div>
              <span>{currentMode === 'kids' ? 'Rewards' : 'Badges'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenStats}
              className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-blue-600 dark:text-blue-400 active:bg-blue-50 dark:active:bg-blue-950/40 px-1"
            >
              {currentMode === 'kids' ? <Sparkles className="w-4 h-4 text-amber-500" /> : <BarChart2 className="w-4 h-4" />}
              <span>Dashboard</span>
            </button>

            {currentMode === 'medium' && (
              <button
                type="button"
                onClick={onOpenDuel}
                className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-rose-600 dark:text-rose-400 active:bg-rose-50 dark:active:bg-rose-950/40 px-1"
              >
                <Swords className="w-4 h-4" />
                <span>2P Duel</span>
              </button>
            )}

            {currentMode === 'hard' && (
              <button
                type="button"
                onClick={onOpenSandbox}
                className="flex-1 min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-sky-600 dark:text-sky-400 active:bg-sky-50 dark:active:bg-sky-950/40 px-1"
              >
                <FileEdit className="w-4 h-4" />
                <span>Sandbox</span>
              </button>
            )}
          </div>
        </nav>
      )}

      {/* Mobile Collapsible Controls Sheet */}
      {isMobile && isMobileSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setIsMobileSheetOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-3xl bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] space-y-4 shadow-2xl"
          >
            <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto" />
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-slate-900 dark:text-white">Arena Tools & Settings</h2>
              <button
                type="button"
                onClick={() => setIsMobileSheetOpen(false)}
                aria-label="Close Arena Tools"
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
                {currentMode !== 'kids' && (
                  <button
                    type="button"
                    onClick={() => {
                      onToggleDarkMode();
                      setIsMobileSheetOpen(false);
                    }}
                    className="min-h-[48px] px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700"
                  >
                    {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
                    <span>{isDarkMode ? 'Light Theme' : 'Dark Focus'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setIsMobileSheetOpen(false);
                    onOpenSandbox();
                  }}
                  className="min-h-[48px] px-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center justify-center gap-2 border border-blue-200 dark:border-blue-800"
                >
                  <FileEdit className="w-4 h-4" />
                  <span>Custom Sandbox</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
