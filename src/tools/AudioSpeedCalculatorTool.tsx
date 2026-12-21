import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatTimeCompact } from '../utils/audioEngine';

export function AudioSpeedCalculatorTool() {
  const [mode, setMode] = useState<'speed' | 'target-bpm'>('speed');
  const [origMinutes, setOrigMinutes] = useState(3);
  const [origSeconds, setOrigSeconds] = useState(30);
  const [origBpm, setOrigBpm] = useState(120);
  const [speedPercent, setSpeedPercent] = useState(125);
  const [targetBpm, setTargetBpm] = useState(128);

  const origDurationSec = Math.max(1, origMinutes * 60 + origSeconds);

  const result = useMemo(() => {
    const ratio =
      mode === 'speed'
        ? Math.max(0.25, Math.min(4, speedPercent / 100))
        : Math.max(0.25, Math.min(4, targetBpm / Math.max(1, origBpm)));
    const newDurationSec = origDurationSec / ratio;
    const newBpm = origBpm * ratio;
    const semitones = 12 * Math.log2(ratio);
    const cents = semitones * 100;
    const deltaSec = newDurationSec - origDurationSec;
    return { ratio, speedPct: ratio * 100, newDurationSec, newBpm, semitones, cents, deltaSec };
  }, [mode, origDurationSec, origBpm, speedPercent, targetBpm]);

  const reset = () => {
    setOrigMinutes(3);
    setOrigSeconds(30);
    setOrigBpm(120);
    setSpeedPercent(125);
    setTargetBpm(128);
  };

  return (
    <div className="space-y-6">
      <div className="inline-flex rounded-xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-[#EDFAF5] dark:bg-[#001815] p-1">
        <button
          type="button"
          onClick={() => setMode('speed')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            mode === 'speed'
              ? 'bg-[#00D978] text-[#00241A]'
              : 'text-[#1B544B] dark:text-[#D8F5EE]'
          }`}
        >
          From Speed %
        </button>
        <button
          type="button"
          onClick={() => setMode('target-bpm')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            mode === 'target-bpm'
              ? 'bg-[#FF941F] text-[#1A0900]'
              : 'text-[#1B544B] dark:text-[#D8F5EE]'
          }`}
        >
          From Target BPM
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label className="space-y-1.5 block">
          <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">Minutes</span>
          <input
            type="number"
            min={0}
            max={600}
            value={origMinutes}
            onChange={(e) => setOrigMinutes(Math.max(0, Number(e.target.value) || 0))}
            className="w-full rounded-xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-white dark:bg-[#001815] px-3.5 py-2.5 font-mono text-sm text-[#002420] dark:text-white"
          />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">Seconds</span>
          <input
            type="number"
            min={0}
            max={59}
            value={origSeconds}
            onChange={(e) => setOrigSeconds(Math.max(0, Math.min(59, Number(e.target.value) || 0)))}
            className="w-full rounded-xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-white dark:bg-[#001815] px-3.5 py-2.5 font-mono text-sm text-[#002420] dark:text-white"
          />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">Original BPM</span>
          <input
            type="number"
            min={20}
            max={400}
            value={origBpm}
            onChange={(e) => setOrigBpm(Math.max(20, Number(e.target.value) || 120))}
            className="w-full rounded-xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-white dark:bg-[#001815] px-3.5 py-2.5 font-mono text-sm text-[#002420] dark:text-white"
          />
        </label>
        {mode === 'speed' ? (
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">Speed (%)</span>
            <input
              type="number"
              min={25}
              max={400}
              value={speedPercent}
              onChange={(e) => setSpeedPercent(Math.max(25, Math.min(400, Number(e.target.value) || 100)))}
              className="w-full rounded-xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-white dark:bg-[#001815] px-3.5 py-2.5 font-mono text-sm text-[#002420] dark:text-white"
            />
          </label>
        ) : (
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">Target BPM</span>
            <input
              type="number"
              min={20}
              max={400}
              value={targetBpm}
              onChange={(e) => setTargetBpm(Math.max(20, Number(e.target.value) || 120))}
              className="w-full rounded-xl border border-[#FF941F]/40 dark:border-[#FF941F]/50 bg-white dark:bg-[#001815] px-3.5 py-2.5 font-mono text-sm text-[#002420] dark:text-white"
            />
          </label>
        )}
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        {[50, 75, 85, 100, 110, 125, 150, 200].map((pct) => (
          <button
            key={pct}
            type="button"
            onClick={() => {
              setMode('speed');
              setSpeedPercent(pct);
            }}
            className="px-3 py-1.5 rounded-lg border border-[#00A66C]/25 dark:border-[#00F5A0]/30 bg-[#F2FBF7] dark:bg-[#00231F] text-xs font-mono font-bold text-[#002420] dark:text-[#D8F5EE] hover:border-[#00F5A0] cursor-pointer"
          >
            {pct}%
          </button>
        ))}
        <button
          type="button"
          onClick={reset}
          className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#008C5C] dark:text-[#00F5A0] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Outputs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="rounded-2xl border border-[#00F5A0]/40 bg-[#F2FBF7] dark:bg-[#00231F] p-4">
          <p className="text-xs text-[#1B544B] dark:text-[#D8F5EE]">New Duration</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-[#008C5C] dark:text-[#00F5A0]">
            {formatTimeCompact(result.newDurationSec)}
          </p>
          <p className="text-[11px] font-mono text-[#1B544B] dark:text-[#9FD8CB]">
            {result.deltaSec >= 0 ? '+' : ''}{result.deltaSec.toFixed(1)}s change
          </p>
        </div>
        <div className="rounded-2xl border border-[#FF941F]/40 bg-[#FFF8F0] dark:bg-[#241600]/60 p-4">
          <p className="text-xs text-[#6B3B00] dark:text-[#FFD8A8]">New Tempo</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-[#D96B00] dark:text-[#FF941F]">
            {result.newBpm.toFixed(2)} BPM
          </p>
          <p className="text-[11px] font-mono text-[#6B3B00] dark:text-[#FFD8A8]">
            {result.ratio.toFixed(3)}× ratio
          </p>
        </div>
        <div className="rounded-2xl border border-[#F000B8]/40 bg-[#FFF2FC] dark:bg-[#26001E]/60 p-4">
          <p className="text-xs text-[#7D005F] dark:text-[#FFC2F0]">Speed Factor</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-[#C90098] dark:text-[#F000B8]">
            {result.speedPct.toFixed(2)}%
          </p>
          <p className="text-[11px] font-mono text-[#7D005F] dark:text-[#FFC2F0]">
            varispeed playback
          </p>
        </div>
        <div className="rounded-2xl border border-[#16E6E0]/40 bg-[#EEFCFC] dark:bg-[#002226]/70 p-4">
          <p className="text-xs text-[#005B61] dark:text-[#B5F7F5]">Pitch Shift (No Warp)</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-[#008C94] dark:text-[#16E6E0]">
            {result.semitones >= 0 ? '+' : ''}{result.semitones.toFixed(2)} st
          </p>
          <p className="text-[11px] font-mono text-[#005B61] dark:text-[#B5F7F5]">
            {result.cents >= 0 ? '+' : ''}{Math.round(result.cents)} cents
          </p>
        </div>
      </div>
    </div>
  );
}
