// speechService.js - Native Browser Web Speech & Web Audio synthesis

class SpeechService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voices = [];
    this.selectedVoice = null;
    this.rate = 0.95; // slightly slower is ideal for AAC accessibility
    this.pitch = 1.0;
    this.volume = 1.0;
    this.audioCtx = null;
    this.isSpeaking = false;
    this.listeners = new Set();

    if (this.synth) {
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
    // Prefer clean English voices if available (e.g. Google US English, Samantha, Daniel, Natural)
    if (!this.selectedVoice && this.voices.length > 0) {
      const preferred = this.voices.find(v => 
        (v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('Aaron')))
      ) || this.voices.find(v => v.lang.startsWith('en')) || this.voices[0];
      this.selectedVoice = preferred;
    }
    this.notifyListeners();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notifyListeners() {
    this.listeners.forEach(fn => fn({
      voices: this.voices,
      selectedVoice: this.selectedVoice,
      rate: this.rate,
      pitch: this.pitch,
      isSpeaking: this.isSpeaking
    }));
  }

  setVoice(voiceURI) {
    const v = this.voices.find(item => item.voiceURI === voiceURI);
    if (v) {
      this.selectedVoice = v;
      this.notifyListeners();
    }
  }

  setRate(val) {
    this.rate = Math.max(0.5, Math.min(2.0, parseFloat(val)));
    this.notifyListeners();
  }

  setPitch(val) {
    this.pitch = Math.max(0.5, Math.min(1.5, parseFloat(val)));
    this.notifyListeners();
  }

  // Speak a phrase or sentence immediately
  speak(text, onEndCallback = null) {
    if (!text || !this.synth) return;

    this.synth.cancel(); // Stop any pending speech immediately

    const cleanText = text.trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    if (this.selectedVoice) utterance.voice = this.selectedVoice;
    utterance.rate = this.rate;
    utterance.pitch = this.pitch;
    utterance.volume = this.volume;

    this.isSpeaking = true;
    this.notifyListeners();

    // Trigger haptic vibration if supported (accessible feedback)
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(35);
    }

    utterance.onend = () => {
      this.isSpeaking = false;
      this.notifyListeners();
      if (onEndCallback) onEndCallback();
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      this.notifyListeners();
    };

    this.synth.speak(utterance);
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeaking = false;
      this.notifyListeners();
    }
  }

  // Web Audio synthetic sound effects for accessible interaction
  getAudioContext() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  playTapSound() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {
      // Audio context might fail silently in restricted environments
    }
  }

  playEmergencySiren() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      
      const now = ctx.currentTime;
      osc.frequency.setValueAtTime(750, now);
      osc.frequency.linearRampToValueAtTime(1000, now + 0.25);
      osc.frequency.linearRampToValueAtTime(750, now + 0.5);
      osc.frequency.linearRampToValueAtTime(1000, now + 0.75);
      osc.frequency.linearRampToValueAtTime(750, now + 1.0);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 1.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.1);
    } catch (e) {
      // Ignore
    }
  }
}

export const speechService = new SpeechService();
export default speechService;
