import React from 'react';
import { Link } from 'react-router-dom';

const WAVE_BARS = [
  28, 44, 62, 38, 76, 94, 58, 84, 100, 68, 46, 88, 72, 96, 54, 78, 64, 42, 86, 60, 48, 74, 36, 52,
];

export function HeroWaveform() {
  return (
    <div className="relative rounded-3xl border border-[#DDD2FA] dark:border-[#342657] bg-[#160F29] shadow-lg overflow-hidden">
      {/* Generated studio visual background with safe gradient fallback */}
      <img
        src="/src/assets/images/hero_audio_studio_1797678360901.jpg"
        alt="Modern music production studio desk with glowing purple, cyan, and pink sound waves"
        className="w-full h-full object-cover absolute inset-0 opacity-65"
        loading="eager"
      />
      {/* Rich scrim ensuring crisp WCAG AA legibility over studio image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#100B1D]/85 via-[#4C1D95]/60 to-[#100B1D]/92"
      />

      <div className="relative p-6 sm:p-7 flex flex-col justify-between min-h-[20rem]">
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/15">
          <div>
            <p className="text-xs font-medium text-[#D5C9EE]">
              Browser-Local Audio Studio
            </p>
            <p className="text-base font-bold text-white mt-0.5">
              36 Precision Music &amp; Audio Tools
            </p>
          </div>
          <div className="text-right font-mono tabular-nums">
            <div className="text-sm font-bold text-[#06B6D4]">120.0 BPM</div>
            <div className="text-xs text-[#D5C9EE]">A4 = 440 Hz · 48 kHz</div>
          </div>
        </div>

        {/* Animated Sound Wave Visualizer */}
        <div
          aria-label="Animated purple, cyan, and pink audio waveform visualizer"
          role="img"
          className="my-7 h-28 sm:h-32 flex items-end justify-between gap-1.5 sm:gap-2 px-1"
        >
          {WAVE_BARS.map((heightPct, idx) => {
            const isPink = idx % 5 === 0;
            const isCyan = idx % 3 === 1;
            return (
              <div
                key={idx}
                style={{
                  height: `${heightPct}%`,
                  animationDelay: `${(idx * 0.1).toFixed(2)}s`,
                }}
                className={`flex-1 rounded-full animate-wave-bar ${
                  isPink
                    ? 'bg-gradient-to-t from-[#7C3AED] to-[#EC4899]'
                    : isCyan
                      ? 'bg-gradient-to-t from-[#4C1D95] to-[#06B6D4]'
                      : 'bg-gradient-to-t from-[#4C1D95]/90 to-[#A855F7]'
                }`}
              />
            );
          })}
        </div>

        {/* Quick-jump live tool benchmarks */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/15 text-left">
          <Link
            to="/tools/audio-converter"
            className="group rounded-xl p-2 -m-1 hover:bg-white/10 transition-colors"
          >
            <p className="text-[11px] font-medium text-[#D5C9EE]">Export Audio</p>
            <p className="font-mono text-xs sm:text-sm font-bold text-white group-hover:text-[#06B6D4]">
              16/24/32f WAV
            </p>
          </Link>
          <Link
            to="/tools/bpm-finder"
            className="group rounded-xl p-2 -m-1 hover:bg-white/10 transition-colors"
          >
            <p className="text-[11px] font-medium text-[#D5C9EE]">BPM &amp; Key</p>
            <p className="font-mono text-xs sm:text-sm font-bold text-white group-hover:text-[#EC4899]">
              Local DSP
            </p>
          </Link>
          <Link
            to="/tools/online-voice-recorder"
            className="group rounded-xl p-2 -m-1 hover:bg-white/10 transition-colors"
          >
            <p className="text-[11px] font-medium text-[#D5C9EE]">Studio Mic</p>
            <p className="font-mono text-xs sm:text-sm font-bold text-white group-hover:text-[#A855F7]">
              Zero Upload
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
