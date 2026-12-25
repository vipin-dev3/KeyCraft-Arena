import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import useIsMobile from '../utils/useIsMobile';
import Navbar from '../components/Navbar';
import HomePage from '../components/home/HomePage';
import HardMode from '../components/modes/HardMode';
import StatisticsReport from '../components/profile/StatisticsReport';
import AuthProfileModal from '../components/modals/AuthProfileModal';
import { recordSessionResult } from '../utils/storage';

function mockMatchMedia(initialMatches = false) {
  let matches = initialMatches;
  const listeners = new Set();

  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: (_event, cb) => listeners.add(cb),
    removeEventListener: (_event, cb) => listeners.delete(cb),
    dispatchEvent: () => true,
  }));

  return {
    setMatches(next) {
      matches = next;
      listeners.forEach((cb) => cb({ matches: next, media: '(max-width: 767px)' }));
    },
  };
}

function MobileProbe() {
  const isMobile = useIsMobile();
  return <span data-testid="mobile-flag">{isMobile ? 'mobile' : 'desktop'}</span>;
}

describe('mobile-first responsive controls', () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    localStorage.clear();
  });

  it('useIsMobile reflects viewport query and updates on media change', () => {
    const controller = mockMatchMedia(true);
    render(<MobileProbe />);
    expect(screen.getByTestId('mobile-flag')).toHaveTextContent('mobile');

    act(() => {
      controller.setMatches(false);
    });
    expect(screen.getByTestId('mobile-flag')).toHaveTextContent('desktop');
  });

  it('renders thumb-first bottom navigation and Tools sheet in Navbar on mobile', () => {
    mockMatchMedia(true);
    const onNavigateHome = vi.fn();
    const onOpenStats = vi.fn();
    const onOpenTrophies = vi.fn();
    const onToggleDarkMode = vi.fn();

    render(
      <Navbar
        currentMode="medium"
        onNavigateHome={onNavigateHome}
        onOpenStats={onOpenStats}
        onOpenTrophies={onOpenTrophies}
        onToggleDarkMode={onToggleDarkMode}
        unlockedBadgesCount={2}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Open Mode Controls/i }));
    expect(screen.getByText('Arena Tools & Settings')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Dashboard'));
    expect(onOpenStats).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Home'));
    expect(onNavigateHome).toHaveBeenCalledTimes(1);
  });

  it('renders compact HomePage bottom bar and Quick Settings sheet on mobile', () => {
    mockMatchMedia(true);
    const onOpenStats = vi.fn();

    render(<HomePage onOpenStats={onOpenStats} />);

    fireEvent.click(screen.getByRole('button', { name: /Open Arena Menu/i }));
    expect(screen.getByText('Quick Settings & Tools')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Dashboard'));
    expect(onOpenStats).toHaveBeenCalledTimes(1);
  });

  it('supports Wrap/Scroll toggle and Copy action in HardMode IDE header', () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(<HardMode />);

    const wrapBtn = screen.getByRole('button', { name: /^Wrap$/i });
    fireEvent.click(wrapBtn);
    expect(screen.getByRole('button', { name: /^Scroll$/i })).toBeInTheDocument();

    const copyBtn = screen.getByRole('button', { name: /^Copy$/i });
    fireEvent.click(copyBtn);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Copied')).toBeInTheDocument();
  });

  it('supports tap-to-inspect progression bars and session logs in StatisticsReport', () => {
    recordSessionResult({
      mode: 'medium',
      netWpm: 68,
      rawWpm: 72,
      accuracy: 95,
      durationSeconds: 30,
      errorKeys: { e: 2 },
    });

    render(<StatisticsReport activeUser={null} />);

    expect(screen.getByText('Recent Session Logs')).toBeInTheDocument();
    const firstBar = screen.getByRole('button', { name: /Session 1:/i });
    fireEvent.click(firstBar);
    expect(screen.getByText(/Selected Run #1:/)).toBeInTheDocument();
  });

  it('opens AuthProfileModal cleanly without crashing', () => {
    const onClose = vi.fn();
    render(<AuthProfileModal isOpen={true} onClose={onClose} />);
    expect(screen.getByText('Player Profile & Settings')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close Profile Settings/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
