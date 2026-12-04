import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Play, Plus, RotateCcw, Square, Volume2 } from 'lucide-react';
import { getTempoMarking } from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

type ClickSound = 'woodblock' | 'click' | 'sine';

interface TimeSignaturePreset {
  label: string;
  beats: number;
  noteUnit: number;
}

const TIME_SIGNATURES: TimeSignaturePreset[] = [
  { label: '2/4', beats: 2, noteUnit: 4 },
  { label: '3/4', beats: 3, noteUnit: 4 },
  { label: '4/4', beats: 4, noteUnit: 4 },
  { label: '5/4', beats: 5, noteUnit: 4 },
  { label: '6/8', beats: 6, noteUnit: 8 },
  { label: '7/8', beats: 7, noteUnit: 8 },
  { label: '9/8', beats: 9, noteUnit: 8 },
  { label: '12/8', beats: 12, noteUnit: 8 },
];

export function MetronomeTool() {
  const [bpm, setBpm] = useState(120);
  const [beatsPerMeasure, setBeatsPerMeasure] = useState(4);
  const [noteUnit, setNoteUnit] = useState(4);
  const [accentFirstBeat, setAccentFirstBeat] = useState(true);
  const [soundType, setSoundType] = useState<ClickSound>('woodblock');
  const [volume, setVolume] = useState(0.75);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeBeat, setActiveBeat] = useState<number>(-1);

  // Refs to ensure Web Audio lookahead scheduler always sees latest parameters without restart glitch
  const bpmRef = useRef(bpm);
  const beatsRef = useRef(beatsPerMeasure);
  const accentRef = useRef(accentFirstBeat);
  const soundRef = useRef<ClickSound>(soundType);
  const volumeRef = useRef(volume);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const currentBeatRef = useRef<number>(0);
  const schedulerTimerRef = useRef<number | null>(null);
  const uiTimeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    bpmRef.current = bpm;
  }, [bpm]);
  useEffect(() => {
    beatsRef.current = beatsPerMeasure;
  }, [beatsPerMeasure]);
  useEffect(() => {
    accentRef.current = accentFirstBeat;
  }, [accentFirstBeat]);
  useEffect(() => {
    soundRef.current = soundType;
  }, [soundType]);
  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  const scheduleClick = useCallback((beatNumber: number, time: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const isAccent = accentRef.current && beatNumber === 0;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const vol = Math.max(0.001, volumeRef.current);

    const sound = soundRef.current;
    if (sound === 'woodblock') {
      osc.type = 'triangle';
      const freq = isAccent ? 1180 : 820;
      osc.frequency.setValueAtTime(freq, time);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, time + 0.045);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(isAccent ? vol : vol * 0.65, time + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.06);
    } else if (sound === 'click') {
      osc.type = 'square';
      const freq = isAccent ? 1760 : 1175;
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime((isAccent ? vol : vol * 0.6) * 0.5, time + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.025);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.03);
    } else {
      osc.type = 'sine';
      const freq = isAccent ? 987.77 : 659.25;
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(isAccent ? vol : vol * 0.68, time + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.075);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.08);
    }

    const delayMs = Math.max(0, (time - ctx.currentTime) * 1000);
    const tid = window.setTimeout(() => {
      setActiveBeat(beatNumber);
    }, delayMs);
    uiTimeoutsRef.current.push(tid);
  }, []);

  const stopMetronome = useCallback(() => {
    if (schedulerTimerRef.current !== null) {
      window.clearInterval(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
    uiTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
    uiTimeoutsRef.current = [];
    setIsPlaying(false);
    setActiveBeat(-1);
  }, []);

  const startMetronome = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    currentBeatRef.current = 0;
    nextNoteTimeRef.current = ctx.currentTime + 0.05;
    setIsPlaying(true);

    const scheduleAheadTime = 0.12;
    const lookaheadMs = 25;

    schedulerTimerRef.current = window.setInterval(() => {
      const currentCtx = audioCtxRef.current;
      if (!currentCtx) return;

      while (nextNoteTimeRef.current < currentCtx.currentTime + scheduleAheadTime) {
        const beatIdx = currentBeatRef.current % Math.max(1, beatsRef.current);
        scheduleClick(beatIdx, nextNoteTimeRef.current);

        const secondsPerBeat = 60.0 / Math.max(20, Math.min(300, bpmRef.current));
        nextNoteTimeRef.current += secondsPerBeat;
        currentBeatRef.current = (beatIdx + 1) % Math.max(1, beatsRef.current);
      }
    }, lookaheadMs);
  }, [scheduleClick]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stopMetronome();
    } else {
      startMetronome();
    }
  }, [isPlaying, startMetronome, stopMetronome]);

  const handleReset = useCallback(() => {
    stopMetronome();
    setBpm(120);
    setBeatsPerMeasure(4);
    setNoteUnit(4);
    setAccentFirstBeat(true);
    setSoundType('woodblock');
    setVolume(0.75);
  }, [stopMetronome]);

  useEffect(() => {
    return () => {
      stopMetronome();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [stopMetronome]);

  const clampBpm = (val: number) => Math.max(30, Math.min(300, Math.round(val)));
  const tempo = getTempoMarking(bpm);

  const summaryText = `Metronome: ${bpm} BPM (${tempo.term}) | Time Signature: ${beatsPerMeasure}/${noteUnit} | Beat Interval: ${(60000 / bpm).toFixed(1)} ms`;

  return (
    <div className="space-y-8">
      {/* Main Tempo Display & Beat Indicators */}
      <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 sm:p-8 text-center">
        <p className="text-xs font-semibold text-[#737373] dark:text-[#A1A1AA]">
          {tempo.term} · {tempo.description}
        </p>

        <div className="mt-3 flex items-center justify-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => setBpm((b) => clampBpm(b - 5))}
            aria-label="Decrease BPM by 5"
            className="h-11 px-3 rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-xs font-mono font-bold text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] transition-colors"
          >
            -5
          </button>
          <button
            type="button"
            onClick={() => setBpm((b) => clampBpm(b - 1))}
            aria-label="Decrease BPM by 1"
            className="w-11 h-11 rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] flex items-center justify-center transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>

          <div className="min-w-[130px] sm:min-w-[160px]">
            <div className="font-mono tabular-nums text-5xl sm:text-6xl font-extrabold text-[#171717] dark:text-[#F5F5F7]">
              {bpm}
            </div>
            <div className="text-xs font-mono text-[#737373] dark:text-[#A1A1AA] mt-0.5">
              BPM · {(60000 / bpm).toFixed(1)} ms/beat
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBpm((b) => clampBpm(b + 1))}
            aria-label="Increase BPM by 1"
            className="w-11 h-11 rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] flex items-center justify-center transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setBpm((b) => clampBpm(b + 5))}
            aria-label="Increase BPM by 5"
            className="h-11 px-3 rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-xs font-mono font-bold text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] transition-colors"
          >
            +5
          </button>
        </div>

        {/* BPM Slider */}
        <div className="mt-6 max-w-lg mx-auto">
          <label htmlFor="metronome-bpm-range" className="sr-only">
            Tempo in BPM
          </label>
          <input
            id="metronome-bpm-range"
            type="range"
            min={30}
            max={300}
            value={bpm}
            onChange={(e) => setBpm(clampBpm(Number(e.target.value)))}
            className="w-full h-2 cursor-pointer"
          />
          <div className="mt-1.5 flex justify-between text-[11px] font-mono text-[#737373] dark:text-[#8E8E9A]">
            <span>30 BPM</span>
            <span>120 BPM</span>
            <span>200 BPM</span>
            <span>300 BPM</span>
          </div>
        </div>

        {/* Visual Beat Indicator Row */}
        <div
          aria-label="Measure beat indicator"
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
        >
          {Array.from({ length: beatsPerMeasure }).map((_, idx) => {
            const isActive = isPlaying && activeBeat === idx;
            const isDownbeat = idx === 0 && accentFirstBeat;
            return (
              <div
                key={idx}
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl font-mono tabular-nums text-sm font-bold flex items-center justify-center border transition-all duration-75 ${
                  isActive
                    ? isDownbeat
                      ? 'bg-[#7C3AED] border-[#7C3AED] text-white scale-110 shadow-md'
                      : 'bg-[#4F46E5] border-[#4F46E5] text-white scale-105 shadow-sm'
                    : isDownbeat
                      ? 'bg-[#F4F0FE] dark:bg-[#231D35] border-[#7C3AED]/40 text-[#7C3AED] dark:text-[#A78BFA]'
                      : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#737373] dark:text-[#A1A1AA]'
                }`}
              >
                {idx + 1}
              </div>
            );
          })}
        </div>

        {/* Primary Play / Stop CTA */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            className={`inline-flex items-center justify-center gap-2.5 min-w-[170px] px-7 py-3.5 rounded-xl text-base font-bold text-white shadow-sm transition-colors cursor-pointer ${
              isPlaying
                ? 'bg-[#171717] dark:bg-[#2E2E3A] hover:bg-[#2E2E36]'
                : 'bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-95'
            }`}
          >
            {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isPlaying ? 'Stop Metronome' : 'Start Metronome'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>

          <CopyButton text={summaryText} label="Copy Settings" />
        </div>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Time Signature & Beats per Measure */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2">
              Time Signature Preset
            </label>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SIGNATURES.map((ts) => {
                const selected = beatsPerMeasure === ts.beats && noteUnit === ts.noteUnit;
                return (
                  <button
                    key={ts.label}
                    type="button"
                    onClick={() => {
                      setBeatsPerMeasure(ts.beats);
                      setNoteUnit(ts.noteUnit);
                    }}
                    className={`py-2.5 rounded-xl font-mono text-sm font-semibold border transition-colors ${
                      selected
                        ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                        : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED]'
                    }`}
                  >
                    {ts.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="metronome-beats-input"
                className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F7]"
              >
                Beats per Measure (1–16)
              </label>
              <span className="font-mono text-sm font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                {beatsPerMeasure} beats
              </span>
            </div>
            <input
              id="metronome-beats-input"
              type="range"
              min={1}
              max={16}
              value={beatsPerMeasure}
              onChange={(e) => setBeatsPerMeasure(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
          </div>
        </div>

        {/* Click Sound, Accent, Volume */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2">
              Beat Sound
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'woodblock', label: 'Woodblock' },
                  { id: 'click', label: 'Crisp Click' },
                  { id: 'sine', label: 'Soft Tone' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSoundType(opt.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                    soundType === opt.id
                      ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                      : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F7]">
                Accent First Beat
              </p>
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">
                Highlight beat 1 with a distinct downbeat pitch
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={accentFirstBeat}
              onClick={() => setAccentFirstBeat((v) => !v)}
              className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
                accentFirstBeat ? 'bg-[#7C3AED]' : 'bg-[#D4D1C8] dark:bg-[#32323F]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  accentFirstBeat ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="metronome-volume"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] dark:text-[#F5F5F7]"
              >
                <Volume2 className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                <span>Volume</span>
              </label>
              <span className="font-mono text-xs font-semibold text-[#737373] dark:text-[#A1A1AA]">
                {Math.round(volume * 100)}%
              </span>
            </div>
            <input
              id="metronome-volume"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
