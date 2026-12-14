import React, { useState } from 'react';
import { Volume2, Trash2, Delete, Copy, Check, Sparkles, MessageSquare, Layers } from 'lucide-react';

export default function SentenceStrip({
  sentenceWords,
  onSpeakSentence,
  onClearSentence,
  onDeleteLast,
  isSpeaking,
  instantSpeakMode,
  setInstantSpeakMode
}) {
  const [copied, setCopied] = useState(false);

  const fullSentenceText = sentenceWords.map(w => w.phrase || w.label).join(' ');

  const handleCopy = () => {
    if (!fullSentenceText) return;
    navigator.clipboard.writeText(fullSentenceText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full glass-panel border-b border-slate-200/70 dark:border-slate-800/90 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 px-4 py-3 shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        
        {/* Sentence Message Box / Dock */}
        <div className="flex-1 flex items-center min-h-[58px] px-4 py-2.5 bg-slate-900/5 dark:bg-slate-950/60 [data-theme=high-contrast]:bg-black border border-slate-300/70 dark:border-slate-800 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 rounded-2xl overflow-x-auto gap-2 shadow-inner transition-colors">
          {sentenceWords.length === 0 ? (
            <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300 [data-theme=high-contrast]:text-yellow-300 text-xs sm:text-sm font-semibold italic select-none">
              <MessageSquare className="w-4 h-4 text-indigo-500 dark:text-indigo-400 [data-theme=high-contrast]:text-yellow-400 animate-pulse shrink-0" />
              <span>
                {instantSpeakMode 
                  ? 'Instant Speak Mode: Tap any card to speak aloud immediately' 
                  : 'Sentence Builder Mode: Tap tiles below to build a multi-word message...'}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              {sentenceWords.map((word, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white dark:bg-slate-800/90 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black border border-slate-300 dark:border-slate-700 [data-theme=high-contrast]:border-yellow-300 rounded-xl shadow-sm animate-in fade-in zoom-in-95 duration-150 hover:scale-105 transition-transform"
                >
                  <span className="text-xl filter drop-shadow-xs">{word.emoji}</span>
                  <span className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white [data-theme=high-contrast]:text-black font-display">
                    {word.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-2">
          {/* Mode Switcher */}
          <button
            onClick={() => setInstantSpeakMode(!instantSpeakMode)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer shadow-xs active:scale-95 ${
              instantSpeakMode
                ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border-yellow-400'
                : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border-yellow-400'
            }`}
            title="Toggle between Instant Speak (1-tap speech) and Sentence Builder (multi-card string)"
          >
            <span className="text-slate-600 dark:text-slate-300 [data-theme=high-contrast]:text-white font-medium">Mode:</span>
            <span className="underline decoration-indigo-400 font-extrabold">
              {instantSpeakMode ? 'Instant Tap' : 'Sentence Builder'}
            </span>
          </button>

          {/* Delete Last */}
          {sentenceWords.length > 0 && (
            <button
              onClick={onDeleteLast}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 active:scale-95 transition-all cursor-pointer"
              title="Delete Last Word"
              aria-label="Delete Last Word"
            >
              <Delete className="w-4 h-4" />
            </button>
          )}

          {/* Clear All */}
          {sentenceWords.length > 0 && (
            <button
              onClick={onClearSentence}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-red-500/15 dark:bg-slate-800/90 dark:hover:bg-red-500/25 text-slate-800 dark:text-slate-100 hover:text-red-600 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-red-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-red-400 transition-all active:scale-95 cursor-pointer"
              title="Clear Entire Sentence"
              aria-label="Clear All Words"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          {/* Copy Text */}
          {sentenceWords.length > 0 && (
            <button
              onClick={handleCopy}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 active:scale-95 transition-all cursor-pointer"
              title="Copy Message Text"
              aria-label="Copy Message"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          )}

          {/* Speak Sentence Button */}
          <button
            onClick={onSpeakSentence}
            disabled={sentenceWords.length === 0 && !isSpeaking}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm shadow-md transition-all duration-200 active:scale-95 select-none cursor-pointer ${
              sentenceWords.length === 0 && !isSpeaking
                ? 'bg-slate-200/60 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 [data-theme=high-contrast]:bg-zinc-900 [data-theme=high-contrast]:text-zinc-500 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-zinc-800 cursor-not-allowed border border-slate-300/50 dark:border-slate-700/50'
                : isSpeaking
                ? 'bg-emerald-600 text-white animate-pulse shadow-emerald-500/40 [data-theme=high-contrast]:bg-emerald-500 [data-theme=high-contrast]:text-black'
                : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:-translate-y-0.5 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400'
            }`}
            aria-label="Speak Composed Sentence"
          >
            {isSpeaking ? (
              <div className="flex items-center gap-2">
                <div className="flex items-end gap-0.5 h-4">
                  <div className="w-1 bg-white rounded-full wave-bar-1"></div>
                  <div className="w-1 bg-white rounded-full wave-bar-2"></div>
                  <div className="w-1 bg-white rounded-full wave-bar-3"></div>
                  <div className="w-1 bg-white rounded-full wave-bar-4"></div>
                  <div className="w-1 bg-white rounded-full wave-bar-5"></div>
                </div>
                <span>Speaking...</span>
              </div>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Speak</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
