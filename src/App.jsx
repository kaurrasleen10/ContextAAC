import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import CoreWordsBar from './components/CoreWordsBar';
import SentenceStrip from './components/SentenceStrip';
import AACGrid from './components/AACGrid';
import CameraModal from './components/CameraModal';
import EmergencySOSModal from './components/EmergencySOSModal';
import SettingsModal from './components/SettingsModal';
import CustomCardModal from './components/CustomCardModal';
import HistoryDrawer from './components/HistoryDrawer';
import PrintBoardModal from './components/PrintBoardModal';
import JudgeGuideModal from './components/JudgeGuideModal';
import PhoneAccessModal from './components/PhoneAccessModal';

import speechService from './services/speechService';
import { PRESET_SCENARIOS } from './services/presetScenarios';
import { analyzeSceneWithGemini } from './services/geminiService';

export default function App() {
  // App Core State
  const [currentSetting, setCurrentSetting] = useState(PRESET_SCENARIOS[0].setting);
  const [summaryReasoning, setSummaryReasoning] = useState(
    'Recognized lunch tray, milk carton, utensils, and empty water cup. Prioritized hydration, assistance, and cafeteria etiquette.'
  );
  const [cards, setCards] = useState(PRESET_SCENARIOS[0].cards);
  const [sentenceWords, setSentenceWords] = useState([]);
  const [instantSpeakMode, setInstantSpeakMode] = useState(true);
  const [activeSpokenCardId, setActiveSpokenCardId] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // User History & Favorites
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('contextaac_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('contextaac_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Visual Theme & Accessibility State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('contextaac_theme') || 'dark';
  });
  const [touchSize, setTouchSize] = useState('normal'); // 'normal' | 'large' | 'extra-large'
  const [soundEffects, setSoundEffects] = useState(true);

  // Switch Scanning Motor Accessibility
  const [switchScanActive, setSwitchScanActive] = useState(false);
  const [scanInterval, setScanInterval] = useState(2.0);
  const [focusedScanIndex, setFocusedScanIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Filtered visible cards in grid (for switch scanning & keyboard shortcuts)
  const visibleCards = useMemo(() => {
    return cards.filter((card) => {
      if (selectedCategory === 'ALL') return true;
      if (selectedCategory === 'FAVORITES') return favorites.includes(card.id);
      if (selectedCategory === 'Need') return card.category === 'Need' || card.fitzgerald === 'urgent';
      if (selectedCategory === 'Request') return card.category === 'Request' || card.fitzgerald === 'verbs';
      if (selectedCategory === 'Feeling') return card.category === 'Feeling' || card.fitzgerald === 'feelings';
      if (selectedCategory === 'Social') return card.category === 'Social' || card.fitzgerald === 'social';
      if (selectedCategory === 'Question') return card.category === 'Question' || card.fitzgerald === 'questions';
      return true;
    });
  }, [cards, selectedCategory, favorites]);

  // Safely reset scan position when category changes
  const handleSelectCategory = useCallback((category) => {
    setSelectedCategory(category);
    setFocusedScanIndex(0);
  }, []);

  // Current active scan index safely clamped to visible cards
  const activeScanIndex = visibleCards.length > 0 && focusedScanIndex < visibleCards.length
    ? focusedScanIndex
    : 0;

  // Dynamic Screen Reader Status Announcements
  const [statusAnnouncement, setStatusAnnouncement] = useState('');

  // Modal Dialogs
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [isSOSModalOpen, setIsSOSModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isCustomCardOpen, setIsCustomCardOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);

  // Return focus to opening trigger when modals close
  const isAnyModalOpen = isScanModalOpen || isPhoneModalOpen || isSOSModalOpen ||
    isSettingsModalOpen || isCustomCardOpen || isHistoryOpen || isPrintModalOpen || isGuideModalOpen;

  const lastActiveElementRef = useRef(null);
  const prevModalOpenRef = useRef(false);

  useEffect(() => {
    if (isAnyModalOpen && !prevModalOpenRef.current) {
      lastActiveElementRef.current = document.activeElement;
    } else if (!isAnyModalOpen && prevModalOpenRef.current) {
      if (lastActiveElementRef.current && typeof lastActiveElementRef.current.focus === 'function') {
        lastActiveElementRef.current.focus();
      }
    }
    prevModalOpenRef.current = isAnyModalOpen;
  }, [isAnyModalOpen]);

  // Vision Analysis State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState(null);

  // Sync theme attribute with DOM document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark' || theme === 'high-contrast') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('contextaac_theme', theme);
  }, [theme]);

  // Sync Speech Service listener
  useEffect(() => {
    const unsub = speechService.subscribe((state) => {
      setIsSpeaking(state.isSpeaking);
    });
    return unsub;
  }, []);

  // Save history and favorites to local storage
  useEffect(() => {
    try {
      localStorage.setItem('contextaac_history', JSON.stringify(history.slice(0, 50)));
    } catch (e) {}
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem('contextaac_favorites', JSON.stringify(favorites));
    } catch (e) {}
  }, [favorites]);

  // Record an utterance in history log
  const logUtterance = useCallback((phrase) => {
    if (!phrase) return;
    setHistory((prev) => [
      {
        id: `utt-${Date.now()}`,
        phrase: phrase,
        timestamp: new Date().toISOString()
      },
      ...prev
    ]);
  }, []);

  // Card Tap Handler
  const handleCardClick = useCallback((card) => {
    if (soundEffects) {
      speechService.playTapSound();
    }

    if (instantSpeakMode) {
      // Instant Speak
      setActiveSpokenCardId(card.id);
      speechService.speak(card.phrase, () => {
        setActiveSpokenCardId(null);
      });
      logUtterance(card.phrase);
    } else {
      // Append to Sentence Strip
      setSentenceWords((prev) => [...prev, card]);
    }
  }, [instantSpeakMode, soundEffects, logUtterance]);

  // Speak composed sentence
  const handleSpeakSentence = useCallback(() => {
    if (sentenceWords.length === 0) return;
    const fullText = sentenceWords.map((w) => w.phrase || w.label).join('. ');
    speechService.speak(fullText);
    logUtterance(fullText);
  }, [sentenceWords, logUtterance]);

  // Clear or undo sentence words
  const handleClearSentence = () => setSentenceWords([]);
  const handleDeleteLastWord = () => setSentenceWords((prev) => prev.slice(0, -1));

  // Toggle favorite
  const handleToggleFavorite = (cardId) => {
    setFavorites((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  // Add custom card
  const handleAddCustomCard = (newCard) => {
    setCards((prev) => [newCard, ...prev]);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  // Switch Scanning interval loop
  useEffect(() => {
    if (!switchScanActive) return;

    const totalGridItems = visibleCards.length;
    if (totalGridItems === 0) return;

    const timer = setInterval(() => {
      setFocusedScanIndex((prev) => (prev + 1) % totalGridItems);
    }, scanInterval * 1000);

    return () => clearInterval(timer);
  }, [switchScanActive, scanInterval, visibleCards.length]);

  // Keyboard navigation & Switch Access hotkeys
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Escape closes open modals or clears sentence, even if an input was focused
      if (e.key === 'Escape') {
        setIsScanModalOpen(false);
        setIsSOSModalOpen(false);
        setIsSettingsModalOpen(false);
        setIsCustomCardOpen(false);
        setIsHistoryOpen(false);
        setIsPrintModalOpen(false);
        setIsGuideModalOpen(false);
        setIsPhoneModalOpen(false);
        return;
      }

      // Don't trigger hotkeys if typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      // Spacebar Switch trigger
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        const activeCard = visibleCards[activeScanIndex];
        if (switchScanActive && activeCard) {
          handleCardClick(activeCard);
        } else if (sentenceWords.length > 0) {
          handleSpeakSentence();
        }
        return;
      }

      // Number keys 1-8 for quick tile activation
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= visibleCards.length) {
        e.preventDefault();
        const targetCard = visibleCards[num - 1];
        if (targetCard) handleCardClick(targetCard);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [switchScanActive, visibleCards, activeScanIndex, sentenceWords, handleCardClick, handleSpeakSentence]);

  // Multimodal Gemini Analysis
  const handleAnalyzeImage = async (base64Data, mimeType = 'image/jpeg') => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    setStatusAnnouncement('Analyzing scene with Gemini AI...');

    try {
      const result = await analyzeSceneWithGemini(base64Data, mimeType);
      setCurrentSetting(result.detected_setting);
      setSummaryReasoning(result.summary_reasoning);
      setCards(result.cards);
      setSelectedCategory('ALL');
      setIsScanModalOpen(false);
      setStatusAnnouncement(`Scene analysis complete. Setting detected: ${result.detected_setting}. Communication board updated.`);

      // Celebrate successful communication board generation
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Vision analysis error:', err);
      if (err.message === 'NO_API_KEY') {
        setIsScanModalOpen(false);
        const demo = PRESET_SCENARIOS[0];
        handleSelectPresetScenario(demo);
        alert(
          '💡 Note: No Google Gemini API key is configured on the server yet. We loaded the School Cafeteria scenario.\n\nTo enable live multimodal vision queries, configure GEMINI_API_KEY in your Vercel Environment Variables or local .env.local file.'
        );
        return;
      }
      const errMsg = err.message || 'Failed to analyze scene. Please check your API key or try again.';
      setAnalysisError(errMsg);
      setStatusAnnouncement(`Scene analysis failed: ${errMsg}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Select a preset scenario
  const handleSelectPresetScenario = (preset) => {
    setCurrentSetting(preset.setting);
    setSummaryReasoning(preset.description);
    setCards(preset.cards);
    setSelectedCategory('ALL');
    setIsScanModalOpen(false);
    setStatusAnnouncement(`Loaded preset scenario: ${preset.setting}. Communication board updated.`);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 bg-mesh-glow text-slate-100 [data-theme=light]:bg-slate-50 [data-theme=light]:text-slate-900 [data-theme=high-contrast]:bg-black [data-theme=calm]:bg-emerald-50/30 transition-colors">
      {/* Screen Reader Live Region for Dynamic Status Announcements */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusAnnouncement}
      </div>

      {/* Top Accessible Navbar */}
      <Navbar
        onOpenScan={() => setIsScanModalOpen(true)}
        onOpenPhone={() => setIsPhoneModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onOpenSOS={() => setIsSOSModalOpen(true)}
        onOpenGuide={() => setIsGuideModalOpen(true)}
        onOpenPrint={() => setIsPrintModalOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenCustomCard={() => setIsCustomCardOpen(true)}
        theme={theme}
        setTheme={setTheme}
        switchScanActive={switchScanActive}
        setSwitchScanActive={setSwitchScanActive}
        isSpeaking={isSpeaking}
      />

      {/* Persistent Core Quick Vocabulary Bar */}
      <CoreWordsBar
        onCardClick={handleCardClick}
        focusedIndex={focusedScanIndex}
        isScanningActive={false}
      />

      {/* Sentence Strip Composer */}
      <SentenceStrip
        sentenceWords={sentenceWords}
        onSpeakSentence={handleSpeakSentence}
        onClearSentence={handleClearSentence}
        onDeleteLast={handleDeleteLastWord}
        isSpeaking={isSpeaking}
        instantSpeakMode={instantSpeakMode}
        setInstantSpeakMode={setInstantSpeakMode}
      />

      {/* Main Dynamic Context AAC Communication Grid */}
      <main className="flex-1 flex flex-col">
        <AACGrid
          currentSetting={currentSetting}
          summaryReasoning={summaryReasoning}
          cards={cards}
          onCardClick={handleCardClick}
          activeSpokenCardId={activeSpokenCardId}
          isScanningActive={switchScanActive}
          focusedIndex={activeScanIndex}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          touchSize={touchSize}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          visibleCards={visibleCards}
        />
      </main>

      {/* Accessible Footer with Status Info */}
      <footer className="w-full py-2.5 px-4 bg-white/80 dark:bg-slate-900/80 [data-theme=high-contrast]:bg-black border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400 [data-theme=high-contrast]:text-yellow-400 flex flex-wrap items-center justify-between gap-2 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700 dark:text-slate-300 [data-theme=high-contrast]:text-white">
            ContextAAC
          </span>
          <span>• Congressional App Challenge</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">
            Hotkeys: <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[10px]">1-8</kbd> Quick Speak | <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[10px]">Space</kbd> Select
          </span>
          <button
            onClick={() => setIsGuideModalOpen(true)}
            className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
          >
            How it works
          </button>
        </div>
      </footer>

      {/* MODALS */}
      <CameraModal
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
        onAnalyzeImage={handleAnalyzeImage}
        onSelectPresetScenario={handleSelectPresetScenario}
        isAnalyzing={isAnalyzing}
        analysisError={analysisError}
      />

      <EmergencySOSModal
        isOpen={isSOSModalOpen}
        onClose={() => setIsSOSModalOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        theme={theme}
        setTheme={setTheme}
        touchSize={touchSize}
        setTouchSize={setTouchSize}
        scanInterval={scanInterval}
        setScanInterval={setScanInterval}
        soundEffects={soundEffects}
        setSoundEffects={setSoundEffects}
      />

      <CustomCardModal
        isOpen={isCustomCardOpen}
        onClose={() => setIsCustomCardOpen(false)}
        onAddCard={handleAddCustomCard}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={() => setHistory([])}
      />

      <PrintBoardModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        currentSetting={currentSetting}
        cards={cards}
      />

      <JudgeGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      <PhoneAccessModal
        isOpen={isPhoneModalOpen}
        onClose={() => setIsPhoneModalOpen(false)}
      />
    </div>
  );
}
