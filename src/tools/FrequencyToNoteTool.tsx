import React, { useState } from 'react';
import { RotateCcw, Volume2 } from 'lucide-react';
import { CHROMATIC_SHARPS, frequencyToNote, midiToFrequency, playTonePreview } from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

const FREQUENCY_PRESETS = [
  { label: 'Low E2 (Guitar)', hz: 82.41 },
  { label: 'A2 (Bass / Guitar)', hz: 110 },
  { label: 'Middle C4', hz: 261.63 },
  { label: 'Concert A4', hz: 440 },
  { label: 'High E4 (Guitar)', hz: 329.63 },
  { label: 'C6 (Soprano)', hz: 1046.5 },
];

const A4_PRESETS = [415, 432, 440, 442, 444];

export function FrequencyToNoteTool() {
  const [direction, setDirection] = useState<'hz-to-note' | 'note-to-hz'>('hz-to-note');
  const [freqInput, setFreqInput] = useState<string>('440');
  const [a4Ref, setA4Ref] = useState<string>('440');
  const [noteIdx, setNoteIdx] = useState<number>(9); // A
  const [octave, setOctave] = useState<number>(4);

  const parsedFreq = Number(freqInput);
  const parsedA4 = Number(a4Ref);
  const isValid =
    Number.isFinite(parsedFreq) &&
    parsedFreq >= 16 &&
    parsedFreq <= 20000 &&
    Number.isFinite(parsedA4) &&
    parsedA4 >= 380 &&
    parsedA4 <= 480;

  const result = isValid ? frequencyToNote(parsedFreq, parsedA4) : null;

  const centsAbs = result ? Math.abs(result.centsDeviation) : 0;
  const tuningStatus = !result
    ? ''
    : centsAbs <= 3
      ? 'In Tune'
      : result.centsDeviation > 0
        ? 'Sharp'
        : 'Flat';

  // Position on -50 to +50 gauge (0% to 100%)
  const gaugePct = result
    ? Math.max(2, Math.min(98, ((result.centsDeviation + 50) / 100) * 100))
    : 50;

  const handleReset = () => {
    setFreqInput('440');
    setA4Ref('440');
  };

  const copySummary = result
    ? `${parsedFreq.toFixed(2)} Hz → ${result.noteSharp}${result.octave}${
        result.noteSharp !== result.noteFlat ? ` (${result.noteFlat}${result.octave})` : ''
      } | Cents: ${result.centsDeviation >= 0 ? '+' : ''}${result.centsDeviation.toFixed(2)}¢ (${tuningStatus}) | Exact Pitch: ${result.exactNoteFrequency.toFixed(2)} Hz | A4 Ref: ${parsedA4} Hz | MIDI: ${result.midiNote}`
    : 'Enter a valid frequency between 16 Hz and 20,000 Hz.';

  const reverseMidi = (octave + 1) * 12 + noteIdx;
  const reverseHz = isValid || (Number.isFinite(parsedA4) && parsedA4 >= 380 && parsedA4 <= 480)
    ? midiToFrequency(reverseMidi, parsedA4 || 440)
    : midiToFrequency(reverseMidi, 440);

  return (
    <div className="space-y-8">
      <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#160F29] p-1">
        <button
          type="button"
          onClick={() => setDirection('hz-to-note')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            direction === 'hz-to-note' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
          }`}
        >
          Frequency (Hz) → Note
        </button>
        <button
          type="button"
          onClick={() => setDirection('note-to-hz')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            direction === 'note-to-hz' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
          }`}
        >
          Note → Frequency (Hz)
        </button>
      </div>

      {direction === 'note-to-hz' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
            <label className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] space-y-1.5">
              <span>Note</span>
              <select
                value={noteIdx}
                onChange={(e) => setNoteIdx(Number(e.target.value))}
                className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3 py-2.5 font-mono text-sm font-bold text-[#171717] dark:text-[#F5F5F7]"
              >
                {CHROMATIC_SHARPS.map((n, i) => (
                  <option key={n} value={i}>{n}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] space-y-1.5">
              <span>Octave</span>
              <select
                value={octave}
                onChange={(e) => setOctave(Number(e.target.value))}
                className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3 py-2.5 font-mono text-sm font-bold text-[#171717] dark:text-[#F5F5F7]"
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((o) => (
                  <option key={o} value={o}>Octave {o}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] space-y-1.5">
              <span>A4 Reference (Hz)</span>
              <input
                type="number"
                min={380}
                max={480}
                value={a4Ref}
                onChange={(e) => setA4Ref(e.target.value)}
                className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3 py-2.5 font-mono text-sm font-bold text-[#171717] dark:text-[#F5F5F7]"
              />
            </label>
          </div>
          <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">
                {CHROMATIC_SHARPS[noteIdx]}{octave} (MIDI #{reverseMidi}) at A4 = {parsedA4 || 440} Hz
              </p>
              <p className="mt-1 font-mono text-4xl sm:text-5xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                {reverseHz.toFixed(2)} Hz
              </p>
            </div>
            <button
              type="button"
              onClick={() => playTonePreview([reverseHz], 0.7)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Play {CHROMATIC_SHARPS[noteIdx]}{octave}</span>
            </button>
          </div>
        </div>
      ) : (
        <>
      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="ftn-freq"
            className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
          >
            Input Frequency (Hz)
          </label>
          <input
            id="ftn-freq"
            type="number"
            min={16}
            max={20000}
            step={0.01}
            value={freqInput}
            onChange={(e) => setFreqInput(e.target.value)}
            className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-3 font-mono text-lg font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {FREQUENCY_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setFreqInput(String(preset.hz))}
                className="px-2.5 py-1 rounded-lg text-xs font-medium border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#525252] dark:text-[#A1A1AA] hover:border-[#7C3AED] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="ftn-a4"
            className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
          >
            A4 Reference Tuning (Hz)
          </label>
          <input
            id="ftn-a4"
            type="number"
            min={380}
            max={480}
            step={0.5}
            value={a4Ref}
            onChange={(e) => setA4Ref(e.target.value)}
            className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-3 font-mono text-lg font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {A4_PRESETS.map((hz) => (
              <button
                key={hz}
                type="button"
                onClick={() => setA4Ref(String(hz))}
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                  Number(a4Ref) === hz
                    ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                    : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#525252] dark:text-[#A1A1AA] hover:border-[#7C3AED]'
                }`}
              >
                A4 = {hz} Hz
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {!isValid || !result ? (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-800 dark:text-amber-200">
          Enter a frequency between 16 Hz and 20,000 Hz, and an A4 reference pitch between 380 Hz and 480 Hz.
        </div>
      ) : (
        <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Nearest Musical Note (A4 = {parsedA4} Hz)
              </p>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-mono tabular-nums text-4xl sm:text-5xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                  {result.noteSharp}
                  {result.octave}
                </span>
                {result.noteSharp !== result.noteFlat && (
                  <span className="font-mono text-xl font-semibold text-[#737373] dark:text-[#A1A1AA]">
                    / {result.noteFlat}
                    {result.octave}
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => playTonePreview([parsedFreq], 0.6)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap self-start sm:self-auto"
            >
              <Volume2 className="w-4 h-4" />
              <span>Play {parsedFreq.toFixed(1)} Hz Tone</span>
            </button>
          </div>

          {/* Cents Deviation Meter */}
          <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
            <div className="flex items-center justify-between text-xs font-semibold mb-2.5">
              <span className="text-[#737373] dark:text-[#A1A1AA]">-50¢ Flat</span>
              <span className="font-mono tabular-nums text-sm text-[#171717] dark:text-[#F5F5F7]">
                {result.centsDeviation >= 0 ? '+' : ''}
                {result.centsDeviation.toFixed(2)} cents · {tuningStatus}
              </span>
              <span className="text-[#737373] dark:text-[#A1A1AA]">+50¢ Sharp</span>
            </div>
            <div className="relative h-3 rounded-full bg-[#EFECE5] dark:bg-[#252532] overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#737373]/60 -translate-x-1/2"
              />
              <div
                aria-hidden="true"
                style={{ left: `${gaugePct}%` }}
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#18181D] shadow-sm transition-all ${
                  centsAbs <= 3
                    ? 'bg-emerald-600'
                    : centsAbs <= 15
                      ? 'bg-[#7C3AED]'
                      : 'bg-amber-600'
                }`}
              />
            </div>
          </div>

          {/* Detailed Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Octave</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                Octave {result.octave}
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Exact Note Pitch</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {result.exactNoteFrequency.toFixed(2)} Hz
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">MIDI Note #</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {result.midiNote}
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Wavelength in Air</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {result.wavelengthMeters >= 1
                  ? `${result.wavelengthMeters.toFixed(2)} m`
                  : `${(result.wavelengthMeters * 100).toFixed(1)} cm`}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7E5E0] dark:border-[#24242E] flex flex-wrap items-center gap-3">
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
        </div>
      )}
        </>
      )}
    </div>
  );
}
