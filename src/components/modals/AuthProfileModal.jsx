import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Users,
  UserPlus,
  LogIn,
  Palette,
  Volume2,
  Keyboard,
  Globe,
  Gauge,
  CheckCircle2,
  Lock,
  Edit2,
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
  LogOut,
  Award,
  Trash2,
  AlertTriangle,
  BarChart2,
  Target,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { userAuth, THEME_PALETTES, AVATAR_OPTIONS, AVATAR_COLLECTIONS, ALL_AVATARS } from '../../utils/userAuth';
import { SWITCH_PROFILES } from '../../utils/soundEngine';
import soundEngine from '../../utils/soundEngine';
import StatisticsReport from '../profile/StatisticsReport';
import {
  getStoredStats,
  getUnlockedBadges,
  getDailyStreakData,
  subscribeStorage
} from '../../utils/storage';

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

const getRankInfo = (count) => {
  if (count === 0) return { title: 'Fresh Typist', level: 1, badgeColor: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' };
  if (count <= 3) return { title: 'Rising Typist', level: 2, badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' };
  if (count <= 7) return { title: 'Speed Runner', level: 3, badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300' };
  if (count <= 11) return { title: 'Velocity Ace', level: 4, badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300' };
  return { title: 'Grandmaster Typist', level: 5, badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' };
};

export default function AuthProfileModal({
  isOpen,
  onClose,
  activeMode = 'medium',
  onThemeChanged = () => {},
  onOpenRegistration = () => {},
  onDeleteAllUsers = () => {},
  onOpenTrophies = () => {},
}) {
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'themes' | 'settings' | 'switch'
  const [activeUser, setActiveUser] = useState(() => userAuth.getActiveUser());
  const [allUsers, setAllUsers] = useState(() => userAuth.getAllUsers());
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);

  // Edit Profile States
  const [editName, setEditName] = useState(activeUser?.username || '');
  const [selectedAvatar, setSelectedAvatar] = useState(activeUser?.avatar || 'cat');
  const [avatarTierTab, setAvatarTierTab] = useState(
    activeUser?.role === 'pro' ? 'pro' : activeUser?.role === 'kids' ? 'kids' : 'medium'
  );
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [soundVolume, setSoundVolume] = useState(soundEngine.getVolume());
  const [voiceGenderState, setVoiceGenderState] = useState(soundEngine.getVoiceGender());

  // Profile Stats & Badges
  const [userStats, setUserStats] = useState(() => getStoredStats(activeUser?.id));
  const [unlockedBadges, setUnlockedBadges] = useState(() => getUnlockedBadges(activeUser?.id));
  const [streakData, setStreakData] = useState(() => getDailyStreakData(activeUser?.id));

  // Sync state whenever modal opens or becomes visible
  useEffect(() => {
    if (isOpen) {
      const user = userAuth.getActiveUser();
      const users = userAuth.getAllUsers();
      setActiveUser(user);
      setAllUsers(users);
      if (user) {
        setEditName(user.username || '');
        setSelectedAvatar(user.avatar || 'cat');
        setAvatarTierTab(user.role === 'pro' ? 'pro' : user.role === 'kids' ? 'kids' : 'medium');
        setUserStats(getStoredStats(user.id));
        setUnlockedBadges(getUnlockedBadges(user.id));
        setStreakData(getDailyStreakData(user.id));
      } else {
        setActiveTab('switch');
      }
    }
  }, [isOpen]);

  // Subscribe to userAuth changes
  useEffect(() => {
    const unsub = userAuth.subscribe((user) => {
      setActiveUser(user);
      setAllUsers(userAuth.getAllUsers());
      if (user) {
        setEditName(user.username || '');
        setSelectedAvatar(user.avatar || 'cat');
        setUserStats(getStoredStats(user.id));
        setUnlockedBadges(getUnlockedBadges(user.id));
        setStreakData(getDailyStreakData(user.id));
      }
    });
    return unsub;
  }, []);

  // Subscribe to storage changes
  useEffect(() => {
    const unsub = subscribeStorage(({ badges, stats, streak, userId }) => {
      const currentActive = userAuth.getActiveUser();
      if (!userId || !currentActive || currentActive.id === userId) {
        if (badges) setUnlockedBadges(badges);
        if (stats) setUserStats(stats);
        if (streak) setStreakData(streak);
      }
    });
    return unsub;
  }, []);

  // Sound Engine sync
  useEffect(() => {
    const unsub = soundEngine.subscribe(({ volume, voiceGender }) => {
      if (volume !== undefined) setSoundVolume(volume);
      if (voiceGender !== undefined) setVoiceGenderState(voiceGender);
    });
    return unsub;
  }, []);

  // New Registration / Login form state
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [authUsername, setAuthUsername] = useState('');
  const [authPin, setAuthPin] = useState('');
  const [authRole, setAuthRole] = useState('medium');
  const [authError, setAuthError] = useState('');

  if (!isOpen) return null;

  const currentThemes = activeUser?.themes || {
    kids: 'sunshine',
    medium: 'cobalt',
    hard: 'monolith',
  };

  const totalMilestones = 15;
  const badgeCount = unlockedBadges.length;
  const achievementPercent = Math.min(Math.round((badgeCount / totalMilestones) * 100), 100);
  const rankInfo = getRankInfo(badgeCount);

  // Handle saving profile info
  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!editName.trim()) return;

    const updated = userAuth.updateProfile({
      username: editName.trim(),
      avatar: selectedAvatar,
    });
    setActiveUser(updated);
    setAllUsers(userAuth.getAllUsers());
    setSaveSuccess(true);
    soundEngine.playKeyClick('enter');
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  // Handle Theme Selection per Mode
  const handleSelectTheme = (modeKey, themeId) => {
    const updated = userAuth.updateProfile({
      themes: {
        ...currentThemes,
        [modeKey]: themeId,
      },
    });
    setActiveUser(updated);
    soundEngine.playKeyClick('normal');
    onThemeChanged(updated);
  };

  // Handle Sound Profile Selection
  const handleSelectSoundProfile = (profileId) => {
    soundEngine.setSwitchProfile(profileId);
    soundEngine.playKeyClick('enter');
    const updated = userAuth.updateProfile({ soundProfile: profileId });
    setActiveUser(updated);
  };

  // Handle Keyboard Layout Selection
  const handleSelectLayout = (layoutId) => {
    const updated = userAuth.updateProfile({ keyboardLayout: layoutId });
    setActiveUser(updated);
    soundEngine.playKeyClick('normal');
  };

  // Handle Ghost Pacer Speed Change
  const handleSelectGhostPacer = (wpm) => {
    const updated = userAuth.updateProfile({ ghostPacerWpm: Number(wpm) });
    setActiveUser(updated);
  };

  // Handle Switch User Profile
  const handleSwitchUser = (userId) => {
    userAuth.setActiveUser(userId);
    const user = userAuth.getActiveUser();
    setActiveUser(user);
    setEditName(user?.username || '');
    setSelectedAvatar(user?.avatar || 'cat');
    if (user) {
      setUserStats(getStoredStats(user.id));
      setUnlockedBadges(getUnlockedBadges(user.id));
      setStreakData(getDailyStreakData(user.id));
    }
    soundEngine.playKeyClick('enter');
    setActiveTab('profile');
    if (user) onThemeChanged(user);
  };

  // Handle Delete Single User
  const handleDeleteSingleUser = (userId, e) => {
    e.stopPropagation();
    userAuth.deleteUser(userId);
    const updated = userAuth.getAllUsers();
    setAllUsers(updated);
    const active = userAuth.getActiveUser();
    setActiveUser(active);
    soundEngine.playKeyClick('backspace');
    if (!active) {
      onDeleteAllUsers();
    }
  };

  // Handle Delete All Users
  const handleConfirmDeleteAll = () => {
    userAuth.deleteAllUsers();
    setAllUsers([]);
    setActiveUser(null);
    setConfirmDeleteAll(false);
    soundEngine.playKeyClick('backspace');
    onDeleteAllUsers();
  };

  // Handle User Registration
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    if (!authUsername.trim()) {
      setAuthError('Please enter a username');
      return;
    }

    const res = userAuth.registerUser({
      username: authUsername,
      pin: authPin || '1234',
      role: authRole,
      avatar: selectedAvatar,
    });

    if (res.success) {
      setActiveUser(res.user);
      setAllUsers(userAuth.getAllUsers());
      setEditName(res.user.username);
      setAuthUsername('');
      setAuthPin('');
      setUserStats(getStoredStats(res.user.id));
      setUnlockedBadges(getUnlockedBadges(res.user.id));
      setStreakData(getDailyStreakData(res.user.id));
      setActiveTab('profile');
      soundEngine.playSuccessFanfare();
    } else {
      setAuthError(res.message);
    }
  };

  // Handle User Login
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const res = userAuth.loginUser({
      username: authUsername,
      pin: authPin,
    });

    if (res.success) {
      setActiveUser(res.user);
      setEditName(res.user.username);
      setAuthUsername('');
      setAuthPin('');
      setUserStats(getStoredStats(res.user.id));
      setUnlockedBadges(getUnlockedBadges(res.user.id));
      setStreakData(getDailyStreakData(res.user.id));
      setActiveTab('profile');
      soundEngine.playKeyClick('enter');
      onThemeChanged(res.user);
    } else {
      setAuthError(res.message);
    }
  };

  const activeAvatarObj = ALL_AVATARS.find((a) => a.id === activeUser?.avatar) || ALL_AVATARS[0];
  const ActiveAvatarIcon = AVATAR_ICON_MAP[activeAvatarObj?.icon] || Cat;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold shadow-sm">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Player Profile & Settings</span>
                  {activeUser && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 uppercase">
                      {activeUser.role} Tier
                    </span>
                  )}
                </h3>
                <p className="text-xs text-slate-500">
                  Manage accounts, switch users, track milestones, and customize mode themes
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Tabs */}
          <div className="flex border-b border-slate-100 dark:border-slate-800 px-6 bg-white dark:bg-slate-900 gap-2 overflow-x-auto">
            {[
              { id: 'profile', label: 'My Profile', icon: Edit2 },
              { id: 'stats_report', label: 'Statistics Report', icon: BarChart2 },
              { id: 'themes', label: 'Theme Studio', icon: Palette },
              { id: 'settings', label: 'Switches & Layouts', icon: Keyboard },
              { id: 'switch', label: 'Switch Account', icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-3.5 font-bold text-xs border-b-2 transition-all flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* TAB 1: EDIT PROFILE & STATS */}
            {activeTab === 'profile' && (
              <div className="space-y-6 max-w-xl mx-auto">
                {!activeUser ? (
                  <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 mx-auto flex items-center justify-center font-bold">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                        No Active Typist Profile
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Sign in or register a new profile to track your custom typing records and milestones.
                      </p>
                    </div>
                    <div className="flex justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('switch');
                          setAuthMode('register');
                        }}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
                      >
                        Create New Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('switch');
                          setAuthMode('login');
                        }}
                        className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-white font-bold text-xs"
                      >
                        Sign In
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Active Profile Header */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                      <div className="w-20 h-20 rounded-3xl bg-blue-100 dark:bg-blue-950/60 border-2 border-blue-300 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-md flex-shrink-0">
                        <ActiveAvatarIcon className="w-10 h-10" />
                      </div>
                      <div className="text-center sm:text-left flex-1">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                          <h4 className="text-xl font-black text-slate-900 dark:text-white">
                            {activeUser.username}
                          </h4>
                          <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-600 text-white uppercase tracking-wider">
                            {activeUser.role} Tier
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Member since {activeUser.createdAt ? new Date(activeUser.createdAt).toLocaleDateString() : 'Today'} • Keyboard: {activeUser.keyboardLayout?.toUpperCase() || 'QWERTY'}
                        </p>
                      </div>
                    </div>

                    {/* Fresh Dynamic Achievement Bar */}
                    <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-500/10 via-blue-500/5 to-transparent border border-amber-200 dark:border-amber-900/60 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-600 flex items-center justify-center">
                            <Trophy className="w-4 h-4" />
                          </div>
                          <div>
                            <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${rankInfo.badgeColor}`}>
                              Level {rankInfo.level} • {rankInfo.title}
                            </span>
                            <h5 className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                              Achievement Mastery Bar
                            </h5>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-mono font-black text-amber-600 dark:text-amber-400">
                            {badgeCount} / {totalMilestones}
                          </span>
                          <span className="text-[10px] text-slate-400 block font-semibold">
                            {achievementPercent}% Complete
                          </span>
                        </div>
                      </div>

                      {/* Visual Progress Bar */}
                      <div className="w-full bg-slate-200/80 dark:bg-slate-800 rounded-full h-3.5 overflow-hidden p-0.5 border border-slate-300 dark:border-slate-700">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(achievementPercent, badgeCount > 0 ? 5 : 0)}%` }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-500 shadow-sm"
                        />
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {badgeCount === 0
                            ? 'Fresh profile: Complete your 1st typing sprint to unlock your first milestone!'
                            : `${15 - badgeCount} more milestones remaining to become a KeyCraft Legend.`}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof onOpenTrophies === 'function') {
                              onOpenTrophies();
                            }
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex-shrink-0"
                        >
                          <span>View Badges</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Accurate Lifetime Statistics Grid */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="font-extrabold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                          <BarChart2 className="w-4 h-4 text-blue-600" />
                          Lifetime Stats for {activeUser.username}
                        </h5>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                          Live Profile Data
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                          <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold mb-1">
                            <Gauge className="w-3.5 h-3.5 text-blue-500" />
                            <span>Top Speed</span>
                          </div>
                          <span className="text-xl font-mono font-black text-slate-900 dark:text-white">
                            {userStats.topNetWpm}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold ml-1">WPM</span>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                          <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold mb-1">
                            <Target className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Completed Runs</span>
                          </div>
                          <span className="text-xl font-mono font-black text-slate-900 dark:text-white">
                            {userStats.completedSessions}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold ml-1">sprints</span>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                          <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold mb-1">
                            <Edit2 className="w-3.5 h-3.5 text-indigo-500" />
                            <span>Words Typed</span>
                          </div>
                          <span className="text-xl font-mono font-black text-slate-900 dark:text-white">
                            {userStats.totalWordsTyped}
                          </span>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                          <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold mb-1">
                            <Flame className="w-3.5 h-3.5 text-amber-500" />
                            <span>Daily Streak</span>
                          </div>
                          <span className="text-xl font-mono font-black text-slate-900 dark:text-white">
                            {streakData.currentStreak}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold ml-1">days</span>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                          <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold mb-1">
                            <Zap className="w-3.5 h-3.5 text-yellow-500" />
                            <span>Max Combo</span>
                          </div>
                          <span className="text-xl font-mono font-black text-slate-900 dark:text-white">
                            {userStats.maxCombo > 0 ? `${userStats.maxCombo}x` : '0x'}
                          </span>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                          <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold mb-1">
                            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                            <span>Kids Solved</span>
                          </div>
                          <span className="text-xl font-mono font-black text-slate-900 dark:text-white">
                            {userStats.kidsWordsSolved}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold ml-1">words</span>
                        </div>
                      </div>
                    </div>

                    {/* Edit Profile Form */}
                    <form onSubmit={handleSaveProfile} className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <h5 className="font-extrabold text-xs uppercase tracking-wider text-slate-500">
                        Customize Profile Details
                      </h5>

                      {/* Display Name Input */}
                      <div>
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">
                          Display Name
                        </label>
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* Avatar Picker Grid */}
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">
                            Choose Avatar
                          </label>
                          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700">
                            {[
                              { id: 'kids', label: 'Kids' },
                              { id: 'medium', label: 'Medium' },
                              { id: 'pro', label: 'Pro' },
                            ].map((tier) => (
                              <button
                                key={tier.id}
                                type="button"
                                onClick={() => setAvatarTierTab(tier.id)}
                                className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold transition-all ${
                                  avatarTierTab === tier.id
                                    ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                                }`}
                              >
                                {tier.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-2.5">
                          {(AVATAR_COLLECTIONS[avatarTierTab] || AVATAR_COLLECTIONS.kids).map((av) => {
                            const Icon = AVATAR_ICON_MAP[av.icon] || Cat;
                            const isSelected = selectedAvatar === av.id;

                            return (
                              <button
                                key={av.id}
                                type="button"
                                onClick={() => setSelectedAvatar(av.id)}
                                className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1 transition-all ${
                                  isSelected
                                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 ring-2 ring-blue-400 shadow-sm'
                                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                              >
                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${av.color}`}>
                                  <Icon className="w-4 h-4" />
                                </div>
                                <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 truncate w-full text-center">
                                  {av.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Save feedback & button */}
                      <div className="flex items-center justify-between pt-2">
                        {saveSuccess && (
                          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Profile updated successfully!</span>
                          </span>
                        )}
                        <button
                          type="submit"
                          className="ml-auto px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm active:scale-95 transition-all"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            )}

            {/* TAB: COMPREHENSIVE STATISTICS REPORT */}
            {activeTab === 'stats_report' && (
              <div className="space-y-6">
                <StatisticsReport
                  activeUser={activeUser}
                  onOpenDrill={(keys) => {
                    onClose();
                  }}
                />
              </div>
            )}

            {/* TAB 2: SEPARATE THEMES PER MODE */}
            {activeTab === 'themes' && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                    Editable Dynamic Theme Palettes
                  </h4>
                  <p className="text-xs text-slate-500 mb-4">
                    Choose individual color schemes for Kids Discovery, Intermediate, and Pro tiers.
                  </p>
                </div>

                {/* 1. Kids Mode Themes */}
                <div className="p-4 rounded-3xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60">
                  <span className="text-xs font-black uppercase text-amber-800 dark:text-amber-300 block mb-2">
                    Kids Discovery Themes
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {THEME_PALETTES.kids.map((thm) => {
                      const isSelected = (currentThemes.kids || 'sunshine') === thm.id;
                      return (
                        <button
                          key={thm.id}
                          type="button"
                          onClick={() => handleSelectTheme('kids', thm.id)}
                          className={`p-3 rounded-2xl border text-center transition-all ${
                            isSelected
                              ? 'border-amber-500 bg-white dark:bg-slate-900 ring-2 ring-amber-400 shadow-md font-bold'
                              : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 hover:bg-white'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-xl ${thm.badge} mx-auto mb-2 shadow-sm`} />
                          <span className="text-xs block text-slate-800 dark:text-slate-200">
                            {thm.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Medium Studio Themes */}
                <div className="p-4 rounded-3xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/60">
                  <span className="text-xs font-black uppercase text-blue-800 dark:text-blue-300 block mb-2">
                    Intermediate Themes
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {THEME_PALETTES.medium.map((thm) => {
                      const isSelected = (currentThemes.medium || 'cobalt') === thm.id;
                      return (
                        <button
                          key={thm.id}
                          type="button"
                          onClick={() => handleSelectTheme('medium', thm.id)}
                          className={`p-3 rounded-2xl border text-center transition-all ${
                            isSelected
                              ? 'border-blue-600 bg-white dark:bg-slate-900 ring-2 ring-blue-400 shadow-md font-bold'
                              : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 hover:bg-white'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-xl ${thm.badge} mx-auto mb-2 shadow-sm`} />
                          <span className="text-xs block text-slate-800 dark:text-slate-200">
                            {thm.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Hard Pro Focus Themes */}
                <div className="p-4 rounded-3xl bg-slate-100 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                  <span className="text-xs font-black uppercase text-slate-800 dark:text-slate-300 block mb-2">
                    Pro Themes
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {THEME_PALETTES.hard.map((thm) => {
                      const isSelected = (currentThemes.hard || 'monolith') === thm.id;
                      return (
                        <button
                          key={thm.id}
                          type="button"
                          onClick={() => handleSelectTheme('hard', thm.id)}
                          className={`p-3 rounded-2xl border text-center transition-all ${
                            isSelected
                              ? 'border-sky-500 bg-white dark:bg-slate-900 ring-2 ring-sky-400 shadow-md font-bold'
                              : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 hover:bg-white'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-xl ${thm.badge} mx-auto mb-2 shadow-sm`} />
                          <span className="text-xs block text-slate-800 dark:text-slate-200">
                            {thm.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: SWITCHES, LAYOUTS & GHOST PACER */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                {/* Master Sound Volume */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        Master Keystroke & Voice Volume
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      {Math.round(soundVolume * 100)}%
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={soundVolume}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setSoundVolume(val);
                        soundEngine.setVolume(val);
                      }}
                      className="flex-1 accent-blue-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playKeyClick('enter');
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-xs transition-all active:scale-95"
                    >
                      Test Click
                    </button>
                  </div>
                </div>

                {/* Spoken Voice Persona Selection */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Headphones className="w-4 h-4 text-pink-500" />
                      Spoken Voice Persona
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/60 px-2 py-0.5 rounded-full border border-pink-200 dark:border-pink-800">
                      Kids & Phonics Audio
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">
                    Choose the voice for Kids Discovery phonics, Spelling Bee spoken words, and math tutorials
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.setVoiceGender('female');
                        setVoiceGenderState('female');
                        soundEngine.speakWord('Hello! I am your friendly female typing guide.');
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition-all flex items-start justify-between ${
                        voiceGenderState === 'female'
                          ? 'border-pink-500 bg-pink-50/60 dark:bg-pink-950/40 ring-2 ring-pink-400 shadow-xs'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div>
                        <strong className="block text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>👩</span> Female Voice (Warm & Clear)
                        </strong>
                        <span className="text-[11px] text-slate-500 mt-0.5 block">
                          Melodic, encouraging tone tailored for phonics & early learning
                        </span>
                      </div>
                      {voiceGenderState === 'female' && (
                        <CheckCircle2 className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.setVoiceGender('male');
                        setVoiceGenderState('male');
                        soundEngine.speakWord('Hello! I am your friendly male typing guide.');
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition-all flex items-start justify-between ${
                        voiceGenderState === 'male'
                          ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/40 ring-2 ring-blue-400 shadow-xs'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div>
                        <strong className="block text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>👨</span> Male Voice (Direct & Deep)
                        </strong>
                        <span className="text-[11px] text-slate-500 mt-0.5 block">
                          Calm, articulate voice suited for spelling and speed drills
                        </span>
                      </div>
                      {voiceGenderState === 'male' && (
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Mechanical Switch Profiles */}
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                    Mechanical Switch Audio Profile
                  </h4>
                  <p className="text-xs text-slate-500 mb-3">
                    Synthesizes realistic audio response for each keypress using Web Audio API
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SWITCH_PROFILES.map((sw) => {
                      const isSelected = soundEngine.getSwitchProfile() === sw.id;
                      return (
                        <button
                          key={sw.id}
                          type="button"
                          onClick={() => handleSelectSoundProfile(sw.id)}
                          className={`p-3.5 rounded-2xl border text-left transition-all flex items-start justify-between ${
                            isSelected
                              ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/40 ring-2 ring-blue-400'
                              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div>
                            <strong className="block text-xs font-bold text-slate-900 dark:text-white">
                              {sw.name}
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              {sw.desc}
                            </span>
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Keyboard Layouts */}
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                    Ergonomic Keyboard Layout
                  </h4>
                  <p className="text-xs text-slate-500 mb-3">
                    Change key matrix between Standard QWERTY, Dvorak, and Colemak
                  </p>
                  <div className="flex gap-3">
                    {['qwerty', 'dvorak', 'colemak'].map((lay) => {
                      const isSelected = (activeUser?.keyboardLayout || 'qwerty') === lay;
                      return (
                        <button
                          key={lay}
                          type="button"
                          onClick={() => handleSelectLayout(lay)}
                          className={`flex-1 p-3 rounded-2xl border text-center font-bold text-xs uppercase transition-all ${
                            isSelected
                              ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {lay}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ghost Racer Target Speed */}
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                    Ghost Racer Target Pace (WPM)
                  </h4>
                  <p className="text-xs text-slate-500 mb-3">
                    Set the speed of the ghost opponent you race against during sprints
                  </p>
                  <div className="flex items-center gap-3">
                    {[30, 50, 70, 90, 110].map((wpm) => {
                      const isSelected = (activeUser?.ghostPacerWpm || 50) === wpm;
                      return (
                        <button
                          key={wpm}
                          type="button"
                          onClick={() => handleSelectGhostPacer(wpm)}
                          className={`flex-1 py-2 rounded-xl border text-center font-bold text-xs font-mono transition-all ${
                            isSelected
                              ? 'border-amber-500 bg-amber-400 text-slate-900 shadow-sm'
                              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {wpm} WPM
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: SWITCH ACCOUNTS & MULTI-USER */}
            {activeTab === 'switch' && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      Registered Typist Profiles ({allUsers.length})
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('register');
                        setAuthUsername('');
                        setAuthPin('');
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Add New Profile</span>
                    </button>
                  </div>

                  {allUsers.length === 0 ? (
                    <div className="p-6 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                      No typist accounts yet. Create your first profile below!
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                      {allUsers.map((u) => {
                        const isCurrent = activeUser?.id === u.id;
                        const avObj = ALL_AVATARS.find((a) => a.id === u.avatar) || ALL_AVATARS[0];
                        const UserIcon = AVATAR_ICON_MAP[avObj.icon] || Cat;

                        return (
                          <div
                            key={u.id}
                            onClick={() => handleSwitchUser(u.id)}
                            className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                              isCurrent
                                ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/40 ring-2 ring-blue-400'
                                : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${avObj.color}`}>
                                <UserIcon className="w-5 h-5" />
                              </div>
                              <div>
                                <strong className="block text-xs font-bold text-slate-900 dark:text-white">
                                  {u.username}
                                </strong>
                                <span className="text-[10px] text-slate-400 uppercase font-semibold">
                                  {u.role} Mode
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              {isCurrent && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                                  Active
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={(e) => handleDeleteSingleUser(u.id, e)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                                title={`Delete ${u.username}'s account`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Danger Zone: Delete All Old Users */}
                  {allUsers.length > 0 && (
                    <div className="pt-2 pb-1 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      {!confirmDeleteAll ? (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteAll(true)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete All Old Accounts ({allUsers.length})</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 p-2 rounded-xl bg-rose-50 dark:bg-rose-950 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200 font-bold">
                          <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                          <span>Delete all accounts permanently?</span>
                          <button
                            type="button"
                            onClick={handleConfirmDeleteAll}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 text-white hover:bg-rose-700 font-extrabold text-[11px]"
                          >
                            Yes, Delete All
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteAll(false)}
                            className="px-2 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 text-[11px]"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Register or Login Form */}
                <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-extrabold text-xs uppercase tracking-wider text-slate-500">
                      {authMode === 'register' ? 'Register New Profile' : 'Sign In With PIN'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode(authMode === 'register' ? 'login' : 'register');
                        setAuthError('');
                      }}
                      className="text-xs font-bold text-blue-600 hover:underline"
                    >
                      {authMode === 'register' ? 'Existing Account? Sign In' : 'Need an Account? Register'}
                    </button>
                  </div>

                  {authError && (
                    <div className="p-3 mb-3 rounded-xl bg-rose-100 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 text-xs font-semibold">
                      {authError}
                    </div>
                  )}

                  <form
                    onSubmit={authMode === 'register' ? handleRegisterSubmit : handleLoginSubmit}
                    className="space-y-3"
                  >
                    <div>
                      <input
                        type="text"
                        placeholder="Username"
                        value={authUsername}
                        onChange={(e) => setAuthUsername(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                      />
                    </div>

                    <div>
                      <input
                        type="password"
                        placeholder="PIN (e.g. 1234)"
                        value={authPin}
                        onChange={(e) => setAuthPin(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                      />
                    </div>

                    {authMode === 'register' && (
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">
                          Default Skill Tier
                        </label>
                        <select
                          value={authRole}
                          onChange={(e) => setAuthRole(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                        >
                          <option value="kids">Kids Discovery</option>
                          <option value="medium">Intermediate</option>
                          <option value="pro">Pro</option>
                        </select>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm active:scale-95 transition-all mt-2"
                    >
                      {authMode === 'register' ? 'Create Profile' : 'Sign In'}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
