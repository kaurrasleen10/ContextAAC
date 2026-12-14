import React, { useState, useRef, useEffect } from 'react';
import { PlusCircle, X, Sparkles, Smile } from 'lucide-react';

const COMMON_EMOJIS = ['💧', '🍎', '🥪', '🥛', '🙋‍♂️', '✂️', '📖', '🚻', '🪑', '🛋️', '💊', '🩹', '🧸', '🎧', '🎨', '🚀', '❤️', '👍', '👎', '🛑'];

export default function CustomCardModal({ isOpen, onClose, onAddCard }) {
  const [label, setLabel] = useState('');
  const [phrase, setPhrase] = useState('');
  const [emoji, setEmoji] = useState('💬');
  const [category, setCategory] = useState('Request');
  const [fitzgerald, setFitzgerald] = useState('verbs');
  const labelInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      labelInputRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    setCategory(val);
    if (val === 'Need') setFitzgerald('urgent');
    else if (val === 'Request') setFitzgerald('verbs');
    else if (val === 'Feeling') setFitzgerald('feelings');
    else if (val === 'Social') setFitzgerald('social');
    else if (val === 'Question') setFitzgerald('questions');
    else setFitzgerald('nouns');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!label.trim()) return;

    const newCard = {
      id: `custom-tile-${Date.now()}`,
      label: label.trim(),
      phrase: phrase.trim() || label.trim(),
      emoji: emoji || '💬',
      category: category,
      fitzgerald: fitzgerald,
      isCustom: true
    };

    onAddCard(newCard);
    onClose();
    // Reset form
    setLabel('');
    setPhrase('');
    setEmoji('💬');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-card-modal-title"
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 [data-theme=high-contrast]:bg-black border border-slate-200 dark:border-slate-800 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 id="custom-card-modal-title" className="text-lg font-extrabold text-slate-900 dark:text-white [data-theme=high-contrast]:text-yellow-400">
                Add Custom Tile
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Create a personalized communication card for this session
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close Custom Tile Dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          {/* Tile Label */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Short Label (Shown on Tile):
            </label>
            <input
              ref={labelInputRef}
              type="text"
              required
              placeholder="e.g. Headphones"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Spoken Phrase */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Full Spoken Phrase:
            </label>
            <input
              type="text"
              placeholder="e.g. May I please wear my noise-canceling headphones?"
              value={phrase}
              onChange={(e) => setPhrase(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Emoji Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Icon Emoji:
            </label>
            <div className="flex items-center gap-2 mb-2">
              <input
                type="text"
                value={emoji}
                onChange={(e) => setEmoji(e.target.value)}
                className="w-16 text-center text-2xl py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <span className="text-xs text-slate-500">Pick below or type any emoji</span>
            </div>
            <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 max-h-24 overflow-y-auto">
              {COMMON_EMOJIS.map((e) => (
                <button
                  type="button"
                  key={e}
                  onClick={() => setEmoji(e)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-lg transition-transform active:scale-90"
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Category (Fitzgerald Key):
            </label>
            <select
              value={category}
              onChange={handleCategoryChange}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200"
            >
              <option value="Need">🚨 Needs / Urgent (Red)</option>
              <option value="Request">⚡ Actions / Requests (Green)</option>
              <option value="Feeling">💭 Feelings / Sensory (Blue)</option>
              <option value="Social">👋 Social / Greetings (Pink)</option>
              <option value="Question">❓ Questions (Purple)</option>
              <option value="Object">🏷️ Objects / Items (Orange)</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm shadow-md transition-all active:scale-95"
          >
            Add Card to AAC Board
          </button>
        </form>
      </div>
    </div>
  );
}
