import React from 'react';
import { CORE_VOCABULARY } from '../services/presetScenarios';

export default function CoreWordsBar({ onCardClick, focusedIndex, isScanningActive }) {
  const getFitzgeraldColor = (fitz) => {
    switch (fitz) {
      case 'urgent':
        return 'bg-gradient-to-b from-red-500/15 to-red-600/25 dark:from-red-500/25 dark:to-red-950/50 border-red-400/50 dark:border-red-500/50 text-red-800 dark:text-red-200 hover:border-red-500 hover:shadow-red-500/20 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-red-300 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-red-500';
      case 'verbs':
        return 'bg-gradient-to-b from-emerald-500/15 to-emerald-600/25 dark:from-emerald-500/25 dark:to-emerald-950/50 border-emerald-400/50 dark:border-emerald-500/50 text-emerald-800 dark:text-emerald-200 hover:border-emerald-500 hover:shadow-emerald-500/20 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-emerald-300 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-emerald-400';
      case 'feelings':
        return 'bg-gradient-to-b from-sky-500/15 to-sky-600/25 dark:from-sky-500/25 dark:to-sky-950/50 border-sky-400/50 dark:border-sky-500/50 text-sky-800 dark:text-sky-200 hover:border-sky-500 hover:shadow-sky-500/20 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-sky-300 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-sky-400';
      case 'nouns':
        return 'bg-gradient-to-b from-amber-500/15 to-amber-600/25 dark:from-amber-500/25 dark:to-amber-950/50 border-amber-400/50 dark:border-amber-500/50 text-amber-800 dark:text-amber-200 hover:border-amber-500 hover:shadow-amber-500/20 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-amber-300 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-amber-400';
      case 'social':
        return 'bg-gradient-to-b from-pink-500/15 to-pink-600/25 dark:from-pink-500/25 dark:to-pink-950/50 border-pink-400/50 dark:border-pink-500/50 text-pink-800 dark:text-pink-200 hover:border-pink-500 hover:shadow-pink-500/20 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-pink-300 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-pink-400';
      case 'people':
      default:
        return 'bg-gradient-to-b from-yellow-500/15 to-yellow-600/25 dark:from-yellow-500/25 dark:to-yellow-950/50 border-yellow-400/50 dark:border-yellow-500/50 text-yellow-800 dark:text-yellow-200 hover:border-yellow-500 hover:shadow-yellow-500/20 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-300 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400';
    }
  };

  return (
    <div className="w-full glass-panel border-b border-slate-200/70 dark:border-slate-800/80 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 px-4 py-2.5 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 overflow-x-auto pb-1 scrollbar-thin">
        
        {/* Core Label Badge */}
        <div className="flex items-center gap-1.5 shrink-0 pr-3 border-r border-slate-300/70 dark:border-slate-700/80 [data-theme=high-contrast]:border-yellow-400">
          <span className="flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 [data-theme=high-contrast]:text-yellow-400">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping [data-theme=high-contrast]:bg-yellow-400"></span>
            <span>Core Words</span>
          </span>
        </div>

        {/* Horizontal Quick Words List */}
        <div className="flex items-center gap-2 shrink-0">
          {CORE_VOCABULARY.map((item, idx) => {
            const isHighlight = isScanningActive && focusedIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => onCardClick(item)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border backdrop-blur-md font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-150 cursor-pointer select-none ${getFitzgeraldColor(item.fitzgerald)} ${
                  isHighlight ? 'switch-highlight ring-4 ring-amber-500' : ''
                }`}
                title={`Speak "${item.phrase}"`}
                aria-label={`${item.label}: ${item.phrase}`}
              >
                <span className="text-xl filter drop-shadow-xs">{item.emoji}</span>
                <span className="whitespace-nowrap font-display">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
