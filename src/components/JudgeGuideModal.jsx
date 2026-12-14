import React, { useRef, useEffect } from 'react';
import { BookOpen, X, Sparkles, CheckCircle2, Award, Cpu, Eye, Volume2, Shield, Heart } from 'lucide-react';

export default function JudgeGuideModal({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-modal-title"
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-800 bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-purple-500/10">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="guide-modal-title" className="text-lg font-black font-display text-white">
                  ContextAAC Guide & Overview
                </h2>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300">
                  Feature Guide
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                ContextAAC: Adaptive Visual Communication Powered by Multimodal AI
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close App Guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6 text-slate-300">
          {/* Executive Summary Card */}
          <div className="p-4.5 rounded-3xl bg-gradient-to-br from-indigo-950/60 via-purple-950/40 to-slate-900 border border-indigo-500/30 shadow-lg flex items-start gap-3.5">
            <Sparkles className="w-6 h-6 text-indigo-400 shrink-0 mt-0.5 animate-pulse" />
            <div>
              <h3 className="font-bold font-display text-sm text-indigo-200">
                The Core Breakthrough
              </h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed font-medium">
                Traditional Augmentative and Alternative Communication (AAC) apps cost hundreds of dollars ($300+) and force non-verbal individuals to manually navigate through dozens of nested folders. <strong>ContextAAC</strong> replaces static folders with <strong>multimodal visual scene awareness</strong>: by snapping a photo of their immediate surroundings, Gemini analyzes the scene in under 1 second and dynamically generates high-intent, situation-specific speech tiles with zero audio latency.
              </p>
            </div>
          </div>

          {/* Key Innovation Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/40 transition-colors">
              <div className="flex items-center gap-2 mb-2 text-indigo-400">
                <Cpu className="w-5 h-5" />
                <h4 className="font-bold font-display text-sm text-white">Multimodal Scene AI</h4>
              </div>
              <p className="text-xs leading-relaxed text-slate-400 font-medium">
                Zero-shot vision analysis extracts spatial context and generates structured speech tiles tailored to the user's environment (*Needs, Actions, Feelings, Questions*).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-emerald-500/40 transition-colors">
              <div className="flex items-center gap-2 mb-2 text-emerald-400">
                <Volume2 className="w-5 h-5" />
                <h4 className="font-bold font-display text-sm text-white">Zero-Latency Speech Engine</h4>
              </div>
              <p className="text-xs leading-relaxed text-slate-400 font-medium">
                Uses the browser's native Web Speech API (`speechSynthesis`) for instantaneous, $0 audio synthesis with pitch/rate controls and sentence builder strip.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-amber-500/40 transition-colors">
              <div className="flex items-center gap-2 mb-2 text-amber-400">
                <Eye className="w-5 h-5" />
                <h4 className="font-bold font-display text-sm text-white">Motor & Sensory Accessibility</h4>
              </div>
              <p className="text-xs leading-relaxed text-slate-400 font-medium">
                Includes Single-Switch Auto-Scanning for users with severe motor impairments, WCAG AAA High Contrast mode (Yellow on Black), and Autism-friendly calming sensory theme.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-rose-500/40 transition-colors">
              <div className="flex items-center gap-2 mb-2 text-rose-400">
                <Shield className="w-5 h-5" />
                <h4 className="font-bold font-display text-sm text-white">Safety & Offline Ready</h4>
              </div>
              <p className="text-xs leading-relaxed text-slate-400 font-medium">
                Instant SOS emergency beacon with synthesizer sirens, printable binder export for special ed classrooms, and persistent utterance history logs.
              </p>
            </div>
          </div>

          {/* Quick Testing Instructions */}
          <div className="border-t border-slate-800 pt-4">
            <h4 className="font-bold font-display text-sm text-white mb-2.5">
              Recommended Getting Started Flow:
            </h4>
            <ol className="text-xs space-y-2 list-decimal list-inside text-slate-400 font-medium">
              <li>
                <strong>Try Quick Scenarios:</strong> Click <em>"Scan Room / Photos"</em> &rarr; <em>"Quick Scenarios"</em> &rarr; choose <em>"School Cafeteria"</em> or <em>"Doctor Clinic"</em>.
              </li>
              <li>
                <strong>Test Speech Synthesis:</strong> Tap any tile to hear instant speech, or switch to <em>"Sentence Builder"</em> mode to assemble a sentence and click <em>"Speak"</em>.
              </li>
              <li>
                <strong>Test Switch Mode:</strong> Tap <em>"Switch Mode"</em> in the navbar &rarr; watch the auto-scan highlighter cycle &rarr; press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px] text-white">Space</kbd> to select!
              </li>
              <li>
                <strong>Test High Contrast:</strong> Tap the theme toggle in the top right to view the WCAG AAA High Contrast theme.
              </li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-md shadow-indigo-500/25 transition-all cursor-pointer"
          >
            Explore ContextAAC
          </button>
        </div>
      </div>
    </div>
  );
}
