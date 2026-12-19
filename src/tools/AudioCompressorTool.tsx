import React, { useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import {
  audioBufferToWavBlob,
  compressAudioBuffer,
  CompressorParams,
  decodeAudioFile,
  measurePeakAndRms,
  replaceFileExt,
} from '../utils/audioEngine';

const PRESETS: { name: string; params: CompressorParams }[] = [
  { name: 'Vocal Smooth', params: { threshold: -18, knee: 12, ratio: 3.5, attack: 0.01, release: 0.2, makeupGainDb: 3 } },
  { name: 'Podcast Leveler', params: { threshold: -22, knee: 10, ratio: 4.5, attack: 0.008, release: 0.16, makeupGainDb: 5 } },
  { name: 'Drum Punch', params: { threshold: -14, knee: 6, ratio: 4, attack: 0.03, release: 0.12, makeupGainDb: 2.5 } },
  { name: 'Gentle Bus', params: { threshold: -12, knee: 18, ratio: 2, attack: 0.025, release: 0.25, makeupGainDb: 1.5 } },
];

export function AudioCompressorTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [params, setParams] = useState<CompressorParams>(PRESETS[0].params);
  const [beforeStats, setBeforeStats] = useState<{ peakDb: number; rmsDb: number } | null>(null);
  const [afterStats, setAfterStats] = useState<{ peakDb: number; rmsDb: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
      const s = measurePeakAndRms(decoded);
      setBeforeStats({ peakDb: s.peakDb, rmsDb: s.rmsDb });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode file.');
    } finally {
      setLoading(false);
    }
  };

  const handleCompress = async () => {
    if (!buffer) return;
    setProcessing(true);
    setError(null);
    try {
      const out = await compressAudioBuffer(buffer, params);
      const post = measurePeakAndRms(out);
      setAfterStats({ peakDb: post.peakDb, rmsDb: post.rmsDb });
      setOutputBlob(audioBufferToWavBlob(out, 16));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Compression failed.');
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setBuffer(null);
    setBeforeStats(null);
    setAfterStats(null);
    setOutputBlob(null);
    setError(null);
    setParams(PRESETS[0].params);
  };

  const updateParam = (key: keyof CompressorParams, val: number) => {
    setParams((prev) => ({ ...prev, [key]: val }));
    setOutputBlob(null);
  };

  return (
    <div className="space-y-6">
      <AudioUploadBox selectedFile={file} onFileSelected={handleFile} onClear={handleReset} isLoading={loading} error={error} />

      {buffer && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  setParams(p.params);
                  setOutputBlob(null);
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED] hover:text-[#7C3AED]"
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { key: 'threshold' as const, label: 'Threshold', min: -60, max: 0, step: 1, unit: 'dB' },
              { key: 'ratio' as const, label: 'Ratio', min: 1, max: 20, step: 0.5, unit: ':1' },
              { key: 'knee' as const, label: 'Knee', min: 0, max: 40, step: 1, unit: 'dB' },
              { key: 'attack' as const, label: 'Attack', min: 0.001, max: 0.2, step: 0.001, unit: 's' },
              { key: 'release' as const, label: 'Release', min: 0.02, max: 0.8, step: 0.01, unit: 's' },
              { key: 'makeupGainDb' as const, label: 'Makeup Gain', min: 0, max: 18, step: 0.5, unit: 'dB' },
            ].map((ctl) => (
              <div key={ctl.key} className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-4 space-y-2">
                <div className="flex justify-between text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]">
                  <label htmlFor={`comp-${ctl.key}`}>{ctl.label}</label>
                  <span className="font-mono tabular-nums text-[#7C3AED] dark:text-[#06B6D4]">
                    {ctl.key === 'attack' ? `${(params[ctl.key] * 1000).toFixed(0)} ms` : `${params[ctl.key]}${ctl.unit}`}
                  </span>
                </div>
                <input
                  id={`comp-${ctl.key}`}
                  type="range"
                  min={ctl.min}
                  max={ctl.max}
                  step={ctl.step}
                  value={params[ctl.key]}
                  onChange={(e) => updateParam(ctl.key, Number(e.target.value))}
                  className="w-full"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={handleCompress}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <Sliders className="w-4 h-4" />
              <span>{processing ? 'Compressing...' : 'Compress Audio (WAV)'}</span>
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

          {beforeStats && afterStats && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-4 space-y-1">
                <p className="font-sans font-bold text-sm text-[#24133D] dark:text-[#F5F2FF]">Before Compression</p>
                <p>Peak: {beforeStats.peakDb.toFixed(1)} dBFS · RMS: {beforeStats.rmsDb.toFixed(1)} dBFS</p>
                <p>Crest Factor (Dynamic Range): {(beforeStats.peakDb - beforeStats.rmsDb).toFixed(1)} dB</p>
              </div>
              <div className="rounded-xl border border-[#7C3AED]/40 bg-[#F8F5FF] dark:bg-[#17102B] p-4 space-y-1">
                <p className="font-sans font-bold text-sm text-[#7C3AED] dark:text-[#A855F7]">After Compression</p>
                <p>Peak: {afterStats.peakDb.toFixed(1)} dBFS · RMS: {afterStats.rmsDb.toFixed(1)} dBFS</p>
                <p>Crest Factor (Dynamic Range): {(afterStats.peakDb - afterStats.rmsDb).toFixed(1)} dB</p>
              </div>
            </div>
          )}

          {outputBlob && file && (
            <AudioOutputPlayer
              blob={outputBlob}
              filename={replaceFileExt(file.name, '-compressed', 'wav')}
              metaText={`Ratio ${params.ratio}:1 · Thresh ${params.threshold} dB`}
            />
          )}
        </div>
      )}
    </div>
  );
}
