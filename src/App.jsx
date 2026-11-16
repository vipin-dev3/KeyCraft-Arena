import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/home/HomePage';
import KidsMode from './components/modes/KidsMode';
import MediumMode from './components/modes/MediumMode';
import HardMode from './components/modes/HardMode';
import CustomSandboxModal from './components/modals/CustomSandboxModal';
import TrophyDrawer from './components/modals/TrophyDrawer';
import AuthProfileModal from './components/modals/AuthProfileModal';
import StatisticsDashboardModal from './components/modals/StatisticsDashboardModal';
import SectionEntryModal from './components/modals/SectionEntryModal';
import LocalDuelModal from './components/modals/LocalDuelModal';
import RegistrationLayout from './components/auth/RegistrationLayout';
import soundEngine from './utils/soundEngine';
import userAuth, { THEME_PALETTES } from './utils/userAuth';
import { getUnlockedBadges, getStoredStats, subscribeStorage } from './utils/storage';
import { getSavedLanguage, saveLanguage } from './data/multilingualContent';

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
  const [isStatsDashboardOpen, setIsStatsDashboardOpen] = useState(false);
  const [isDuelOpen, setIsDuelOpen] = useState(false);
  const [entryModalState, setEntryModalState] = useState({
    isOpen: false,
    targetTier: 'kids',
  });
  const [registrationInitialRole, setRegistrationInitialRole] = useState('kids');

  // Multilingual preference & PWA install prompt
  const [selectedLanguage, setSelectedLanguage] = useState(getSavedLanguage());
  const [deferredPrompt, setDeferredPrompt] = useState(null);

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
      setUnlockedBadgesCount(getUnlockedBadges(user?.id).length);
    });
    return unsub;
  }, []);

  // Storage subscription for reactive badge counts across profiles
  useEffect(() => {
    const unsub = subscribeStorage(({ badges, userId }) => {
      const active = userAuth.getActiveUser();
      if (!userId || !active || userId === active.id) {
        setUnlockedBadgesCount(badges ? badges.length : getUnlockedBadges().length);
      }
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

  // Listen for PWA beforeinstallprompt event
  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallApp = async () => {
    soundEngine.playKeyClick('enter');
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      alert("KeyCraft Arena is PWA Ready!\n\n• On Chrome/Edge: Click the install icon in your address bar.\n• On iOS Safari: Tap Share -> 'Add to Home Screen'.\n• On Android: Tap the menu (three dots) -> 'Install app'.");
    }
  };

  const handleSelectLanguage = (langId) => {
    setSelectedLanguage(langId);
    saveLanguage(langId);
    soundEngine.playKeyClick('enter');
  };

  const handleSelectMode = (mode) => {
    soundEngine.playKeyClick('enter');
    setCurrentMode(mode);
    setCurrentView('game');
    setUnlockedBadgesCount(getUnlockedBadges().length);
  };

  const handleSelectTierFromHome = (tierKey) => {
    soundEngine.playKeyClick('enter');
    setEntryModalState({
      isOpen: true,
      targetTier: tierKey === 'pro' ? 'hard' : tierKey,
    });
  };

  const handlePlayAsGuest = (tier) => {
    const role = tier === 'hard' ? 'pro' : tier;
    const guest = userAuth.loginAsGuest(role);
    setActiveUser(guest);
    const targetMode = tier === 'pro' ? 'hard' : tier;
    setCurrentMode(targetMode);
    setCurrentView('game');
    setEntryModalState({ isOpen: false, targetTier: 'kids' });
    setUnlockedBadgesCount(getUnlockedBadges().length);
  };

  const handleOpenRegisterForTier = (tier) => {
    const role = tier === 'hard' ? 'pro' : tier;
    setRegistrationInitialRole(role);
    setEntryModalState({ isOpen: false, targetTier: 'kids' });
    setIsRegisteringNewUser(true);
  };

  const handleContinueAsUser = (user, tier) => {
    userAuth.setActiveUser(user.id);
    setActiveUser(user);
    const targetMode = tier === 'pro' ? 'hard' : tier;
    setCurrentMode(targetMode);
    setCurrentView('game');
    setEntryModalState({ isOpen: false, targetTier: 'kids' });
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
        initialRole={registrationInitialRole}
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
          onOpenStats={() => setIsStatsDashboardOpen(true)}
          onOpenDuel={() => setIsDuelOpen(true)}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={handleSelectLanguage}
          onInstallApp={handleInstallApp}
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
            onOpenStats={() => setIsStatsDashboardOpen(true)}
            onOpenProfile={() => setIsProfileOpen(true)}
            onOpenRegistration={() => setIsRegisteringNewUser(true)}
            onOpenDuel={() => setIsDuelOpen(true)}
            selectedLanguage={selectedLanguage}
            onSelectLanguage={handleSelectLanguage}
            onInstallApp={handleInstallApp}
            unlockedBadgesCount={unlockedBadgesCount}
            activeUser={activeUser}
          />

          {/* Active Mode Gameplay Canvas */}
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 pb-12 flex flex-col justify-center relative z-10">
            {currentMode === 'kids' && (
              <KidsMode
                customContent={customContentMap.kids}
                onOpenBadges={() => setIsTrophiesOpen(true)}
                onOpenStats={() => setIsStatsDashboardOpen(true)}
                selectedLanguage={selectedLanguage}
                onNavigateHome={() => setCurrentView('home')}
              />
            )}

            {currentMode === 'medium' && (
              <MediumMode
                customContent={customContentMap.medium}
                onOpenBadges={() => setIsTrophiesOpen(true)}
                onOpenStats={() => setIsStatsDashboardOpen(true)}
                onNavigateHome={() => setCurrentView('home')}
                onChangeMode={() => handleSelectMode('hard')}
              />
            )}

            {currentMode === 'hard' && (
              <HardMode
                customContent={customContentMap.hard}
                onOpenBadges={() => setIsTrophiesOpen(true)}
                onOpenStats={() => setIsStatsDashboardOpen(true)}
                onNavigateHome={() => setCurrentView('home')}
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
        onOpenTrophies={() => {
          setIsProfileOpen(false);
          setIsTrophiesOpen(true);
        }}
      />

      <LocalDuelModal
        isOpen={isDuelOpen}
        onClose={() => setIsDuelOpen(false)}
        activeUser={activeUser}
      />

      <StatisticsDashboardModal
        isOpen={isStatsDashboardOpen}
        onClose={() => setIsStatsDashboardOpen(false)}
        activeUser={activeUser}
        currentMode={currentMode}
        onOpenDrill={(keys) => {
          setIsStatsDashboardOpen(false);
        }}
      />

      <SectionEntryModal
        isOpen={entryModalState.isOpen}
        onClose={() => setEntryModalState(prev => ({ ...prev, isOpen: false }))}
        targetTier={entryModalState.targetTier}
        activeUser={activeUser}
        onPlayAsGuest={handlePlayAsGuest}
        onRegister={handleOpenRegisterForTier}
        onContinueAsUser={handleContinueAsUser}
      />
    </div>
  );
}
