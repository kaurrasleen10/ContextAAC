import React, { useState, useRef, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Smartphone, X, Wifi, ShieldCheck, ExternalLink, Camera, Copy, Check, QrCode } from 'lucide-react';

export default function PhoneAccessModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const localUrl = typeof window !== 'undefined'
    ? `${window.location.origin || `${window.location.protocol}//${window.location.host}`}${window.location.pathname}`
    : 'http://localhost:5173/';
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(localUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="phone-modal-title"
        className="relative w-full max-w-lg bg-slate-900 border border-slate-800 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      >
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 id="phone-modal-title" className="text-lg font-black font-display text-white">
                Open ContextAAC on Your Phone
              </h2>
              <p className="text-xs text-slate-400">
                Scan QR code or connect via local Wi-Fi
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close Phone Access Dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 flex flex-col items-center text-center gap-5">
          {/* QR Code Card with Glowing Border */}
          <div className="p-4 bg-white rounded-3xl shadow-2xl border-4 border-indigo-500/30 flex flex-col items-center">
            <QRCodeSVG
              value={localUrl}
              size={195}
              level="H"
              includeMargin={true}
            />
            <span className="text-[11px] font-extrabold text-slate-800 mt-1">
              Point your phone's camera here
            </span>
          </div>

          {/* Direct URL Box */}
          <div className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-left">
            <div className="flex-1 overflow-hidden pr-2">
              <span className="text-[10px] uppercase font-black tracking-wider text-slate-500 block">Local URL:</span>
              <span className="font-mono text-sm font-bold text-indigo-400 truncate block">
                {localUrl}
              </span>
            </div>
            <button
              onClick={handleCopy}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Instructions */}
          <div className="w-full text-left space-y-2.5 text-xs text-slate-300">
            <div className="flex items-start gap-2.5">
              <Wifi className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>
                <strong>Same Wi-Fi:</strong> Ensure your phone and computer are on the same Wi-Fi.
              </span>
            </div>

            <div className="flex items-start gap-2.5">
              <Camera className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Mobile Camera:</strong> Tap <em>"Scan Room / Photos" &rarr; "Snap with Phone Camera"</em> to instantly open your phone's camera shutter!
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
