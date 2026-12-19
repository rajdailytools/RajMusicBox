import React, { useState } from 'react';
import { RotateCcw, Volume2 } from 'lucide-react';
import {
  calculateMusicKey,
  midiToFrequency,
  PITCH_OPTIONS,
  playTonePreview,
  ScaleMode,
} from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

const MODE_OPTIONS: { id: ScaleMode; label: string }[] = [
  { id: 'major', label: 'Major' },
  { id: 'minor', label: 'Natural Minor' },
  { id: 'harmonic-minor', label: 'Harmonic Minor' },
  { id: 'melodic-minor', label: 'Melodic Minor' },
];

const EXTRA_SCALES: { id: string; label: string; intervals: number[]; formula: string }[] = [
  { id: 'major-pentatonic', label: 'Major Pentatonic', intervals: [0, 2, 4, 7, 9], formula: '1 – 2 – 3 – 5 – 6' },
  { id: 'minor-pentatonic', label: 'Minor Pentatonic', intervals: [0, 3, 5, 7, 10], formula: '1 – ♭3 – 4 – 5 – ♭7' },
  { id: 'blues', label: 'Blues Scale', intervals: [0, 3, 5, 6, 7, 10], formula: '1 – ♭3 – 4 – ♭5 – 5 – ♭7' },
  { id: 'dorian', label: 'Dorian Mode', intervals: [0, 2, 3, 5, 7, 9, 10], formula: '1 – 2 – ♭3 – 4 – 5 – 6 – ♭7' },
  { id: 'phrygian', label: 'Phrygian Mode', intervals: [0, 1, 3, 5, 7, 8, 10], formula: '1 – ♭2 – ♭3 – 4 – 5 – ♭6 – ♭7' },
  { id: 'lydian', label: 'Lydian Mode', intervals: [0, 2, 4, 6, 7, 9, 11], formula: '1 – 2 – 3 – ♯4 – 5 – 6 – 7' },
  { id: 'mixolydian', label: 'Mixolydian Mode', intervals: [0, 2, 4, 5, 7, 9, 10], formula: '1 – 2 – 3 – 4 – 5 – 6 – ♭7' },
  { id: 'locrian', label: 'Locrian Mode', intervals: [0, 1, 3, 5, 6, 8, 10], formula: '1 – ♭2 – ♭3 – 4 – ♭5 – ♭6 – ♭7' },
];
const NOTE_NAMES_SHARP = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const NOTE_NAMES_FLAT = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];

export function MusicKeyTool() {
  const [rootId, setRootId] = useState<string>('C');
  const [mode, setMode] = useState<ScaleMode>('major');
  const [extraScaleId, setExtraScaleId] = useState<string>('minor-pentatonic');

  const result = calculateMusicKey(rootId, mode);
  const modeLabel = MODE_OPTIONS.find((m) => m.id === mode)?.label ?? 'Major';

  const handlePlayScale = () => {
    const baseMidi = 60 + result.scaleSemitones[0];
    const freqs: number[] = [];
    let prevSemi = -1;
    let octaveOffset = 0;
    result.scaleSemitones.forEach((semi) => {
      if (prevSemi !== -1 && semi < prevSemi) {
        octaveOffset += 12;
      }
      prevSemi = semi;
      freqs.push(midiToFrequency(60 + semi + octaveOffset));
    });
    freqs.push(midiToFrequency(baseMidi + 12));
    playTonePreview(freqs, 0.35);
  };

  const handleReset = () => {
    setRootId('C');
    setMode('major');
  };

  const copySummary = `Key: ${result.rootLabel} ${modeLabel} | Scale Notes: ${result.scaleNotes.join(' - ')} | Relative Key: ${result.relativeKey} | Key Signature: ${
    result.accidentalsCount === 0
      ? 'No sharps or flats'
      : `${result.accidentalsCount} ${result.accidentalType} (${result.accidentalsList.join(', ')})`
  } | Diatonic Chords: ${result.diatonicTriads.map((t) => `${t.numeral}: ${t.chord}`).join(', ')}`;

  return (
    <div className="space-y-8">
      {/* Manual Root & Scale Selectors */}
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2.5">
            Select Root Note (Manual Music Theory Reference)
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-2">
            {PITCH_OPTIONS.map((pitch) => {
              const selected = rootId === pitch.id;
              return (
                <button
                  key={pitch.id}
                  type="button"
                  onClick={() => setRootId(pitch.id)}
                  className={`py-2.5 px-2 rounded-xl font-mono text-sm font-bold border transition-colors ${
                    selected
                      ? 'bg-[#7C3AED] border-[#7C3AED] text-white shadow-xs'
                      : 'bg-[#FAF8F2] dark:bg-[#121217] border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED]'
                  }`}
                >
                  {pitch.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2.5">
            Select Scale Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {MODE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap ${
                  mode === opt.id
                    ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                    : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">Selected Key</p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F7]">
              {result.rootLabel} {modeLabel}
            </h3>
          </div>
          <button
            type="button"
            onClick={handlePlayScale}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap self-start sm:self-auto"
          >
            <Volume2 className="w-4 h-4" />
            <span>Play Scale</span>
          </button>
        </div>

        {/* Scale Notes */}
        <div>
          <p className="text-xs font-semibold text-[#737373] dark:text-[#A1A1AA] mb-3">
            Scale Notes &amp; Degrees
          </p>
          <div className="grid grid-cols-7 gap-2">
            {result.scaleNotes.map((note, idx) => (
              <div
                key={`${note}-${idx}`}
                className={`rounded-xl border p-2.5 sm:p-3 text-center ${
                  idx === 0
                    ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                    : 'bg-white dark:bg-[#18181D] border-[#E7E5E0] dark:border-[#2A2A36] text-[#171717] dark:text-[#F5F5F7]'
                }`}
              >
                <div className="font-mono text-base sm:text-xl font-bold">{note}</div>
                <div
                  className={`mt-1 text-[10px] sm:text-[11px] font-mono ${
                    idx === 0 ? 'text-white/80' : 'text-[#737373] dark:text-[#A1A1AA]'
                  }`}
                >
                  {idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Signature & Relative / Parallel Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
            <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
              {mode === 'major' ? 'Relative Minor' : 'Relative Major'}
            </p>
            <p className="mt-1 text-lg font-bold text-[#7C3AED] dark:text-[#A78BFA]">
              {result.relativeKey}
            </p>
          </div>
          <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
            <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
              Key Signature
            </p>
            <p className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F5F5F7]">
              {result.accidentalsCount === 0
                ? '0 Accidentals'
                : `${result.accidentalsCount} ${
                    result.accidentalType === 'sharps'
                      ? result.accidentalsCount === 1
                        ? 'Sharp'
                        : 'Sharps'
                      : result.accidentalsCount === 1
                        ? 'Flat'
                        : 'Flats'
                  }`}
            </p>
            {result.accidentalsList.length > 0 && (
              <p className="mt-0.5 font-mono text-xs text-[#737373] dark:text-[#A1A1AA]">
                {result.accidentalsList.join(', ')}
              </p>
            )}
          </div>
          <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
            <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">Parallel Key</p>
            <p className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F5F5F7]">
              {result.parallelKey}
            </p>
          </div>
        </div>

        {/* Diatonic Triads */}
        <div>
          <p className="text-xs font-semibold text-[#737373] dark:text-[#A1A1AA] mb-2.5">
            Diatonic Chords (Triads)
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {result.diatonicTriads.map((triad) => (
              <div
                key={triad.numeral}
                className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-2.5 text-center"
              >
                <div className="font-mono text-xs text-[#737373] dark:text-[#A1A1AA]">
                  {triad.numeral}
                </div>
                <div className="mt-0.5 font-mono text-sm font-bold text-[#171717] dark:text-[#F5F5F7]">
                  {triad.chord}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explanation */}
        <p className="text-sm leading-relaxed text-[#404040] dark:text-[#D4D4D8]">
          {result.explanation}
        </p>

        <div className="pt-4 border-t border-[#E7E5E0] dark:border-[#24242E] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <CopyButton text={copySummary} />
          </div>
          <p className="text-xs text-[#737373] dark:text-[#8E8E9A]">
            Manual music theory calculator — use <a href="/tools/key-finder/" className="underline text-[#7C3AED] dark:text-[#A78BFA]">Key Finder</a> to analyze audio files.
          </p>
        </div>
      </div>

      {/* Pentatonic, Blues & Greek Modes Explorer */}
      {(() => {
        const pitch = PITCH_OPTIONS.find((p) => p.id === rootId) ?? PITCH_OPTIONS[0];
        const extra = EXTRA_SCALES.find((s) => s.id === extraScaleId) ?? EXTRA_SCALES[0];
        const palette = pitch.preferFlats ? NOTE_NAMES_FLAT : NOTE_NAMES_SHARP;
        const notes = extra.intervals.map((i) => palette[(pitch.semitone + i) % 12]);
        const playExtra = () => {
          const freqs = extra.intervals.map((i) => midiToFrequency(60 + pitch.semitone + i));
          freqs.push(midiToFrequency(72 + pitch.semitone));
          playTonePreview(freqs, 0.35);
        };
        return (
          <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-white dark:bg-[#15151B] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#171717] dark:text-[#F5F5F7]">
                  Pentatonic, Blues &amp; Greek Modes
                </h3>
                <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">
                  Explore {pitch.label} {extra.label} — Interval formula: <span className="font-mono">{extra.formula}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={playExtra}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#7C3AED]/40 text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#7C3AED]/10 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Play Mode</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {EXTRA_SCALES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setExtraScaleId(s.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    extraScaleId === s.id
                      ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                      : 'border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {notes.map((n, i) => (
                <div
                  key={`${n}-${i}`}
                  className={`min-w-[3.2rem] px-3 py-2.5 rounded-xl border text-center font-mono font-bold text-sm ${
                    i === 0
                      ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                      : 'bg-[#FAF8F2] dark:bg-[#121217] border-[#E7E5E0] dark:border-[#2A2A36] text-[#171717] dark:text-[#F5F5F7]'
                  }`}
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
