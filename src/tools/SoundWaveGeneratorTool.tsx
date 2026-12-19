import React, { useEffect, useRef, useState } from 'react';
import { Download, Play, Square } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  downloadBlob,
  getAudioContextCtor,
  getOfflineAudioContextCtor,
} from '../utils/audioEngine';

type WaveShape = OscillatorType;

const WAVE_SHAPES: { id: WaveShape; label: string }[] = [
  { id: 'sine', label: 'Sine' },
  { id: 'square', label: 'Square' },
  { id: 'triangle', label: 'Triangle' },
  { id: 'sawtooth', label: 'Sawtooth' },
];

export function SoundWaveGeneratorTool() {
  const [waveType, setWaveType] = useState<WaveShape>('sine');
  const [frequency, setFrequency] = useState(440);
  const [detuneCents, setDetuneCents] = useState(0);
  const [volume, setVolume] = useState(0.3);
  const [exportSec, setExportSec] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const drawStaticWave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 640;
    const height = canvas.clientHeight || 160;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#120C21' : '#F4EFFF';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = isDark ? 'rgba(168,85,247,0.22)' : 'rgba(76,29,149,0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();

    const grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0, '#7C3AED');
    grad.addColorStop(0.5, '#06B6D4');
    grad.addColorStop(1, '#EC4899');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const cycles = Math.max(1.5, Math.min(8, frequency / 110));
    const amp = (height / 2 - 14) * Math.max(0.15, volume);
    for (let x = 0; x < width; x++) {
      const phase = ((x / width) * cycles) % 1;
      let sample = 0;
      if (waveType === 'sine') sample = Math.sin(phase * Math.PI * 2);
      else if (waveType === 'square') sample = phase < 0.5 ? 1 : -1;
      else if (waveType === 'sawtooth') sample = 2 * phase - 1;
      else sample = phase < 0.5 ? 4 * phase - 1 : 3 - 4 * phase;
      const y = height / 2 - sample * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };

  useEffect(() => {
    drawStaticWave();
  }, [waveType, frequency, volume]);

  useEffect(() => {
    if (oscRef.current && audioCtxRef.current) {
      oscRef.current.type = waveType;
      oscRef.current.frequency.setTargetAtTime(frequency, audioCtxRef.current.currentTime, 0.02);
      oscRef.current.detune.setTargetAtTime(detuneCents, audioCtxRef.current.currentTime, 0.02);
    }
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(volume, audioCtxRef.current.currentTime, 0.02);
    }
  }, [waveType, frequency, detuneCents, volume]);

  const stop = () => {
    try {
      oscRef.current?.stop();
    } catch {
      // ignore
    }
    oscRef.current?.disconnect();
    oscRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    setIsPlaying(false);
  };

  useEffect(() => () => stop(), []);

  const togglePlay = () => {
    if (isPlaying) {
      stop();
      return;
    }
    const Ctor = getAudioContextCtor();
    const ctx = new Ctor();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = waveType;
    osc.frequency.value = frequency;
    osc.detune.value = detuneCents;
    gain.gain.value = volume;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    audioCtxRef.current = ctx;
    oscRef.current = osc;
    gainRef.current = gain;
    setIsPlaying(true);
  };

  const exportWav = async () => {
    const OfflineCtor = getOfflineAudioContextCtor();
    const sr = 44100;
    const len = Math.floor(sr * exportSec);
    const offline = new OfflineCtor(1, len, sr);
    const osc = offline.createOscillator();
    const gain = offline.createGain();
    osc.type = waveType;
    osc.frequency.value = frequency;
    osc.detune.value = detuneCents;
    gain.gain.setValueAtTime(0, 0);
    gain.gain.linearRampToValueAtTime(volume, 0.015);
    gain.gain.setValueAtTime(volume, Math.max(0.02, exportSec - 0.02));
    gain.gain.linearRampToValueAtTime(0, exportSec);
    osc.connect(gain);
    gain.connect(offline.destination);
    osc.start(0);
    osc.stop(exportSec);
    const rendered = await offline.startRendering();
    downloadBlob(audioBufferToWavBlob(rendered, 16), `${waveType}-${frequency}hz-${exportSec}s.wav`);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {WAVE_SHAPES.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setWaveType(w.id)}
            className={`py-3 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              waveType === w.id
                ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                : 'border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED]'
            }`}
          >
            {w.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#120C21] p-3">
        <canvas
          ref={canvasRef}
          className="w-full h-44 rounded-xl block"
          aria-label={`${waveType} waveform oscilloscope preview`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <label htmlFor="swg-freq" className="text-[#24133D] dark:text-[#F5F2FF]">Frequency</label>
            <span className="font-mono text-[#7C3AED] dark:text-[#06B6D4]">{frequency} Hz</span>
          </div>
          <input
            id="swg-freq"
            type="range"
            min={55}
            max={2000}
            step={1}
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full accent-[#7C3AED]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <label htmlFor="swg-detune" className="text-[#24133D] dark:text-[#F5F2FF]">Detune</label>
            <span className="font-mono text-[#7C3AED] dark:text-[#06B6D4]">{detuneCents > 0 ? `+${detuneCents}` : detuneCents} ¢</span>
          </div>
          <input
            id="swg-detune"
            type="range"
            min={-100}
            max={100}
            step={1}
            value={detuneCents}
            onChange={(e) => setDetuneCents(Number(e.target.value))}
            className="w-full accent-[#7C3AED]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <label htmlFor="swg-vol" className="text-[#24133D] dark:text-[#F5F2FF]">Output Gain</label>
            <span className="font-mono text-[#7C3AED] dark:text-[#06B6D4]">{Math.round(volume * 100)}%</span>
          </div>
          <input
            id="swg-vol"
            type="range"
            min={0}
            max={0.8}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full accent-[#7C3AED]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={togglePlay}
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold cursor-pointer ${
            isPlaying
              ? 'bg-red-600 text-white'
              : 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white'
          }`}
        >
          {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4" />}
          <span>{isPlaying ? 'Stop Wave' : 'Play Wave'}</span>
        </button>

        <div className="flex items-center gap-2">
          <select
            value={exportSec}
            onChange={(e) => setExportSec(Number(e.target.value))}
            aria-label="WAV export duration"
            className="px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-white dark:bg-[#1A132D] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          >
            <option value={1}>1 sec WAV</option>
            <option value={3}>3 sec WAV</option>
            <option value={5}>5 sec WAV</option>
            <option value={10}>10 sec WAV</option>
          </select>
          <button
            type="button"
            onClick={() => void exportWav()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#7C3AED] text-[#4C1D95] dark:text-[#F5F2FF] text-xs font-semibold hover:bg-[#7C3AED]/10 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export WAV</span>
          </button>
        </div>
      </div>

      <PrivacyNotice text="Sound waves are synthesized mathematically in real time using the Web Audio OscillatorNode and OfflineAudioContext." />
    </div>
  );
}
