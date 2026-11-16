/**
 * KeyCraft Arena - User Authentication & Multi-Profile Manager
 * Clean, production-ready auth system without dummy mock users.
 */

import { notifyStorage } from './storage';

const STORAGE_KEY_USERS = 'keycraft_users_v3';
const STORAGE_KEY_ACTIVE = 'keycraft_active_user_v3';

export const THEME_PALETTES = {
  kids: [
    { id: 'sunshine', name: 'Storybook Sunshine', bg: 'bg-[#FFFDF5]', accent: 'border-amber-300 text-amber-900', badge: 'bg-amber-400' },
    { id: 'meadow', name: 'Spring Meadow', bg: 'bg-[#F0FDF4]', accent: 'border-emerald-300 text-emerald-900', badge: 'bg-emerald-400' },
    { id: 'coral', name: 'Coral Beach', bg: 'bg-[#FFF1F2]', accent: 'border-rose-300 text-rose-900', badge: 'bg-rose-400' },
    { id: 'lavender', name: 'Lavender Dream', bg: 'bg-[#FAF5FF]', accent: 'border-purple-300 text-purple-900', badge: 'bg-purple-400' },
  ],
  medium: [
    { id: 'cobalt', name: 'Electric Cobalt', bg: 'bg-[#F8FAFC]', accent: 'border-blue-600 text-blue-600', badge: 'bg-blue-600' },
    { id: 'emerald', name: 'Neon Emerald', bg: 'bg-[#F0FDF9]', accent: 'border-emerald-600 text-emerald-600', badge: 'bg-emerald-600' },
    { id: 'sunset', name: 'Amber Sunset', bg: 'bg-[#FFFBEB]', accent: 'border-amber-600 text-amber-600', badge: 'bg-amber-600' },
    { id: 'slate', name: 'Cyber Slate', bg: 'bg-[#1E293B]', accent: 'border-cyan-400 text-cyan-400', badge: 'bg-cyan-500', isDark: true },
  ],
  hard: [
    { id: 'monolith', name: 'Midnight Monolith', bg: 'bg-[#0B0F19]', accent: 'border-sky-500 text-sky-400', badge: 'bg-sky-500', isDark: true },
    { id: 'matrix', name: 'Matrix Terminal', bg: 'bg-[#05130B]', accent: 'border-emerald-500 text-emerald-400', badge: 'bg-emerald-500', isDark: true },
    { id: 'paperwhite', name: 'Paperwhite Editorial', bg: 'bg-[#FDFBF7]', accent: 'border-slate-800 text-slate-900', badge: 'bg-slate-900' },
    { id: 'nord', name: 'Nord Frost', bg: 'bg-[#2E3440]', accent: 'border-teal-400 text-teal-300', badge: 'bg-teal-400', isDark: true },
  ],
};

export const AVATAR_COLLECTIONS = {
  kids: [
    { id: 'cat', label: 'Clever Kitten', icon: 'Cat', color: 'bg-amber-100 text-amber-600', tier: 'kids' },
    { id: 'dog', label: 'Loyal Pup', icon: 'Dog', color: 'bg-orange-100 text-orange-600', tier: 'kids' },
    { id: 'lion', label: 'King Lion', icon: 'Crown', color: 'bg-yellow-100 text-yellow-700', tier: 'kids' },
    { id: 'owl', label: 'Wise Owl', icon: 'Bird', color: 'bg-indigo-100 text-indigo-600', tier: 'kids' },
    { id: 'fish', label: 'Sunny Fish', icon: 'Fish', color: 'bg-sky-100 text-sky-600', tier: 'kids' },
    { id: 'bug', label: 'Curious Beetle', icon: 'Bug', color: 'bg-emerald-100 text-emerald-600', tier: 'kids' },
    { id: 'sun', label: 'Bright Sun', icon: 'Sun', color: 'bg-yellow-100 text-amber-500', tier: 'kids' },
    { id: 'heart', label: 'Kind Buddy', icon: 'Heart', color: 'bg-rose-100 text-rose-500', tier: 'kids' },
  ],
  medium: [
    { id: 'zap', label: 'Lightning Striker', icon: 'Zap', color: 'bg-blue-100 text-blue-600', tier: 'medium' },
    { id: 'flame', label: 'Streak Blaze', icon: 'Flame', color: 'bg-orange-100 text-orange-600', tier: 'medium' },
    { id: 'gamepad', label: 'Arcade Champ', icon: 'Gamepad2', color: 'bg-indigo-100 text-indigo-600', tier: 'medium' },
    { id: 'music', label: 'Rhythm DJ', icon: 'Music', color: 'bg-rose-100 text-rose-600', tier: 'medium' },
    { id: 'headphones', label: 'Beat Rider', icon: 'Headphones', color: 'bg-purple-100 text-purple-600', tier: 'medium' },
    { id: 'trophy', label: 'Speed Runner', icon: 'Trophy', color: 'bg-amber-100 text-amber-600', tier: 'medium' },
    { id: 'gauge', label: 'Velocity Ace', icon: 'Gauge', color: 'bg-cyan-100 text-cyan-600', tier: 'medium' },
    { id: 'compass', label: 'Trail Blazer', icon: 'Compass', color: 'bg-emerald-100 text-emerald-600', tier: 'medium' },
  ],
  pro: [
    { id: 'coder', label: 'Syntax Ninja', icon: 'Code', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-400', tier: 'pro' },
    { id: 'terminal', label: 'Console Hacker', icon: 'Terminal', color: 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-sky-300', tier: 'pro' },
    { id: 'cpu', label: 'System Architect', icon: 'Cpu', color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300', tier: 'pro' },
    { id: 'binary', label: 'Binary Sage', icon: 'Binary', color: 'bg-green-100 text-green-700 dark:bg-green-950/70 dark:text-green-300', tier: 'pro' },
    { id: 'database', label: 'Data Engineer', icon: 'Database', color: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300', tier: 'pro' },
    { id: 'layers', label: 'Fullstack Builder', icon: 'Layers', color: 'bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300', tier: 'pro' },
    { id: 'shield', label: 'Security Sentinel', icon: 'ShieldCheck', color: 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300', tier: 'pro' },
    { id: 'git', label: 'Branch Master', icon: 'GitBranch', color: 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300', tier: 'pro' },
  ],
};

export const getAvatarsForRole = (role) => {
  const key = role === 'hard' || role === 'pro' ? 'pro' : role === 'kids' ? 'kids' : 'medium';
  return AVATAR_COLLECTIONS[key] || AVATAR_COLLECTIONS.medium;
};

export const ALL_AVATARS = [
  ...AVATAR_COLLECTIONS.kids,
  ...AVATAR_COLLECTIONS.medium,
  ...AVATAR_COLLECTIONS.pro,
];

export const AVATAR_OPTIONS = ALL_AVATARS;

class UserAuthManager {
  constructor() {
    this.listeners = new Set();
    this.cleanupOldDummyUsers();
  }

  // Purge any old dummy accounts from previous versions
  cleanupOldDummyUsers() {
    try {
      localStorage.removeItem('keycraft_users_v2');
      localStorage.removeItem('keycraft_active_user_v2');
      localStorage.removeItem('keycraft_users_v1');
      
      // If v3 exists, purge legacy mock IDs ('user-kids', 'user-medium', 'user-pro')
      const raw = localStorage.getItem(STORAGE_KEY_USERS);
      if (raw) {
        const parsed = JSON.parse(raw);
        const cleaned = parsed.filter(u => !['user-kids', 'user-medium', 'user-pro'].includes(u.id));
        if (cleaned.length !== parsed.length) {
          if (cleaned.length === 0) {
            localStorage.removeItem(STORAGE_KEY_USERS);
            localStorage.removeItem(STORAGE_KEY_ACTIVE);
          } else {
            localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(cleaned));
            const activeId = localStorage.getItem(STORAGE_KEY_ACTIVE);
            if (!cleaned.some(u => u.id === activeId)) {
              localStorage.setItem(STORAGE_KEY_ACTIVE, cleaned[0].id);
            }
          }
        }
      }
    } catch {
      // ignore
    }
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify() {
    const user = this.getActiveUser();
    this.listeners.forEach((fn) => fn(user));
  }

  getAllUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USERS);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(u => u && typeof u === 'object' && u.id) : [];
    } catch {
      return [];
    }
  }

  getActiveUser() {
    try {
      const users = this.getAllUsers();
      if (!Array.isArray(users) || users.length === 0) return null;

      const activeId = localStorage.getItem(STORAGE_KEY_ACTIVE);
      const found = users.find((u) => u && u.id === activeId);
      return found || users[0] || null;
    } catch {
      return null;
    }
  }

  setActiveUser(userId) {
    try {
      localStorage.setItem(STORAGE_KEY_ACTIVE, userId);
      this.notify();
      notifyStorage();
      return true;
    } catch {
      return false;
    }
  }

  registerUser({
    username,
    pin = '',
    role = 'medium',
    avatar = null,
    customTheme = null,
  }) {
    const users = this.getAllUsers();
    const existing = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (existing) {
      return { success: false, message: 'Username is already taken. Please choose another.' };
    }

    const defaultThemes = {
      kids: role === 'kids' && customTheme ? customTheme : 'sunshine',
      medium: role === 'medium' && customTheme ? customTheme : 'cobalt',
      hard: role === 'pro' && customTheme ? customTheme : 'monolith',
    };

    const resolvedAvatar = avatar || (role === 'kids' ? 'cat' : role === 'pro' ? 'coder' : 'zap');

    const newUser = {
      id: `user-${Date.now()}`,
      username: username.trim(),
      pin: pin ? pin.trim() : '',
      role,
      avatar: resolvedAvatar,
      themes: defaultThemes,
      soundProfile: 'default',
      keyboardLayout: 'qwerty',
      ghostPacerWpm: role === 'kids' ? 20 : role === 'pro' ? 80 : 50,
      language: 'en',
      createdAt: new Date().toISOString(),
    };

    const updated = [...users, newUser];
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(updated));
    localStorage.setItem(STORAGE_KEY_ACTIVE, newUser.id);
    this.notify();
    notifyStorage();
    return { success: true, user: newUser };
  }

  loginUser({ username, pin }) {
    const users = this.getAllUsers();
    const found = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (!found) {
      return { success: false, message: 'Account not found. Please register first.' };
    }
    if (found.pin && found.pin !== pin) {
      return { success: false, message: 'Incorrect PIN / password.' };
    }

    localStorage.setItem(STORAGE_KEY_ACTIVE, found.id);
    this.notify();
    notifyStorage();
    return { success: true, user: found };
  }

  loginAsGuest(role = 'kids') {
    const guestId = `guest-${role}`;
    let users = this.getAllUsers();
    let guestUser = users.find((u) => u.id === guestId);

    if (!guestUser) {
      guestUser = {
        id: guestId,
        username: role === 'kids' ? 'Guest Explorer' : role === 'pro' || role === 'hard' ? 'Guest Coder' : 'Guest Typist',
        pin: '',
        role: role === 'pro' || role === 'hard' ? 'pro' : role,
        avatar: role === 'kids' ? 'cat' : role === 'pro' || role === 'hard' ? 'coder' : 'zap',
        themes: {
          kids: 'sunshine',
          medium: 'cobalt',
          hard: 'monolith',
        },
        isGuest: true,
        soundProfile: 'default',
        keyboardLayout: 'qwerty',
        ghostPacerWpm: role === 'kids' ? 20 : role === 'pro' || role === 'hard' ? 80 : 50,
        language: 'en',
        createdAt: new Date().toISOString(),
      };
      users = [...users, guestUser];
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
    }

    localStorage.setItem(STORAGE_KEY_ACTIVE, guestUser.id);
    this.notify();
    notifyStorage();
    return guestUser;
  }

  updateProfile(updates) {
    const users = this.getAllUsers();
    const active = this.getActiveUser();
    if (!active) return null;

    const updatedUsers = users.map((u) => {
      if (u.id === active.id) {
        return {
          ...u,
          ...updates,
          themes: {
            ...u.themes,
            ...(updates.themes || {}),
          },
        };
      }
      return u;
    });

    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(updatedUsers));
    this.notify();
    return this.getActiveUser();
  }

  // Delete single user
  deleteUser(userId) {
    const users = this.getAllUsers().filter(u => u.id !== userId);
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
    try {
      localStorage.removeItem(`keycraft_stats_v3_${userId}`);
      localStorage.removeItem(`keycraft_badges_v3_${userId}`);
      localStorage.removeItem(`keycraft_stickers_v3_${userId}`);
      localStorage.removeItem(`keycraft_placed_stickers_v3_${userId}`);
      localStorage.removeItem(`keycraft_streak_v3_${userId}`);
    } catch {
      // ignore
    }
    if (users.length > 0) {
      localStorage.setItem(STORAGE_KEY_ACTIVE, users[0].id);
    } else {
      localStorage.removeItem(STORAGE_KEY_ACTIVE);
    }
    this.notify();
    notifyStorage();
  }

  // Delete all users & reset everything to fresh state
  deleteAllUsers() {
    try {
      // Clean up all user storage
      const users = this.getAllUsers();
      users.forEach((u) => {
        try {
          localStorage.removeItem(`keycraft_stats_v3_${u.id}`);
          localStorage.removeItem(`keycraft_badges_v3_${u.id}`);
          localStorage.removeItem(`keycraft_stickers_v3_${u.id}`);
          localStorage.removeItem(`keycraft_placed_stickers_v3_${u.id}`);
          localStorage.removeItem(`keycraft_streak_v3_${u.id}`);
        } catch {
          // ignore
        }
      });
      localStorage.removeItem(STORAGE_KEY_USERS);
      localStorage.removeItem(STORAGE_KEY_ACTIVE);
      localStorage.removeItem('keycraft_users_v2');
      localStorage.removeItem('keycraft_active_user_v2');
      this.notify();
      notifyStorage();
      return true;
    } catch {
      return false;
    }
  }
}

export const userAuth = new UserAuthManager();
export default userAuth;
