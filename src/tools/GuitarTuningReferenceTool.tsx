import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import { detectPitchAutocorrelation, getAudioContextCtor, playGuitarStringTone } from '../utils/audioEngine';
import { frequencyToNote, midiToFrequency } from '../utils/musicMath';

interface TuningPreset {
  id: string;
  name: string;
  strings: { label: string; midi: number }[];
}

const TUNING_PRESETS: TuningPreset[] = [
  { id: 'standard', name: 'Standard (E A D G B E)', strings: [{ label: 'E2', midi: 40 }, { label: 'A2', midi: 45 }, { label: 'D3', midi: 50 }, { label: 'G3', midi: 55 }, { label: 'B3', midi: 59 }, { label: 'E4', midi: 64 }] },
  { id: 'drop-d', name: 'Drop D (D A D G B E)', strings: [{ label: 'D2', midi: 38 }, { label: 'A2', midi: 45 }, { label: 'D3', midi: 50 }, { label: 'G3', midi: 55 }, { label: 'B3', midi: 59 }, { label: 'E4', midi: 64 }] },
  { id: 'half-step-down', name: 'Half-Step Down (E♭ Standard)', strings: [{ label: 'E♭2', midi: 39 }, { label: 'A♭2', midi: 44 }, { label: 'D♭3', midi: 49 }, { label: 'G♭3', midi: 54 }, { label: 'B♭3', midi: 58 }, { label: 'E♭4', midi: 63 }] },
  { id: 'd-standard', name: 'D Standard (D G C F A D)', strings: [{ label: 'D2', midi: 38 }, { label: 'G2', midi: 43 }, { label: 'C3', midi: 48 }, { label: 'F3', midi: 53 }, { label: 'A3', midi: 57 }, { label: 'D4', midi: 62 }] },
  { id: 'dadgad', name: 'DADGAD', strings: [{ label: 'D2', midi: 38 }, { label: 'A2', midi: 45 }, { label: 'D3', midi: 50 }, { label: 'G3', midi: 55 }, { label: 'A3', midi: 57 }, { label: 'D4', midi: 62 }] },
  { id: 'open-g', name: 'Open G (D G D G B D)', strings: [{ label: 'D2', midi: 38 }, { label: 'G2', midi: 43 }, { label: 'D3', midi: 50 }, { label: 'G3', midi: 55 }, { label: 'B3', midi: 59 }, { label: 'D4', midi: 62 }] },
  { id: 'open-d', name: 'Open D (D A D F♯ A D)', strings: [{ label: 'D2', midi: 38 }, { label: 'A2', midi: 45 }, { label: 'D3', midi: 50 }, { label: 'F♯3', midi: 54 }, { label: 'A3', midi: 57 }, { label: 'D4', midi: 62 }] },
  { id: 'ukulele', name: 'Ukulele Standard (G4 C4 E4 A4)', strings: [{ label: 'G4', midi: 67 }, { label: 'C4', midi: 60 }, { label: 'E4', midi: 64 }, { label: 'A4', midi: 69 }] },
];

export function GuitarTuningReferenceTool() {
  const [presetId, setPresetId] = useState('standard');
  const [a4Ref, setA4Ref] = useState(440);
  const [activeStrIdx, setActiveStrIdx] = useState<number | null>(null);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [detectedHz, setDetectedHz] = useState<number | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const preset = TUNING_PRESETS.find((p) => p.id === presetId) ?? TUNING_PRESETS[0];

  const stopMic = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setMicActive(false);
    setDetectedHz(null);
  };

  useEffect(() => {
    return () => {
      stopMic();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const startMicTuner = async () => {
    setMicError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Microphone access is unavailable in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const Ctor = getAudioContextCtor();
      const ctx = new Ctor();
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 4096;
      analyserRef.current = analyser;
      const src = ctx.createMediaStreamSource(stream);
      src.connect(analyser);
      setMicActive(true);

      const timeBuf = new Float32Array(analyser.fftSize);
      const tick = () => {
        if (!analyserRef.current || !audioCtxRef.current) return;
        analyserRef.current.getFloatTimeDomainData(timeBuf);
        const freq = detectPitchAutocorrelation(timeBuf, audioCtxRef.current.sampleRate);
        setDetectedHz(freq);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setMicError('Microphone permission denied. You can still play all reference tones below.');
    }
  };

  const detectedNote = detectedHz ? frequencyToNote(detectedHz, a4Ref) : null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
        <div className="space-y-1.5">
          <label htmlFor="tuning-preset" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Tuning Preset
          </label>
          <select
            id="tuning-preset"
            value={presetId}
            onChange={(e) => setPresetId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          >
            {TUNING_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="tuner-a4" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Concert Pitch A4 Reference (Hz)
          </label>
          <input
            id="tuner-a4"
            type="number"
            min={415}
            max={466}
            step={1}
            value={a4Ref}
            onChange={(e) => setA4Ref(Math.max(415, Math.min(466, Number(e.target.value) || 440)))}
            className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] text-sm font-mono font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          />
        </div>
      </div>

      {/* Reference strings */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {preset.strings.map((s, idx) => {
          const freq = midiToFrequency(s.midi, a4Ref);
          const isActive = activeStrIdx === idx;
          return (
            <button
              key={`${preset.id}-${s.label}-${idx}`}
              type="button"
              onClick={() => {
                setActiveStrIdx(idx);
                playGuitarStringTone(freq, 2.2);
                window.setTimeout(() => setActiveStrIdx(null), 900);
              }}
              className={`rounded-2xl border p-4 text-center transition-all cursor-pointer ${
                isActive
                  ? 'border-[#EC4899] bg-[#EC4899]/10 dark:bg-[#EC4899]/15 scale-[1.03]'
                  : 'border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] hover:border-[#7C3AED]'
              }`}
            >
              <span className="text-[11px] font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">
                String {preset.strings.length - idx}
              </span>
              <p className="mt-1 text-2xl font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
                {s.label}
              </p>
              <p className="mt-1 text-xs font-mono text-[#7C3AED] dark:text-[#06B6D4]">
                {freq.toFixed(2)} Hz
              </p>
              <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#4C1D95] dark:text-[#D5C9EE]">
                <Volume2 className="w-3.5 h-3.5" />
                <span>Pluck</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Optional live mic tuner */}
      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
              Optional Live Microphone Pitch Tuner
            </h3>
            <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              Activates only on click. Uses autocorrelation to estimate fundamental frequency and cents offset.
            </p>
          </div>
          <button
            type="button"
            onClick={() => (micActive ? stopMic() : void startMicTuner())}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer shrink-0 ${
              micActive ? 'bg-red-600 text-white' : 'bg-[#7C3AED] text-white'
            }`}
          >
            {micActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            <span>{micActive ? 'Stop Tuner' : 'Start Mic Tuner'}</span>
          </button>
        </div>

        {micError && (
          <p role="alert" className="text-xs text-red-600 dark:text-red-400">
            {micError}
          </p>
        )}

        {micActive && (
          <div className="rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] p-5 text-center space-y-2">
            <p className="text-4xl font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
              {detectedNote ? `${detectedNote.noteSharp}${detectedNote.octave}` : 'Play a string…'}
            </p>
            <p className="text-sm font-mono text-[#7C3AED] dark:text-[#06B6D4]">
              {detectedHz ? `${detectedHz.toFixed(1)} Hz` : 'Waiting for clear pitch'}
            </p>
            {detectedNote && (
              <p
                className={`text-sm font-mono font-bold ${
                  Math.abs(detectedNote.centsDeviation) <= 5
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-[#EC4899]'
                }`}
              >
                {detectedNote.centsDeviation >= 0 ? '+' : ''}
                {detectedNote.centsDeviation.toFixed(1)} cents{' '}
                {Math.abs(detectedNote.centsDeviation) <= 5
                  ? '(In Tune)'
                  : detectedNote.centsDeviation < 0
                    ? '(Flat — tune up)'
                    : '(Sharp — tune down)'}
              </p>
            )}
          </div>
        )}
      </div>

      <PrivacyNotice text="Guitar tones are synthesized in real time and optional microphone tuning runs locally without recording or uploading audio." />
    </div>
  );
}
