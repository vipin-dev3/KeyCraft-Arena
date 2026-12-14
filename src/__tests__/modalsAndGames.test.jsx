import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App from '../App';
import CustomSandboxModal from '../components/modals/CustomSandboxModal';
import LocalDuelModal from '../components/modals/LocalDuelModal';
import TrophyDrawer from '../components/modals/TrophyDrawer';
import SectionEntryModal from '../components/modals/SectionEntryModal';
import StatisticsDashboardModal from '../components/modals/StatisticsDashboardModal';
import CountingGame from '../components/kids/games/CountingGame';
import PictureMathGame from '../components/kids/games/PictureMathGame';
import MultiplicationGame from '../components/kids/games/MultiplicationGame';

describe('modals, kids minigames, and root App flow', () => {
  it('opens CustomSandboxModal, loads preset, and submits custom content', () => {
    const onApply = vi.fn();
    const onClose = vi.fn();

    render(
      <CustomSandboxModal
        isOpen
        onClose={onClose}
        onApplyCustomContent={onApply}
        activeMode="medium"
      />
    );

    fireEvent.click(screen.getByText(/Science Paragraph/i));
    fireEvent.click(screen.getByRole('button', { name: /Launch Custom Arena/i }));

    expect(onApply).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('runs LocalDuelModal setup and starts Player 1 turn', () => {
    render(<LocalDuelModal isOpen onClose={vi.fn()} activeUser={{ username: 'Toph' }} />);
    expect(screen.getByText('Local 2-Player Duel')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Start Duel/i }));
    expect(screen.getByText(/Toph's Turn/i)).toBeInTheDocument();
  });

  it('renders TrophyDrawer and SectionEntryModal and StatisticsDashboardModal', () => {
    render(<TrophyDrawer isOpen onClose={vi.fn()} />);
    expect(screen.getByText(/Milestones Achieved/i)).toBeInTheDocument();

    const onPlayAsGuest = vi.fn();
    render(
      <SectionEntryModal
        isOpen
        onClose={vi.fn()}
        targetTier="kids"
        onPlayAsGuest={onPlayAsGuest}
        onRegister={vi.fn()}
        onContinueAsUser={vi.fn()}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /Start Playing as Guest/i }));
    expect(onPlayAsGuest).toHaveBeenCalledWith('kids');

    render(
      <StatisticsDashboardModal
        isOpen
        onClose={vi.fn()}
        currentMode="medium"
        activeUser={{ id: 'guest-medium', username: 'Guest' }}
      />
    );
    expect(screen.getByText('All Time Statistics')).toBeInTheDocument();
  });

  it('renders Kids interactive math & counting minigames', () => {
    render(<CountingGame />);
    expect(screen.getByText(/Count the Items/i)).toBeInTheDocument();

    render(<PictureMathGame />);
    expect(screen.getByText(/Picture Math:/i)).toBeInTheDocument();

    render(<MultiplicationGame />);
    expect(screen.getByText(/Select Times Table:/i)).toBeInTheDocument();
  });

  it('transitions root App from LoadingScreen into HomePage', () => {
    vi.useFakeTimers();
    render(<App />);
    expect(screen.getAllByText('KeyCraft Arena').length).toBeGreaterThanOrEqual(1);

    act(() => {
      vi.advanceTimersByTime(1600);
    });

    expect(screen.getByText('Choose How You Want to Type Today')).toBeInTheDocument();
    vi.useRealTimers();
  });
});
