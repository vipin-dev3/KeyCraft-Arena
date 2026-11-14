/**
 * KeyCraft Arena - User Authentication & Multi-Profile Manager
 * Handles local user registration, login, profile switching,
 * editable themes per mode, and preferences.
 */

const STORAGE_KEY_USERS = 'keycraft_users_v2';
const STORAGE_KEY_ACTIVE = 'keycraft_active_user_v2';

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

export const AVATAR_OPTIONS = [
  { id: 'cat', label: 'Clever Kitten', icon: 'Cat', color: 'bg-amber-100 text-amber-600' },
  { id: 'dog', label: 'Loyal Pup', icon: 'Dog', color: 'bg-orange-100 text-orange-600' },
  { id: 'lion', label: 'King Lion', icon: 'Crown', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'owl', label: 'Wise Owl', icon: 'Bird', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'rocket', label: 'Speed Pilot', icon: 'Zap', color: 'bg-blue-100 text-blue-600' },
  { id: 'coder', label: 'Syntax Ninja', icon: 'Code', color: 'bg-emerald-100 text-emerald-600' },
  { id: 'star', label: 'Cosmic Ace', icon: 'Star', color: 'bg-purple-100 text-purple-600' },
  { id: 'music', label: 'Rhythm Master', icon: 'Music', color: 'bg-rose-100 text-rose-600' },
];

const DEFAULT_USERS = [
  {
    id: 'user-kids',
    username: 'Leo The Explorer',
    role: 'kids',
    avatar: 'cat',
    pin: '1234',
    themes: {
      kids: 'sunshine',
      medium: 'cobalt',
      hard: 'monolith',
    },
    soundProfile: 'default',
    keyboardLayout: 'qwerty',
    ghostPacerWpm: 25,
    language: 'en',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user-medium',
    username: 'Maya Swift',
    role: 'medium',
    avatar: 'rocket',
    pin: '1234',
    themes: {
      kids: 'coral',
      medium: 'cobalt',
      hard: 'monolith',
    },
    soundProfile: 'blue',
    keyboardLayout: 'qwerty',
    ghostPacerWpm: 55,
    language: 'en',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user-pro',
    username: 'Zack Kernel',
    role: 'pro',
    avatar: 'coder',
    pin: '1234',
    themes: {
      kids: 'meadow',
      medium: 'slate',
      hard: 'matrix',
    },
    soundProfile: 'brown',
    keyboardLayout: 'qwerty',
    ghostPacerWpm: 85,
    language: 'en',
    createdAt: new Date().toISOString(),
  },
];

class UserAuthManager {
  constructor() {
    this.listeners = new Set();
    this.init();
  }

  init() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_USERS);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(DEFAULT_USERS));
      }
      const activeId = localStorage.getItem(STORAGE_KEY_ACTIVE);
      if (!activeId) {
        localStorage.setItem(STORAGE_KEY_ACTIVE, 'user-medium');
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
      return raw ? JSON.parse(raw) : DEFAULT_USERS;
    } catch {
      return DEFAULT_USERS;
    }
  }

  getActiveUser() {
    try {
      const activeId = localStorage.getItem(STORAGE_KEY_ACTIVE) || 'user-medium';
      const users = this.getAllUsers();
      const found = users.find((u) => u.id === activeId);
      return found || users[0] || DEFAULT_USERS[0];
    } catch {
      return DEFAULT_USERS[0];
    }
  }

  setActiveUser(userId) {
    try {
      localStorage.setItem(STORAGE_KEY_ACTIVE, userId);
      this.notify();
      return true;
    } catch {
      return false;
    }
  }

  registerUser({ username, pin = '1234', role = 'medium', avatar = 'star' }) {
    const users = this.getAllUsers();
    const existing = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (existing) {
      return { success: false, message: 'Username is already taken. Please choose another.' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      username: username.trim(),
      pin: pin.trim(),
      role,
      avatar,
      themes: {
        kids: 'sunshine',
        medium: 'cobalt',
        hard: 'monolith',
      },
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
    return { success: true, user: newUser };
  }

  loginUser({ username, pin }) {
    const users = this.getAllUsers();
    const found = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (!found) {
      return { success: false, message: 'Account not found. Please register.' };
    }
    if (found.pin && found.pin !== pin) {
      return { success: false, message: 'Incorrect PIN / password.' };
    }

    localStorage.setItem(STORAGE_KEY_ACTIVE, found.id);
    this.notify();
    return { success: true, user: found };
  }

  updateProfile(updates) {
    const users = this.getAllUsers();
    const active = this.getActiveUser();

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
}

export const userAuth = new UserAuthManager();
export default userAuth;
