import React from 'react';
import { AudioLines, Layers, RefreshCw, Scissors, Volume2 } from 'lucide-react';

const EQ_COLUMNS = [
  [0.45, 0.72, 0.55, 0.9, 0.65, 0.82, 0.48, 0.7, 0.42],
];

const SIDE_BARS_LEFT = [24, 38, 52, 68, 82, 58, 44, 62, 74, 48, 32, 22];
const SIDE_BARS_RIGHT = [22, 34, 50, 66, 80, 56, 40, 58, 72, 46, 30, 20];

export function HeroAudioScene() {
  return (
    <div
      className="relative w-full max-w-[920px] mx-auto pt-3 pb-2 select-none"
      aria-label="3D neon emerald headphones surrounded by animated equalizer bars and floating music tool icons"
      role="img"
    >
      {/* Ambient floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="animate-particle absolute left-[14%] top-[18%] w-1.5 h-1.5 rounded-full bg-[#00F5A0]" style={{ animationDelay: '0s' }} />
        <span className="animate-particle absolute left-[28%] top-[72%] w-1 h-1 rounded-full bg-[#16E6E0]" style={{ animationDelay: '1.1s' }} />
        <span className="animate-particle absolute left-[72%] top-[15%] w-1.5 h-1.5 rounded-full bg-[#FF941F]" style={{ animationDelay: '0.6s' }} />
        <span className="animate-particle absolute left-[84%] top-[64%] w-1.5 h-1.5 rounded-full bg-[#F000B8]" style={{ animationDelay: '1.8s' }} />
        <span className="animate-particle absolute left-[46%] top-[6%] w-1 h-1 rounded-full bg-[#00F5A0]" style={{ animationDelay: '2.2s' }} />
        <span className="animate-particle absolute left-[62%] top-[78%] w-1 h-1 rounded-full bg-[#16E6E0]" style={{ animationDelay: '0.3s' }} />
      </div>

      {/* Left & Right mirrored neon equalizer wings */}
      <div className="pointer-events-none hidden sm:flex items-end gap-1 absolute left-0 bottom-7 h-28 opacity-80">
        {SIDE_BARS_LEFT.map((pct, i) => (
          <div key={i} className="w-2 flex flex-col justify-end gap-0.5 h-full">
            {Array.from({ length: Math.round(pct / 12) }).map((_, seg) => (
              <span
                key={seg}
                className="block w-full h-1.5 rounded-[1px]"
                style={{
                  backgroundColor:
                    seg >= 5 ? '#FF941F' : seg >= 3 ? '#B6FF2B' : '#00F5A0',
                  opacity: 0.45 + seg * 0.1,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="pointer-events-none hidden sm:flex items-end gap-1 absolute right-0 bottom-7 h-28 opacity-80">
        {SIDE_BARS_RIGHT.map((pct, i) => (
          <div key={i} className="w-2 flex flex-col justify-end gap-0.5 h-full">
            {Array.from({ length: Math.round(pct / 12) }).map((_, seg) => (
              <span
                key={seg}
                className="block w-full h-1.5 rounded-[1px]"
                style={{
                  backgroundColor:
                    seg >= 5 ? '#FF941F' : seg >= 3 ? '#B6FF2B' : '#00F5A0',
                  opacity: 0.45 + seg * 0.1,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Central stage */}
      <div className="relative h-[240px] sm:h-[290px] flex items-center justify-center">
        {/* Orbital glowing energy swoosh */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[300px] sm:w-[460px] h-[95px] sm:h-[130px] rounded-full border border-[#FF941F]/55 rotate-[-11deg] shadow-[0_0_24px_rgba(255,148,31,0.35)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[260px] sm:w-[390px] h-[85px] sm:h-[115px] rounded-full border border-[#16E6E0]/45 rotate-[14deg] shadow-[0_0_20px_rgba(22,230,224,0.28)]"
        />

        {/* Floating Left 3D Cubes */}
        <div
          aria-hidden="true"
          className="animate-float-cube-a absolute left-[6%] sm:left-[18%] top-[6%] sm:top-[8%] w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#7C8CFF] bg-gradient-to-br from-[#4E5BFF] to-[#26238F] shadow-[0_10px_24px_rgba(78,91,255,0.55),inset_0_2px_3px_rgba(255,255,255,0.45)] flex flex-col items-center justify-center text-white"
        >
          <span className="text-[10px] sm:text-xs font-extrabold tracking-tight leading-none">♫</span>
          <span className="text-[9px] sm:text-[10px] font-black tracking-tight mt-0.5">MP3</span>
        </div>

        <div
          aria-hidden="true"
          className="animate-float-cube-b absolute left-[1%] sm:left-[9%] top-[40%] w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#FF70DF] bg-gradient-to-br from-[#F000B8] to-[#7D0066] shadow-[0_10px_24px_rgba(240,0,184,0.55),inset_0_2px_3px_rgba(255,255,255,0.45)] flex items-center justify-center text-white"
        >
          <Scissors className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        <div
          aria-hidden="true"
          className="animate-float-cube-a absolute left-[9%] sm:left-[19%] bottom-[8%] sm:bottom-[6%] w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#4CFFF8] bg-gradient-to-br from-[#16E6E0] to-[#005D66] shadow-[0_10px_24px_rgba(22,230,224,0.5),inset_0_2px_3px_rgba(255,255,255,0.45)] flex items-center justify-center text-white"
        >
          <AudioLines className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        {/* Floating Right 3D Cubes */}
        <div
          aria-hidden="true"
          className="animate-float-cube-b absolute right-[6%] sm:right-[18%] top-[5%] sm:top-[8%] w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#59FFC3] bg-gradient-to-br from-[#00F5A0] to-[#00734B] shadow-[0_10px_24px_rgba(0,245,160,0.52),inset_0_2px_3px_rgba(255,255,255,0.45)] flex items-center justify-center text-[#00241A]"
        >
          <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        <div
          aria-hidden="true"
          className="animate-float-cube-a absolute right-[1%] sm:right-[9%] top-[39%] w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#CE82FF] bg-gradient-to-br from-[#A12BFF] to-[#4A0B8F] shadow-[0_10px_24px_rgba(161,43,255,0.55),inset_0_2px_3px_rgba(255,255,255,0.45)] flex items-center justify-center text-white"
        >
          <Layers className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        <div
          aria-hidden="true"
          className="animate-float-cube-b absolute right-[9%] sm:right-[19%] bottom-[8%] sm:bottom-[6%] w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#FFD070] bg-gradient-to-br from-[#FF941F] to-[#9E4500] shadow-[0_10px_24px_rgba(255,148,31,0.55),inset_0_2px_3px_rgba(255,255,255,0.45)] flex items-center justify-center text-white"
        >
          <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        {/* Central Glowing Circular Portal + 3D Podium + Headphones */}
        <div className="relative flex flex-col items-center">
          {/* Glowing Neon Emerald Ring */}
          <div className="animate-ring-glow relative w-[184px] h-[184px] sm:w-[228px] sm:h-[228px] rounded-full border-[4px] border-[#00F5A0] shadow-[0_0_40px_rgba(0,245,160,0.65),0_0_80px_rgba(0,245,160,0.28),inset_0_0_36px_rgba(0,245,160,0.42)] bg-[radial-gradient(circle_at_50%_40%,rgba(0,245,160,0.28)_0%,rgba(0,59,53,0.72)_58%,rgba(0,22,19,0.94)_100%)] flex items-center justify-center">
            {/* Inner highlight ring */}
            <div className="absolute inset-2 rounded-full border border-[#FF941F]/55 opacity-75" />

            {/* Floating 3D Headphones + Multi-color Equalizer */}
            <div className="animate-float-slow relative w-[156px] h-[156px] sm:w-[192px] sm:h-[192px] flex items-center justify-center">
              <svg
                viewBox="0 0 220 200"
                className="w-full h-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.68)]"
                fill="none"
              >
                <defs>
                  <linearGradient id="hp-band" x1="30" y1="30" x2="190" y2="110" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#00F5A0" />
                    <stop offset="30%" stopColor="#3B5551" />
                    <stop offset="55%" stopColor="#0F2C27" />
                    <stop offset="82%" stopColor="#FF941F" />
                    <stop offset="100%" stopColor="#FFD27D" />
                  </linearGradient>
                  <linearGradient id="hp-cup-l" x1="25" y1="88" x2="72" y2="162" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFE169" />
                    <stop offset="45%" stopColor="#00F5A0" />
                    <stop offset="100%" stopColor="#006B47" />
                  </linearGradient>
                  <linearGradient id="hp-cup-r" x1="195" y1="88" x2="148" y2="162" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFE169" />
                    <stop offset="45%" stopColor="#FF941F" />
                    <stop offset="100%" stopColor="#A63F00" />
                  </linearGradient>
                  <linearGradient id="hp-cushion" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#26433E" />
                    <stop offset="100%" stopColor="#071614" />
                  </linearGradient>
                </defs>

                {/* Headband Outer Arch */}
                <path
                  d="M42 118C42 64 70 28 110 28C150 28 178 64 178 118"
                  stroke="url(#hp-band)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                {/* Headband Highlight */}
                <path
                  d="M52 104C55 62 78 36 110 36C142 36 165 62 168 104"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Left Ear Cup */}
                <g transform="rotate(-12 52 126)">
                  <rect x="28" y="92" width="32" height="68" rx="16" fill="url(#hp-cup-l)" />
                  <rect x="31" y="98" width="8" height="44" rx="4" fill="rgba(255,255,255,0.45)" />
                  <rect x="50" y="94" width="22" height="64" rx="11" fill="url(#hp-cushion)" stroke="#00F5A0" strokeWidth="1.5" />
                </g>

                {/* Right Ear Cup */}
                <g transform="rotate(12 168 126)">
                  <rect x="160" y="92" width="32" height="68" rx="16" fill="url(#hp-cup-r)" />
                  <rect x="181" y="98" width="8" height="44" rx="4" fill="rgba(255,255,255,0.45)" />
                  <rect x="148" y="94" width="22" height="64" rx="11" fill="url(#hp-cushion)" stroke="#FF941F" strokeWidth="1.5" />
                </g>
              </svg>

              {/* Center Animated Equalizer Matrix inside the headphones */}
              <div className="absolute inset-0 flex items-center justify-center pt-5">
                <div className="flex items-end gap-[3px] sm:gap-1 h-16 sm:h-[72px]">
                  {EQ_COLUMNS[0].map((amp, colIdx) => {
                    const color =
                      colIdx < 2
                        ? 'from-[#00F5A0] to-[#16E6E0]'
                        : colIdx < 5
                          ? 'from-[#00D978] via-[#A12BFF] to-[#F000B8]'
                          : colIdx < 7
                            ? 'from-[#F000B8] to-[#FF941F]'
                            : 'from-[#FF941F] to-[#FFE169]';
                    return (
                      <span
                        key={colIdx}
                        style={{
                          height: `${Math.round(amp * 100)}%`,
                          animationDelay: `${(colIdx * 0.14).toFixed(2)}s`,
                        }}
                        className={`w-2 sm:w-2.5 rounded-sm bg-gradient-to-t ${color} shadow-[0_0_10px_rgba(0,245,160,0.45)] animate-wave-bar`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Sleek Neon Podium Base */}
          <div className="relative -mt-2 w-[210px] sm:w-[270px] h-6 rounded-full border-2 border-[#00F5A0] bg-gradient-to-r from-[#003B35] via-[#00D978]/40 to-[#003B35] shadow-[0_0_26px_rgba(0,245,160,0.72),0_10px_28px_rgba(0,0,0,0.75)]">
            <div className="absolute inset-x-4 top-1 h-1.5 rounded-full bg-gradient-to-r from-[#FF941F]/60 via-[#00F5A0] to-[#FF941F]/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
