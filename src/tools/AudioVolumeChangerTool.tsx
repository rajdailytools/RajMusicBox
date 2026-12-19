import React, { useState } from 'react';
import { RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import {
  adjustVolumeBuffer,
  audioBufferToWavBlob,
  decodeAudioFile,
  measurePeakAndRms,
  replaceFileExt,
} from '../utils/audioEngine';

export function AudioVolumeChangerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [origStats, setOrigStats] = useState<{ peakDb: number; rmsDb: number } | null>(null);
  const [afterStats, setAfterStats] = useState<{ peakDb: number; rmsDb: number; clippedSamples: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gainDb, setGainDb] = useState(0);
  const [softLimit, setSoftLimit] = useState(true);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);

  const handleFile = async (f: File) => {
    setFile(f);
    setBuffer(null);
    setOutputBlob(null);
    setAfterStats(null);
    setError(null);
    setLoading(true);
    try {
      const decoded = await decodeAudioFile(f);
      setBuffer(decoded);
      const stats = measurePeakAndRms(decoded);
      setOrigStats({ peakDb: stats.peakDb, rmsDb: stats.rmsDb });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode file.');
    } finally {
      setLoading(false);
    }
  };

  const handleNormalize = (targetDb: number) => {
    if (!origStats) return;
    const needed = Math.max(-24, Math.min(24, targetDb - origStats.peakDb));
    setGainDb(Math.round(needed * 10) / 10);
    setOutputBlob(null);
  };

  const handleApply = () => {
    if (!buffer) return;
    const gainLinear = Math.pow(10, gainDb / 20);
    const { buffer: outBuf, clippedSamples } = adjustVolumeBuffer(buffer, gainLinear, softLimit);
    const post = measurePeakAndRms(outBuf);
    setAfterStats({ peakDb: post.peakDb, rmsDb: post.rmsDb, clippedSamples });
    setOutputBlob(audioBufferToWavBlob(outBuf, 16));
  };

  const handleReset = () => {
    setFile(null);
    setBuffer(null);
    setOrigStats(null);
    setAfterStats(null);
    setOutputBlob(null);
    setError(null);
    setGainDb(0);
  };

  const gainPct = Math.pow(10, gainDb / 20) * 100;

  return (
    <div className="space-y-6">
      <AudioUploadBox selectedFile={file} onFileSelected={handleFile} onClear={handleReset} isLoading={loading} error={error} />

      {buffer && origStats && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-3.5">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Original Peak</p>
              <p className="font-mono tabular-nums font-bold text-[#24133D] dark:text-[#F5F2FF] mt-0.5">
                {origStats.peakDb.toFixed(1)} dBFS
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-3.5">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Original RMS</p>
              <p className="font-mono tabular-nums font-bold text-[#24133D] dark:text-[#F5F2FF] mt-0.5">
                {origStats.rmsDb.toFixed(1)} dBFS
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-3.5">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Gain (dB)</p>
              <p className="font-mono tabular-nums font-bold text-[#7C3AED] dark:text-[#A855F7] mt-0.5">
                {gainDb >= 0 ? `+${gainDb.toFixed(1)}` : gainDb.toFixed(1)} dB
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-3.5">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Linear Scale</p>
              <p className="font-mono tabular-nums font-bold text-[#06B6D4] mt-0.5">
                {gainPct.toFixed(0)}%
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <input
              aria-label="Volume gain in decibels"
              type="range"
              min={-24}
              max={24}
              step={0.5}
              value={gainDb}
              onChange={(e) => {
                setGainDb(Number(e.target.value));
                setOutputBlob(null);
              }}
              className="w-full"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleNormalize(-1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#7C3AED]/40 bg-[#F8F5FF] dark:bg-[#1A132D] text-[#7C3AED] dark:text-[#A855F7]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Normalize to −1 dBFS</span>
              </button>
              <button
                type="button"
                onClick={() => handleNormalize(-0.1)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] text-[#24133D] dark:text-[#F5F2FF]"
              >
                Normalize to −0.1 dBFS
              </button>
              <label className="ml-auto flex items-center gap-2 text-xs font-medium text-[#24133D] dark:text-[#F5F2FF] cursor-pointer">
                <input
                  type="checkbox"
                  checked={softLimit}
                  onChange={(e) => {
                    setSoftLimit(e.target.checked);
                    setOutputBlob(null);
                  }}
                  className="accent-[#7C3AED]"
                />
                <span>Soft Peak Limiter (prevent harsh clipping)</span>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleApply}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold hover:opacity-95 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Apply Volume Change</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          {afterStats && (
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] px-4 py-3 text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2] flex flex-wrap gap-x-5 gap-y-1">
              <span>After Peak: <strong className="text-[#24133D] dark:text-[#F5F2FF]">{afterStats.peakDb.toFixed(1)} dBFS</strong></span>
              <span>After RMS: <strong className="text-[#24133D] dark:text-[#F5F2FF]">{afterStats.rmsDb.toFixed(1)} dBFS</strong></span>
              <span>Overshoots handled: <strong className={afterStats.clippedSamples > 0 ? 'text-[#EC4899]' : 'text-emerald-600 dark:text-emerald-400'}>{afterStats.clippedSamples.toLocaleString()}</strong></span>
            </div>
          )}

          {outputBlob && file && (
            <AudioOutputPlayer
              blob={outputBlob}
              filename={replaceFileExt(file.name, `-${gainDb >= 0 ? 'plus' : 'minus'}${Math.abs(gainDb)}dB`, 'wav')}
              metaText={`Gain ${gainDb >= 0 ? '+' : ''}${gainDb.toFixed(1)} dB`}
            />
          )}
        </div>
      )}
    </div>
  );
}
