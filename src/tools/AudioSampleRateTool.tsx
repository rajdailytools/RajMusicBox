import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { calculateUncompressedAudioSize } from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

const SAMPLE_RATE_PRESETS = [
  { label: '44.1 kHz (CD)', hz: 44100 },
  { label: '48 kHz (Studio / Video)', hz: 48000 },
  { label: '88.2 kHz', hz: 88200 },
  { label: '96 kHz (Hi-Res)', hz: 96000 },
  { label: '192 kHz (Mastering)', hz: 192000 },
];

const BIT_DEPTH_OPTIONS = [8, 16, 24, 32];

const CHANNEL_PRESETS = [
  { label: 'Mono (1)', count: 1 },
  { label: 'Stereo (2)', count: 2 },
  { label: '5.1 Surround (6)', count: 6 },
  { label: '7.1 Surround (8)', count: 8 },
];

export function AudioSampleRateTool() {
  const [sampleRate, setSampleRate] = useState<string>('48000');
  const [bitDepth, setBitDepth] = useState<number>(24);
  const [channels, setChannels] = useState<string>('2');
  const [hours, setHours] = useState<string>('0');
  const [minutes, setMinutes] = useState<string>('4');
  const [seconds, setSeconds] = useState<string>('0');

  const sr = Number(sampleRate);
  const ch = Number(channels);
  const h = Math.max(0, Number(hours) || 0);
  const m = Math.max(0, Number(minutes) || 0);
  const s = Math.max(0, Number(seconds) || 0);
  const totalDurationSec = h * 3600 + m * 60 + s;

  const isValid =
    Number.isFinite(sr) &&
    sr >= 8000 &&
    sr <= 768000 &&
    Number.isFinite(ch) &&
    ch >= 1 &&
    ch <= 128 &&
    totalDurationSec > 0;

  const result = isValid
    ? calculateUncompressedAudioSize(sr, bitDepth, ch, totalDurationSec)
    : null;

  const handleReset = () => {
    setSampleRate('48000');
    setBitDepth(24);
    setChannels('2');
    setHours('0');
    setMinutes('4');
    setSeconds('0');
  };

  const copySummary = result
    ? `Uncompressed PCM Audio (${(sr / 1000).toFixed(1)} kHz / ${bitDepth}-bit / ${ch} ch / ${totalDurationSec}s): ${result.megabytesDecimal.toFixed(2)} MB (${result.gigabytesDecimal.toFixed(4)} GB | ${result.kilobytesDecimal.toFixed(1)} KB) | Bitrate: ${result.bitrateKbps.toFixed(1)} kbps`
    : 'Enter valid audio parameters.';

  return (
    <div className="space-y-8">
      {/* Sample Rate Presets & Custom Input */}
      <div className="space-y-3">
        <label
          htmlFor="asr-rate"
          className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7]"
        >
          Sample Rate (Hz)
        </label>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_RATE_PRESETS.map((preset) => (
            <button
              key={preset.hz}
              type="button"
              onClick={() => setSampleRate(String(preset.hz))}
              className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                Number(sampleRate) === preset.hz
                  ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                  : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="max-w-xs">
          <input
            id="asr-rate"
            type="number"
            min={8000}
            max={768000}
            step={100}
            value={sampleRate}
            onChange={(e) => setSampleRate(e.target.value)}
            className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-2.5 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          />
        </div>
      </div>

      {/* Bit Depth, Channels, Duration */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2">
            Bit Depth
          </label>
          <div className="grid grid-cols-4 gap-2">
            {BIT_DEPTH_OPTIONS.map((bd) => (
              <button
                key={bd}
                type="button"
                onClick={() => setBitDepth(bd)}
                className={`py-2.5 rounded-xl font-mono text-sm font-bold border transition-colors ${
                  bitDepth === bd
                    ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                    : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED]'
                }`}
              >
                {bd}-bit
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#737373] dark:text-[#A1A1AA]">
            Theoretical dynamic range: ~{(bitDepth * 6.02).toFixed(0)} dB
          </p>
        </div>

        <div>
          <label
            htmlFor="asr-channels"
            className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2"
          >
            Channel Count
          </label>
          <input
            id="asr-channels"
            type="number"
            min={1}
            max={128}
            value={channels}
            onChange={(e) => setChannels(e.target.value)}
            className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-2.5 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {CHANNEL_PRESETS.map((p) => (
              <button
                key={p.count}
                type="button"
                onClick={() => setChannels(String(p.count))}
                className="px-2 py-1 rounded-lg text-[11px] font-medium border border-[#E2DFD7] dark:border-[#2C2C36] text-[#525252] dark:text-[#A1A1AA] hover:border-[#7C3AED] hover:text-[#7C3AED]"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2">
            Audio Duration (H : M : S)
          </label>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <input
                aria-label="Duration hours"
                type="number"
                min={0}
                max={999}
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3 py-2.5 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
              />
              <span className="block mt-1 text-[11px] text-center text-[#737373] dark:text-[#A1A1AA]">
                Hours
              </span>
            </div>
            <div>
              <input
                aria-label="Duration minutes"
                type="number"
                min={0}
                max={5999}
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3 py-2.5 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
              />
              <span className="block mt-1 text-[11px] text-center text-[#737373] dark:text-[#A1A1AA]">
                Minutes
              </span>
            </div>
            <div>
              <input
                aria-label="Duration seconds"
                type="number"
                min={0}
                max={59999}
                value={seconds}
                onChange={(e) => setSeconds(e.target.value)}
                className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3 py-2.5 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
              />
              <span className="block mt-1 text-[11px] text-center text-[#737373] dark:text-[#A1A1AA]">
                Seconds
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Output Results */}
      {!isValid || !result ? (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-800 dark:text-amber-200">
          Enter a sample rate between 8,000 and 768,000 Hz, between 1 and 128 channels, and a duration greater than 0 seconds.
        </div>
      ) : (
        <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Estimated Size (MB)
              </p>
              <p className="mt-1 font-mono tabular-nums text-3xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                {result.megabytesDecimal.toFixed(2)} MB
              </p>
              <p className="mt-1 font-mono text-xs text-[#737373] dark:text-[#8E8E9A]">
                Binary: {result.mebibytesBinary.toFixed(2)} MiB
              </p>
            </div>

            <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Size in Kilobytes (KB)
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {result.kilobytesDecimal.toLocaleString(undefined, { maximumFractionDigits: 1 })} KB
              </p>
              <p className="mt-1 font-mono text-xs text-[#737373] dark:text-[#8E8E9A]">
                {Math.round(result.totalBytes).toLocaleString()} bytes
              </p>
            </div>

            <div className="rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D] p-4">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Size in Gigabytes (GB)
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {result.gigabytesDecimal.toFixed(4)} GB
              </p>
              <p className="mt-1 font-mono text-xs text-[#737373] dark:text-[#8E8E9A]">
                Binary: {result.gibibytesBinary.toFixed(4)} GiB
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E7E5E0] dark:border-[#24242E] text-sm">
            <div>
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Uncompressed Bitrate</p>
              <p className="font-mono tabular-nums font-bold text-[#171717] dark:text-[#F5F5F7]">
                {result.bitrateKbps.toLocaleString(undefined, { maximumFractionDigits: 1 })} kbps ({result.bitrateMbps.toFixed(3)} Mbps)
              </p>
            </div>
            <div>
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Storage per Minute</p>
              <p className="font-mono tabular-nums font-bold text-[#171717] dark:text-[#F5F5F7]">
                {result.mbPerMinute.toFixed(2)} MB / min
              </p>
            </div>
            <div>
              <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Nyquist Frequency Limit</p>
              <p className="font-mono tabular-nums font-bold text-[#171717] dark:text-[#F5F5F7]">
                {(sr / 2000).toFixed(2)} kHz
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7E5E0] dark:border-[#24242E] space-y-3">
            <h4 className="text-sm font-bold text-[#171717] dark:text-[#F5F5F7]">
              Estimated Format Comparison ({totalDurationSec}s duration)
            </h4>
            <div className="overflow-x-auto rounded-xl border border-[#E7E5E0] dark:border-[#2A2A36] bg-white dark:bg-[#18181D]">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#FAF8F2] dark:bg-[#121217] text-[#737373] dark:text-[#A1A1AA]">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Format</th>
                    <th className="px-4 py-2.5 font-semibold">Typical Bitrate</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Est. Size</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE5] dark:divide-[#262632] font-mono text-[#171717] dark:text-[#F5F5F7]">
                  <tr>
                    <td className="px-4 py-2 font-sans font-semibold">Uncompressed WAV / AIFF</td>
                    <td className="px-4 py-2">{result.bitrateKbps.toFixed(0)} kbps</td>
                    <td className="px-4 py-2 text-right font-bold">{result.megabytesDecimal.toFixed(2)} MB</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-sans font-semibold">FLAC Lossless (est. ~55%)</td>
                    <td className="px-4 py-2">~{(result.bitrateKbps * 0.55).toFixed(0)} kbps</td>
                    <td className="px-4 py-2 text-right">{(result.megabytesDecimal * 0.55).toFixed(2)} MB</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-sans font-semibold">MP3 High Quality</td>
                    <td className="px-4 py-2">320 kbps CBR</td>
                    <td className="px-4 py-2 text-right">{((320 * 1000 * totalDurationSec) / 8 / 1_000_000).toFixed(2)} MB</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-sans font-semibold">MP3 Standard</td>
                    <td className="px-4 py-2">192 kbps CBR</td>
                    <td className="px-4 py-2 text-right">{((192 * 1000 * totalDurationSec) / 8 / 1_000_000).toFixed(2)} MB</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-sans font-semibold">MP3 / AAC Streaming</td>
                    <td className="px-4 py-2">128 kbps CBR</td>
                    <td className="px-4 py-2 text-right">{((128 * 1000 * totalDurationSec) / 8 / 1_000_000).toFixed(2)} MB</td>
                  </tr>
                </tbody>
              </table>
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
