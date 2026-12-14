import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Star,
  Check
} from 'lucide-react';

export default function AACGrid({
  currentSetting,
  summaryReasoning,
  cards,
  onCardClick,
  activeSpokenCardId,
  isScanningActive,
  focusedIndex,
  favorites,
  onToggleFavorite,
  touchSize = 'normal',
  selectedCategory: propCategory,
  onSelectCategory,
  visibleCards
}) {
  const [localCategory, setLocalCategory] = useState('ALL');
  const selectedCategory = propCategory !== undefined ? propCategory : localCategory;
  const setSelectedCategory = onSelectCategory || setLocalCategory;

  // Filter categories
  const categories = [
    { id: 'ALL', label: 'All Tiles', count: cards.length },
    { id: 'Need', label: '🚨 Needs & Urgent', count: cards.filter(c => c.category === 'Need' || c.fitzgerald === 'urgent').length },
    { id: 'Request', label: '⚡ Actions / Requests', count: cards.filter(c => c.category === 'Request' || c.fitzgerald === 'verbs').length },
    { id: 'Feeling', label: '💭 Feelings / Sensory', count: cards.filter(c => c.category === 'Feeling' || c.fitzgerald === 'feelings').length },
    { id: 'Social', label: '👋 Social', count: cards.filter(c => c.category === 'Social' || c.fitzgerald === 'social').length },
    { id: 'Question', label: '❓ Questions', count: cards.filter(c => c.category === 'Question' || c.fitzgerald === 'questions').length },
    { id: 'FAVORITES', label: '⭐ Favorites', count: cards.filter(c => favorites.includes(c.id)).length }
  ];

  const filteredCards = visibleCards || cards.filter(card => {
    if (selectedCategory === 'ALL') return true;
    if (selectedCategory === 'FAVORITES') return favorites.includes(card.id);
    if (selectedCategory === 'Need') return card.category === 'Need' || card.fitzgerald === 'urgent';
    if (selectedCategory === 'Request') return card.category === 'Request' || card.fitzgerald === 'verbs';
    if (selectedCategory === 'Feeling') return card.category === 'Feeling' || card.fitzgerald === 'feelings';
    if (selectedCategory === 'Social') return card.category === 'Social' || card.fitzgerald === 'social';
    if (selectedCategory === 'Question') return card.category === 'Question' || card.fitzgerald === 'questions';
    return true;
  });

  const getFitzgeraldStyles = (fitz) => {
    switch (fitz) {
      case 'urgent':
        return {
          border: 'border-red-500/50 dark:border-red-500/40 hover:border-red-500 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-red-500',
          shadow: 'hover:shadow-red-500/20 hover:shadow-xl',
          badge: 'bg-red-500/15 text-red-800 dark:text-red-200 border border-red-500/40 [data-theme=high-contrast]:bg-red-950 [data-theme=high-contrast]:text-red-200 [data-theme=high-contrast]:border-red-400',
          topBar: 'bg-gradient-to-r from-red-500 to-rose-600',
          cardBg: 'from-red-500/5 to-transparent'
        };
      case 'verbs':
        return {
          border: 'border-emerald-500/50 dark:border-emerald-500/40 hover:border-emerald-500 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-emerald-400',
          shadow: 'hover:shadow-emerald-500/20 hover:shadow-xl',
          badge: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/40 [data-theme=high-contrast]:bg-emerald-950 [data-theme=high-contrast]:text-emerald-200 [data-theme=high-contrast]:border-emerald-400',
          topBar: 'bg-gradient-to-r from-emerald-500 to-teal-600',
          cardBg: 'from-emerald-500/5 to-transparent'
        };
      case 'feelings':
        return {
          border: 'border-sky-500/50 dark:border-sky-500/40 hover:border-sky-500 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-sky-400',
          shadow: 'hover:shadow-sky-500/20 hover:shadow-xl',
          badge: 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-500/40 [data-theme=high-contrast]:bg-sky-950 [data-theme=high-contrast]:text-sky-200 [data-theme=high-contrast]:border-sky-400',
          topBar: 'bg-gradient-to-r from-sky-500 to-cyan-600',
          cardBg: 'from-sky-500/5 to-transparent'
        };
      case 'nouns':
        return {
          border: 'border-amber-500/50 dark:border-amber-500/40 hover:border-amber-500 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-amber-400',
          shadow: 'hover:shadow-amber-500/20 hover:shadow-xl',
          badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/40 [data-theme=high-contrast]:bg-amber-950 [data-theme=high-contrast]:text-amber-200 [data-theme=high-contrast]:border-amber-400',
          topBar: 'bg-gradient-to-r from-amber-500 to-orange-600',
          cardBg: 'from-amber-500/5 to-transparent'
        };
      case 'social':
        return {
          border: 'border-pink-500/50 dark:border-pink-500/40 hover:border-pink-500 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-pink-400',
          shadow: 'hover:shadow-pink-500/20 hover:shadow-xl',
          badge: 'bg-pink-500/15 text-pink-800 dark:text-pink-200 border border-pink-500/40 [data-theme=high-contrast]:bg-pink-950 [data-theme=high-contrast]:text-pink-200 [data-theme=high-contrast]:border-pink-400',
          topBar: 'bg-gradient-to-r from-pink-500 to-fuchsia-600',
          cardBg: 'from-pink-500/5 to-transparent'
        };
      case 'questions':
      default:
        return {
          border: 'border-purple-500/50 dark:border-purple-500/40 hover:border-purple-500 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-purple-400',
          shadow: 'hover:shadow-purple-500/20 hover:shadow-xl',
          badge: 'bg-purple-500/15 text-purple-800 dark:text-purple-200 border border-purple-500/40 [data-theme=high-contrast]:bg-purple-950 [data-theme=high-contrast]:text-purple-200 [data-theme=high-contrast]:border-purple-400',
          topBar: 'bg-gradient-to-r from-purple-500 to-indigo-600',
          cardBg: 'from-purple-500/5 to-transparent'
        };
    }
  };

  const getCardPadding = () => {
    switch (touchSize) {
      case 'extra-large': return 'p-6 min-h-[210px]';
      case 'large': return 'p-5 min-h-[180px]';
      default: return 'p-4 min-h-[155px]';
    }
  };

  const getEmojiSize = () => {
    switch (touchSize) {
      case 'extra-large': return 'text-6xl mb-3';
      case 'large': return 'text-5xl mb-2';
      default: return 'text-4xl mb-1.5';
    }
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-5 flex flex-col gap-5">
      
      {/* Context Setting Hero HUD Card */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-4 sm:p-5 border border-indigo-500/20 shadow-lg shadow-indigo-500/5 transition-all">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-indigo-500/15 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/30 shrink-0 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 [data-theme=high-contrast]:text-yellow-400">
                  Active Visual Environment
                </span>
                <span className="inline-block w-1 h-1 rounded-full bg-slate-400"></span>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 [data-theme=high-contrast]:text-white">
                  Gemini Flash AI
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black font-display text-slate-900 dark:text-white [data-theme=high-contrast]:text-white">
                {currentSetting || 'General Environment'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 [data-theme=high-contrast]:text-yellow-200 mt-0.5 line-clamp-1 max-w-2xl font-semibold">
                {summaryReasoning || 'Dynamic communication tiles generated based on visual scene analysis.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-center">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold shadow-xs [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-emerald-400 [data-theme=high-contrast]:border-emerald-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>{cards.length} Active Tiles</span>
            </div>
          </div>
        </div>
      </div>

      {/* Segmented Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {categories.map((cat) => {
          if (cat.count === 0 && cat.id !== 'ALL') return null;
          const isActive = selectedCategory === cat.id;
          return (
            <button
              type="button"
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={isActive}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all duration-150 active:scale-95 cursor-pointer select-none ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black'
                  : 'glass-card text-slate-700 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/80 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-white [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 hover:-translate-y-0.5'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                isActive 
                  ? 'bg-white/20 text-white [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400' 
                  : 'bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black'
              }`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid of Dynamic AAC Tiles */}
      {filteredCards.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-14 glass-panel rounded-3xl text-center border-dashed border-2 border-slate-300/70 dark:border-slate-800">
          <Layers className="w-12 h-12 text-slate-400 mb-3 animate-pulse" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 font-display">
            No communication tiles in this category
          </h3>
          <p className="text-xs text-slate-500 mt-1">Select "All Tiles" or scan a new room using the camera.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-4.5">
          {filteredCards.map((card, idx) => {
            const styles = getFitzgeraldStyles(card.fitzgerald);
            const isSpeakingThis = activeSpokenCardId === card.id;
            const isHighlight = isScanningActive && focusedIndex === idx;
            const isFav = favorites.includes(card.id);

            return (
              <div
                key={card.id}
                className="relative group flex flex-col"
              >
                {/* Communication Tile Card */}
                <button
                  type="button"
                  onClick={() => onCardClick(card)}
                  className={`w-full h-full relative flex flex-col items-center justify-between ${getCardPadding()} bg-gradient-to-b ${styles.cardBg} bg-white/95 dark:bg-slate-900/90 [data-theme=high-contrast]:bg-black [data-theme=calm]:bg-white border-2 ${styles.border} ${styles.shadow} rounded-3xl shadow-sm hover:-translate-y-1 active:translate-y-0 active:scale-95 transition-all duration-200 text-center overflow-hidden cursor-pointer select-none ${
                    isSpeakingThis ? 'ring-4 ring-emerald-500 scale-102 bg-emerald-50/80 dark:bg-emerald-950/60 shadow-emerald-500/30' : ''
                  } ${
                    isHighlight ? 'switch-highlight ring-4 ring-amber-500' : ''
                  }`}
                  aria-label={`${card.label}: ${card.phrase}`}
                >
                  {/* Top Fitzgerald Key Accent Bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${styles.topBar}`}></div>

                  {/* Header Row: Shortcut Index + Category Pill */}
                  <div className="w-full flex items-center justify-between gap-1 mb-1">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black text-[10px] font-black">
                      {idx + 1}
                    </span>
                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${styles.badge}`}>
                      {card.category || 'General'}
                    </span>
                  </div>

                  {/* Large High-Clarity 3D Emoji */}
                  <span
                    aria-hidden="true"
                    className={`${getEmojiSize()} transition-transform duration-200 group-hover:scale-115 filter drop-shadow-md select-none`}
                  >
                    {card.emoji}
                  </span>

                  {/* Text Details */}
                  <div className="w-full">
                    <span className="block font-black font-display text-base sm:text-lg text-slate-900 dark:text-white [data-theme=high-contrast]:text-yellow-300 leading-tight">
                      {card.label}
                    </span>
                    <span className="block text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 [data-theme=high-contrast]:text-white font-semibold mt-1 line-clamp-2">
                      "{card.phrase}"
                    </span>
                  </div>

                  {/* Active Spoken Overlay Indicator */}
                  {isSpeakingThis && (
                    <div className="absolute inset-0 bg-emerald-500/15 backdrop-blur-[1px] flex items-center justify-center pointer-events-none rounded-3xl animate-in fade-in">
                      <div className="px-3 py-1.5 bg-emerald-600 text-white rounded-full text-xs font-extrabold flex items-center gap-1.5 shadow-lg animate-bounce">
                        <Check className="w-3.5 h-3.5" />
                        <span>Spoken</span>
                      </div>
                    </div>
                  )}
                </button>

                {/* Bookmark Favorite Star */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(card.id);
                  }}
                  aria-pressed={isFav}
                  className={`absolute top-3 right-3 p-1.5 rounded-full text-xs transition-all z-10 cursor-pointer ${
                    isFav 
                      ? 'text-amber-500 bg-amber-500/15 dark:bg-amber-500/25 scale-110 [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400' 
                      : 'text-slate-500 dark:text-slate-300 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800 [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 [data-theme=high-contrast]:bg-black'
                  }`}
                  title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                  aria-label={isFav ? "Remove favorite" : "Add favorite"}
                >
                  <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-amber-500 text-amber-500 [data-theme=high-contrast]:fill-yellow-400 [data-theme=high-contrast]:text-yellow-400' : ''}`} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
