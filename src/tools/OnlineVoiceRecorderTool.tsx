import React, { useEffect, useRef, useState } from 'react';
import { Download, Mic, Pause, Play, Square, Trash2 } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  downloadBlob,
  formatBytes,
  formatTimeCompact,
  getAudioContextCtor,
} from '../utils/audioEngine';

interface RecordingTake {
  id: string;
  name: string;
  blob: Blob;
  url: string;
  durationSec: number;
  mimeType: string;
  createdAt: string;
}

export function OnlineVoiceRecorderTool() {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState('');
  const [echoCancellation, setEchoCancellation] = useState(true);
  const [noiseSuppression, setNoiseSuppression] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [takes, setTakes] = useState<RecordingTake[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [exportingId, setExportingId] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const loadDevices = async () => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      const inputs = list.filter((d) => d.kind === 'audioinput');
      setDevices(inputs);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    void loadDevices();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      audioCtxRef.current?.close().catch(() => {});
      takes.forEach((t) => URL.revokeObjectURL(t.url));
    };
  }, []);

  const drawMeter = (analyser: AnalyserNode) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 640;
    const height = canvas.clientHeight || 88;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const data = new Uint8Array(analyser.fftSize);
    analyser.getByteTimeDomainData(data);

    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#120C21' : '#F4EFFF';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const slice = width / data.length;
    for (let i = 0; i < data.length; i++) {
      const v = data[i] / 128.0;
      const y = (v * height) / 2;
      if (i === 0) ctx.moveTo(0, y);
      else ctx.lineTo(i * slice, y);
    }
    ctx.stroke();

    rafRef.current = requestAnimationFrame(() => drawMeter(analyser));
  };

  const stopTracks = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  const startRecording = async () => {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('Your browser does not support audio recording via MediaRecorder.');
      return;
    }

    try {
      const constraints: MediaStreamConstraints = {
        audio: {
          deviceId: selectedDeviceId ? { exact: selectedDeviceId } : undefined,
          echoCancellation,
          noiseSuppression,
        },
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      void loadDevices();

      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'];
      const chosenMime = preferredTypes.find((m) => MediaRecorder.isTypeSupported(m)) || '';
      const recorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
      chunksRef.current = [];
      elapsedRef.current = 0;
      setElapsedSec(0);

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const mime = recorder.mimeType || chosenMime || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: mime });
        const url = URL.createObjectURL(blob);
        const takeNum = takes.length + 1;
        setTakes((prev) => [
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: `Recording Take ${takeNum}`,
            blob,
            url,
            durationSec: elapsedRef.current,
            mimeType: mime,
            createdAt: new Date().toLocaleTimeString(),
          },
          ...prev,
        ]);
        stopTracks();
        setIsRecording(false);
        setIsPaused(false);
      };

      // Live visualizer
      const Ctor = getAudioContextCtor();
      const actx = new Ctor();
      audioCtxRef.current = actx;
      const src = actx.createMediaStreamSource(stream);
      const analyser = actx.createAnalyser();
      analyser.fftSize = 1024;
      src.connect(analyser);
      drawMeter(analyser);

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setIsRecording(true);
      setIsPaused(false);

      timerRef.current = window.setInterval(() => {
        if (recorder.state === 'recording') {
          elapsedRef.current += 0.25;
          setElapsedSec(elapsedRef.current);
        }
      }, 250);
    } catch {
      setError('Microphone permission was denied or the selected device is unavailable.');
    }
  };

  const togglePause = () => {
    const rec = mediaRecorderRef.current;
    if (!rec) return;
    if (rec.state === 'recording') {
      rec.pause();
      setIsPaused(true);
    } else if (rec.state === 'paused') {
      rec.resume();
      setIsPaused(false);
    }
  };

  const stopRecording = () => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
  };

  const exportTakeAsWav = async (take: RecordingTake) => {
    setExportingId(take.id);
    setError(null);
    try {
      const arr = await take.blob.arrayBuffer();
      const Ctor = getAudioContextCtor();
      const ctx = new Ctor();
      const decoded = await ctx.decodeAudioData(arr);
      const wavBlob = audioBufferToWavBlob(decoded, 16);
      downloadBlob(wavBlob, `${take.name.toLowerCase().replace(/\s+/g, '-')}.wav`);
      await ctx.close();
    } catch {
      setError('Could not convert this take to WAV in your browser. Use the native format download instead.');
    } finally {
      setExportingId(null);
    }
  };

  const removeTake = (id: string) => {
    setTakes((prev) => {
      const target = prev.find((t) => t.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((t) => t.id !== id);
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
        <div className="space-y-1.5">
          <label htmlFor="rec-device" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Input Microphone
          </label>
          <select
            id="rec-device"
            value={selectedDeviceId}
            onChange={(e) => setSelectedDeviceId(e.target.value)}
            disabled={isRecording}
            className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          >
            <option value="">Default System Microphone</option>
            {devices.map((d, i) => (
              <option key={d.deviceId || i} value={d.deviceId}>
                {d.label || `Microphone ${i + 1}`}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col justify-center gap-2 text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={echoCancellation}
              disabled={isRecording}
              onChange={(e) => setEchoCancellation(e.target.checked)}
              className="accent-[#7C3AED]"
            />
            <span>Echo Cancellation</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={noiseSuppression}
              disabled={isRecording}
              onChange={(e) => setNoiseSuppression(e.target.checked)}
              className="accent-[#7C3AED]"
            />
            <span>Noise Suppression</span>
          </label>
        </div>
      </div>

      {/* Live Recorder Console */}
      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-6 space-y-5 text-center">
        <div className="text-4xl sm:text-5xl font-mono font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
          {formatTimeCompact(elapsedSec)}
        </div>
        <canvas
          ref={canvasRef}
          className="w-full h-24 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#120C21]"
          aria-label="Live recording input waveform"
        />

        <div className="flex flex-wrap items-center justify-center gap-3">
          {!isRecording ? (
            <button
              type="button"
              onClick={() => void startRecording()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-sm font-bold shadow-sm hover:opacity-95 cursor-pointer"
            >
              <Mic className="w-4 h-4" />
              <span>Start Recording</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={togglePause}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#7C3AED] bg-white dark:bg-[#1F1736] text-[#4C1D95] dark:text-[#F5F2FF] text-sm font-semibold cursor-pointer"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>
              <button
                type="button"
                onClick={stopRecording}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold cursor-pointer"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>Stop & Save Take</span>
              </button>
            </>
          )}
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>

      {/* Recorded Takes */}
      {takes.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Session Recordings ({takes.length})
          </h3>
          {takes.map((take) => {
            const nativeExt = take.mimeType.includes('ogg')
              ? 'ogg'
              : take.mimeType.includes('mp4')
                ? 'm4a'
                : 'webm';
            return (
              <div
                key={take.id}
                className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">{take.name}</p>
                    <p className="text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2]">
                      {formatTimeCompact(take.durationSec)} · {formatBytes(take.blob.size)} · {nativeExt.toUpperCase()} · {take.createdAt}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        downloadBlob(take.blob, `${take.name.toLowerCase().replace(/\s+/g, '-')}.${nativeExt}`)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8CCF5] dark:border-[#392B5E] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>.{nativeExt.toUpperCase()}</span>
                    </button>
                    <button
                      type="button"
                      disabled={exportingId === take.id}
                      onClick={() => void exportTakeAsWav(take)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{exportingId === take.id ? 'Encoding...' : 'Export WAV'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeTake(take.id)}
                      aria-label={`Delete ${take.name}`}
                      className="p-1.5 rounded-lg text-[#5B4B75] hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <audio controls src={take.url} className="w-full h-10" />
              </div>
            );
          })}
        </div>
      )}

      <PrivacyNotice text="Recordings stay exclusively in your browser session memory. Nothing is transmitted to RajMusicBox or any third-party server, and refreshing the page clears unsaved takes." />
    </div>
  );
}
