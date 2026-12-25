import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  UserPlus,
  ArrowRight,
  User,
  BookOpen,
  Zap,
  Terminal,
  ShieldCheck,
  Cat,
  Dog,
  Gamepad2,
  Trophy,
  Flame,
  Award
} from 'lucide-react';
import { ALL_AVATARS } from '../../utils/userAuth';

const AVATAR_ICON_MAP = {
  Cat,
  Dog,
  Trophy,
  Flame,
  Gamepad2,
  Award,
};

export default function SectionEntryModal({
  isOpen,
  onClose,
  targetTier = 'kids',
  activeUser = null,
  onPlayAsGuest = () => {},
  onRegister = () => {},
  onContinueAsUser = () => {},
}) {
  if (!isOpen) return null;

  const isKids = targetTier === 'kids';
  const isHard = targetTier === 'hard' || targetTier === 'pro';

  const tierMeta = {
    kids: {
      title: 'Kids Discovery',
      badge: 'Ages 4–9 • Word Adventure',
      headerBg: 'from-amber-400 via-orange-400 to-amber-500',
      icon: BookOpen,
      iconBg: 'bg-amber-100 text-amber-700',
      themeBorder: 'border-amber-300 dark:border-amber-700',
      tagline: 'Phonics, Alphabet read-alouds, Spelling Bee & Sticker Album!',
      guestTitle: 'Play as Guest Kid',
      guestDesc: 'Jump straight into animal games and phonics with 1 click. No sign-up or passwords required!',
      guestButton: 'Start Playing as Guest 🚀',
      guestBtnStyle: 'bg-amber-500 hover:bg-amber-600 text-slate-950 font-black shadow-amber-500/25',
      registerTitle: 'Create Child Profile',
      registerDesc: 'Pick a cute animal avatar, save your collected stickers, and track your daily learning stars!',
      registerButton: 'Register New Profile 📝',
      registerBtnStyle: 'bg-white hover:bg-amber-50 text-amber-900 border-2 border-amber-300 dark:bg-slate-800 dark:border-amber-700 dark:text-amber-300',
    },
    medium: {
      title: 'Intermediate Arena',
      badge: 'Speed & Sprints • Balanced Practice',
      headerBg: 'from-blue-600 via-indigo-600 to-blue-700',
      icon: Zap,
      iconBg: 'bg-blue-100 text-blue-700',
      themeBorder: 'border-blue-300 dark:border-blue-700',
      tagline: '60s timed sprints, clean streaks, ghost pacer duels and performance telemetry.',
      guestTitle: 'Play as Guest Typist',
      guestDesc: 'Instant 1-click sprint access without logging in. Practice your cadence right away!',
      guestButton: 'Play as Guest ⚡',
      guestBtnStyle: 'bg-blue-600 hover:bg-blue-700 text-white font-black shadow-blue-500/25',
      registerTitle: 'Sign In / Register Profile',
      registerDesc: 'Track lifetime WPM, 97% accuracy streaks, unlocked trophies, and weak-key drills.',
      registerButton: 'Register or Log In 📝',
      registerBtnStyle: 'bg-white hover:bg-blue-50 text-blue-900 border-2 border-blue-300 dark:bg-slate-800 dark:border-blue-700 dark:text-blue-300',
    },
    hard: {
      title: 'Pro Developer Arena',
      badge: 'Code & Precision • Suden Death',
      headerBg: 'from-slate-900 via-slate-850 to-indigo-950',
      icon: Terminal,
      iconBg: 'bg-slate-800 text-sky-400',
      themeBorder: 'border-slate-300 dark:border-sky-800',
      tagline: 'Real TypeScript, Python, Rust, Go syntax, developer brackets, and keystroke latencies.',
      guestTitle: 'Play as Guest Dev',
      guestDesc: 'Instant anonymous code session with no login required.',
      guestButton: 'Enter Pro as Guest 💻',
      guestBtnStyle: 'bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 font-mono font-bold shadow-slate-900/25',
      registerTitle: 'Developer Profile / Sign In',
      registerDesc: 'Log IDE theme preferences, coding WPM charts, and sudden death survival records.',
      registerButton: 'Register or Log In 📝',
      registerBtnStyle: 'bg-white hover:bg-slate-100 text-slate-900 border-2 border-slate-300 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100',
    },
  };

  const meta = tierMeta[isKids ? 'kids' : isHard ? 'hard' : 'medium'];
  const TierIcon = meta.icon;

  const activeAvatarObj = ALL_AVATARS.find((a) => a.id === activeUser?.avatar);
  const AvatarIcon = AVATAR_ICON_MAP[activeAvatarObj?.icon] || User;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/70 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] pb-[env(safe-area-inset-bottom)]"
        >
          {/* Top Banner */}
          <div className={`p-5 sm:p-6 bg-gradient-to-r ${meta.headerBg} text-white relative`}>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Tier Entry Modal"
              className="absolute top-3.5 right-3.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-black/20 hover:bg-black/40 text-white transition-all"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white shadow-md">
                <TierIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                    {meta.title}
                  </h2>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/25 backdrop-blur-sm border border-white/30 uppercase tracking-wider">
                    {meta.badge.split('•')[0]}
                  </span>
                </div>
                <p className="text-xs text-white/90 font-medium mt-0.5">
                  {meta.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Body Options */}
          <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
            <div className="text-center pb-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                How would you like to explore {meta.title}?
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Option 1: Play as Guest */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-md transition-all group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                    <Play className="w-5 h-5 ml-0.5" />
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {meta.guestTitle}
                  </h3>
                  <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300">
                    Instant 1-Click Play
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                    {meta.guestDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onPlayAsGuest(targetTier)}
                  className={`mt-4 w-full py-2.5 px-4 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-sm ${meta.guestBtnStyle}`}
                >
                  <span>{meta.guestButton}</span>
                </button>
              </div>

              {/* Option 2: Register New Profile */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-md transition-all group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {meta.registerTitle}
                  </h3>
                  <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300">
                    Saves Lifetime Progress
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                    {meta.registerDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRegister(targetTier)}
                  className={`mt-4 w-full py-2.5 px-4 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-xs ${meta.registerBtnStyle}`}
                >
                  <span>{meta.registerButton}</span>
                </button>
              </div>
            </div>

            {/* Returning Active User Option (If already signed in) */}
            {activeUser && (
              <div className="pt-2">
                <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                      <AvatarIcon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <div className="text-[11px] font-bold text-slate-500">Currently logged in as:</div>
                      <div className="text-xs font-black text-blue-950 dark:text-blue-200 flex items-center gap-1.5 truncate">
                        <span>{activeUser.username}</span>
                        {activeUser.isGuest && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-200 text-amber-800">
                            Guest
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onContinueAsUser(activeUser, targetTier)}
                    className="flex-shrink-0 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all active:scale-95 shadow-xs flex items-center gap-1"
                  >
                    <span>Continue as {activeUser.username}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="px-6 py-3 bg-slate-50 dark:bg-slate-850 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Isolated session storage • Zero latency</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-bold"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
