import React, { useEffect, useRef, useState } from 'react';
import { Download, Play, Square } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  createNoiseBuffer,
  downloadBlob,
  getAudioContextCtor,
  NoiseColor,
} from '../utils/audioEngine';

const NOISE_OPTIONS: { id: NoiseColor; title: string; desc: string }[] = [
  { id: 'white', title: 'White Noise', desc: 'Equal energy per frequency (bright hiss, crisp masking).' },
  { id: 'pink', title: 'Pink Noise', desc: 'Equal energy per octave (balanced waterfall, acoustic testing).' },
  { id: 'brown', title: 'Brown Noise', desc: 'Deep low-end rumble (-6 dB/oct, warm focus ambience).' },
];

export function WhiteNoiseGeneratorTool() {
  const [noiseType, setNoiseType] = useState<NoiseColor>('pink');
  const [cutoffHz, setCutoffHz] = useState(8000);
  const [volume, setVolume] = useState(0.35);
  const [timerMin, setTimerMin] = useState<number>(0);
  const [remainingSec, setRemainingSec] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const srcRef = useRef<AudioBufferSourceNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    try { srcRef.current?.stop(); } catch { /* ignore */ }
    srcRef.current = null;
    ctxRef.current?.close().catch(() => {});
    ctxRef.current = null;
    setIsPlaying(false);
    setRemainingSec(null);
  };

  useEffect(() => () => stop(), []);

  useEffect(() => {
    if (ctxRef.current && filterRef.current && gainRef.current) {
      filterRef.current.frequency.setTargetAtTime(cutoffHz, ctxRef.current.currentTime, 0.04);
      gainRef.current.gain.setTargetAtTime(volume, ctxRef.current.currentTime, 0.04);
    }
  }, [cutoffHz, volume]);

  const start = (typeOverride?: NoiseColor) => {
    stop();
    const activeType = typeOverride ?? noiseType;
    const Ctor = getAudioContextCtor();
    const ctx = new Ctor();
    const buf = createNoiseBuffer(ctx.sampleRate, 6, activeType, 2);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoffHz;

    const gain = ctx.createGain();
    gain.gain.value = volume;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    ctxRef.current = ctx;
    srcRef.current = src;
    filterRef.current = filter;
    gainRef.current = gain;
    setIsPlaying(true);

    if (timerMin > 0) {
      let left = timerMin * 60;
      setRemainingSec(left);
      timerRef.current = window.setInterval(() => {
        left -= 1;
        if (left <= 0) stop();
        else setRemainingSec(left);
      }, 1000);
    }
  };

  const handleSelectNoise = (type: NoiseColor) => {
    setNoiseType(type);
    if (isPlaying) start(type);
  };

  const exportLoopWav = () => {
    const buf = createNoiseBuffer(44100, 10, noiseType, 2);
    downloadBlob(audioBufferToWavBlob(buf, 16), `${noiseType}-noise-10s-loop.wav`);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {NOISE_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleSelectNoise(opt.id)}
            className={`text-left rounded-2xl border p-5 cursor-pointer transition-all ${
              noiseType === opt.id
                ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#A855F7]/15'
                : 'border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] hover:border-[#7C3AED]'
            }`}
          >
            <p className="text-base font-bold text-[#24133D] dark:text-[#F5F2FF]">{opt.title}</p>
            <p className="mt-1 text-xs text-[#5B4B75] dark:text-[#B9ADD2]">{opt.desc}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <label htmlFor="noise-cutoff" className="text-[#24133D] dark:text-[#F5F2FF]">Warmth (Low-Pass)</label>
            <span className="font-mono text-[#06B6D4]">{cutoffHz} Hz</span>
          </div>
          <input
            id="noise-cutoff"
            type="range"
            min={300}
            max={18000}
            step={100}
            value={cutoffHz}
            onChange={(e) => setCutoffHz(Number(e.target.value))}
            className="w-full accent-[#06B6D4]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <label htmlFor="noise-vol" className="text-[#24133D] dark:text-[#F5F2FF]">Volume</label>
            <span className="font-mono text-[#7C3AED]">{Math.round(volume * 100)}%</span>
          </div>
          <input
            id="noise-vol"
            type="range"
            min={0}
            max={0.85}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full accent-[#7C3AED]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="noise-timer" className="text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] block">
            Sleep Timer
          </label>
          <select
            id="noise-timer"
            value={timerMin}
            onChange={(e) => setTimerMin(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          >
            <option value={0}>Continuous (Off)</option>
            <option value={15}>15 Minutes</option>
            <option value={30}>30 Minutes</option>
            <option value={60}>60 Minutes</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => (isPlaying ? stop() : start())}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold cursor-pointer ${
              isPlaying ? 'bg-red-600 text-white' : 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white'
            }`}
          >
            {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Stop Noise' : `Play ${noiseType.charAt(0).toUpperCase() + noiseType.slice(1)} Noise`}</span>
          </button>
          {remainingSec !== null && (
            <span className="text-xs font-mono font-bold text-[#7C3AED] dark:text-[#06B6D4]">
              Auto-stop in {Math.floor(remainingSec / 60)}:{String(remainingSec % 60).padStart(2, '0')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={exportLoopWav}
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[#7C3AED] text-[#4C1D95] dark:text-[#F5F2FF] text-sm font-semibold hover:bg-[#7C3AED]/10 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export 10s WAV Loop</span>
        </button>
      </div>

      <PrivacyNotice text="White, pink, and brown noise buffers are generated mathematically inside your browser—zero streaming bandwidth used." />
    </div>
  );
}
