import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/home/HomePage';
import KidsMode from './components/modes/KidsMode';
import MediumMode from './components/modes/MediumMode';
import HardMode from './components/modes/HardMode';
import CustomSandboxModal from './components/modals/CustomSandboxModal';
import TrophyDrawer from './components/modals/TrophyDrawer';
import AuthProfileModal from './components/modals/AuthProfileModal';
import RegistrationLayout from './components/auth/RegistrationLayout';
import soundEngine from './utils/soundEngine';
import userAuth, { THEME_PALETTES } from './utils/userAuth';
import { getUnlockedBadges, getStoredStats } from './utils/storage';

export default function App() {
  // Navigation view: 'home' | 'game'
  const [currentView, setCurrentView] = useState('home');

  // Active user profile & registration state
  const [activeUser, setActiveUser] = useState(userAuth.getActiveUser());
  const [isRegisteringNewUser, setIsRegisteringNewUser] = useState(false);

  const [currentMode, setCurrentMode] = useState(
    activeUser?.role === 'pro' ? 'hard' : activeUser?.role || 'medium'
  ); // 'kids' | 'medium' | 'hard'
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMuted, setIsMuted] = useState(soundEngine.isMuted);

  // Modals
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);
  const [isTrophiesOpen, setIsTrophiesOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Custom sandbox session content
  const [customContentMap, setCustomContentMap] = useState({
    kids: null,
    medium: null,
    hard: null,
  });

  const [unlockedBadgesCount, setUnlockedBadgesCount] = useState(getUnlockedBadges().length);

  // Sound Engine sync
  useEffect(() => {
    const unsub = soundEngine.subscribe(({ isMuted }) => {
      setIsMuted(isMuted);
    });
    return unsub;
  }, []);

  // User Auth subscription
  useEffect(() => {
    const unsub = userAuth.subscribe((user) => {
      setActiveUser(user);
    });
    return unsub;
  }, []);

  // Update HTML class when dark mode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleSelectMode = (mode) => {
    soundEngine.playKeyClick('enter');
    setCurrentMode(mode);
    setCurrentView('game');
    setUnlockedBadgesCount(getUnlockedBadges().length);
  };

  const handleSelectTierFromHome = (tierKey) => {
    soundEngine.playKeyClick('enter');
    setCurrentMode(tierKey);
    setCurrentView('game');
    setUnlockedBadgesCount(getUnlockedBadges().length);
  };

  const handleApplyCustomContent = (content, targetMode) => {
    setCustomContentMap(prev => ({
      ...prev,
      [targetMode]: content,
    }));
    setCurrentMode(targetMode);
    setCurrentView('game');
  };

  // Handle new user registration callback
  const handleUserRegistered = (newUser) => {
    setActiveUser(newUser);
    setIsRegisteringNewUser(false);
    const targetMode = newUser.role === 'pro' ? 'hard' : (newUser.role || 'medium');
    setCurrentMode(targetMode);
    setCurrentView('game');
  };

  // Determine dynamic theme styling from active user's customized themes
  const getThemeWrapperClass = () => {
    const userThemes = activeUser?.themes || { kids: 'sunshine', medium: 'cobalt', hard: 'monolith' };

    if (currentMode === 'kids') {
      const selected = THEME_PALETTES.kids.find(t => t.id === userThemes.kids) || THEME_PALETTES.kids[0];
      return `${selected.bg} text-slate-900 font-kids selection:bg-amber-200`;
    }

    if (currentMode === 'medium') {
      const selected = THEME_PALETTES.medium.find(t => t.id === userThemes.medium) || THEME_PALETTES.medium[0];
      return `${selected.bg} dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-200 dark:selection:bg-blue-900`;
    }

    // Hard Mode
    const selected = THEME_PALETTES.hard.find(t => t.id === userThemes.hard) || THEME_PALETTES.hard[0];
    const isDark = selected.isDark || isDarkMode;
    return `${selected.bg} ${isDark ? 'text-slate-100' : 'text-slate-900'} font-mono selection:bg-sky-900`;
  };

  // If user explicitly opened registration layout
  if (isRegisteringNewUser) {
    return (
      <RegistrationLayout
        onRegistered={handleUserRegistered}
        onCancel={() => setIsRegisteringNewUser(false)}
      />
    );
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${currentView === 'home' ? '' : getThemeWrapperClass()}`}>
      {currentView === 'home' ? (
        /* HOMEPAGE - Primary Landing with Tier Selection (Kids, Medium, Pro) */
        <HomePage
          onSelectTier={handleSelectTierFromHome}
          activeUser={activeUser}
          onOpenProfile={() => setIsProfileOpen(true)}
          onOpenRegistration={() => setIsRegisteringNewUser(true)}
          onOpenSandbox={() => setIsSandboxOpen(true)}
          onOpenTrophies={() => setIsTrophiesOpen(true)}
          unlockedBadgesCount={unlockedBadgesCount}
          isMuted={isMuted}
          onToggleMute={() => soundEngine.toggleMute()}
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        />
      ) : (
        /* GAMEPLAY ARENA VIEW */
        <>
          {/* Ambient Visual Backdrops */}
          {currentMode === 'kids' && (
            <div className="fixed inset-0 pointer-events-none opacity-40 overflow-hidden">
              <div className="absolute top-10 left-10 w-96 h-96 bg-amber-200/50 rounded-full blur-3xl" />
              <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-200/50 rounded-full blur-3xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-rose-200/30 rounded-full blur-3xl" />
            </div>
          )}

          {currentMode === 'medium' && (
            <div className="fixed inset-0 pointer-events-none opacity-30 dark:opacity-20 overflow-hidden">
              <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl" />
              <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-emerald-400/20 dark:bg-emerald-600/10 rounded-full blur-3xl" />
            </div>
          )}

          {/* Main Navigation */}
          <Navbar
            currentMode={currentMode}
            onSelectMode={handleSelectMode}
            onNavigateHome={() => setCurrentView('home')}
            isMuted={isMuted}
            onToggleMute={() => soundEngine.toggleMute()}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            onOpenSandbox={() => setIsSandboxOpen(true)}
            onOpenTrophies={() => setIsTrophiesOpen(true)}
            onOpenProfile={() => setIsProfileOpen(true)}
            onOpenRegistration={() => setIsRegisteringNewUser(true)}
            unlockedBadgesCount={unlockedBadgesCount}
            activeUser={activeUser}
          />

          {/* Active Mode Gameplay Canvas */}
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 pb-12 flex flex-col justify-center relative z-10">
            {currentMode === 'kids' && (
              <KidsMode
                customContent={customContentMap.kids}
                onOpenBadges={() => setIsTrophiesOpen(true)}
              />
            )}

            {currentMode === 'medium' && (
              <MediumMode
                customContent={customContentMap.medium}
                onOpenBadges={() => setIsTrophiesOpen(true)}
                onChangeMode={() => handleSelectMode('hard')}
              />
            )}

            {currentMode === 'hard' && (
              <HardMode
                customContent={customContentMap.hard}
                onOpenBadges={() => setIsTrophiesOpen(true)}
                onChangeMode={() => handleSelectMode('medium')}
              />
            )}
          </main>
        </>
      )}

      {/* Modals (Accessible from both Home and Gameplay views) */}
      <CustomSandboxModal
        isOpen={isSandboxOpen}
        onClose={() => setIsSandboxOpen(false)}
        onApplyCustomContent={handleApplyCustomContent}
        activeMode={currentMode}
      />

      <TrophyDrawer
        isOpen={isTrophiesOpen}
        onClose={() => {
          setIsTrophiesOpen(false);
          setUnlockedBadgesCount(getUnlockedBadges().length);
        }}
      />

      <AuthProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        activeMode={currentMode}
        onThemeChanged={(user) => setActiveUser({ ...user })}
        onOpenRegistration={() => {
          setIsProfileOpen(false);
          setIsRegisteringNewUser(true);
        }}
        onDeleteAllUsers={() => {
          setActiveUser(null);
          setIsProfileOpen(false);
          setCurrentView('home');
        }}
      />
    </div>
  );
}
