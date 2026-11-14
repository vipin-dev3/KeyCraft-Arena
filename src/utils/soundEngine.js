/**
 * KeyCraft Arena - Procedural Web Audio API & Web Speech Sound Engine
 * Synthesizes crisp mechanical switch clicks, combo chimes, error thuds,
 * and manages kids-friendly speech synthesis.
 */

class SoundEngine {
  constructor() {
    this.audioCtx = null;
    this.isMuted = false;
    this.listeners = new Set();

    // Load mute preference from localStorage
    try {
      const savedMute = localStorage.getItem('keycraft_sound_muted');
      if (savedMute !== null) {
        this.isMuted = JSON.parse(savedMute);
      }
    } catch {
      this.isMuted = false;
    }
  }

  // Lazy initialization of Web Audio context on user gesture
  getAudioContext() {
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  setMuted(muted) {
    this.isMuted = muted;
    try {
      localStorage.setItem('keycraft_sound_muted', JSON.stringify(muted));
    } catch {
      // ignore
    }
    this.notify();
  }

  toggleMute() {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.isMuted));
  }

  /**
   * Procedural Mechanical Keystroke Click
   * Simulates tactile tactile switch: transient click + resonance
   */
  playKeyClick(keyType = 'normal') {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Determine frequencies and envelope based on key type
    let baseFreq = 800;
    let duration = 0.035;
    let volume = 0.12;

    if (keyType === 'space') {
      baseFreq = 380;
      duration = 0.055;
      volume = 0.18;
    } else if (keyType === 'backspace') {
      baseFreq = 520;
      duration = 0.04;
      volume = 0.14;
    } else if (keyType === 'enter') {
      baseFreq = 950;
      duration = 0.06;
      volume = 0.2;
    }

    // High transient snap (noise burst / high click)
    const snapOsc = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snapOsc.type = 'triangle';
    snapOsc.frequency.setValueAtTime(baseFreq * 2.2, now);
    snapOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.5, now + duration);

    snapGain.gain.setValueAtTime(volume, now);
    snapGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    snapOsc.connect(snapGain);
    snapGain.connect(ctx.destination);

    snapOsc.start(now);
    snapOsc.stop(now + duration);

    // Warm body resonance
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(baseFreq, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.7, now + duration * 1.2);

    bodyGain.gain.setValueAtTime(volume * 0.7, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.2);

    bodyOsc.connect(filter);
    filter.connect(bodyGain);
    bodyGain.connect(ctx.destination);

    bodyOsc.start(now);
    bodyOsc.stop(now + duration * 1.2);
  }

  /**
   * Procedural Error Thud
   * Tactile low-frequency thump for mistakes without harsh buzzing
   */
  playErrorThud() {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(130, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.12);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(260, now);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  /**
   * Procedural Combo Chimes
   * Multiplier: 1x, 2x, 4x, etc.
   */
  playComboChime(multiplier = 2) {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const chords = {
      1: [523.25, 659.25], // C5, E5
      2: [523.25, 659.25, 783.99], // C5, E5, G5
      3: [659.25, 783.99, 987.77], // E5, G5, B5
      4: [523.25, 659.25, 783.99, 1046.50] // C5, E5, G5, C6 (Overdrive)
    };

    const notes = chords[multiplier] || chords[2];
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const noteTime = now + (idx * 0.05);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0, noteTime);
      gain.gain.linearRampToValueAtTime(0.18, noteTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.35);
    });
  }

  /**
   * Fanfare / Success Jingle for Completed Word / Run
   */
  playSuccessFanfare() {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const noteTime = now + (idx * 0.065);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0, noteTime);
      gain.gain.linearRampToValueAtTime(0.2, noteTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.45);
    });
  }

  /**
   * Web Speech API: Speak word aloud for Kids Mode
   */
  speakWord(text, onEnd) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    try {
      window.speechSynthesis.cancel(); // Stop prior speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.88; // Gentle, clear speed for kids
      utterance.pitch = 1.1; // Friendly warm pitch
      utterance.volume = this.isMuted ? 0 : 1;

      // Select natural English voice if present
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('David')));
      if (preferred) {
        utterance.voice = preferred;
      }

      if (onEnd) {
        utterance.onend = onEnd;
        utterance.onerror = onEnd;
      }

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
      if (onEnd) onEnd();
    }
  }

  stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }
}

export const soundEngine = new SoundEngine();
export default soundEngine;
