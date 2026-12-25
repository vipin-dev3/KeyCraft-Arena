import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UserPlus,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Zap,
  Terminal,
  Cat,
  Dog,
  Crown,
  Bird,
  Fish,
  Bug,
  Sun,
  Heart,
  Flame,
  Gamepad2,
  Music,
  Headphones,
  Trophy,
  Gauge,
  Compass,
  Code,
  Cpu,
  Binary,
  Database,
  Layers,
  ShieldCheck,
  GitBranch,
  Palette,
  LogIn,
  Trash2,
  AlertCircle,
  X
} from 'lucide-react';
import { userAuth, THEME_PALETTES, AVATAR_COLLECTIONS } from '../../utils/userAuth';
import logoImg from '../../assets/logo.jpg';
import soundEngine from '../../utils/soundEngine';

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

export default function RegistrationLayout({ onRegistered = () => {}, onCancel = null, initialRole = 'kids' }) {
  const normalizedInitialRole = initialRole === 'hard' ? 'pro' : (initialRole || 'kids');
  const [username, setUsername] = useState('');
  const [pin, setPin] = useState('');
  const [role, setRole] = useState(normalizedInitialRole); // 'kids' | 'medium' | 'pro'
  const [avatar, setAvatar] = useState(
    normalizedInitialRole === 'kids' ? 'cat' : normalizedInitialRole === 'pro' ? 'coder' : 'zap'
  );
  const [selectedTheme, setSelectedTheme] = useState(
    normalizedInitialRole === 'kids' ? 'sunshine' : normalizedInitialRole === 'pro' ? 'monolith' : 'cobalt'
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [successNotice, setSuccessNotice] = useState('');
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPin, setLoginPin] = useState('');
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);
  const [existingUsersCount, setExistingUsersCount] = useState(userAuth.getAllUsers().length);

  // Mode choices with human-centric details
  const roleCards = [
    {
      id: 'kids',
      title: 'Kids Discovery',
      badge: 'Ages 4-9',
      desc: 'Storybook fill-in-the-blanks, visual hands guide, voice read-aloud & collectible stickers.',
      icon: BookOpen,
      color: 'border-amber-400 bg-amber-50/80 text-amber-950',
      activeRing: 'ring-amber-400',
      defaultTheme: 'sunshine',
      defaultAvatar: 'cat',
    },
    {
      id: 'medium',
      title: 'Intermediate',
      badge: 'Speed & Sprints',
      desc: '60s sprints with 1x/2x/4x combo streaks, ghost racer duels, and momentum overdrive.',
      icon: Zap,
      color: 'border-blue-500 bg-blue-50/80 text-blue-950',
      activeRing: 'ring-blue-500',
      defaultTheme: 'cobalt',
      defaultAvatar: 'zap',
    },
    {
      id: 'pro',
      title: 'Pro',
      badge: 'Code & Precision',
      desc: 'Multi-language code syntax, developer symbols & brackets, sudden death & telemetry heatmap.',
      icon: Terminal,
      color: 'border-slate-800 bg-slate-100 text-slate-900',
      activeRing: 'ring-slate-800',
      defaultTheme: 'monolith',
      defaultAvatar: 'coder',
    },
  ];

  // Handle tier switch
  const handleSelectRole = (newRole, defaultTheme, defaultAvatar) => {
    setRole(newRole);
    setSelectedTheme(defaultTheme);
    setAvatar(defaultAvatar);
    soundEngine.playKeyClick('normal');
  };

  // Handle Delete All Old Users
  const handleDeleteAllUsers = () => {
    userAuth.deleteAllUsers();
    setExistingUsersCount(0);
    setConfirmDeleteAll(false);
    setIsLoginMode(false);
    setSuccessNotice('All previous accounts deleted! Ready to register your new profile.');
    soundEngine.playKeyClick('backspace');
    setTimeout(() => setSuccessNotice(''), 4000);
  };

  // Handle Registration Submit
  const handleRegister = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!username.trim()) {
      setErrorMessage('Please enter your player or hero name.');
      soundEngine.playErrorThud();
      return;
    }

    const res = userAuth.registerUser({
      username: username.trim(),
      pin: pin.trim(),
      role,
      avatar,
      customTheme: selectedTheme,
    });

    if (res.success) {
      soundEngine.playSuccessFanfare();
      onRegistered(res.user);
    } else {
      setErrorMessage(res.message);
      soundEngine.playErrorThud();
    }
  };

  // Handle Login Submit
  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMessage('');
    const res = userAuth.loginUser({
      username: loginUsername.trim(),
      pin: loginPin.trim(),
    });

    if (res.success) {
      soundEngine.playSuccessFanfare();
      onRegistered(res.user);
    } else {
      setErrorMessage(res.message);
      soundEngine.playErrorThud();
    }
  };

  // Available themes for selected tier
  const tierThemes = role === 'kids'
    ? THEME_PALETTES.kids
    : role === 'medium'
    ? THEME_PALETTES.medium
    : THEME_PALETTES.hard;

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center px-3 sm:px-6 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] bg-gradient-to-br from-amber-50/70 via-slate-50 to-blue-50/70 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 font-sans select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-2xl p-5 sm:p-10 flex flex-col gap-5 sm:gap-6 relative"
      >
        {/* Top-Right Exit Button */}
        {onCancel && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playKeyClick('backspace');
              onCancel();
            }}
            className="absolute top-3.5 right-3.5 sm:top-6 sm:right-6 min-h-[44px] px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white transition-all active:scale-95 flex items-center gap-1.5 text-xs font-black border border-slate-200/80 dark:border-slate-700/80 shadow-xs z-20 group"
            title="Exit to KeyCraft Arena"
          >
            <X className="w-4 h-4 text-slate-500 group-hover:rotate-90 transition-transform duration-200" />
            <span>Exit</span>
          </button>
        )}

        {/* Top Header */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-3xl overflow-hidden shadow-lg shadow-blue-500/20 border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 p-0.5 mb-3">
            <img src={logoImg} alt="KeyCraft Arena Logo" className="w-full h-full object-cover rounded-2xl" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold mb-2">
            <UserPlus className="w-3.5 h-3.5" />
            <span>KeyCraft Arena • Typist Registration</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {isLoginMode ? 'Welcome Back, Typist!' : 'Register Your New Typist Profile'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md">
            {isLoginMode
              ? 'Sign in to resume your keyboard progress and telemetry records.'
              : 'Create a personalized profile with customizable skill tiers, avatars, and mode palettes.'}
          </p>

          {/* Quick toggle bar & Delete old users */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {existingUsersCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setIsLoginMode(!isLoginMode);
                  setErrorMessage('');
                }}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50"
              >
                {isLoginMode ? '← Register a new user instead' : 'Already registered? Sign In →'}
              </button>
            )}

            {existingUsersCount > 0 && (
              <>
                {!confirmDeleteAll ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteAll(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900/60 transition-all"
                    title="Purge all old test profiles and start completely fresh"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete All Old Users ({existingUsersCount})</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 p-1.5 px-3 rounded-xl bg-rose-100 dark:bg-rose-950 border border-rose-300 dark:border-rose-800 text-xs text-rose-900 dark:text-rose-200 font-bold">
                    <span>Delete all {existingUsersCount} old users permanently?</span>
                    <button
                      type="button"
                      onClick={handleDeleteAllUsers}
                      className="px-2 py-0.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 font-extrabold text-[11px]"
                    >
                      Yes, Delete All
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteAll(false)}
                      className="px-2 py-0.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 text-[11px]"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Success notification */}
        {successNotice && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200 text-xs font-bold text-center flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{successNotice}</span>
          </motion.div>
        )}

        {/* Error notification */}
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 text-xs font-bold text-center flex items-center justify-center gap-2"
          >
            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
            <span>{errorMessage}</span>
          </motion.div>
        )}

        {isLoginMode ? (
          /* LOGIN FORM */
          <form onSubmit={handleLogin} className="space-y-4 max-w-md mx-auto w-full">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Player Username
              </label>
              <input
                type="text"
                autoFocus
                autoComplete="username"
                placeholder="Enter your username"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                className="w-full min-h-[46px] px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Security PIN (optional if none set)
              </label>
              <input
                type="password"
                inputMode="numeric"
                autoComplete="current-password"
                placeholder="4-digit PIN"
                value={loginPin}
                onChange={(e) => setLoginPin(e.target.value)}
                className="w-full min-h-[46px] px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 mt-4"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In & Enter Arena</span>
            </button>

            {onCancel && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playKeyClick('backspace');
                  onCancel();
                }}
                className="w-full min-h-[44px] py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 transition-all flex items-center justify-center gap-1.5 active:scale-95"
              >
                <X className="w-3.5 h-3.5" />
                <span>Exit without signing in</span>
              </button>
            )}
          </form>
        ) : (
          /* REGISTRATION FORM */
          <form onSubmit={handleRegister} className="space-y-6">
            {/* Step 1: Username & Optional PIN */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  1. Player / Hero Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  autoFocus
                  autoComplete="username"
                  placeholder="e.g. Alex, Maya, CyberFalcon"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Security PIN <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  autoComplete="new-password"
                  placeholder="e.g. 1234"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Step 2: Skill Tier Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                2. Choose Primary Skill Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {roleCards.map((rc) => {
                  const Icon = rc.icon;
                  const isSelected = role === rc.id;

                  return (
                    <button
                      key={rc.id}
                      type="button"
                      onClick={() => handleSelectRole(rc.id, rc.defaultTheme, rc.defaultAvatar)}
                      className={`p-4 rounded-3xl border-2 text-left transition-all relative overflow-hidden ${
                        isSelected
                          ? `${rc.color} ring-4 ring-offset-2 ${rc.activeRing} shadow-md scale-[1.02]`
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-xl bg-white/90 shadow-sm flex items-center justify-center">
                          <Icon className="w-4 h-4 text-current" />
                        </div>
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white/80">
                          {rc.badge}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm mb-1">{rc.title}</h4>
                      <p className="text-[11px] opacity-80 leading-snug line-clamp-2">
                        {rc.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Tier-Specific Avatar Picker */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  3. Choose Your {role.toUpperCase()} Avatar
                </label>
                <span className="text-[10px] font-bold text-slate-400">
                  Tailored for {role === 'kids' ? 'Kids Discovery' : role === 'medium' ? 'Intermediate' : 'Pro'} Mode
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                {(AVATAR_COLLECTIONS[role] || AVATAR_COLLECTIONS.kids).map((av) => {
                  const Icon = AVATAR_ICON_MAP[av.icon] || Cat;
                  const isSelected = avatar === av.id;

                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        setAvatar(av.id);
                        soundEngine.playKeyClick('normal');
                      }}
                      className={`p-2 rounded-2xl border flex flex-col items-center gap-1 transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 ring-4 ring-blue-200 dark:ring-blue-900 scale-105 shadow-sm'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 opacity-70 hover:opacity-100'
                      }`}
                      title={av.label}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${av.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 truncate max-w-full">
                        {av.label.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Theme Palette Picker for Selected Mode */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-blue-500" />
                <span>4. Select Starting Theme for {role.toUpperCase()} Mode</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {tierThemes.map((thm) => {
                  const isSelected = selectedTheme === thm.id;
                  return (
                    <button
                      key={thm.id}
                      type="button"
                      onClick={() => {
                        setSelectedTheme(thm.id);
                        soundEngine.playKeyClick('normal');
                      }}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40 ring-2 ring-blue-400 font-bold shadow-sm'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-xl ${thm.badge} mx-auto mb-1.5 shadow-sm`} />
                      <span className="text-xs block text-slate-800 dark:text-slate-200">
                        {thm.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit & Cancel Actions */}
            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              {onCancel ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playKeyClick('backspace');
                    onCancel();
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Exit / Cancel</span>
                </button>
              ) : <div />}

              <button
                type="submit"
                disabled={!username.trim()}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-extrabold text-sm shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>Create Typist Profile & Start Playing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
