import { describe, it, expect, beforeEach } from 'vitest';
import { userAuth, getAvatarsForRole, THEME_PALETTES, ALL_AVATARS } from '../utils/userAuth';

describe('userAuth manager', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('registers, logs in, and prevents duplicate usernames', () => {
    const reg = userAuth.registerUser({
      username: 'Aang',
      pin: '1234',
      role: 'pro',
      avatar: 'coder',
    });

    expect(reg.success).toBe(true);
    expect(reg.user.username).toBe('Aang');
    expect(userAuth.getActiveUser().id).toBe(reg.user.id);

    const dup = userAuth.registerUser({ username: 'aang', pin: '0000' });
    expect(dup.success).toBe(false);

    const wrongPin = userAuth.loginUser({ username: 'Aang', pin: '9999' });
    expect(wrongPin.success).toBe(false);

    const rightPin = userAuth.loginUser({ username: 'Aang', pin: '1234' });
    expect(rightPin.success).toBe(true);
  });

  it('supports guest profiles, profile updates, and user deletion', () => {
    const guest = userAuth.loginAsGuest('kids');
    expect(guest.isGuest).toBe(true);
    expect(guest.role).toBe('kids');

    const updated = userAuth.updateProfile({
      username: 'Sky Bison',
      themes: { kids: 'ocean' },
    });
    expect(updated.username).toBe('Sky Bison');
    expect(updated.themes.kids).toBe('ocean');

    userAuth.deleteUser(guest.id);
    expect(userAuth.getAllUsers()).toHaveLength(0);
    expect(userAuth.getActiveUser()).toBeNull();
  });

  it('purges legacy dummy users and exposes role avatar collections', () => {
    window.localStorage.setItem(
      'keycraft_users_v3',
      JSON.stringify([
        { id: 'user-kids', username: 'OldMock' },
        { id: 'real-1', username: 'Katara', role: 'medium' },
      ])
    );
    window.localStorage.setItem('keycraft_active_user_v3', 'user-kids');

    userAuth.cleanupOldDummyUsers();
    const users = userAuth.getAllUsers();
    expect(users).toHaveLength(1);
    expect(users[0].username).toBe('Katara');

    expect(getAvatarsForRole('kids')).toHaveLength(8);
    expect(getAvatarsForRole('pro')).toHaveLength(8);
    expect(ALL_AVATARS.length).toBeGreaterThanOrEqual(24);
    expect(THEME_PALETTES.hard.length).toBeGreaterThanOrEqual(2);

    expect(userAuth.deleteAllUsers()).toBe(true);
    expect(userAuth.getAllUsers()).toHaveLength(0);
  });
});
