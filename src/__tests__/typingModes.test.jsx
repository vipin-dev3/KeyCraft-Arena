import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import KidsMode from '../components/modes/KidsMode';
import MediumMode from '../components/modes/MediumMode';
import HardMode from '../components/modes/HardMode';

describe('typing gameplay modes', () => {
  it('renders KidsMode with learning navigation and word builder', () => {
    render(<KidsMode selectedLanguage="en" />);
    expect(screen.getByText('Word Builder')).toBeInTheDocument();
    expect(screen.getByText('Alphabets A-Z')).toBeInTheDocument();
    expect(screen.getByText('Listen & Type')).toBeInTheDocument();
  });

  it('preserves mistake count in MediumMode accuracy even after Backspace correction', () => {
    render(<MediumMode customContent={['ab']} />);

    // First char is 'a' — type 'x' (mistake), then Backspace, then 'a'
    fireEvent.keyDown(window, { key: 'x' });
    fireEvent.keyDown(window, { key: 'Backspace' });
    fireEvent.keyDown(window, { key: 'a' });

    // Out of 2 keystroke attempts ('x' and 'a'), 1 was a mistake -> accuracy 50% (not 100%)
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('renders HardMode with Code Syntax, Symbols, Timed, and Words controls', () => {
    render(<HardMode />);
    expect(screen.getByText('Code Syntax')).toBeInTheDocument();
    expect(screen.getByText('Symbols & Brackets')).toBeInTheDocument();
    expect(screen.getByText('Timed')).toBeInTheDocument();
    expect(screen.getByText('Words')).toBeInTheDocument();
  });
});
