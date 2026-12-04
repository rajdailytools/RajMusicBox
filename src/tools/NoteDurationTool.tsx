import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  calculateNoteDurationMs,
  NOTE_VALUE_OPTIONS,
  NoteModifier,
  NoteValueKey,
} from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

const MODIFIER_OPTIONS: { id: NoteModifier; label: string; factor: string }[] = [
  { id: 'standard', label: 'Standard', factor: '1×' },
  { id: 'dotted', label: 'Dotted', factor: '1.5×' },
  { id: 'triplet', label: 'Triplet', factor: '2/3×' },
];

export function NoteDurationTool() {
  const [bpmInput, setBpmInput] = useState<string>('120');
  const [noteType, setNoteType] = useState<NoteValueKey>('quarter');
  const [modifier, setModifier] = useState<NoteModifier>('standard');

  const bpm = Number(bpmInput);
  const isValid = Number.isFinite(bpm) && bpm >= 20 && bpm <= 400;

  const selectedNote = NOTE_VALUE_OPTIONS.find((n) => n.key === noteType) ?? NOTE_VALUE_OPTIONS[2];
  const selectedMod = MODIFIER_OPTIONS.find((m) => m.id === modifier) ?? MODIFIER_OPTIONS[0];

  const durationMs = isValid ? calculateNoteDurationMs(bpm, noteType, modifier) : 0;
  const durationSec = durationMs / 1000;
  const freqHz = durationSec > 0 ? 1 / durationSec : 0;

  const stdMs = isValid ? calculateNoteDurationMs(bpm, noteType, 'standard') : 0;
  const dottedMs = isValid ? calculateNoteDurationMs(bpm, noteType, 'dotted') : 0;
  const tripletMs = isValid ? calculateNoteDurationMs(bpm, noteType, 'triplet') : 0;

  const handleReset = () => {
    setBpmInput('120');
    setNoteType('quarter');
    setModifier('standard');
  };

  const copySummary = isValid
    ? `${selectedMod.label} ${selectedNote.label} at ${bpm} BPM = ${durationMs.toFixed(2)} ms (${durationSec.toFixed(4)} s | ${freqHz.toFixed(3)} Hz)`
    : 'Enter a valid BPM between 20 and 400.';

  return (
    <div className="space-y-8">
      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label
            htmlFor="nd-bpm"
            className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
          >
            Tempo (BPM)
          </label>
          <input
            id="nd-bpm"
            type="number"
            min={20}
            max={400}
            step={0.5}
            value={bpmInput}
            onChange={(e) => setBpmInput(e.target.value)}
            className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-3 font-mono text-lg font-bold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="nd-type"
            className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
          >
            Note Type
          </label>
          <select
            id="nd-type"
            value={noteType}
            onChange={(e) => setNoteType(e.target.value as NoteValueKey)}
            className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-3 text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          >
            {NOTE_VALUE_OPTIONS.map((n) => (
              <option key={n.key} value={n.key}>
                {n.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2">
            Rhythm Modifier
          </label>
          <div className="grid grid-cols-3 gap-2">
            {MODIFIER_OPTIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModifier(m.id)}
                className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                  modifier === m.id
                    ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                    : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {!isValid ? (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-800 dark:text-amber-200">
          Please enter a BPM between 20 and 400.
        </div>
      ) : (
        <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                {selectedMod.label} {selectedNote.label}
              </p>
              <p className="mt-1 font-mono tabular-nums text-3xl sm:text-4xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                {durationMs.toFixed(2)} ms
              </p>
              <p className="mt-1 text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
                Multiplier: {selectedMod.factor}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Duration in Seconds
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {durationSec.toFixed(4)} s
              </p>
              <p className="mt-1 text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
                {(selectedNote.beatsIn44 * (modifier === 'dotted' ? 1.5 : modifier === 'triplet' ? 2 / 3 : 1)).toFixed(3)} beats (4/4)
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Cycle Rate (Hz)
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {freqHz.toFixed(3)} Hz
              </p>
              <p className="mt-1 text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
                Cycles per second
              </p>
            </div>
          </div>

          {/* Side-by-side Comparison for Selected Note Value */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E7E5E0] dark:border-[#24242E]">
            <div
              className={`rounded-xl p-4 border ${
                modifier === 'standard'
                  ? 'border-[#7C3AED] bg-white dark:bg-[#18181D]'
                  : 'border-[#E7E5E0] dark:border-[#262632] bg-white/70 dark:bg-[#18181D]/70'
              }`}
            >
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Standard {selectedNote.symbol}</p>
              <p className="mt-1 font-mono tabular-nums text-lg font-bold text-[#171717] dark:text-[#F5F5F7]">
                {stdMs.toFixed(2)} ms
              </p>
            </div>
            <div
              className={`rounded-xl p-4 border ${
                modifier === 'dotted'
                  ? 'border-[#7C3AED] bg-white dark:bg-[#18181D]'
                  : 'border-[#E7E5E0] dark:border-[#262632] bg-white/70 dark:bg-[#18181D]/70'
              }`}
            >
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Dotted {selectedNote.symbol}.</p>
              <p className="mt-1 font-mono tabular-nums text-lg font-bold text-[#171717] dark:text-[#F5F5F7]">
                {dottedMs.toFixed(2)} ms
              </p>
            </div>
            <div
              className={`rounded-xl p-4 border ${
                modifier === 'triplet'
                  ? 'border-[#7C3AED] bg-white dark:bg-[#18181D]'
                  : 'border-[#E7E5E0] dark:border-[#262632] bg-white/70 dark:bg-[#18181D]/70'
              }`}
            >
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Triplet {selectedNote.symbol}T</p>
              <p className="mt-1 font-mono tabular-nums text-lg font-bold text-[#171717] dark:text-[#F5F5F7]">
                {tripletMs.toFixed(2)} ms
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
    </div>
  );
}
