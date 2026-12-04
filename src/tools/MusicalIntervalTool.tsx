import React, { useState } from 'react';
import { ArrowLeftRight, RotateCcw, Volume2 } from 'lucide-react';
import {
  calculateMusicalInterval,
  midiToFrequency,
  PITCH_OPTIONS,
  playTonePreview,
} from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

const OCTAVES = [1, 2, 3, 4, 5, 6, 7];

export function MusicalIntervalTool() {
  const [firstPitchId, setFirstPitchId] = useState<string>('C');
  const [firstOctave, setFirstOctave] = useState<number>(4);
  const [secondPitchId, setSecondPitchId] = useState<string>('G');
  const [secondOctave, setSecondOctave] = useState<number>(4);

  const pitchA = PITCH_OPTIONS.find((p) => p.id === firstPitchId) ?? PITCH_OPTIONS[0];
  const pitchB = PITCH_OPTIONS.find((p) => p.id === secondPitchId) ?? PITCH_OPTIONS[10];

  const midiA = (firstOctave + 1) * 12 + pitchA.semitone;
  const midiB = (secondOctave + 1) * 12 + pitchB.semitone;
  const freqA = midiToFrequency(midiA);
  const freqB = midiToFrequency(midiB);

  const result = calculateMusicalInterval(midiA, midiB);

  const handleSwap = () => {
    setFirstPitchId(secondPitchId);
    setFirstOctave(secondOctave);
    setSecondPitchId(firstPitchId);
    setSecondOctave(firstOctave);
  };

  const handleReset = () => {
    setFirstPitchId('C');
    setFirstOctave(4);
    setSecondPitchId('G');
    setSecondOctave(4);
  };

  const handlePlayInterval = () => {
    playTonePreview([freqA, freqB], 0.55);
  };

  const copyText = `Interval from ${pitchA.label}${firstOctave} to ${pitchB.label}${secondOctave}: ${result.intervalName} (${result.shortName}) | ${result.semitones} semitones (${result.direction}) | Quality: ${result.quality} | Inversion: ${result.inversionName}`;

  return (
    <div className="space-y-8">
      {/* Note Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-end">
        <div className="md:col-span-5 grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label
              htmlFor="mi-first-note"
              className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
            >
              First Note
            </label>
            <select
              id="mi-first-note"
              value={firstPitchId}
              onChange={(e) => setFirstPitchId(e.target.value)}
              className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3.5 py-3 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
            >
              {PITCH_OPTIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="mi-first-oct"
              className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
            >
              Octave
            </label>
            <select
              id="mi-first-oct"
              value={firstOctave}
              onChange={(e) => setFirstOctave(Number(e.target.value))}
              className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3 py-3 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
            >
              {OCTAVES.map((oct) => (
                <option key={oct} value={oct}>
                  {oct}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="md:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap first and second notes"
            title="Swap notes"
            className="w-11 h-11 rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#525252] dark:text-[#A1A1AA] hover:border-[#7C3AED] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] flex items-center justify-center transition-colors"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        <div className="md:col-span-5 grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label
              htmlFor="mi-second-note"
              className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
            >
              Second Note
            </label>
            <select
              id="mi-second-note"
              value={secondPitchId}
              onChange={(e) => setSecondPitchId(e.target.value)}
              className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3.5 py-3 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
            >
              {PITCH_OPTIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="mi-second-oct"
              className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
            >
              Octave
            </label>
            <select
              id="mi-second-oct"
              value={secondOctave}
              onChange={(e) => setSecondOctave(Number(e.target.value))}
              className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3 py-3 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
            >
              {OCTAVES.map((oct) => (
                <option key={oct} value={oct}>
                  {oct}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Panel */}
      <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
              {pitchA.label}
              {firstOctave} ({freqA.toFixed(1)} Hz) → {pitchB.label}
              {secondOctave} ({freqB.toFixed(1)} Hz) · {result.direction}
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                {result.intervalName}
              </h3>
              <span className="font-mono text-base font-bold text-[#737373] dark:text-[#A1A1AA]">
                ({result.shortName})
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlayInterval}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap self-start sm:self-auto"
          >
            <Volume2 className="w-4 h-4" />
            <span>Play Interval</span>
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
            <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Semitone Distance</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">
              {result.semitones}
            </p>
            <p className="mt-0.5 text-xs text-[#737373] dark:text-[#8E8E9A]">
              {(result.semitones / 2).toFixed(1)} whole steps
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
            <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Harmonic Quality</p>
            <p className="mt-1 text-base font-bold text-[#171717] dark:text-[#F5F5F7]">
              {result.quality}
            </p>
            <p className="mt-0.5 text-xs text-[#737373] dark:text-[#8E8E9A]">
              Direction: {result.direction}
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
            <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Interval Inversion</p>
            <p className="mt-1 text-base font-bold text-[#171717] dark:text-[#F5F5F7]">
              {result.inversionName}
            </p>
            <p className="mt-0.5 text-xs text-[#737373] dark:text-[#8E8E9A]">
              Simple class: {result.simpleIntervalName}
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
            <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Frequency Ratio</p>
            <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
              {result.equalTempRatio.toFixed(4)} : 1
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#737373] dark:text-[#8E8E9A]">
              Just approx: {result.justRatioApprox}
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#404040] dark:text-[#D4D4D8]">
          {result.explanation}
        </p>

        <div className="pt-4 border-t border-[#E7E5E0] dark:border-[#24242E] flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
          <CopyButton text={copyText} />
        </div>
      </div>
    </div>
  );
}
