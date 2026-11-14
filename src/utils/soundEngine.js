/**
 * KeyCraft Arena - Procedural Web Audio API & Web Speech Sound Engine
 * Synthesizes customizable mechanical switch profiles (Blue Clicky, Brown Thock, Typewriter),
 * combo chimes, error thuds, and speech synthesis.
 */

export const SWITCH_PROFILES = [
  { id: 'default', name: 'Modern Tactile', desc: 'Balanced responsive mechanical switch' },
  { id: 'blue', name: 'Cherry MX Blue', desc: 'Sharp, crisp, satisfying clicky snap' },
  { id: 'brown', name: 'Gateron Brown / Thock', desc: 'Warm, deep acoustic thock with low resonance' },
  { id: 'typewriter', name: 'Vintage Typewriter', desc: 'Heavy metallic clack with carriage return bell' },
];

class SoundEngine {
  constructor() {
    this.audioCtx = null;
    this.isMuted = false;
    this.volume = 0.8; // 0.0 to 1.0
    this.switchProfile = 'default';
    this.voiceGender = 'female'; // 'female' | 'male'
    this.listeners = new Set();

    // Load preferences
    try {
      const savedMute = localStorage.getItem('keycraft_sound_muted');
      if (savedMute !== null) this.isMuted = JSON.parse(savedMute);
      const savedVol = localStorage.getItem('keycraft_sound_volume');
      if (savedVol !== null) this.volume = parseFloat(savedVol);
      const savedProfile = localStorage.getItem('keycraft_switch_profile');
      if (savedProfile) this.switchProfile = savedProfile;
      const savedGender = localStorage.getItem('keycraft_voice_gender');
      if (savedGender) this.voiceGender = savedGender;
    } catch {
      this.isMuted = false;
      this.volume = 0.8;
      this.switchProfile = 'default';
      this.voiceGender = 'female';
    }

    // Warm up speech synthesis voices
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
          window.speechSynthesis.onvoiceschanged = () => {
            try {
              window.speechSynthesis.getVoices();
            } catch {
              // ignore
            }
          };
        }
      } catch {
        // ignore
      }
    }
  }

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

  setVolume(volume) {
    const clamped = Math.max(0, Math.min(1, parseFloat(volume) || 0));
    this.volume = clamped;
    try {
      localStorage.setItem('keycraft_sound_volume', clamped.toString());
    } catch {
      // ignore
    }
    this.notify();
  }

  getVolume() {
    return this.volume;
  }

  setVoiceGender(gender) {
    if (gender === 'female' || gender === 'male') {
      this.voiceGender = gender;
      try {
        localStorage.setItem('keycraft_voice_gender', gender);
      } catch {
        // ignore
      }
      this.notify();
    }
  }

  toggleVoiceGender() {
    const nextGender = this.voiceGender === 'female' ? 'male' : 'female';
    this.setVoiceGender(nextGender);
    return nextGender;
  }

  getVoiceGender() {
    return this.voiceGender || 'female';
  }

  setSwitchProfile(profileId) {
    this.switchProfile = profileId;
    try {
      localStorage.setItem('keycraft_switch_profile', profileId);
    } catch {
      // ignore
    }
    this.notify();
  }

  getSwitchProfile() {
    return this.switchProfile;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) =>
      fn({
        isMuted: this.isMuted,
        volume: this.volume,
        profile: this.switchProfile,
        voiceGender: this.voiceGender,
      })
    );
  }

  /**
   * Procedural Mechanical Keystroke Click with Profile Customization & Dynamic Pitch Bending
   */
  playKeyClick(keyType = 'normal', pitchMultiplier = 1) {
    if (this.isMuted || this.volume <= 0) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const profile = this.switchProfile;

    // Special: Vintage Typewriter Carriage Bell on Enter
    if (profile === 'typewriter' && keyType === 'enter') {
      this.playTypewriterBell();
      return;
    }

    // Determine frequencies and envelope parameters per profile
    let baseFreq = 780 * (pitchMultiplier || 1);
    let duration = 0.038;
    let volume = 0.14 * this.volume;
    let filterFreq = 1400 * (pitchMultiplier || 1);

    if (profile === 'blue') {
      // High clicky transient
      baseFreq = 1100 * (pitchMultiplier || 1);
      duration = 0.028;
      volume = 0.16 * this.volume;
      filterFreq = 3200;
    } else if (profile === 'brown') {
      // Deep warm tactile thock
      baseFreq = 420 * (pitchMultiplier || 1);
      duration = 0.05;
      volume = 0.18 * this.volume;
      filterFreq = 700;
    } else if (profile === 'typewriter') {
      // Heavy mechanical lever
      baseFreq = 320 * (pitchMultiplier || 1);
      duration = 0.065;
      volume = 0.22 * this.volume;
      filterFreq = 1100;
    }

    if (keyType === 'space') {
      baseFreq *= 0.65;
      duration *= 1.3;
      volume *= 1.25;
    } else if (keyType === 'backspace') {
      baseFreq *= 0.85;
      duration *= 1.1;
    } else if (keyType === 'enter') {
      baseFreq *= 1.2;
      duration *= 1.4;
    }

    // High snap transient oscillator
    const snapOsc = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snapOsc.type = profile === 'blue' ? 'square' : 'triangle';
    snapOsc.frequency.setValueAtTime(baseFreq * (profile === 'blue' ? 2.8 : 2.0), now);
    snapOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.4, now + duration);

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
    filter.frequency.setValueAtTime(filterFreq, now);

    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(baseFreq, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + duration * 1.3);

    bodyGain.gain.setValueAtTime(volume * 0.8, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.3);

    bodyOsc.connect(filter);
    filter.connect(bodyGain);
    bodyGain.connect(ctx.destination);

    bodyOsc.start(now);
    bodyOsc.stop(now + duration * 1.3);
  }

  /**
   * Vintage Typewriter Bell (Ding!) on Carriage Return / Enter
   */
  playTypewriterBell() {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2489.02, now); // D#7 high pure bell tone

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.25 * this.volume, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.7);
  }

  /**
   * Procedural Error Thud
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

    gain.gain.setValueAtTime(0.25 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  /**
   * Procedural Combo Chimes
   */
  playComboChime(multiplier = 2) {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const chords = {
      1: [523.25, 659.25],
      2: [523.25, 659.25, 783.99],
      3: [659.25, 783.99, 987.77],
      4: [523.25, 659.25, 783.99, 1046.50]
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
      gain.gain.linearRampToValueAtTime(0.18 * this.volume, noteTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.35);
    });
  }

  /**
   * Fanfare / Success Jingle
   */
  playSuccessFanfare() {
    if (this.isMuted) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const noteTime = now + (idx * 0.065);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0, noteTime);
      gain.gain.linearRampToValueAtTime(0.2 * this.volume, noteTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.45);
    });
  }

  /**
   * Subtle Cadence Metronome Tick for rhythmic typing training
   */
  playMetronomeTick(isStrong = false) {
    if (this.isMuted || this.volume <= 0) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(isStrong ? 920 : 680, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.08 * this.volume, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // ignore
    }
  }

  /**
   * Web Speech API with Multilingual & Volume Support
   */
  speakWord(text, lang = 'en-US', onEnd = null) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (typeof onEnd === 'function') onEnd();
      return;
    }

    // Support caller passing onEnd as second parameter
    let targetLang = lang;
    let callback = onEnd;
    if (typeof lang === 'function') {
      callback = lang;
      targetLang = 'en-US';
    }

    if (this.isMuted || this.volume <= 0) {
      if (typeof callback === 'function') callback();
      return;
    }

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const isFemale = (this.voiceGender || 'female') === 'female';
      utterance.rate = isFemale ? 0.88 : 0.86;
      utterance.pitch = isFemale ? 1.12 : 0.95;
      utterance.volume = this.volume;
      utterance.lang = targetLang;

      // Retain utterance on instance to prevent Chromium garbage collection bug
      this.activeUtterance = utterance;

      const voices = window.speechSynthesis.getVoices();
      const prefix = targetLang.slice(0, 2).toLowerCase();
      const langVoices = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));

      const femalePatterns = [
        'zira', 'jenny', 'aria', 'samantha', 'victoria', 'karen', 'hazel',
        'susan', 'mary', 'female', 'sonia', 'luciana', 'amelie', 'marlene',
        'clara', 'anna', 'helena', 'eva', 'stephanie', 'cathy', 'laura',
        'julie', 'marie', 'moira', 'tessa', 'fiona', 'veena', 'alice'
      ];
      const malePatterns = [
        'david', 'mark', 'guy', 'alex', 'daniel', 'george', 'male',
        'thomas', 'jorge', 'alain', 'stefan', 'martin', 'oliver', 'ryan'
      ];

      let selectedVoice = null;
      if (isFemale) {
        // 1. Look for known female voice matching language
        selectedVoice = langVoices.find((v) =>
          femalePatterns.some((pattern) => v.name.toLowerCase().includes(pattern))
        );
        // 2. Or standard Google / Natural matching language
        if (!selectedVoice) {
          selectedVoice = langVoices.find((v) =>
            v.name.includes('Google') || v.name.includes('Natural')
          );
        }
        // 3. Fallback to any voice in language
        if (!selectedVoice) {
          selectedVoice = langVoices[0];
        }
      } else {
        // Look for male voice matching language
        selectedVoice = langVoices.find((v) =>
          malePatterns.some((pattern) => v.name.toLowerCase().includes(pattern))
        );
        if (!selectedVoice) {
          selectedVoice = langVoices[0];
        }
      }

      if (!selectedVoice && voices.length > 0) {
        selectedVoice = isFemale
          ? voices.find((v) => femalePatterns.some((p) => v.name.toLowerCase().includes(p))) || voices[0]
          : voices.find((v) => malePatterns.some((p) => v.name.toLowerCase().includes(p))) || voices[0];
      }

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      // Safety timeout in case browser TTS hangs without firing events
      const safetyTimer = setTimeout(() => {
        if (this.activeUtterance === utterance) {
          this.activeUtterance = null;
          if (typeof callback === 'function') callback();
        }
      }, 4000);

      utterance.onend = () => {
        clearTimeout(safetyTimer);
        this.activeUtterance = null;
        if (typeof callback === 'function') callback();
      };

      utterance.onerror = (e) => {
        clearTimeout(safetyTimer);
        this.activeUtterance = null;
        if (typeof callback === 'function') callback();
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
      this.activeUtterance = null;
      if (typeof callback === 'function') callback();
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
