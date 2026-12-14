import React from 'react';
import { 
  Camera, 
  Settings, 
  AlertTriangle, 
  BookOpen, 
  Printer, 
  History, 
  PlusCircle, 
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Sun,
  Moon,
  Eye,
  Volume2,
  Smartphone,
  QrCode,
  Radio
} from 'lucide-react';

export default function Navbar({ 
  onOpenScan, 
  onOpenPhone,
  onOpenSettings, 
  onOpenSOS, 
  onOpenGuide, 
  onOpenPrint, 
  onOpenHistory,
  onOpenCustomCard,
  theme,
  setTheme,
  switchScanActive,
  setSwitchScanActive,
  isSpeaking
}) {
  const toggleTheme = () => {
    if (theme === 'dark') setTheme('light');
    else if (theme === 'light') setTheme('high-contrast');
    else if (theme === 'high-contrast') setTheme('calm');
    else setTheme('dark');
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'dark': return <Moon className="w-4 h-4 text-indigo-400" />;
      case 'high-contrast': return <Eye className="w-4 h-4 text-yellow-400" />;
      case 'calm': return <Sparkles className="w-4 h-4 text-emerald-500" />;
      default: return <Sun className="w-4 h-4 text-amber-500" />;
    }
  };

  const getThemeLabel = () => {
    switch (theme) {
      case 'dark': return 'Dark';
      case 'high-contrast': return 'AAA Contrast';
      case 'calm': return 'Calm Sensory';
      default: return 'Light';
    }
  };

  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-200/70 dark:border-slate-800/90 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 px-4 py-2.5 transition-all shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 text-white font-extrabold text-lg shadow-lg shadow-indigo-500/25 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black transition-transform hover:scale-105">
            <span className="tracking-tight font-display">AAC</span>
            {isSpeaking && (
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 ring-2 ring-white"></span>
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight font-display bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 dark:from-white dark:via-slate-100 dark:to-slate-200 [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:bg-none [data-theme=high-contrast]:[-webkit-text-fill-color:currentColor] bg-clip-text text-transparent">
                ContextAAC
              </h1>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black [data-theme=high-contrast]:border-yellow-400 text-[10px] font-extrabold uppercase tracking-wider">
                <Radio className="w-2.5 h-2.5 animate-pulse text-indigo-500 [data-theme=high-contrast]:text-black" />
                <span>AI Vision</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 [data-theme=high-contrast]:text-white font-semibold">
              Adaptive Visual Assistive Communication
            </p>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex items-center gap-2 order-3 sm:order-2">
          {/* Main Scan Room Button */}
          <button
            id="btn-scan-room"
            onClick={onOpenScan}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-indigo-500/30 hover:shadow-indigo-500/40 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 active:scale-95 transition-all duration-200 cursor-pointer"
            aria-label="Scan Room with Camera or Select Environment"
          >
            <Camera className="w-4 h-4 animate-bounce" />
            <span>Scan Room / Photos</span>
          </button>

          {/* Phone Access Button */}
          <button
            onClick={onOpenPhone}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 font-bold text-xs shadow-xs active:scale-95 transition-all cursor-pointer"
            title="Open on Phone (QR Code & Local Wi-Fi link)"
            aria-label="Phone Access QR Code"
          >
            <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400 [data-theme=high-contrast]:text-yellow-400" />
            <span className="hidden sm:inline">Phone Access</span>
          </button>

          {/* SOS Beacon Trigger */}
          <button
            onClick={onOpenSOS}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-xs shadow-md shadow-red-500/25 [data-theme=high-contrast]:bg-red-600 [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-white active:scale-95 transition-all cursor-pointer"
            title="Emergency Communication (SOS)"
            aria-label="Emergency Communication"
          >
            <AlertTriangle className="w-4 h-4 animate-pulse" />
            <span>SOS</span>
          </button>
        </div>

        {/* Secondary Toolbar Controls */}
        <div className="flex items-center gap-1.5 order-2 sm:order-3">
          {/* Switch scanning mode toggle */}
          <button
            onClick={() => setSwitchScanActive(!switchScanActive)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              switchScanActive 
                ? 'bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black [data-theme=high-contrast]:border-yellow-400 shadow-sm shadow-amber-500/10' 
                : 'bg-slate-100 dark:bg-slate-800/90 border-slate-300/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-white [data-theme=high-contrast]:border-white'
            }`}
            title="Switch Scanning Mode for Motor Disabilities (Cycles tiles automatically with Spacebar/Tap)"
            aria-label="Toggle switch scanning mode"
            aria-pressed={switchScanActive}
          >
            {switchScanActive ? (
              <ToggleRight className="w-4 h-4 text-amber-500 [data-theme=high-contrast]:text-black" />
            ) : (
              <ToggleLeft className="w-4 h-4 text-slate-500 dark:text-slate-300 [data-theme=high-contrast]:text-white" />
            )}
            <span className="hidden lg:inline">Switch Mode</span>
          </button>

          {/* Add custom tile */}
          <button
            onClick={onOpenCustomCard}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 transition-all active:scale-95 cursor-pointer"
            title="Add Custom Card"
            aria-label="Add Custom Communication Card"
          >
            <PlusCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 [data-theme=high-contrast]:text-yellow-400" />
          </button>

          {/* History drawer */}
          <button
            onClick={onOpenHistory}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 transition-all active:scale-95 cursor-pointer"
            title="Spoken History Log"
            aria-label="Spoken History Log"
          >
            <History className="w-4 h-4 text-slate-700 dark:text-slate-200 [data-theme=high-contrast]:text-yellow-400" />
          </button>

          {/* Print Board */}
          <button
            onClick={onOpenPrint}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 transition-all active:scale-95 cursor-pointer"
            title="Print Offline Board for Therapy Binder"
            aria-label="Print Offline Board"
          >
            <Printer className="w-4 h-4 text-slate-700 dark:text-slate-200 [data-theme=high-contrast]:text-yellow-400" />
          </button>

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 transition-all active:scale-95 cursor-pointer"
            title={`Current Theme: ${getThemeLabel()} (Click to toggle)`}
            aria-label={`Change theme, currently ${getThemeLabel()}`}
          >
            {getThemeIcon()}
          </button>

          {/* App Guide */}
          <button
            onClick={onOpenGuide}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/15 via-indigo-500/15 to-purple-500/15 hover:from-amber-500/25 hover:to-purple-500/25 border border-amber-500/40 text-amber-800 dark:text-amber-200 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 text-xs font-bold transition-all shadow-xs active:scale-95 cursor-pointer"
            title="App Guide & Overview"
            aria-label="App Guide"
          >
            <BookOpen className="w-4 h-4 text-amber-500 [data-theme=high-contrast]:text-yellow-400" />
            <span className="hidden xl:inline">App Guide</span>
          </button>

          {/* Settings Modal */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300/80 dark:border-slate-700 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 transition-all active:scale-95 cursor-pointer"
            title="Settings & Accessibility"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4 text-slate-700 dark:text-slate-200 [data-theme=high-contrast]:text-yellow-400" />
          </button>
        </div>
      </div>
    </header>
  );
}
