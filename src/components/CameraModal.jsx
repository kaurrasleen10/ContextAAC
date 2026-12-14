import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Camera, 
  Upload, 
  X, 
  RotateCcw, 
  Sparkles, 
  AlertCircle, 
  RefreshCw,
  Smartphone,
  Scan
} from 'lucide-react';
import { PRESET_SCENARIOS } from '../services/presetScenarios';

export default function CameraModal({
  isOpen,
  onClose,
  onAnalyzeImage,
  onSelectPresetScenario,
  isAnalyzing,
  analysisError
}) {
  const [activeTab, setActiveTab] = useState('camera'); // 'camera' | 'presets' | 'upload'
  const [cameraActive, setCameraActive] = useState(false);
  const [isStartingCamera, setIsStartingCamera] = useState(false);
  const [cameraFacing, setCameraFacing] = useState('environment'); // 'environment' (rear) | 'user' (front)
  const [cameraError, setCameraError] = useState(null);
  const [cameraErrorType, setCameraErrorType] = useState(null); // 'permission' | 'not-found' | 'in-use' | 'unsupported' | 'generic'
  const [capturedPreview, setCapturedPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);
  const closeBtnRef = useRef(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try { track.stop(); } catch { /* ignore */ }
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setIsStartingCamera(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  // Clean up camera stream when modal is closed or tab changes away from camera
  useEffect(() => {
    if (!isOpen || activeTab !== 'camera' || capturedPreview) {
      stopCamera();
    }
  }, [isOpen, activeTab, capturedPreview, stopCamera]);

  // Ensure camera streams are stopped on component unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  // When cameraActive becomes true and the video element mounts, attach the stream and play
  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch((playErr) => {
        console.warn('Video play interrupted or autoplay prevented:', playErr);
      });
    }
  }, [cameraActive]);

  const startCamera = async (targetFacing = cameraFacing) => {
    setCameraError(null);
    setCameraErrorType(null);
    setIsStartingCamera(true);

    // Stop any existing stream before starting a new one
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try { track.stop(); } catch { /* ignore */ }
      });
      streamRef.current = null;
    }

    // Check secure context (getUserMedia requires HTTPS or localhost)
    if (typeof window !== 'undefined' && !window.isSecureContext && window.location.hostname !== 'localhost') {
      setCameraError('Camera access requires a secure HTTPS connection. Please access ContextAAC via HTTPS or use photo upload.');
      setCameraErrorType('unsupported');
      setIsStartingCamera(false);
      return;
    }

    // Check mediaDevices support
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Live camera video stream is not supported in this browser. Please use "Snap Photo with Camera" or upload a photo below.');
      setCameraErrorType('unsupported');
      setIsStartingCamera(false);
      return;
    }

    try {
      let stream = null;
      try {
        // Preferred constraints: rear-facing camera on mobile ('environment') with ideal dimensions
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: targetFacing },
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: false
        });
      } catch (constraintErr) {
        // If ideal constraints failed (e.g., OverconstrainedError on desktop webcams), fallback to generic video
        console.warn('Ideal camera constraints failed, attempting generic video fallback:', constraintErr);
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false
        });
      }

      streamRef.current = stream;
      setCameraFacing(targetFacing);
      setCameraActive(true);
    } catch (err) {
      console.error('Camera acquisition error:', err);
      let message = 'Unable to access camera.';
      let type = 'generic';

      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        message = 'Camera permission was denied. Please allow camera permissions in your browser address bar, or use the "Snap Photo with Camera" button below.';
        type = 'permission';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        message = 'No camera found on this device. You can choose a photo from your photo library instead.';
        type = 'not-found';
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        message = 'Camera is currently in use by another application or tab. Please close other camera apps and try again.';
        type = 'in-use';
      } else if (err.name === 'SecurityError') {
        message = 'Camera access was restricted by browser security policies. Please verify HTTPS or use photo upload.';
        type = 'unsupported';
      } else {
        message = `Camera error: ${err.message || 'Could not start video stream'}. You can use the photo upload button.`;
      }

      setCameraError(message);
      setCameraErrorType(type);
      setCameraActive(false);
    } finally {
      setIsStartingCamera(false);
    }
  };

  const flipCamera = () => {
    const nextFacing = cameraFacing === 'environment' ? 'user' : 'environment';
    startCamera(nextFacing);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = Math.min(video.videoWidth || 640, 768);
    canvas.height = Math.min(video.videoHeight || 480, 768);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setCapturedPreview(dataUrl);
    stopCamera();
  };

  const handleConfirmAnalysis = () => {
    if (!capturedPreview) return;
    const base64 = capturedPreview.split(',')[1];
    onAnalyzeImage(base64, 'image/jpeg');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processFile(file);
  };

  const processFile = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 768;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCapturedPreview(dataUrl);
        setActiveTab('camera');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const triggerMobileCamera = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="camera-modal-title"
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 [data-theme=high-contrast]:bg-black [data-theme=high-contrast]:border-2 [data-theme=high-contrast]:border-yellow-400 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
      >
        
        {/* Hidden Native Camera & File Input (1-tap mobile capture) */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileUpload}
          className="hidden"
        />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25 [data-theme=high-contrast]:bg-yellow-400 [data-theme=high-contrast]:text-black">
              <Scan className="w-5 h-5" />
            </div>
            <div>
              <h2 id="camera-modal-title" className="text-lg font-black font-display text-white [data-theme=high-contrast]:text-yellow-400">
                Visual Scene Analyzer
              </h2>
              <p className="text-xs text-slate-400 [data-theme=high-contrast]:text-white">
                Snap surroundings or select a preset environment
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 [data-theme=high-contrast]:text-yellow-400 [data-theme=high-contrast]:border [data-theme=high-contrast]:border-yellow-400 transition-colors cursor-pointer"
            aria-label="Close Visual Scene Analyzer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Top Tab Bar */}
        <div className="flex border-b border-slate-800 px-6 pt-2.5 bg-slate-950/80 gap-2">
          <button
            onClick={() => { setActiveTab('camera'); setCapturedPreview(null); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'camera'
                ? 'border-indigo-500 text-indigo-400 [data-theme=high-contrast]:border-yellow-400 [data-theme=high-contrast]:text-yellow-400'
                : 'border-transparent text-slate-400 hover:text-slate-200 [data-theme=high-contrast]:text-white'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Camera</span>
          </button>

          <button
            onClick={() => setActiveTab('presets')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'presets'
                ? 'border-indigo-500 text-indigo-400 [data-theme=high-contrast]:border-yellow-400 [data-theme=high-contrast]:text-yellow-400'
                : 'border-transparent text-slate-400 hover:text-slate-200 [data-theme=high-contrast]:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Quick Scenarios</span>
          </button>

          <button
            onClick={() => { setActiveTab('upload'); setCapturedPreview(null); }}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'upload'
                ? 'border-indigo-500 text-indigo-400 [data-theme=high-contrast]:border-yellow-400 [data-theme=high-contrast]:text-yellow-400'
                : 'border-transparent text-slate-400 hover:text-slate-200 [data-theme=high-contrast]:text-white'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Upload Photo</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* Analysis Error Banner (from Gemini API) */}
          {analysisError && (
            <div role="alert" aria-live="assertive" className="mb-4 p-4 rounded-2xl bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{analysisError}</span>
            </div>
          )}

          {/* TAB 1: CAMERA */}
          {activeTab === 'camera' && (
            <div className="flex flex-col items-center gap-4">
              {capturedPreview ? (
                /* Photo Preview & Confirm */
                <div className="w-full flex flex-col items-center gap-4">
                  <div className="relative w-full aspect-video max-h-[300px] rounded-3xl overflow-hidden bg-black shadow-2xl border border-slate-700">
                    <img
                      src={capturedPreview}
                      alt="Captured scene"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 left-3 px-3 py-1 bg-black/70 backdrop-blur-md rounded-xl text-white text-xs font-bold border border-white/10">
                      Photo Ready
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full">
                    <button
                      onClick={() => setCapturedPreview(null)}
                      disabled={isAnalyzing}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700 transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Retake</span>
                    </button>

                    <button
                      onClick={handleConfirmAnalysis}
                      disabled={isAnalyzing}
                      className="flex-2 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/40 transition-all cursor-pointer"
                    >
                      {isAnalyzing ? (
                        <div role="status" aria-live="polite" className="flex items-center gap-2">
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Analyzing with Gemini...</span>
                        </div>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>Analyze Scene with Gemini</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                /* Live Camera Feed or User-Initiated Camera Trigger */
                <div className="w-full flex flex-col items-center gap-4">
                  
                  {/* Camera Error Notification Banner */}
                  {cameraError && (
                    <div role="alert" className="w-full p-4 rounded-2xl bg-amber-950/40 border border-amber-600/40 text-amber-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block font-bold text-amber-300">
                            {cameraErrorType === 'permission' ? 'Camera Permission Required' : 'Camera Notice'}
                          </strong>
                          <span className="leading-relaxed">{cameraError}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <button
                          onClick={() => startCamera(cameraFacing)}
                          className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-colors cursor-pointer"
                        >
                          Retry
                        </button>
                        <button
                          onClick={triggerMobileCamera}
                          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors cursor-pointer"
                        >
                          Snap Photo
                        </button>
                      </div>
                    </div>
                  )}

                  {cameraActive ? (
                    <div className="relative w-full aspect-video max-h-[320px] rounded-3xl overflow-hidden bg-black shadow-2xl flex items-center justify-center border border-slate-700">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                      />

                      {/* Holographic Laser Scan Line */}
                      <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <div className="w-full h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent animate-scan-line shadow-[0_0_15px_rgba(99,102,241,0.8)]"></div>
                      </div>

                      {/* Top Bar Controls on Video: Flip camera & Stop Camera */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-auto">
                        <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                          <span>{cameraFacing === 'environment' ? 'Rear Camera' : 'Front Camera'}</span>
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={flipCamera}
                            className="p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 backdrop-blur-md border border-white/20 transition-all cursor-pointer"
                            title="Flip Camera (Rear / Front)"
                            aria-label="Flip Camera"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>
                          <button
                            onClick={stopCamera}
                            className="px-3 py-1.5 rounded-full bg-black/60 text-white hover:bg-red-950/80 hover:text-red-300 backdrop-blur-md border border-white/20 text-xs font-bold transition-all cursor-pointer"
                            aria-label="Stop Camera"
                          >
                            Stop
                          </button>
                        </div>
                      </div>

                      {/* Viewfinder brackets */}
                      <div className="absolute inset-6 pointer-events-none border border-indigo-400/30 rounded-2xl flex items-center justify-center">
                        <div className="w-16 h-16 border-2 border-indigo-400/60 rounded-xl"></div>
                      </div>
                    </div>
                  ) : (
                    /* User-Initiated Camera Trigger Card */
                    <div className="w-full p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-950/60 via-purple-950/40 to-slate-900 border-2 border-indigo-500/30 text-center flex flex-col items-center gap-4 shadow-xl">
                      <div className="relative flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/30">
                        <Camera className="w-8 h-8 animate-bounce" />
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base sm:text-lg font-black font-display text-white">
                          Point & Snap Your Surroundings
                        </h3>
                        <p className="text-xs text-slate-300 mt-1 max-w-sm font-medium">
                          Take a photo of a cafeteria table, classroom desk, doctor clinic, or playground to generate personalized AAC speech tiles.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md pt-2">
                        {/* Primary Live Camera Button */}
                        <button
                          onClick={() => startCamera('environment')}
                          disabled={isStartingCamera}
                          className="w-full flex-1 flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-sm shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/40 active:scale-95 transition-all cursor-pointer"
                        >
                          {isStartingCamera ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              <span>Starting Camera...</span>
                            </>
                          ) : (
                            <>
                              <Camera className="w-4 h-4" />
                              <span>Start Live Camera</span>
                            </>
                          )}
                        </button>

                        {/* Native Phone Camera 1-Tap Trigger */}
                        <button
                          onClick={triggerMobileCamera}
                          className="w-full flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700 active:scale-95 transition-all cursor-pointer"
                        >
                          <Smartphone className="w-4 h-4 text-indigo-400" />
                          <span>Snap Photo Directly</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
                        <label className="underline cursor-pointer font-bold text-indigo-400 hover:text-indigo-300">
                          Or choose from photo library
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Shutter Button when live stream is active */}
                  {cameraActive && (
                    <div className="flex items-center justify-center gap-4 w-full pt-1">
                      <button
                        onClick={capturePhoto}
                        className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-4 border-white/80 shadow-2xl active:scale-95 bg-gradient-to-tr from-indigo-600 to-purple-600 hover:scale-105 transition-transform cursor-pointer text-white font-extrabold text-sm"
                        aria-label="Capture Photo"
                      >
                        <Camera className="w-6 h-6 text-white" />
                        <span>Capture Photo</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PRESET SCENARIOS */}
          {activeTab === 'presets' && (
            <div className="flex flex-col gap-3.5">
              <div className="p-3.5 bg-gradient-to-r from-amber-500/15 to-amber-600/10 border border-amber-500/30 rounded-2xl text-xs text-amber-200 font-medium">
                💡 <strong>Quick Scenarios:</strong> Select any pre-analyzed real-world scene below to explore dynamic AAC generation instantly without requiring a camera or API key!
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PRESET_SCENARIOS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => {
                      onSelectPresetScenario(preset);
                      onClose();
                    }}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-950/60 hover:bg-indigo-950/40 border border-slate-800 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all text-left group active:scale-98 cursor-pointer"
                  >
                    <span className="text-3xl p-3 rounded-2xl bg-slate-900 border border-slate-700/60 shadow-md shrink-0 group-hover:scale-110 transition-transform">
                      {preset.icon}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-white group-hover:text-indigo-300 font-display">
                          {preset.title}
                        </h4>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                          {preset.cards.length} tiles
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {preset.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: FILE UPLOAD */}
          {activeTab === 'upload' && (
            <div className="flex flex-col items-center gap-4">
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`w-full p-8 sm:p-10 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center transition-all ${
                  dragActive
                    ? 'border-indigo-500 bg-indigo-950/40'
                    : 'border-slate-800 bg-slate-950/50'
                }`}
              >
                <div className="p-4 rounded-3xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 mb-3 shadow-inner">
                  <Upload className="w-8 h-8" />
                </div>
                <h4 className="text-sm font-bold text-white font-display">
                  Drag & drop your scene photo here
                </h4>
                <p className="text-xs text-slate-400 mt-1 mb-4 font-medium">
                  Supports JPEG, PNG, WEBP
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={triggerMobileCamera}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md shadow-indigo-500/25 cursor-pointer transition-all active:scale-95"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Snap with Phone Camera</span>
                  </button>

                  <label className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 shadow-xs cursor-pointer transition-all active:scale-95">
                    <Upload className="w-4 h-4" />
                    <span>Browse Photo Library</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
