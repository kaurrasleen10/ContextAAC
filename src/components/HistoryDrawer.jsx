import React, { useRef, useEffect } from 'react';
import { History, X, Volume2, Trash2, Clock, Sparkles } from 'lucide-react';
import speechService from '../services/speechService';

export default function HistoryDrawer({
  isOpen,
  onClose,
  history,
  onClearHistory
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleReplay = (phrase) => {
    speechService.speak(phrase);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="history-drawer-title"
        className="relative w-full max-w-md bg-white dark:bg-slate-900 [data-theme=high-contrast]:bg-black border-l border-slate-200 dark:border-slate-800 [data-theme=high-contrast]:border-yellow-400 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 id="history-drawer-title" className="text-base font-extrabold text-slate-900 dark:text-white [data-theme=high-contrast]:text-yellow-400">
                Spoken History
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {history.length} recent utterances
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {history.length > 0 && (
              <button
                onClick={onClearHistory}
                className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                title="Clear History"
                aria-label="Clear Spoken History"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              ref={closeBtnRef}
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close Spoken History"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Utterance List */}
        <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-2.5">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center text-slate-400">
              <Clock className="w-10 h-10 mb-2 opacity-50" />
              <p className="text-sm font-semibold">No phrases spoken yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Tap any card or compose a sentence to speak aloud.
              </p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 [data-theme=high-contrast]:bg-slate-950 border border-slate-200 dark:border-slate-700 [data-theme=high-contrast]:border-yellow-400 shadow-xs hover:border-indigo-400 transition-colors group"
              >
                <div className="flex-1 pr-2">
                  <p className="text-sm font-bold text-slate-900 dark:text-white [data-theme=high-contrast]:text-yellow-300">
                    "{item.phrase}"
                  </p>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>

                <button
                  onClick={() => handleReplay(item.phrase)}
                  className="p-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-300 active:scale-95 transition-transform shrink-0"
                  title="Replay Spoken Phrase"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
