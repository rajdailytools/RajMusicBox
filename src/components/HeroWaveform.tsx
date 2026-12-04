import React from 'react';
import { Link } from 'react-router-dom';

const WAVE_BARS = [
  28, 44, 62, 38, 76, 94, 58, 84, 100, 68, 46, 88, 72, 96, 54, 78, 64, 42, 86, 60, 48, 74, 36, 52,
];

export function HeroWaveform() {
  return (
    <div className="relative rounded-3xl border border-[#E5E0F5] dark:border-[#2C2545] bg-white dark:bg-[#16151E] p-6 sm:p-7 shadow-sm overflow-hidden">
      {/* Subtle ambient violet sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#7C3AED]/12 dark:bg-[#7C3AED]/20 blur-3xl"
      />

      <div className="relative flex items-center justify-between gap-4 pb-5 border-b border-[#F1EEF9] dark:border-[#242136]">
        <div>
          <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
            Acoustic Reference Studio
          </p>
          <p className="text-base font-bold text-[#171717] dark:text-[#F5F5F7] mt-0.5">
            Live Precision Utilities
          </p>
        </div>
        <div className="text-right font-mono tabular-nums">
          <div className="text-sm font-bold text-[#7C3AED] dark:text-[#A78BFA]">120.0 BPM</div>
          <div className="text-xs text-[#737373] dark:text-[#A1A1AA]">A4 = 440 Hz · 4/4</div>
        </div>
      </div>

      {/* Music Waveform Visualizer */}
      <div
        aria-label="Decorative violet music waveform graphic"
        role="img"
        className="relative my-7 h-32 sm:h-36 flex items-end justify-between gap-1.5 sm:gap-2 px-1"
      >
        {WAVE_BARS.map((heightPct, idx) => {
          const isAccent = idx % 4 === 0 || idx === 8 || idx === 13;
          return (
            <div
              key={idx}
              style={{
                height: `${heightPct}%`,
                animationDelay: `${(idx * 0.11).toFixed(2)}s`,
              }}
              className={`flex-1 rounded-full animate-wave-bar ${
                isAccent
                  ? 'bg-gradient-to-t from-[#4F46E5] to-[#7C3AED] dark:from-[#6366F1] dark:to-[#A78BFA]'
                  : 'bg-[#7C3AED]/28 dark:bg-[#A78BFA]/30'
              }`}
            />
          );
        })}
      </div>

      {/* Real quick-jump reference benchmarks */}
      <div className="relative grid grid-cols-3 gap-3 pt-4 border-t border-[#F1EEF9] dark:border-[#242136] text-left">
        <Link
          to="/tools/tempo-converter"
          className="group rounded-xl p-2.5 -m-1 hover:bg-[#FAF8F2] dark:hover:bg-[#1E1C2A] transition-colors"
        >
          <p className="text-[11px] font-medium text-[#737373] dark:text-[#A1A1AA]">1/4 Note Delay</p>
          <p className="font-mono tabular-nums text-sm font-bold text-[#171717] dark:text-[#F5F5F7] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]">
            500.0 ms
          </p>
        </Link>
        <Link
          to="/tools/frequency-to-note"
          className="group rounded-xl p-2.5 -m-1 hover:bg-[#FAF8F2] dark:hover:bg-[#1E1C2A] transition-colors"
        >
          <p className="text-[11px] font-medium text-[#737373] dark:text-[#A1A1AA]">Middle C4</p>
          <p className="font-mono tabular-nums text-sm font-bold text-[#171717] dark:text-[#F5F5F7] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]">
            261.63 Hz
          </p>
        </Link>
        <Link
          to="/tools/audio-sample-rate-calculator"
          className="group rounded-xl p-2.5 -m-1 hover:bg-[#FAF8F2] dark:hover:bg-[#1E1C2A] transition-colors"
        >
          <p className="text-[11px] font-medium text-[#737373] dark:text-[#A1A1AA]">48kHz / 24-bit</p>
          <p className="font-mono tabular-nums text-sm font-bold text-[#171717] dark:text-[#F5F5F7] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]">
            2,304 kbps
          </p>
        </Link>
      </div>
    </div>
  );
}
