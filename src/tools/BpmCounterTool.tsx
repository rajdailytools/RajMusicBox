import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getTempoMarking } from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

const IDLE_RESET_MS = 3500;
const MAX_HISTORY_TAPS = 16;

export function BpmCounterTool() {
  const [taps, setTaps] = useState<number[]>([]);
  const [pulseActive, setPulseActive] = useState(false);
  const pulseTimeoutRef = useRef<number | null>(null);

  const handleTap = useCallback(() => {
    const now = performance.now();
    setPulseActive(true);
    if (pulseTimeoutRef.current) window.clearTimeout(pulseTimeoutRef.current);
    pulseTimeoutRef.current = window.setTimeout(() => setPulseActive(false), 140);

    setTaps((prev) => {
      if (prev.length > 0 && now - prev[prev.length - 1] > IDLE_RESET_MS) {
        return [now];
      }
      return [...prev, now].slice(-MAX_HISTORY_TAPS);
    });
  }, []);

  const handleReset = useCallback(() => {
    setTaps([]);
    setPulseActive(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        if (!e.repeat) handleTap();
      } else if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        handleReset();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (pulseTimeoutRef.current) window.clearTimeout(pulseTimeoutRef.current);
    };
  }, [handleTap, handleReset]);

  const intervals: number[] = [];
  for (let i = 1; i < taps.length; i++) {
    intervals.push(taps[i] - taps[i - 1]);
  }

  const averageIntervalMs =
    intervals.length > 0
      ? intervals.reduce((sum, val) => sum + val, 0) / intervals.length
      : null;

  const latestIntervalMs = intervals.length > 0 ? intervals[intervals.length - 1] : null;
  const averageBpm = averageIntervalMs ? 60000 / averageIntervalMs : null;
  const currentBpm = latestIntervalMs ? 60000 / latestIntervalMs : null;
  const roundedBpm = averageBpm ? Math.round(averageBpm) : null;
  const tempoMarking = averageBpm ? getTempoMarking(averageBpm) : null;

  const copySummary = averageBpm
    ? `Average BPM: ${averageBpm.toFixed(1)} (${roundedBpm} BPM) | Current Tap BPM: ${currentBpm?.toFixed(1)} | Quarter Note: ${averageIntervalMs?.toFixed(1)} ms | Tempo: ${tempoMarking?.term}`
    : 'No BPM measured yet.';

  return (
    <div className="space-y-8">
      {/* Primary BPM Readout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 sm:p-8 flex flex-col items-center justify-center text-center">
          <p className="text-xs font-semibold text-[#737373] dark:text-[#A1A1AA]">
            Average Tempo (BPM)
          </p>
          <div className="mt-2 font-mono tabular-nums text-6xl sm:text-7xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
            {averageBpm ? averageBpm.toFixed(1) : '0.0'}
          </div>
          <p className="mt-2 text-sm text-[#525252] dark:text-[#A1A1AA]">
            {tempoMarking
              ? `${tempoMarking.term} · ${tempoMarking.description}`
              : taps.length === 1
                ? 'Tap again to calculate your BPM...'
                : 'Tap the pad or press Spacebar in time with the beat'}
          </p>

          <button
            type="button"
            onClick={handleTap}
            className={`mt-7 w-full max-w-sm py-5 px-8 rounded-2xl text-lg font-bold text-white shadow-md transition-transform duration-100 select-none cursor-pointer ${
              pulseActive
                ? 'scale-[0.97] bg-[#4F46E5]'
                : 'bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-95 active:scale-[0.98]'
            }`}
          >
            Tap Beat
          </button>

          <p className="mt-3 text-xs text-[#737373] dark:text-[#8E8E9A]">
            Keyboard shortcuts: <kbd className="font-mono font-semibold">Space</kbd> /{' '}
            <kbd className="font-mono font-semibold">Enter</kbd> to tap ·{' '}
            <kbd className="font-mono font-semibold">R</kbd> to reset
          </p>
        </div>

        {/* Live Metrics Breakdown */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">Current Tap BPM</p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {currentBpm ? currentBpm.toFixed(1) : '—'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">Nearest Whole BPM</p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                {roundedBpm ?? '—'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">Beat Interval</p>
              <p className="mt-1.5 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {averageIntervalMs ? `${averageIntervalMs.toFixed(1)} ms` : '—'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">Taps Counted</p>
              <p className="mt-1.5 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {taps.length}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-4 flex items-center justify-between text-xs font-mono tabular-nums">
            <div>
              <span className="text-[#737373] dark:text-[#A1A1AA]">Half-Time: </span>
              <span className="font-semibold text-[#171717] dark:text-[#F5F5F7]">
                {averageBpm ? `${(averageBpm / 2).toFixed(1)} BPM` : '—'}
              </span>
            </div>
            <div>
              <span className="text-[#737373] dark:text-[#A1A1AA]">Double-Time: </span>
              <span className="font-semibold text-[#171717] dark:text-[#F5F5F7]">
                {averageBpm ? `${(averageBpm * 2).toFixed(1)} BPM` : '—'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] hover:text-[#7C3AED] dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <CopyButton text={copySummary} label="Copy BPM" />
          </div>
        </div>
      </div>
    </div>
  );
}
