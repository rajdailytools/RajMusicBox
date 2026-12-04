import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  calculateNoteDurationMs,
  getTempoMarking,
  NOTE_VALUE_OPTIONS,
} from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

const BPM_PRESETS = [70, 90, 100, 115, 120, 128, 140, 160, 174];

export function TempoConverterTool() {
  const [bpmInput, setBpmInput] = useState<string>('120');

  const bpm = Number(bpmInput);
  const isValid = Number.isFinite(bpm) && bpm >= 20 && bpm <= 400;

  const quarterMs = isValid ? 60000 / bpm : 0;
  const eighthMs = quarterMs / 2;
  const sixteenthMs = quarterMs / 4;
  const beatHz = isValid ? bpm / 60 : 0;
  const samples441 = isValid ? Math.round((quarterMs / 1000) * 44100) : 0;
  const samples48 = isValid ? Math.round((quarterMs / 1000) * 48000) : 0;
  const tempoMarking = isValid ? getTempoMarking(bpm) : null;

  const handleReset = () => setBpmInput('120');

  const copySummary = isValid
    ? `Tempo: ${bpm} BPM (${tempoMarking?.term}) | 1/4 Note: ${quarterMs.toFixed(2)} ms | 1/8 Note: ${eighthMs.toFixed(2)} ms | 1/16 Note: ${sixteenthMs.toFixed(2)} ms | Beat Rate: ${beatHz.toFixed(3)} Hz`
    : 'Invalid BPM value.';

  return (
    <div className="space-y-8">
      {/* Input */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="w-full sm:max-w-xs">
            <label
              htmlFor="tc-bpm"
              className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
            >
              Tempo (BPM)
            </label>
            <input
              id="tc-bpm"
              type="number"
              min={20}
              max={400}
              step={0.5}
              value={bpmInput}
              onChange={(e) => setBpmInput(e.target.value)}
              className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-3 font-mono text-xl font-bold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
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

        <div className="mt-3 flex flex-wrap gap-1.5">
          {BPM_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setBpmInput(String(preset))}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                Number(bpmInput) === preset
                  ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                  : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#525252] dark:text-[#A1A1AA] hover:border-[#7C3AED]'
              }`}
            >
              {preset} BPM
            </button>
          ))}
        </div>
      </div>

      {!isValid ? (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-800 dark:text-amber-200">
          Please enter a BPM between 20 and 400.
        </div>
      ) : (
        <div className="space-y-6">
          {/* Primary Highlight Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Quarter Note (1 Beat)
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                {quarterMs.toFixed(2)} ms
              </p>
              <p className="mt-1 font-mono text-xs text-[#737373] dark:text-[#8E8E9A]">
                {(quarterMs / 1000).toFixed(4)} seconds
              </p>
            </div>

            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Eighth Note (1/8)
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {eighthMs.toFixed(2)} ms
              </p>
              <p className="mt-1 font-mono text-xs text-[#737373] dark:text-[#8E8E9A]">
                Sixteenth (1/16): {sixteenthMs.toFixed(2)} ms
              </p>
            </div>

            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Beat Frequency (LFO)
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {beatHz.toFixed(3)} Hz
              </p>
              <p className="mt-1 font-mono text-xs text-[#737373] dark:text-[#8E8E9A]">
                {samples441.toLocaleString()} / {samples48.toLocaleString()} smp
              </p>
            </div>

            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Tempo Description
              </p>
              <p className="mt-1 text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {tempoMarking?.term}
              </p>
              <p className="mt-1 text-xs text-[#737373] dark:text-[#8E8E9A]">
                {tempoMarking?.description} ({tempoMarking?.range})
              </p>
            </div>
          </div>

          {/* Complete Delay & Timing Table */}
          <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF8F2] dark:bg-[#121217] border-b border-[#EFECE5] dark:border-[#262632] text-xs font-semibold text-[#737373] dark:text-[#A1A1AA]">
                    <th className="py-3 px-4">Note Value</th>
                    <th className="py-3 px-4 text-right">Standard (ms)</th>
                    <th className="py-3 px-4 text-right">Dotted (ms)</th>
                    <th className="py-3 px-4 text-right">Triplet (ms)</th>
                    <th className="py-3 px-4 text-right">Rate (Hz)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EFE8] dark:divide-[#24242E] text-sm">
                  {NOTE_VALUE_OPTIONS.map((opt) => {
                    const std = calculateNoteDurationMs(bpm, opt.key, 'standard');
                    const dot = calculateNoteDurationMs(bpm, opt.key, 'dotted');
                    const trip = calculateNoteDurationMs(bpm, opt.key, 'triplet');
                    const hz = 1000 / std;
                    return (
                      <tr
                        key={opt.key}
                        className="hover:bg-[#FAF8F2]/70 dark:hover:bg-[#1D1D25] transition-colors"
                      >
                        <td className="py-3 px-4 font-medium text-[#171717] dark:text-[#F5F5F7] whitespace-nowrap">
                          {opt.label}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                          {std.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-[#404040] dark:text-[#D4D4D8]">
                          {dot.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-[#404040] dark:text-[#D4D4D8]">
                          {trip.toFixed(2)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-[#737373] dark:text-[#A1A1AA]">
                          {hz.toFixed(3)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
