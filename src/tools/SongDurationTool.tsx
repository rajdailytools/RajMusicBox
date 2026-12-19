import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatDurationSeconds } from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { decodeAudioFile, formatBytes, formatTimeMs } from '../utils/audioEngine';

const SIGNATURE_PRESETS = [
  { label: '4/4', num: 4, den: 4 },
  { label: '3/4', num: 3, den: 4 },
  { label: '2/4', num: 2, den: 4 },
  { label: '6/8', num: 6, den: 8 },
  { label: '5/4', num: 5, den: 4 },
  { label: '7/8', num: 7, den: 8 },
];

export function SongDurationTool() {
  const [bars, setBars] = useState<string>('64');
  const [bpm, setBpm] = useState<string>('120');
  const [beatsPerBar, setBeatsPerBar] = useState<string>('4');
  const [beatUnit, setBeatUnit] = useState<number>(4);
  const [dawQuarterNoteClock, setDawQuarterNoteClock] = useState<boolean>(true);
  const [modeTab, setModeTab] = useState<'calc' | 'file'>('calc');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioMeta, setAudioMeta] = useState<{ duration: number; sampleRate: number; channels: number; size: number } | null>(null);
  const [isDecoding, setIsDecoding] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const handleInspectFile = async (f: File) => {
    setAudioFile(f);
    setFileError(null);
    setAudioMeta(null);
    setIsDecoding(true);
    try {
      const buf = await decodeAudioFile(f);
      setAudioMeta({
        duration: buf.duration,
        sampleRate: buf.sampleRate,
        channels: buf.numberOfChannels,
        size: f.size,
      });
    } catch (e) {
      setFileError(e instanceof Error ? e.message : 'Unable to decode audio file.');
    } finally {
      setIsDecoding(false);
    }
  };

  const parsedBars = Math.max(0, Number(bars) || 0);
  const parsedBpm = Math.max(1, Number(bpm) || 120);
  const parsedNumerator = Math.max(1, Number(beatsPerBar) || 4);

  // If DAW quarter-note clock is active, scale beats per bar by (4 / beatUnit); e.g. 6/8 = 3 quarter notes per bar.
  const effectiveQuarterBeatsPerBar = dawQuarterNoteClock
    ? parsedNumerator * (4 / beatUnit)
    : parsedNumerator;

  const totalBeats = parsedBars * effectiveQuarterBeatsPerBar;
  const totalSeconds = (totalBeats * 60) / parsedBpm;
  const secondsPerBar = parsedBars > 0 ? totalSeconds / parsedBars : 0;
  const barsPerMinute = secondsPerBar > 0 ? 60 / secondsPerBar : 0;
  const formatted = formatDurationSeconds(totalSeconds);

  const isInvalid = parsedBars <= 0 || Number(bpm) <= 0 || Number(beatsPerBar) <= 0;

  const handleReset = () => {
    setBars('64');
    setBpm('120');
    setBeatsPerBar('4');
    setBeatUnit(4);
    setDawQuarterNoteClock(true);
  };

  const copyText = `Song Duration: ${formatted.mmss} (${totalSeconds.toFixed(2)} seconds) | ${parsedBars} bars at ${parsedBpm} BPM in ${parsedNumerator}/${beatUnit} | Total Beats: ${totalBeats.toFixed(1)}`;

  return (
    <div className="space-y-8">
      {/* Mode Switch */}
      <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#160F29] p-1">
        <button
          type="button"
          onClick={() => setModeTab('calc')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            modeTab === 'calc' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
          }`}
        >
          Bars &amp; BPM Calculator
        </button>
        <button
          type="button"
          onClick={() => setModeTab('file')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            modeTab === 'file' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
          }`}
        >
          Inspect Audio File
        </button>
      </div>

      {modeTab === 'file' ? (
        <div className="space-y-5">
          <AudioUploadBox
            onFileSelected={handleInspectFile}
            selectedFile={audioFile}
            onClear={() => {
              setAudioFile(null);
              setAudioMeta(null);
              setFileError(null);
            }}
            isLoading={isDecoding}
            error={fileError}
          />
          {audioMeta && (
            <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Exact Duration</p>
                <p className="mt-1 font-mono text-3xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                  {formatTimeMs(audioMeta.duration)}
                </p>
                <p className="mt-1 text-xs font-mono text-[#737373]">{audioMeta.duration.toFixed(3)} sec</p>
              </div>
              <div>
                <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Estimated Bars at {parsedBpm} BPM</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                  {((audioMeta.duration * parsedBpm) / (60 * effectiveQuarterBeatsPerBar)).toFixed(1)}
                </p>
                <p className="mt-1 text-xs text-[#737373]">in {parsedNumerator}/{beatUnit}</p>
              </div>
              <div>
                <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">Sample Rate &amp; Channels</p>
                <p className="mt-1 font-mono text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                  {(audioMeta.sampleRate / 1000).toFixed(1)} kHz · {audioMeta.channels} ch
                </p>
              </div>
              <div>
                <p className="text-xs text-[#737373] dark:text-[#A1A1AA]">File Size</p>
                <p className="mt-1 font-mono text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                  {formatBytes(audioMeta.size)}
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label htmlFor="sd-bars" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2">
            Number of Bars (Measures)
          </label>
          <input
            id="sd-bars"
            type="number"
            min={1}
            max={10000}
            step={1}
            value={bars}
            onChange={(e) => setBars(e.target.value)}
            className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-3 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sd-bpm" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2">
            Tempo (BPM)
          </label>
          <input
            id="sd-bpm"
            type="number"
            min={20}
            max={400}
            step={0.5}
            value={bpm}
            onChange={(e) => setBpm(e.target.value)}
            className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-4 py-3 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] mb-2">
            Custom Time Signature
          </label>
          <div className="flex items-center gap-2">
            <input
              aria-label="Beats per bar"
              type="number"
              min={1}
              max={32}
              value={beatsPerBar}
              onChange={(e) => setBeatsPerBar(e.target.value)}
              className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3.5 py-3 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
            />
            <span className="font-mono text-lg font-bold text-[#737373]">/</span>
            <select
              aria-label="Beat unit denominator"
              value={beatUnit}
              onChange={(e) => setBeatUnit(Number(e.target.value))}
              className="w-full rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-3.5 py-3 font-mono text-base font-semibold text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
            >
              <option value={2}>2</option>
              <option value={4}>4</option>
              <option value={8}>8</option>
              <option value={16}>16</option>
            </select>
          </div>
        </div>
      </div>

      {/* Presets & Clock Option */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#737373] dark:text-[#A1A1AA] mr-1">
            Presets:
          </span>
          {SIGNATURE_PRESETS.map((preset) => {
            const active = Number(beatsPerBar) === preset.num && beatUnit === preset.den;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setBeatsPerBar(String(preset.num));
                  setBeatUnit(preset.den);
                }}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                    : 'bg-white dark:bg-[#18181D] border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-[#525252] dark:text-[#A1A1AA] cursor-pointer">
          <input
            type="checkbox"
            checked={dawQuarterNoteClock}
            onChange={(e) => setDawQuarterNoteClock(e.target.checked)}
            className="rounded accent-[#7C3AED]"
          />
          <span>BPM based on quarter note (DAW standard)</span>
        </label>
      </div>

      {/* Results Section */}
      {isInvalid ? (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-800 dark:text-amber-200">
          Please enter positive values greater than zero for bars, BPM, and beats per bar.
        </div>
      ) : (
        <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Formatted Duration (MM:SS)
              </p>
              <p className="mt-1 font-mono tabular-nums text-3xl sm:text-4xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                {formatted.mmss}
              </p>
              <p className="mt-1 text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
                HH:MM:SS — {formatted.hhmmss}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Total Seconds
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {totalSeconds.toFixed(2)} s
              </p>
              <p className="mt-1 text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
                {(totalSeconds / 60).toFixed(2)} minutes
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Total Beats
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {Number.isInteger(totalBeats) ? totalBeats : totalBeats.toFixed(1)}
              </p>
              <p className="mt-1 text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
                {effectiveQuarterBeatsPerBar} beats / bar
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                Time per Bar
              </p>
              <p className="mt-1 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {secondsPerBar.toFixed(2)} s
              </p>
              <p className="mt-1 text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
                {barsPerMinute.toFixed(1)} bars / min
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E7E5E0] dark:border-[#24242E] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <CopyButton text={copyText} />
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
}
