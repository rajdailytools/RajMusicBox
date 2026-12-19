import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Pause, Play } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { PrivacyNotice } from '../components/PrivacyNotice';
import { decodeAudioFile, getAudioContextCtor } from '../utils/audioEngine';
import { frequencyToNote } from '../utils/musicMath';

export function MusicFrequencyAnalyzerTool() {
  const [sourceMode, setSourceMode] = useState<'file' | 'mic'>('file');
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [a4Ref, setA4Ref] = useState(440);
  const [isRunning, setIsRunning] = useState(false);
  const [dominantHz, setDominantHz] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const srcNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const frameCountRef = useRef(0);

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
      a.fftSize = 8192;
      a.smoothingTimeConstant = 0.72;
      analyserRef.current = a;
    }
    return { ctx: audioCtxRef.current, analyser: analyserRef.current };
  };

  const renderLoop = () => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    const ctxAudio = audioCtxRef.current;
    if (!canvas || !analyser || !ctxAudio) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 720;
    const height = canvas.clientHeight || 220;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const freqData = new Float32Array(analyser.frequencyBinCount);
    analyser.getFloatFrequencyData(freqData);
    const binHz = ctxAudio.sampleRate / analyser.fftSize;

    // Find dominant musical peak (40 Hz .. 4200 Hz)
    const minBin = Math.max(1, Math.floor(40 / binHz));
    const maxBin = Math.min(freqData.length - 2, Math.ceil(4200 / binHz));
    let peakBin = -1;
    let peakDb = -85;
    for (let i = minBin; i <= maxBin; i++) {
      if (freqData[i] > peakDb) {
        peakDb = freqData[i];
        peakBin = i;
      }
    }

    frameCountRef.current++;
    if (frameCountRef.current % 3 === 0) {
      if (peakBin > 0 && peakDb > -72) {
        // Parabolic interpolation for sub-bin frequency precision
        const y1 = freqData[peakBin - 1];
        const y2 = freqData[peakBin];
        const y3 = freqData[peakBin + 1];
        const denom = y1 - 2 * y2 + y3;
        const delta = Math.abs(denom) > 1e-6 ? 0.5 * (y1 - y3) / denom : 0;
        const refinedHz = (peakBin + Math.max(-0.5, Math.min(0.5, delta))) * binHz;
        setDominantHz(refinedHz);
      } else {
        setDominantHz(null);
      }
    }

    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#120C21' : '#F4EFFF';
    ctx.fillRect(0, 0, width, height);

    const logMin = Math.log10(40);
    const logMax = Math.log10(6000);
    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 2;
    ctx.beginPath();

    for (let x = 0; x < width; x++) {
      const f = Math.pow(10, logMin + (x / width) * (logMax - logMin));
      const b = Math.max(0, Math.min(freqData.length - 1, Math.round(f / binHz)));
      const db = Math.max(-100, Math.min(0, freqData[b]));
      const norm = (db + 100) / 100;
      const y = height - 22 - norm * (height - 32);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (peakBin > 0 && peakDb > -72) {
      const peakF = peakBin * binHz;
      if (peakF >= 40 && peakF <= 6000) {
        const px = ((Math.log10(peakF) - logMin) / (logMax - logMin)) * width;
        ctx.strokeStyle = '#EC4899';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(px, 8);
        ctx.lineTo(px, height - 22);
        ctx.stroke();
      }
    }

    ctx.fillStyle = isDark ? '#B9ADD2' : '#5B4B75';
    ctx.font = '10px ui-monospace, monospace';
    [50, 100, 220, 440, 880, 2000, 4000].forEach((hz) => {
      const x = ((Math.log10(hz) - logMin) / (logMax - logMin)) * width;
      ctx.fillText(hz >= 1000 ? `${hz / 1000}k` : `${hz}Hz`, Math.max(2, Math.min(width - 34, x - 12)), height - 6);
    });

    rafRef.current = requestAnimationFrame(renderLoop);
  };

  const handleFile = async (selected: File) => {
    stopAll();
    setFile(selected);
    setError(null);
    setBuffer(null);
    setDominantHz(null);
    setIsLoading(true);
    try {
      const decoded = await decodeAudioFile(selected);
      setBuffer(decoded);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode audio file.');
    } finally {
      setIsLoading(false);
    }
  };

  const startFile = async () => {
    if (!buffer) return;
    stopAll();
    const { ctx, analyser } = await ensureContext();
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(analyser);
    analyser.connect(ctx.destination);
    srcNodeRef.current = src;
    src.start(0);
    setIsRunning(true);
    rafRef.current = requestAnimationFrame(renderLoop);
  };

  const startMic = async () => {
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
        // not connected
      }
      const micSource = ctx.createMediaStreamSource(stream);
      micSource.connect(analyser);
      setIsRunning(true);
      rafRef.current = requestAnimationFrame(renderLoop);
    } catch {
      setError('Microphone access denied. Grant permission in your browser to analyze live sound.');
    }
  };

  const noteInfo = dominantHz ? frequencyToNote(dominantHz, a4Ref) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#160F29] p-1">
          <button
            type="button"
            onClick={() => {
              stopAll();
              setSourceMode('file');
              setDominantHz(null);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              sourceMode === 'file' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Audio File
          </button>
          <button
            type="button"
            onClick={() => {
              stopAll();
              setSourceMode('mic');
              setDominantHz(null);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              sourceMode === 'mic' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Live Microphone
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">
          <span>A4 Reference:</span>
          <input
            type="number"
            min={415}
            max={466}
            step={1}
            value={a4Ref}
            onChange={(e) => setA4Ref(Math.max(415, Math.min(466, Number(e.target.value) || 440)))}
            className="w-20 px-2.5 py-1.5 rounded-lg border border-[#D8CCF5] dark:border-[#392B5E] bg-white dark:bg-[#1A132D] font-mono text-[#24133D] dark:text-[#F5F2FF]"
          />
          <span>Hz</span>
        </label>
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
              setDominantHz(null);
            }}
            isLoading={isLoading}
            error={error}
            compact
          />
          {buffer && (
            <button
              type="button"
              onClick={() => (isRunning ? stopAll() : void startFile())}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold cursor-pointer"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isRunning ? 'Stop Analysis' : 'Play & Measure Frequency'}</span>
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
              Live Pitch & Frequency Measurement
            </p>
            <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2] mt-0.5">
              Click Enable Microphone to detect dominant frequency (8192-point FFT) and nearest musical pitch.
            </p>
          </div>
          <button
            type="button"
            onClick={() => (isRunning ? stopAll() : void startMic())}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer shrink-0 ${
              isRunning ? 'bg-red-600 text-white' : 'bg-[#7C3AED] text-white'
            }`}
          >
            {isRunning ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            <span>{isRunning ? 'Stop Mic' : 'Enable Microphone'}</span>
          </button>
        </div>
      )}

      {error && sourceMode === 'mic' && (
        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5B4B75] dark:text-[#B9ADD2]">
            Dominant Peak
          </p>
          <p className="mt-1 text-3xl font-mono font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
            {dominantHz ? `${dominantHz.toFixed(1)} Hz` : '—'}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5B4B75] dark:text-[#B9ADD2]">
            Nearest Note
          </p>
          <p className="mt-1 text-3xl font-extrabold text-[#7C3AED] dark:text-[#A855F7]">
            {noteInfo ? `${noteInfo.noteSharp}${noteInfo.octave}` : '—'}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5B4B75] dark:text-[#B9ADD2]">
            Cents Offset
          </p>
          <p
            className={`mt-1 text-3xl font-mono font-extrabold ${
              noteInfo && Math.abs(noteInfo.centsDeviation) <= 8
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-[#EC4899]'
            }`}
          >
            {noteInfo
              ? `${noteInfo.centsDeviation >= 0 ? '+' : ''}${noteInfo.centsDeviation.toFixed(1)} ¢`
              : '—'}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#120C21] p-3">
        <canvas
          ref={canvasRef}
          className="w-full h-56 sm:h-64 rounded-xl block"
          aria-label="8192-point FFT frequency response curve"
        />
      </div>

      <PrivacyNotice text="Frequency detection uses an 8192-point Web Audio FFT with parabolic peak interpolation directly in your browser." />
    </div>
  );
}
