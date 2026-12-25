import React, { Component, useState, useEffect, useRef } from 'react';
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
import { getUnlockedBadges } from './utils/storage';
import { getSavedLanguage, saveLanguage } from './data/multilingualContent';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Zap } from 'lucide-react';
import LoadingScreen from './components/common/LoadingScreen';

// Robust Error Boundary to prevent full screen whiteouts
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("KeyCraft Arena caught render error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center select-none">
          <div className="p-8 max-w-lg bg-slate-850 rounded-3xl border border-slate-700 shadow-2xl space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Zap className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">Session Resumed</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              We encountered a brief hiccup. Your high scores and progress are preserved.
            </p>
            {this.state.error && (
              <div className="text-left p-3.5 rounded-xl bg-slate-900 border border-rose-500/30 text-xs font-mono text-rose-300 overflow-x-auto max-h-48 select-text">
                <div className="font-bold text-rose-400 mb-1">{String(this.state.error?.message || this.state.error)}</div>
                {this.state.error?.stack && (
                  <div className="text-[10px] text-slate-400 whitespace-pre-wrap">{this.state.error.stack.split('\n').slice(0, 4).join('\n')}</div>
                )}
              </div>
            )}
            <div className="flex gap-3 justify-center pt-2">
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.clear();
                    sessionStorage.clear();
                  } catch {}
                  window.location.href = '/';
                }}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold transition-all text-slate-300"
              >
                Clear Cache & Restart
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  if (this.props.onReset) this.props.onReset();
                  window.location.reload();
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-black transition-all shadow-md active:scale-95"
              >
                Return to Arena
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  // App initialization splash / loading state
  const [isLoading, setIsLoading] = useState(true);

  // Navigation view: 'home' | 'game'
  const [currentView, setCurrentView] = useState('home');

  // Active user profile & registration state
  const [activeUser, setActiveUser] = useState(() => userAuth.getActiveUser());
  const [isRegisteringNewUser, setIsRegisteringNewUser] = useState(false);

  const [currentMode, setCurrentMode] = useState(() => {
    const user = userAuth.getActiveUser();
    return user?.role === 'pro' ? 'hard' : user?.role || 'medium';
  }); // 'kids' | 'medium' | 'hard'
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

  const [unlockedBadgesCount, setUnlockedBadgesCount] = useState(() => {
    try {
      const b = getUnlockedBadges();
      return Array.isArray(b) ? b.length : 0;
    } catch {
      return 0;
    }
  });

  // Dynamic references for non-stale popstate history event handling
  const currentViewRef = useRef(currentView);
  const isRegisteringRef = useRef(isRegisteringNewUser);
  const entryModalRef = useRef(entryModalState);
  const isStatsDashboardOpenRef = useRef(isStatsDashboardOpen);
  const isProfileOpenRef = useRef(isProfileOpen);
  const isTrophiesOpenRef = useRef(isTrophiesOpen);
  const isDuelOpenRef = useRef(isDuelOpen);
  const isSandboxOpenRef = useRef(isSandboxOpen);

  useEffect(() => {
    currentViewRef.current = currentView;
    isRegisteringRef.current = isRegisteringNewUser;
    entryModalRef.current = entryModalState;
    isStatsDashboardOpenRef.current = isStatsDashboardOpen;
    isProfileOpenRef.current = isProfileOpen;
    isTrophiesOpenRef.current = isTrophiesOpen;
    isDuelOpenRef.current = isDuelOpen;
    isSandboxOpenRef.current = isSandboxOpen;
  }, [
    currentView,
    isRegisteringNewUser,
    entryModalState,
    isStatsDashboardOpen,
    isProfileOpen,
    isTrophiesOpen,
    isDuelOpen,
    isSandboxOpen,
  ]);

  const isProgrammaticBackRef = useRef(false);

  // Initialize base browser history state & handle Back / Forward navigation
  useEffect(() => {
    // If no history state exists yet, stamp base home state
    if (!window.history.state) {
      window.history.replaceState({ view: 'home' }, '', '');
    }

    const handlePopState = (e) => {
      // If triggered programmatically by code closing modal/navigating, skip
      if (isProgrammaticBackRef.current) {
        isProgrammaticBackRef.current = false;
        return;
      }

      // Priority 1: If any overlay modal is open, close the topmost open modal
      if (entryModalRef.current.isOpen) {
        setEntryModalState(prev => ({ ...prev, isOpen: false }));
        return;
      }
      if (isStatsDashboardOpenRef.current) {
        setIsStatsDashboardOpen(false);
        return;
      }
      if (isProfileOpenRef.current) {
        setIsProfileOpen(false);
        return;
      }
      if (isTrophiesOpenRef.current) {
        setIsTrophiesOpen(false);
        return;
      }
      if (isDuelOpenRef.current) {
        setIsDuelOpen(false);
        return;
      }
      if (isSandboxOpenRef.current) {
        setIsSandboxOpen(false);
        return;
      }

      // Priority 2: If user is in full registration view, back button returns to Home
      if (isRegisteringRef.current) {
        setIsRegisteringNewUser(false);
        return;
      }

      // Priority 3: If user is inside a Game arena, back button moves to Main Page!
      if (currentViewRef.current === 'game') {
        setCurrentView('home');
        return;
      }

      // Priority 4: If state specifies home
      if (e.state?.view === 'home') {
        setCurrentView('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // History-aware modal helpers
  const openModalWithHistory = (modalName, openFn) => {
    window.history.pushState({ modal: modalName }, '', '');
    openFn();
  };

  const closeModalWithHistory = (modalName, closeFn) => {
    closeFn();
    if (window.history.state?.modal === modalName) {
      isProgrammaticBackRef.current = true;
      window.history.back();
    }
  };

  const handleNavigateHome = () => {
    soundEngine.playKeyClick('enter');
    setCurrentView('home');
    if (window.history.state?.view === 'game') {
      isProgrammaticBackRef.current = true;
      window.history.back();
    }
  };

  const handleSelectTierFromHome = (tierKey) => {
    soundEngine.playKeyClick('enter');
    const normalizedTier = tierKey === 'pro' ? 'hard' : tierKey;
    window.history.pushState({ modal: 'entry', tier: normalizedTier }, '', '');
    setEntryModalState({
      isOpen: true,
      targetTier: normalizedTier,
    });
  };

  const handleCloseEntryModal = () => {
    closeModalWithHistory('entry', () => {
      setEntryModalState(prev => ({ ...prev, isOpen: false }));
    });
  };

  const handlePlayAsGuest = (tier) => {
    const role = tier === 'hard' ? 'pro' : tier;
    const guest = userAuth.loginAsGuest(role);
    setActiveUser(guest);
    const targetMode = tier === 'pro' ? 'hard' : tier;
    setCurrentMode(targetMode);
    setEntryModalState({ isOpen: false, targetTier: 'kids' });
    setUnlockedBadgesCount(getUnlockedBadges().length);

    if (window.history.state?.modal === 'entry') {
      window.history.replaceState({ view: 'game', mode: targetMode }, '', '');
    } else {
      window.history.pushState({ view: 'game', mode: targetMode }, '', '');
    }
    setCurrentView('game');
  };

  const handleOpenRegisterForTier = (tier) => {
    const role = tier === 'hard' ? 'pro' : tier;
    setRegistrationInitialRole(role);
    setEntryModalState({ isOpen: false, targetTier: 'kids' });
    if (window.history.state?.modal === 'entry') {
      window.history.replaceState({ view: 'register', role }, '', '');
    } else {
      window.history.pushState({ view: 'register', role }, '', '');
    }
    setIsRegisteringNewUser(true);
  };

  const handleContinueAsUser = (user, tier) => {
    userAuth.setActiveUser(user.id);
    setActiveUser(user);
    const targetMode = tier === 'pro' ? 'hard' : tier;
    setCurrentMode(targetMode);
    setEntryModalState({ isOpen: false, targetTier: 'kids' });
    setUnlockedBadgesCount(getUnlockedBadges().length);
    if (window.history.state?.modal === 'entry') {
      window.history.replaceState({ view: 'game', mode: targetMode }, '', '');
    } else {
      window.history.pushState({ view: 'game', mode: targetMode }, '', '');
    }
    setCurrentView('game');
  };

  const handleSelectMode = (mode) => {
    soundEngine.playKeyClick('enter');
    setCurrentMode(mode);
    if (currentView !== 'game') {
      window.history.pushState({ view: 'game', mode }, '', '');
      setCurrentView('game');
    } else {
      window.history.replaceState({ view: 'game', mode }, '', '');
    }
    setUnlockedBadgesCount(getUnlockedBadges().length);
  };

  const handleOpenRegistration = () => {
    window.history.pushState({ view: 'register', role: 'medium' }, '', '');
    setIsRegisteringNewUser(true);
  };

  const handleCancelRegistration = () => {
    setIsRegisteringNewUser(false);
    if (window.history.state?.view === 'register') {
      isProgrammaticBackRef.current = true;
      window.history.back();
    }
  };

  // Handle new user registration callback
  const handleUserRegistered = (newUser) => {
    setActiveUser(newUser);
    setIsRegisteringNewUser(false);
    const targetMode = newUser.role === 'pro' ? 'hard' : (newUser.role || 'medium');
    setCurrentMode(targetMode);
    if (window.history.state?.view === 'register') {
      window.history.replaceState({ view: 'game', mode: targetMode }, '', '');
    } else {
      window.history.pushState({ view: 'game', mode: targetMode }, '', '');
    }
    setCurrentView('game');
  };

  const handleApplyCustomContent = (content, targetMode) => {
    setCustomContentMap(prev => ({
      ...prev,
      [targetMode]: content,
    }));
    setCurrentMode(targetMode);
    setCurrentView('game');
  };

  // Listen for PWA beforeinstallprompt event
  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  // Sync dark mode class and theme-color / root canvas background to prevent overscroll flashes
  useEffect(() => {
    const hardTheme = THEME_PALETTES.hard?.find((t) => t.id === activeUser?.themes?.hard) || THEME_PALETTES.hard?.[0];
    const effectiveDark =
      isDarkMode ||
      (currentView === 'game' && currentMode === 'hard' && Boolean(hardTheme?.isDark));

    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const bgHex =
      currentView === 'game' && currentMode === 'kids'
        ? '#FFFDF5'
        : effectiveDark
        ? '#020617'
        : '#F8FAFC';

    document.documentElement.style.backgroundColor = bgHex;
    document.body.style.backgroundColor = bgHex;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', bgHex);
    }
  }, [isDarkMode, currentView, currentMode, activeUser]);

  const handleInstallApp = async () => {
    soundEngine.playKeyClick('enter');
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      alert("KeyCraft Arena is PWA Ready!\n\n• On Chrome/Edge/Brave: Click the install icon in your address bar.\n• On iOS Safari: Tap Share -> 'Add to Home Screen'.\n• On Android: Tap the menu (three dots) -> 'Install app'.");
    }
  };

  const handleSelectLanguage = (langId) => {
    setSelectedLanguage(langId);
    saveLanguage(langId);
    soundEngine.playKeyClick('enter');
  };

  const handleToggleMute = () => {
    const next = soundEngine.toggleMute();
    setIsMuted(next);
  };

  // Determine dynamic theme styling from active user's customized themes
  const getThemeWrapperClass = () => {
    const userThemes = activeUser?.themes || { kids: 'sunshine', medium: 'cobalt', hard: 'monolith' };

    if (currentMode === 'kids') {
      const selected = THEME_PALETTES.kids?.find(t => t.id === userThemes?.kids) || THEME_PALETTES.kids?.[0] || { bg: 'bg-[#FFFDF5]' };
      return `${selected.bg} text-slate-900 font-kids selection:bg-amber-200`;
    }

    if (currentMode === 'medium') {
      const selected = THEME_PALETTES.medium?.find(t => t.id === userThemes?.medium) || THEME_PALETTES.medium?.[0] || { bg: 'bg-[#F8FAFC]' };
      return `${selected.bg} dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-200 dark:selection:bg-blue-900`;
    }

    // Hard Mode
    const selected = THEME_PALETTES.hard?.find(t => t.id === userThemes?.hard) || THEME_PALETTES.hard?.[0] || { bg: 'bg-[#0B0F19]' };
    const isDark = selected.isDark || isDarkMode;
    return `${selected.bg} ${isDark ? 'text-slate-100' : 'text-slate-900'} font-mono selection:bg-sky-900`;
  };

  // If user explicitly opened registration layout
  if (isRegisteringNewUser) {
    return (
      <MotionConfig reducedMotion="user">
        <ErrorBoundary onReset={() => setIsRegisteringNewUser(false)}>
          <RegistrationLayout
            onRegistered={handleUserRegistered}
            onCancel={handleCancelRegistration}
            initialRole={registrationInitialRole}
          />
        </ErrorBoundary>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onFinished={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div className={`min-h-[100dvh] flex flex-col overflow-x-clip transition-colors duration-300 ${currentView === 'home' ? '' : getThemeWrapperClass()}`}>
      {currentView === 'home' ? (
        /* HOMEPAGE - Primary Landing with Tier Selection (Kids, Medium, Pro) */
        <HomePage
          onSelectTier={handleSelectTierFromHome}
          activeUser={activeUser}
          onOpenProfile={() => openModalWithHistory('profile', () => setIsProfileOpen(true))}
          onOpenRegistration={handleOpenRegistration}
          onOpenSandbox={() => openModalWithHistory('sandbox', () => setIsSandboxOpen(true))}
          onOpenTrophies={() => openModalWithHistory('trophies', () => setIsTrophiesOpen(true))}
          onOpenStats={() => openModalWithHistory('stats', () => setIsStatsDashboardOpen(true))}
          onOpenDuel={() => openModalWithHistory('duel', () => setIsDuelOpen(true))}
          selectedLanguage={selectedLanguage}
          onSelectLanguage={handleSelectLanguage}
          onInstallApp={handleInstallApp}
          unlockedBadgesCount={unlockedBadgesCount}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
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
            onNavigateHome={handleNavigateHome}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            onOpenSandbox={() => openModalWithHistory('sandbox', () => setIsSandboxOpen(true))}
            onOpenTrophies={() => openModalWithHistory('trophies', () => setIsTrophiesOpen(true))}
            onOpenStats={() => openModalWithHistory('stats', () => setIsStatsDashboardOpen(true))}
            onOpenProfile={() => openModalWithHistory('profile', () => setIsProfileOpen(true))}
            onOpenRegistration={handleOpenRegistration}
            onOpenDuel={() => openModalWithHistory('duel', () => setIsDuelOpen(true))}
            selectedLanguage={selectedLanguage}
            onSelectLanguage={handleSelectLanguage}
            onInstallApp={handleInstallApp}
            unlockedBadgesCount={unlockedBadgesCount}
            activeUser={activeUser}
          />

          {/* Active Mode Gameplay Canvas with Crash Protection */}
          <ErrorBoundary onReset={handleNavigateHome}>
            <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-12 flex flex-col justify-start pt-2 sm:pt-4 relative z-10">
              {currentMode === 'kids' && (
                <KidsMode
                  customContent={customContentMap.kids}
                  onOpenBadges={() => openModalWithHistory('trophies', () => setIsTrophiesOpen(true))}
                  onOpenStats={() => openModalWithHistory('stats', () => setIsStatsDashboardOpen(true))}
                  selectedLanguage={selectedLanguage}
                  onNavigateHome={handleNavigateHome}
                  activeUser={activeUser}
                />
              )}

              {currentMode === 'medium' && (
                <MediumMode
                  customContent={customContentMap.medium}
                  onOpenBadges={() => openModalWithHistory('trophies', () => setIsTrophiesOpen(true))}
                  onOpenStats={() => openModalWithHistory('stats', () => setIsStatsDashboardOpen(true))}
                  onNavigateHome={handleNavigateHome}
                  onChangeMode={() => handleSelectMode('hard')}
                  activeUser={activeUser}
                />
              )}

              {currentMode === 'hard' && (
                <HardMode
                  customContent={customContentMap.hard}
                  onOpenBadges={() => openModalWithHistory('trophies', () => setIsTrophiesOpen(true))}
                  onOpenStats={() => openModalWithHistory('stats', () => setIsStatsDashboardOpen(true))}
                  onNavigateHome={handleNavigateHome}
                  onChangeMode={() => handleSelectMode('medium')}
                  activeUser={activeUser}
                />
              )}
            </main>
          </ErrorBoundary>
        </>
      )}

      {/* Modals (Accessible from both Home and Gameplay views) */}
      <CustomSandboxModal
        isOpen={isSandboxOpen}
        onClose={() => closeModalWithHistory('sandbox', () => setIsSandboxOpen(false))}
        onApplyCustomContent={handleApplyCustomContent}
        activeMode={currentMode}
      />

      <TrophyDrawer
        isOpen={isTrophiesOpen}
        onClose={() => closeModalWithHistory('trophies', () => {
          setIsTrophiesOpen(false);
          setUnlockedBadgesCount(getUnlockedBadges().length);
        })}
      />

      <AuthProfileModal
        isOpen={isProfileOpen}
        onClose={() => closeModalWithHistory('profile', () => setIsProfileOpen(false))}
        activeMode={currentMode}
        onThemeChanged={(user) => setActiveUser({ ...user })}
        onOpenRegistration={() => {
          closeModalWithHistory('profile', () => setIsProfileOpen(false));
          handleOpenRegistration();
        }}
        onDeleteAllUsers={() => {
          setActiveUser(null);
          closeModalWithHistory('profile', () => setIsProfileOpen(false));
          handleNavigateHome();
        }}
        onOpenTrophies={() => {
          closeModalWithHistory('profile', () => setIsProfileOpen(false));
          openModalWithHistory('trophies', () => setIsTrophiesOpen(true));
        }}
      />

      <LocalDuelModal
        isOpen={isDuelOpen}
        onClose={() => closeModalWithHistory('duel', () => setIsDuelOpen(false))}
        activeUser={activeUser}
      />

      <StatisticsDashboardModal
        isOpen={isStatsDashboardOpen}
        onClose={() => closeModalWithHistory('stats', () => setIsStatsDashboardOpen(false))}
        activeUser={activeUser}
        currentMode={currentMode}
        onOpenDrill={(_keys) => {
          closeModalWithHistory('stats', () => setIsStatsDashboardOpen(false));
        }}
      />

      <SectionEntryModal
        isOpen={entryModalState.isOpen}
        onClose={handleCloseEntryModal}
        targetTier={entryModalState.targetTier}
        activeUser={activeUser}
        onPlayAsGuest={handlePlayAsGuest}
        onRegister={handleOpenRegisterForTier}
        onContinueAsUser={handleContinueAsUser}
      />
    </div>
    </MotionConfig>
  );
}
