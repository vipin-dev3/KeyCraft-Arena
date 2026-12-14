import { describe, it, expect, beforeEach } from 'vitest';
import {
  kidsLevels,
  kidsContent,
  kidsStickersCatalog,
  intermediateSentences,
  hardCodeSnippets,
  trophyCatalog,
  generateWeakKeyPracticeText,
} from '../data/typingContent';
import {
  ALPHABET_DATA,
  COUNTING_ITEM_TYPES,
  generatePictureMathProblem,
} from '../data/kidsLearningContent';
import {
  SUPPORTED_LANGUAGES,
  MULTILINGUAL_DATA,
  getSavedLanguage,
  saveLanguage,
} from '../data/multilingualContent';
import { KEYBOARD_LAYOUTS, FINGER_ZONES, LETTER_FINGER_MAP } from '../components/keyboard/layouts';
import soundEngine, { SWITCH_PROFILES } from '../utils/soundEngine';

describe('content banks, keyboard layouts, and sound engine', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('provides valid typing content across all three skill tiers', () => {
    expect(kidsLevels).toHaveLength(6);
    expect(kidsContent.length).toBeGreaterThanOrEqual(20);
    expect(kidsStickersCatalog.length).toBeGreaterThanOrEqual(20);
    expect(intermediateSentences.length).toBeGreaterThanOrEqual(5);
    expect(hardCodeSnippets.length).toBeGreaterThanOrEqual(5);
    expect(trophyCatalog.length).toBeGreaterThanOrEqual(8);

    const drill = generateWeakKeyPracticeText(['z', 'q']);
    expect(drill.length).toBeGreaterThan(20);
  });

  it('provides complete A-Z alphabet data and non-negative math problems', () => {
    expect(ALPHABET_DATA).toHaveLength(26);
    expect(COUNTING_ITEM_TYPES.length).toBeGreaterThan(0);

    for (const mode of ['add', 'sub', 'mixed']) {
      for (const level of [1, 2, 3, 4]) {
        const problem = generatePictureMathProblem(mode, level);
        expect(problem.answer).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it('supports multiple languages and saves language preference', () => {
    expect(SUPPORTED_LANGUAGES.map((l) => l.id)).toEqual(['en', 'es', 'fr', 'de']);
    for (const lang of SUPPORTED_LANGUAGES) {
      expect(MULTILINGUAL_DATA[lang.id].words.length).toBeGreaterThan(0);
      expect(MULTILINGUAL_DATA[lang.id].sentences.length).toBeGreaterThan(0);
    }

    saveLanguage('es');
    expect(getSavedLanguage()).toBe('es');
  });

  it('exposes QWERTY, Dvorak, and Colemak keyboard layouts and finger zones', () => {
    expect(Object.keys(KEYBOARD_LAYOUTS)).toEqual(['qwerty', 'dvorak', 'colemak']);
    expect(Object.keys(FINGER_ZONES)).toContain('LEFT_INDEX');
    expect(LETTER_FINGER_MAP.A).toBe('LEFT_PINKY');
  });

  it('handles sound engine preferences safely in headless environments', () => {
    expect(SWITCH_PROFILES.length).toBeGreaterThanOrEqual(3);

    const muted = soundEngine.toggleMute();
    expect(typeof muted).toBe('boolean');

    soundEngine.setVolume(0.8);
    expect(soundEngine.getVolume()).toBe(0.8);

    expect(() => {
      soundEngine.playKeyClick('normal');
      soundEngine.playErrorThud();
      soundEngine.playSuccessFanfare();
      soundEngine.speakWord('hello', 'en-US');
    }).not.toThrow();
  });
});
