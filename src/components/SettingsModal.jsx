import React, { useState, useEffect, useRef } from 'react';
import { 
  Settings, 
  X, 
  Volume2, 
  Eye, 
  ShieldCheck, 
  Cpu 
} from 'lucide-react';
import speechService from '../services/speechService';

export default function SettingsModal({
  isOpen,
  onClose,
  theme,
  setTheme,
  touchSize,
  setTouchSize,
  scanInterval,
  setScanInterval,
  soundEffects,
  setSoundEffects
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [rate, setRate] = useState(0.95);
  const [pitch, setPitch] = useState(1.0);

  useEffect(() => {
    if (isOpen) {
      const updateVoices = () => {
        setVoices(speechService.voices);
        if (speechService.selectedVoice) {
          setSelectedVoiceURI(speechService.selectedVoice.voiceURI);
        }
      };

      updateVoices();
      const unsub = speechService.subscribe(() => updateVoices());
      return unsub;
    }
  }, [isOpen]);

  const handleVoiceChange = (e) => {
    const uri = e.target.value;
    setSelectedVoiceURI(uri);
    speechService.setVoice(uri);
  };

  const handleRateChange = (e) => {
    const val = parseFloat(e.target.value);
    setRate(val);
    speechService.setRate(val);
  };

  const handlePitchChange = (e) => {
    const val = parseFloat(e.target.value);
    setPitch(val);
    speechService.setPitch(val);
  };

  const testSpeech = () => {
    speechService.speak('ContextAAC assistive speech synthesis is active and ready.');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 [data-theme=high-contrast]:bg-black border border-slate-200 dark:border-slate-800 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 id="settings-modal-title" className="text-lg font-extrabold text-slate-900 dark:text-white [data-theme=high-contrast]:text-yellow-400">
                Application Settings & Accessibility
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                AI vision processing, speech synthesis, and accessibility controls
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close Settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
          {/* SECTION 1: SERVER-SIDE GEMINI VISION PROCESSING */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Server-Side Gemini Vision Processing
                </h3>
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                Server Managed
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Live scene photos are sent to the ContextAAC serverless endpoint (<code className="font-mono text-[11px]">/api/analyze</code>) and processed on the server using the <code className="font-mono text-[11px]">GEMINI_API_KEY</code> environment variable. API credentials are never stored in the browser or bundled into client code, and analyzed photos are not stored.
            </p>

            {/* Model Display - Locked Sole Model */}
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-indigo-500" />
                <span>Multimodal Vision Model:</span>
              </label>
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-sm">
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">gemini-3.8-flash</span>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  Locked Sole Model
                </span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                ContextAAC is locked to Gemini 3.8 Flash with a strict 20s request timeout for immediate, reliable assistive communication. Sequential model fallback is disabled.
              </span>
            </div>
          </div>

          {/* SECTION 2: SPEECH SYNTHESIS ENGINE */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Speech Synthesis Engine (Web Speech API)
                </h3>
              </div>
              <button
                onClick={testSpeech}
                className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-200 text-xs font-bold transition-all active:scale-95"
              >
                🔊 Test Voice
              </button>
            </div>

            {/* Voice Dropdown */}
            <div className="flex flex-col gap-1.5 mb-4">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Voice Selection:
              </label>
              <select
                value={selectedVoiceURI}
                onChange={handleVoiceChange}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-800 dark:text-slate-200"
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang}) {v.default ? '— Default' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Sliders for Speech Speed & Pitch */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>Speech Rate (Speed):</span>
                  <span>{rate.toFixed(2)}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.05"
                  value={rate}
                  onChange={handleRateChange}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>Speech Pitch:</span>
                  <span>{pitch.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.6"
                  max="1.4"
                  step="0.05"
                  value={pitch}
                  onChange={handlePitchChange}
                  className="w-full accent-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: ACCESSIBILITY & MOTOR SWITCH SCANNER */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Accessibility, Themes & Motor Switch Scanning
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Theme Picker */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Visual Theme:
                </label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200"
                >
                  <option value="light">Standard Light (Clean)</option>
                  <option value="dark">Modern Dark Mode</option>
                  <option value="high-contrast">WCAG AAA High Contrast (Yellow on Black)</option>
                  <option value="calm">Autism Sensory Calming (Soft Green)</option>
                </select>
              </div>

              {/* Touch Target Size */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Tile Touch Target Size:
                </label>
                <select
                  value={touchSize}
                  onChange={(e) => setTouchSize(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200"
                >
                  <option value="normal">Standard (Tablet / Desktop)</option>
                  <option value="large">Large (+25% Height)</option>
                  <option value="extra-large">Extra Large (Motor Assistive)</option>
                </select>
              </div>

              {/* Auto Scan Speed Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>Switch Auto-Scan Interval:</span>
                  <span>{scanInterval.toFixed(1)}s</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="5.0"
                  step="0.5"
                  value={scanInterval}
                  onChange={(e) => setScanInterval(parseFloat(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>

              {/* Tap Audio Chimes */}
              <div className="flex items-center justify-between pt-3">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Auditory Tap Feedback (Clicks):
                </label>
                <input
                  type="checkbox"
                  checked={soundEffects}
                  onChange={(e) => setSoundEffects(e.target.checked)}
                  className="w-4 h-4 accent-indigo-600 rounded"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white font-bold text-xs hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
