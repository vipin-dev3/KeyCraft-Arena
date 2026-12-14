import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import LoadingScreen from '../components/common/LoadingScreen';
import Navbar from '../components/Navbar';
import HomePage from '../components/home/HomePage';
import TelemetryDashboard from '../components/telemetry/TelemetryDashboard';
import { ErrorBoundary } from '../App';

describe('core UI components', () => {
  it('renders LoadingScreen with logo and completes after progress steps', () => {
    vi.useFakeTimers();
    const onFinished = vi.fn();

    render(<LoadingScreen onFinished={onFinished} />);
    expect(screen.getByText('KeyCraft Arena')).toBeInTheDocument();
    expect(screen.getByAltText('KeyCraft Arena Logo')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(onFinished).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('renders Navbar and triggers navigation callbacks', () => {
    const onNavigateHome = vi.fn();
    const onOpenStats = vi.fn();
    const onOpenTrophies = vi.fn();

    render(
      <Navbar
        currentMode="hard"
        onNavigateHome={onNavigateHome}
        onOpenStats={onOpenStats}
        onOpenTrophies={onOpenTrophies}
        unlockedBadgesCount={4}
      />
    );

    expect(screen.getByText('Pro Developer')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Home'));
    expect(onNavigateHome).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Dashboard'));
    expect(onOpenStats).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Badges'));
    expect(onOpenTrophies).toHaveBeenCalledTimes(1);
  });

  it('renders HomePage with all three skill tiers and selects a tier', () => {
    const onSelectTier = vi.fn();

    render(<HomePage onSelectTier={onSelectTier} />);
    expect(screen.getByText('Kids Discovery')).toBeInTheDocument();
    expect(screen.getByText('Intermediate')).toBeInTheDocument();
    expect(screen.getByText('Pro')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Launch Kids Mode/i }));
    expect(onSelectTier).toHaveBeenCalledWith('kids');
  });

  it('renders TelemetryDashboard metrics accurately', () => {
    render(
      <TelemetryDashboard
        stats={{
          netWpm: 75,
          rawWpm: 82,
          accuracy: 96,
          consistency: 91,
          durationSeconds: 30,
          totalKeystrokes: 205,
          correctKeystrokes: 197,
          errorKeystrokes: 8,
          timelineData: [
            { second: 5, wpm: 70, rawWpm: 78, errors: 1 },
            { second: 15, wpm: 75, rawWpm: 82, errors: 3 },
          ],
          errorKeys: { q: 3, z: 2 },
          maxCombo: 22,
          mode: 'medium',
        }}
      />
    );

    expect(screen.getByText('75')).toBeInTheDocument();
    expect(screen.getByText('96%')).toBeInTheDocument();
    expect(screen.getByText('82 WPM')).toBeInTheDocument();
    expect(screen.getByText('8 typos')).toBeInTheDocument();
  });

  it('renders ErrorBoundary recovery UI when a child throws', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function BrokenChild() {
      throw new Error('Test render boom');
    }

    render(
      <ErrorBoundary>
        <BrokenChild />
      </ErrorBoundary>
    );

    expect(screen.getByText('Session Resumed')).toBeInTheDocument();
    expect(screen.getAllByText(/Test render boom/).length).toBeGreaterThanOrEqual(1);
    spy.mockRestore();
  });
});
