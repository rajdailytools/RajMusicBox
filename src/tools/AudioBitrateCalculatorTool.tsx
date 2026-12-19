import React, { useMemo, useState } from 'react';
import { PrivacyNotice } from '../components/PrivacyNotice';

type SolveMode = 'size' | 'bitrate' | 'duration';

const BITRATE_PRESETS = [64, 96, 128, 192, 256, 320, 1411, 2304];

export function AudioBitrateCalculatorTool() {
  const [solveFor, setSolveFor] = useState<SolveMode>('size');
  const [bitrateKbps, setBitrateKbps] = useState(320);
  const [durationMin, setDurationMin] = useState(4);
  const [durationSec, setDurationSec] = useState(0);
  const [fileSizeMb, setFileSizeMb] = useState(9.6);

  const totalSec = Math.max(1, durationMin * 60 + durationSec);

  const result = useMemo(() => {
    // Decimal SI units: 1 MB = 1,000,000 bytes, 1 kbps = 1,000 bits/sec
    if (solveFor === 'size') {
      const bytes = (bitrateKbps * 1000 * totalSec) / 8;
      const mbDec = bytes / 1_000_000;
      const mibBin = bytes / (1024 * 1024);
      const perHourMb = ((bitrateKbps * 1000 * 3600) / 8) / 1_000_000;
      return { mbDec, mibBin, perHourMb, solvedBitrate: bitrateKbps, solvedSec: totalSec };
    }
    if (solveFor === 'bitrate') {
      const kbps = (fileSizeMb * 1_000_000 * 8) / (totalSec * 1000);
      const perHourMb = ((kbps * 1000 * 3600) / 8) / 1_000_000;
      return { mbDec: fileSizeMb, mibBin: (fileSizeMb * 1_000_000) / (1024 * 1024), perHourMb, solvedBitrate: kbps, solvedSec: totalSec };
    }
    const secs = (fileSizeMb * 1_000_000 * 8) / Math.max(1, bitrateKbps * 1000);
    const perHourMb = ((bitrateKbps * 1000 * 3600) / 8) / 1_000_000;
    return { mbDec: fileSizeMb, mibBin: (fileSizeMb * 1_000_000) / (1024 * 1024), perHourMb, solvedBitrate: bitrateKbps, solvedSec: secs };
  }, [solveFor, bitrateKbps, totalSec, fileSizeMb]);

  const fmtTime = (secs: number) => {
    const s = Math.max(0, Math.round(secs));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return h > 0 ? `${h}h ${m}m ${r}s` : `${m}m ${r}s`;
  };

  return (
    <div className="space-y-6">
      <div className="inline-flex flex-wrap rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#160F29] p-1">
        {[
          { id: 'size' as const, label: 'Solve File Size' },
          { id: 'bitrate' as const, label: 'Solve Bitrate (kbps)' },
          { id: 'duration' as const, label: 'Solve Duration' },
        ].map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setSolveFor(opt.id)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              solveFor === opt.id ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
        {solveFor !== 'bitrate' && (
          <div className="space-y-2">
            <label htmlFor="br-kbps" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] block">
              Audio Bitrate (kbps)
            </label>
            <input
              id="br-kbps"
              type="number"
              min={8}
              max={10000}
              value={bitrateKbps}
              onChange={(e) => setBitrateKbps(Math.max(8, Number(e.target.value) || 128))}
              className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]"
            />
            <div className="flex flex-wrap gap-1.5">
              {BITRATE_PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setBitrateKbps(p)}
                  className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold border cursor-pointer ${
                    bitrateKbps === p
                      ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                      : 'border-[#E6DEFA] dark:border-[#2D224A] text-[#5B4B75] dark:text-[#B9ADD2]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {solveFor !== 'duration' && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] block">
              Audio Duration (Minutes & Seconds)
            </span>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-[11px] text-[#5B4B75] dark:text-[#B9ADD2]">
                Minutes
                <input
                  type="number"
                  min={0}
                  max={9999}
                  value={durationMin}
                  onChange={(e) => setDurationMin(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1 w-full px-3 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]"
                />
              </label>
              <label className="text-[11px] text-[#5B4B75] dark:text-[#B9ADD2]">
                Seconds
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={durationSec}
                  onChange={(e) => setDurationSec(Math.max(0, Math.min(59, Number(e.target.value) || 0)))}
                  className="mt-1 w-full px-3 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]"
                />
              </label>
            </div>
          </div>
        )}

        {solveFor !== 'size' && (
          <div className="space-y-2">
            <label htmlFor="br-mb" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] block">
              File Size (Decimal MB)
            </label>
            <input
              id="br-mb"
              type="number"
              min={0.1}
              step={0.1}
              value={fileSizeMb}
              onChange={(e) => setFileSizeMb(Math.max(0.1, Number(e.target.value) || 1))}
              className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#7C3AED]/40 bg-[#F8F5FF] dark:bg-[#160F29] p-5 text-center">
          <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">
            {solveFor === 'size' ? 'Estimated File Size' : solveFor === 'bitrate' ? 'Required Bitrate' : 'Estimated Duration'}
          </p>
          <p className="mt-1 text-3xl font-mono font-extrabold text-[#7C3AED] dark:text-[#06B6D4]">
            {solveFor === 'size'
              ? `${result.mbDec.toFixed(2)} MB`
              : solveFor === 'bitrate'
                ? `${Math.round(result.solvedBitrate)} kbps`
                : fmtTime(result.solvedSec)}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 text-center">
          <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Binary Size (MiB)</p>
          <p className="mt-1 text-2xl font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
            {result.mibBin.toFixed(2)} MiB
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 text-center">
          <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Hourly Bandwidth / Storage</p>
          <p className="mt-1 text-2xl font-mono font-bold text-[#EC4899]">
            {result.perHourMb.toFixed(1)} MB/hr
          </p>
        </div>
      </div>

      <PrivacyNotice text="Constant bitrate (CBR) estimates exclude container overhead and embedded artwork. Actual VBR MP3/AAC sizes vary based on audio complexity." />
    </div>
  );
}
