import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Mic, MicOff } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import { getAudioContextCtor } from '../utils/audioEngine';

export function MicrophoneTestTool() {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState('');
  const [isTesting, setIsTesting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rmsDb, setRmsDb] = useState(-90);
  const [peakDb, setPeakDb] = useState(-90);
  const [clipping, setClipping] = useState(false);
  const [sampleRate, setSampleRate] = useState<number | null>(null);
  const [channels, setChannels] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopTest = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    setIsTesting(false);
    setClipping(false);
  };

  useEffect(() => {
    navigator.mediaDevices
      ?.enumerateDevices?.()
      .then((list) => setDevices(list.filter((d) => d.kind === 'audioinput')))
      .catch(() => {});
    return () => stopTest();
  }, []);

  const startTest = async () => {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Your browser does not support microphone testing.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: selectedDeviceId ? { deviceId: { exact: selectedDeviceId } } : true,
      });
      streamRef.current = stream;

      const list = await navigator.mediaDevices.enumerateDevices();
      setDevices(list.filter((d) => d.kind === 'audioinput'));

      const Ctor = getAudioContextCtor();
      const ctx = new Ctor();
      audioCtxRef.current = ctx;
      setSampleRate(ctx.sampleRate);

      const trackSettings = stream.getAudioTracks()[0]?.getSettings?.();
      setChannels(trackSettings?.channelCount ?? 1);

      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      src.connect(analyser);

      setIsTesting(true);

      const timeData = new Float32Array(analyser.fftSize);
      const tick = () => {
        if (!canvasRef.current) return;
        analyser.getFloatTimeDomainData(timeData);

        let peak = 0;
        let sumSq = 0;
        for (let i = 0; i < timeData.length; i++) {
          const a = Math.abs(timeData[i]);
          if (a > peak) peak = a;
          sumSq += timeData[i] * timeData[i];
        }
        const rms = Math.sqrt(sumSq / timeData.length);
        const toDb = (lin: number) => (lin > 1e-5 ? 20 * Math.log10(lin) : -90);
        setRmsDb(toDb(rms));
        setPeakDb(toDb(peak));
        if (peak >= 0.98) setClipping(true);

        const canvas = canvasRef.current;
        const g = canvas.getContext('2d');
        if (g) {
          const dpr = window.devicePixelRatio || 1;
          const width = canvas.clientWidth || 640;
          const height = canvas.clientHeight || 150;
          if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            g.setTransform(dpr, 0, 0, dpr, 0, 0);
          }
          const isDark = document.documentElement.classList.contains('dark');
          g.fillStyle = isDark ? '#120C21' : '#F4EFFF';
          g.fillRect(0, 0, width, height);

          g.strokeStyle = peak >= 0.98 ? '#EF4444' : '#06B6D4';
          g.lineWidth = 2;
          g.beginPath();
          const step = width / timeData.length;
          for (let i = 0; i < timeData.length; i++) {
            const y = height / 2 - timeData[i] * (height / 2 - 10);
            if (i === 0) g.moveTo(0, y);
            else g.lineTo(i * step, y);
          }
          g.stroke();
        }

        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setError('Microphone permission denied or no audio input device detected.');
    }
  };

  const meterPct = Math.max(0, Math.min(100, ((rmsDb + 60) / 60) * 100));
  const peakPct = Math.max(0, Math.min(100, ((peakDb + 60) / 60) * 100));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 flex-1">
          <label htmlFor="mictest-device" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Select Microphone Device
          </label>
          <select
            id="mictest-device"
            value={selectedDeviceId}
            onChange={(e) => setSelectedDeviceId(e.target.value)}
            disabled={isTesting}
            className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          >
            <option value="">Default Input Device</option>
            {devices.map((d, i) => (
              <option key={d.deviceId || i} value={d.deviceId}>
                {d.label || `Microphone ${i + 1}`}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => (isTesting ? stopTest() : void startTest())}
          className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold cursor-pointer shrink-0 ${
            isTesting
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white'
          }`}
        >
          {isTesting ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          <span>{isTesting ? 'Stop Mic Test' : 'Start Mic Test'}</span>
        </button>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#24133D] dark:text-[#F5F2FF]">Input Level Meter (RMS / Peak)</span>
            <span className="font-mono text-[#7C3AED] dark:text-[#06B6D4]">
              RMS {rmsDb.toFixed(1)} dBFS · Peak {peakDb.toFixed(1)} dBFS
            </span>
          </div>
          <div className="relative h-5 rounded-full bg-[#E6DEFA] dark:bg-[#261C40] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-[#06B6D4] to-[#EC4899] transition-[width] duration-75"
              style={{ width: `${meterPct}%` }}
            />
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#24133D] dark:bg-white"
              style={{ left: `${peakPct}%` }}
            />
          </div>
        </div>

        {clipping && (
          <div className="rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 flex items-center justify-between gap-2 text-xs text-red-800 dark:text-red-200">
            <span className="inline-flex items-center gap-2 font-semibold">
              <AlertTriangle className="w-4 h-4" />
              Signal clipping detected! Lower your microphone gain.
            </span>
            <button
              type="button"
              onClick={() => setClipping(false)}
              className="underline font-semibold cursor-pointer"
            >
              Reset
            </button>
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="w-full h-36 sm:h-44 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#120C21]"
          aria-label="Live microphone oscilloscope"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-3.5">
            <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Sample Rate</p>
            <p className="mt-1 font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
              {sampleRate ? `${sampleRate.toLocaleString()} Hz` : '—'}
            </p>
          </div>
          <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-3.5">
            <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Channel Count</p>
            <p className="mt-1 font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
              {channels ? `${channels} (${channels === 1 ? 'Mono' : 'Stereo'})` : '—'}
            </p>
          </div>
          <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-3.5">
            <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Recording Status</p>
            <p className="mt-1 font-semibold text-emerald-600 dark:text-emerald-400">
              Never Recorded
            </p>
          </div>
        </div>
      </div>

      <PrivacyNotice text="Microphone Test monitors live input levels only. It never records, saves, or transmits your audio stream." />
    </div>
  );
}
