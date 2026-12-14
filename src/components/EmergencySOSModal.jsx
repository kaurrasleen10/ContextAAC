import React, { useEffect, useRef } from 'react';
import { AlertOctagon, X, Volume2, PhoneCall, ShieldAlert, HeartPulse } from 'lucide-react';
import speechService from '../services/speechService';

export default function EmergencySOSModal({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      speechService.playEmergencySiren();
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const emergencyPhrases = [
    {
      label: 'URGENT HELP',
      phrase: 'I need urgent medical help immediately! Please help me!',
      icon: <ShieldAlert className="w-8 h-8 text-red-400" />,
      color: 'border-red-500/50 bg-red-950/40 text-red-200 hover:border-red-400 hover:shadow-red-500/30'
    },
    {
      label: 'CANNOT BREATHE',
      phrase: 'I am having trouble breathing! Please get help now!',
      icon: <HeartPulse className="w-8 h-8 text-rose-400" />,
      color: 'border-rose-500/50 bg-rose-950/40 text-rose-200 hover:border-rose-400 hover:shadow-rose-500/30'
    },
    {
      label: 'SAY: CALL MY GUARDIAN',
      phrase: 'Please call my emergency contact and guardian right now!',
      icon: <PhoneCall className="w-8 h-8 text-amber-400" />,
      color: 'border-amber-500/50 bg-amber-950/40 text-amber-200 hover:border-amber-400 hover:shadow-amber-500/30'
    },
    {
      label: 'SEVERE PAIN',
      phrase: 'I am in severe pain and feeling very sick. Please stay with me.',
      icon: <AlertOctagon className="w-8 h-8 text-orange-400" />,
      color: 'border-orange-500/50 bg-orange-950/40 text-orange-200 hover:border-orange-400 hover:shadow-orange-500/30'
    }
  ];

  const handleSpeakEmergency = (phrase) => {
    speechService.playEmergencySiren();
    setTimeout(() => {
      speechService.speak(phrase);
    }, 350);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-red-950/85 backdrop-blur-lg animate-in fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="emergency-modal-title"
        className="relative w-full max-w-xl bg-slate-950 border-4 border-red-600 rounded-3xl shadow-[0_0_50px_rgba(239,68,68,0.5)] p-6 flex flex-col items-center gap-5"
      >

        {/* Siren Header */}
        <div className="flex items-center justify-between w-full border-b border-red-900/60 pb-3.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-600 text-white animate-bounce shadow-lg shadow-red-600/50">
              <AlertOctagon className="w-7 h-7" />
            </div>
            <div>
              <h2 id="emergency-modal-title" className="text-xl font-black font-display text-red-400 uppercase tracking-wider">
                Emergency Communication
              </h2>
              <p className="text-xs text-red-200/80 font-semibold">
                Tap any button below to sound siren and speak urgent phrases aloud.
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close Emergency Communication Modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Emergency Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
          {emergencyPhrases.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSpeakEmergency(item.phrase)}
              className={`flex flex-col items-center justify-center p-5 rounded-2xl border-2 ${item.color} shadow-lg hover:scale-102 active:scale-95 transition-all text-center gap-2.5 cursor-pointer select-none`}
            >
              {item.icon}
              <span className="font-black font-display text-base tracking-wide">
                {item.label}
              </span>
              <span className="text-xs font-semibold opacity-90 line-clamp-2 italic">
                "{item.phrase}"
              </span>
            </button>
          ))}
        </div>

        {/* Dismiss Button */}
        <button
          onClick={onClose}
          className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 transition-colors cursor-pointer"
        >
          Return to AAC Board
        </button>
      </div>
    </div>
  );
}
