/**
 * KeyCraft Arena - User Authentication & Multi-Profile Manager
 * Clean, production-ready auth system without dummy mock users.
 */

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
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  getActiveUser() {
    try {
      const users = this.getAllUsers();
      if (users.length === 0) return null;

      const activeId = localStorage.getItem(STORAGE_KEY_ACTIVE);
      const found = users.find((u) => u.id === activeId);
      return found || users[0] || null;
    } catch {
      return null;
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

  registerUser({
    username,
    pin = '',
    role = 'medium',
    avatar = 'cat',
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

    const newUser = {
      id: `user-${Date.now()}`,
      username: username.trim(),
      pin: pin ? pin.trim() : '',
      role,
      avatar,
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
    return { success: true, user: found };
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
    if (users.length > 0) {
      localStorage.setItem(STORAGE_KEY_ACTIVE, users[0].id);
    } else {
      localStorage.removeItem(STORAGE_KEY_ACTIVE);
    }
    this.notify();
  }

  // Delete all users & reset everything to fresh state
  deleteAllUsers() {
    try {
      localStorage.removeItem(STORAGE_KEY_USERS);
      localStorage.removeItem(STORAGE_KEY_ACTIVE);
      localStorage.removeItem('keycraft_users_v2');
      localStorage.removeItem('keycraft_active_user_v2');
      this.notify();
      return true;
    } catch {
      return false;
    }
  }
}

export const userAuth = new UserAuthManager();
export default userAuth;
