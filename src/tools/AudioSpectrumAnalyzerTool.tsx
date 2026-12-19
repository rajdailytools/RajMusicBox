import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Pause, Play } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { PrivacyNotice } from '../components/PrivacyNotice';
import { decodeAudioFile, getAudioContextCtor } from '../utils/audioEngine';

type SourceMode = 'file' | 'mic';
type ViewMode = 'bars' | 'spectrogram';

export function AudioSpectrumAnalyzerTool() {
  const [sourceMode, setSourceMode] = useState<SourceMode>('file');
  const [viewMode, setViewMode] = useState<ViewMode>('bars');
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const srcNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const peakHoldRef = useRef<Float32Array>(new Float32Array(64));

  const stopAll = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (srcNodeRef.current) {
      try {
        srcNodeRef.current.stop();
      } catch {
        // ignore
      }
      srcNodeRef.current.disconnect();
      srcNodeRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsRunning(false);
  };

  useEffect(() => {
    return () => {
      stopAll();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const drawLoop = () => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    const audioCtx = audioCtxRef.current;
    if (!canvas || !analyser || !audioCtx) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const width = canvas.clientWidth || 720;
    const height = canvas.clientHeight || 280;
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const bins = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(bins);
    const nyquist = audioCtx.sampleRate / 2;

    if (viewMode === 'bars') {
      const isDark = document.documentElement.classList.contains('dark');
      ctx.fillStyle = isDark ? '#120C21' : '#F4EFFF';
      ctx.fillRect(0, 0, width, height);

      const numBars = 64;
      const minFreq = 20;
      const maxFreq = Math.min(20000, nyquist);
      const logMin = Math.log10(minFreq);
      const logMax = Math.log10(maxFreq);

      const barW = (width - 24) / numBars;
      const grad = ctx.createLinearGradient(0, height, 0, 0);
      grad.addColorStop(0, '#4C1D95');
      grad.addColorStop(0.5, '#7C3AED');
      grad.addColorStop(0.8, '#06B6D4');
      grad.addColorStop(1, '#EC4899');

      for (let i = 0; i < numBars; i++) {
        const f1 = Math.pow(10, logMin + (i / numBars) * (logMax - logMin));
        const f2 = Math.pow(10, logMin + ((i + 1) / numBars) * (logMax - logMin));
        const b1 = Math.max(0, Math.floor((f1 / nyquist) * bins.length));
        const b2 = Math.min(bins.length - 1, Math.max(b1, Math.ceil((f2 / nyquist) * bins.length)));
        let maxVal = 0;
        for (let b = b1; b <= b2; b++) {
          if (bins[b] > maxVal) maxVal = bins[b];
        }
        const norm = maxVal / 255;
        if (norm > peakHoldRef.current[i]) {
          peakHoldRef.current[i] = norm;
        } else {
          peakHoldRef.current[i] = Math.max(0, peakHoldRef.current[i] - 0.008);
        }

        const x = 12 + i * barW;
        const h = norm * (height - 34);
        ctx.fillStyle = grad;
        ctx.fillRect(x + 1, height - 22 - h, Math.max(2, barW - 2), h);

        const py = height - 22 - peakHoldRef.current[i] * (height - 34);
        ctx.fillStyle = isDark ? '#F5F2FF' : '#24133D';
        ctx.fillRect(x + 1, Math.max(4, py - 2), Math.max(2, barW - 2), 2);
      }

      // Frequency axis ticks
      ctx.fillStyle = isDark ? '#B9ADD2' : '#5B4B75';
      ctx.font = '10px ui-monospace, monospace';
      [50, 100, 250, 500, 1000, 2500, 5000, 10000, 16000].forEach((freq) => {
        if (freq > maxFreq) return;
        const ratio = (Math.log10(freq) - logMin) / (logMax - logMin);
        const x = 12 + ratio * (width - 24);
        ctx.fillText(freq >= 1000 ? `${freq / 1000}k` : `${freq}`, Math.max(4, Math.min(width - 24, x - 8)), height - 6);
      });
    } else {
      // Scrolling spectrogram
      ctx.drawImage(canvas, -2 * dpr, 0, width * dpr, height * dpr, 0, 0, width, height);
      const minFreq = 20;
      const maxFreq = Math.min(20000, nyquist);
      const logMin = Math.log10(minFreq);
      const logMax = Math.log10(maxFreq);

      for (let y = 0; y < height; y++) {
        const ratio = 1 - y / height;
        const freq = Math.pow(10, logMin + ratio * (logMax - logMin));
        const binIdx = Math.min(bins.length - 1, Math.floor((freq / nyquist) * bins.length));
        const v = bins[binIdx] / 255;
        const hue = 275 - v * 155; // Midnight purple -> electric violet -> cyan -> pink/hot
        const light = 8 + v * 58;
        ctx.fillStyle = `hsl(${hue}, 90%, ${light}%)`;
        ctx.fillRect(width - 2, y, 2, 1);
      }
    }

    rafRef.current = requestAnimationFrame(drawLoop);
  };

  useEffect(() => {
    // Re-bind loop when viewMode toggles during active playback
    if (isRunning) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      peakHoldRef.current = new Float32Array(64);
      rafRef.current = requestAnimationFrame(drawLoop);
    }
  }, [viewMode]);

  const ensureContext = async () => {
    const Ctor = getAudioContextCtor();
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new Ctor();
    }
    if (audioCtxRef.current.state === 'suspended') {
      await audioCtxRef.current.resume();
    }
    if (!analyserRef.current) {
      const a = audioCtxRef.current.createAnalyser();
      a.fftSize = 4096;
      a.smoothingTimeConstant = 0.78;
      analyserRef.current = a;
    }
    return { ctx: audioCtxRef.current, analyser: analyserRef.current };
  };

  const handleFile = async (selected: File) => {
    stopAll();
    setFile(selected);
    setError(null);
    setBuffer(null);
    setIsLoading(true);
    try {
      const decoded = await decodeAudioFile(selected);
      setBuffer(decoded);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode audio.');
    } finally {
      setIsLoading(false);
    }
  };

  const startFileAnalysis = async () => {
    if (!buffer) return;
    stopAll();
    const { ctx, analyser } = await ensureContext();
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(analyser);
    analyser.connect(ctx.destination);
    srcNodeRef.current = src;
    peakHoldRef.current = new Float32Array(64);
    src.start(0);
    setIsRunning(true);
    rafRef.current = requestAnimationFrame(drawLoop);
  };

  const startMicAnalysis = async () => {
    stopAll();
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Microphone access is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const { ctx, analyser } = await ensureContext();
      try {
        analyser.disconnect(ctx.destination);
      } catch {
        // not connected to speakers
      }
      const micSource = ctx.createMediaStreamSource(stream);
      micSource.connect(analyser);
      peakHoldRef.current = new Float32Array(64);
      setIsRunning(true);
      rafRef.current = requestAnimationFrame(drawLoop);
    } catch {
      setError('Microphone permission denied or unavailable. Please allow microphone access in your browser settings.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#160F29] p-1">
          <button
            type="button"
            onClick={() => {
              stopAll();
              setSourceMode('file');
              setError(null);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              sourceMode === 'file' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Analyze Audio File
          </button>
          <button
            type="button"
            onClick={() => {
              stopAll();
              setSourceMode('mic');
              setError(null);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              sourceMode === 'mic' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Live Microphone
          </button>
        </div>

        <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#160F29] p-1">
          <button
            type="button"
            onClick={() => setViewMode('bars')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              viewMode === 'bars' ? 'bg-[#06B6D4] text-[#100B1D]' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            FFT Spectrum Bars
          </button>
          <button
            type="button"
            onClick={() => setViewMode('spectrogram')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              viewMode === 'spectrogram' ? 'bg-[#06B6D4] text-[#100B1D]' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Spectrogram
          </button>
        </div>
      </div>

      {sourceMode === 'file' ? (
        <div className="space-y-4">
          <AudioUploadBox
            onFileSelected={handleFile}
            selectedFile={file}
            onClear={() => {
              stopAll();
              setFile(null);
              setBuffer(null);
            }}
            isLoading={isLoading}
            error={error}
            compact
          />
          {buffer && (
            <button
              type="button"
              onClick={() => (isRunning ? stopAll() : void startFileAnalysis())}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold cursor-pointer"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isRunning ? 'Stop Analyzer' : 'Play & Analyze Spectrum'}</span>
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
              Opt-In Live Microphone Spectrum
            </p>
            <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2] mt-0.5">
              Microphone is only requested when you click Start. Audio is never recorded or routed to speakers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => (isRunning ? stopAll() : void startMicAnalysis())}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer shrink-0 ${
              isRunning
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white'
            }`}
          >
            {isRunning ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            <span>{isRunning ? 'Stop Microphone' : 'Enable Microphone'}</span>
          </button>
        </div>
      )}

      {error && sourceMode === 'mic' && (
        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#120C21] p-3">
        <canvas
          ref={canvasRef}
          className="w-full h-64 sm:h-72 rounded-xl block"
          aria-label="Logarithmic 20 Hz to 20 kHz audio spectrum analyzer"
        />
      </div>

      <PrivacyNotice text="FFT spectrum calculation (4096-point logarithmic 20 Hz–20 kHz) runs locally via Web Audio AnalyserNode. Microphone input is never stored or uploaded." />
    </div>
  );
}
