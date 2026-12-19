import React, { useEffect, useRef, useState } from 'react';
import { Download, Play, Square } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  downloadBlob,
  getAudioContextCtor,
  getOfflineAudioContextCtor,
} from '../utils/audioEngine';
import { frequencyToNote } from '../utils/musicMath';

const TONE_PRESETS = [
  { label: '100 Hz (Sub Bass)', freq: 100 },
  { label: '261.6 Hz (C4)', freq: 261.63 },
  { label: '432 Hz (Alt A4)', freq: 432 },
  { label: '440 Hz (Concert A4)', freq: 440 },
  { label: '1000 Hz (Cal Tone)', freq: 1000 },
  { label: '4000 Hz (Presence)', freq: 4000 },
];

export function ToneGeneratorTool() {
  const [freqL, setFreqL] = useState(440);
  const [dualMode, setDualMode] = useState(false);
  const [freqR, setFreqR] = useState(444);
  const [pan, setPan] = useState(0);
  const [volume, setVolume] = useState(0.25);
  const [isPlaying, setIsPlaying] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const oscLRef = useRef<OscillatorNode | null>(null);
  const oscRRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const pannerRef = useRef<StereoPannerNode | null>(null);

  const stop = () => {
    try { oscLRef.current?.stop(); } catch { /* ignore */ }
    try { oscRRef.current?.stop(); } catch { /* ignore */ }
    oscLRef.current = null;
    oscRRef.current = null;
    ctxRef.current?.close().catch(() => {});
    ctxRef.current = null;
    setIsPlaying(false);
  };

  useEffect(() => () => stop(), []);

  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    oscLRef.current?.frequency.setTargetAtTime(freqL, ctx.currentTime, 0.02);
    oscRRef.current?.frequency.setTargetAtTime(freqR, ctx.currentTime, 0.02);
    gainRef.current?.gain.setTargetAtTime(volume, ctx.currentTime, 0.02);
    pannerRef.current?.pan.setTargetAtTime(pan, ctx.currentTime, 0.02);
  }, [freqL, freqR, volume, pan]);

  const toggle = () => {
    if (isPlaying) {
      stop();
      return;
    }
    const Ctor = getAudioContextCtor();
    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = volume;
    master.connect(ctx.destination);

    if (dualMode) {
      const merger = ctx.createChannelMerger(2);
      const oL = ctx.createOscillator();
      const oR = ctx.createOscillator();
      oL.type = 'sine';
      oR.type = 'sine';
      oL.frequency.value = freqL;
      oR.frequency.value = freqR;
      oL.connect(merger, 0, 0);
      oR.connect(merger, 0, 1);
      merger.connect(master);
      oL.start();
      oR.start();
      oscLRef.current = oL;
      oscRRef.current = oR;
      pannerRef.current = null;
    } else {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freqL;
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      o.connect(p);
      p.connect(master);
      o.start();
      oscLRef.current = o;
      pannerRef.current = p;
    }
    ctxRef.current = ctx;
    gainRef.current = master;
    setIsPlaying(true);
  };

  const exportWav = async () => {
    const OfflineCtor = getOfflineAudioContextCtor();
    const sr = 44100;
    const dur = 5;
    const offline = new OfflineCtor(2, sr * dur, sr);
    const master = offline.createGain();
    master.gain.setValueAtTime(0, 0);
    master.gain.linearRampToValueAtTime(volume, 0.02);
    master.gain.setValueAtTime(volume, dur - 0.02);
    master.gain.linearRampToValueAtTime(0, dur);
    master.connect(offline.destination);

    if (dualMode) {
      const merger = offline.createChannelMerger(2);
      const oL = offline.createOscillator();
      const oR = offline.createOscillator();
      oL.frequency.value = freqL;
      oR.frequency.value = freqR;
      oL.connect(merger, 0, 0);
      oR.connect(merger, 0, 1);
      merger.connect(master);
      oL.start(0);
      oR.start(0);
    } else {
      const o = offline.createOscillator();
      o.frequency.value = freqL;
      const p = offline.createStereoPanner();
      p.pan.value = pan;
      o.connect(p);
      p.connect(master);
      o.start(0);
    }
    const buf = await offline.startRendering();
    downloadBlob(
      audioBufferToWavBlob(buf, 16),
      dualMode ? `dual-tone-${freqL}hz-${freqR}hz.wav` : `tone-${freqL}hz.wav`
    );
  };

  const note = frequencyToNote(freqL);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-6 text-center space-y-2">
        <p className="text-5xl sm:text-6xl font-mono font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
          {freqL} <span className="text-2xl text-[#7C3AED] dark:text-[#06B6D4]">Hz</span>
        </p>
        <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
          Nearest 12-TET pitch: <strong className="text-[#24133D] dark:text-[#F5F2FF]">{note.noteSharp}{note.octave}</strong> ({note.centsDeviation >= 0 ? '+' : ''}{note.centsDeviation.toFixed(1)} cents)
        </p>
        {dualMode && (
          <p className="text-xs font-mono text-[#EC4899]">
            Stereo Split: L = {freqL} Hz · R = {freqR} Hz · Beat diff = {Math.abs(freqR - freqL).toFixed(1)} Hz
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {TONE_PRESETS.map((p) => (
          <button
            key={p.freq}
            type="button"
            onClick={() => setFreqL(p.freq)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              Math.abs(freqL - p.freq) < 0.5
                ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                : 'border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] text-[#24133D] dark:text-[#F5F2FF]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 space-y-5">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <label htmlFor="tone-freq-l" className="text-[#24133D] dark:text-[#F5F2FF]">
              {dualMode ? 'Left Channel Frequency' : 'Frequency (20–20,000 Hz)'}
            </label>
            <input
              type="number"
              min={20}
              max={20000}
              step={1}
              value={freqL}
              onChange={(e) => setFreqL(Math.max(20, Math.min(20000, Number(e.target.value) || 440)))}
              className="w-24 px-2 py-1 rounded-md border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-right text-[#24133D] dark:text-[#F5F2FF]"
            />
          </div>
          <input
            id="tone-freq-l"
            type="range"
            min={20}
            max={4000}
            step={1}
            value={Math.min(4000, freqL)}
            onChange={(e) => setFreqL(Number(e.target.value))}
            className="w-full accent-[#7C3AED]"
          />
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] cursor-pointer">
          <input
            type="checkbox"
            checked={dualMode}
            onChange={(e) => {
              if (isPlaying) stop();
              setDualMode(e.target.checked);
            }}
            className="accent-[#7C3AED]"
          />
          <span>Enable Dual Stereo Tone (Independent L / R frequencies)</span>
        </label>

        {dualMode ? (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <label htmlFor="tone-freq-r" className="text-[#24133D] dark:text-[#F5F2FF]">Right Channel Frequency</label>
              <span className="font-mono text-[#EC4899]">{freqR} Hz</span>
            </div>
            <input
              id="tone-freq-r"
              type="range"
              min={20}
              max={4000}
              step={1}
              value={Math.min(4000, freqR)}
              onChange={(e) => setFreqR(Number(e.target.value))}
              className="w-full accent-[#EC4899]"
            />
          </div>
        ) : (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <label htmlFor="tone-pan" className="text-[#24133D] dark:text-[#F5F2FF]">Stereo Pan</label>
              <span className="font-mono text-[#06B6D4]">
                {pan === 0 ? 'Center' : pan < 0 ? `${Math.round(Math.abs(pan) * 100)}% L` : `${Math.round(pan * 100)}% R`}
              </span>
            </div>
            <input
              id="tone-pan"
              type="range"
              min={-1}
              max={1}
              step={0.05}
              value={pan}
              onChange={(e) => setPan(Number(e.target.value))}
              className="w-full accent-[#06B6D4]"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <label htmlFor="tone-vol" className="text-[#24133D] dark:text-[#F5F2FF]">Output Volume (keep moderate for headphones)</label>
            <span className="font-mono text-[#7C3AED]">{Math.round(volume * 100)}%</span>
          </div>
          <input
            id="tone-vol"
            type="range"
            min={0}
            max={0.7}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full accent-[#7C3AED]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold cursor-pointer ${
            isPlaying ? 'bg-red-600 text-white' : 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white'
          }`}
        >
          {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4" />}
          <span>{isPlaying ? 'Stop Tone' : 'Play Tone'}</span>
        </button>
        <button
          type="button"
          onClick={() => void exportWav()}
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-[#7C3AED] text-[#4C1D95] dark:text-[#F5F2FF] text-sm font-semibold hover:bg-[#7C3AED]/10 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export 5s WAV</span>
        </button>
      </div>

      <PrivacyNotice text="Pure sine test tones are generated locally. High frequencies and high speaker volume can be uncomfortable—start with low output gain." />
    </div>
  );
}
