import React, { useState } from 'react';
import { RotateCcw, Volume2 } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  decodeAudioFile,
  normalizeAudioBuffer,
  replaceFileExt,
} from '../utils/audioEngine';

export function AudioNormalizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [mode, setMode] = useState<'peak' | 'rms'>('peak');
  const [targetDb, setTargetDb] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<{
    blob: Blob;
    appliedGainDb: number;
    beforePeakDb: number;
    afterPeakDb: number;
    beforeRmsDb: number;
    afterRmsDb: number;
  } | null>(null);

  const handleFile = async (f: File) => {
    setFile(f);
    setError(null);
    setReport(null);
    setLoading(true);
    try {
      const decoded = await decodeAudioFile(f);
      setBuffer(decoded);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode this audio file.');
      setBuffer(null);
    } finally {
      setLoading(false);
    }
  };

  const handleNormalize = () => {
    if (!buffer) return;
    const res = normalizeAudioBuffer(buffer, mode, targetDb);
    setReport({
      blob: audioBufferToWavBlob(res.buffer, 16),
      appliedGainDb: res.appliedGainDb,
      beforePeakDb: res.beforePeakDb,
      afterPeakDb: res.afterPeakDb,
      beforeRmsDb: res.beforeRmsDb,
      afterRmsDb: res.afterRmsDb,
    });
  };

  const reset = () => {
    setFile(null);
    setBuffer(null);
    setReport(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      <AudioUploadBox
        onFileSelected={handleFile}
        selectedFile={file}
        onClear={reset}
        isLoading={loading}
        error={error}
      />

      {buffer && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Normalization Mode
              </span>
              <select
                value={mode}
                onChange={(e) => {
                  const next = e.target.value as 'peak' | 'rms';
                  setMode(next);
                  setTargetDb(next === 'peak' ? -1 : -14);
                }}
                className="w-full rounded-xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-white dark:bg-[#001815] px-3.5 py-2.5 text-sm text-[#002420] dark:text-white"
              >
                <option value="peak">Peak Normalization (recommended)</option>
                <option value="rms">RMS Loudness Target (-0.1 dBFS ceiling)</option>
              </select>
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Target Level ({targetDb.toFixed(1)} dBFS)
              </span>
              <input
                type="range"
                min={mode === 'peak' ? -12 : -24}
                max={mode === 'peak' ? -0.1 : -6}
                step={0.1}
                value={targetDb}
                onChange={(e) => setTargetDb(Number(e.target.value))}
                className="w-full"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleNormalize}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold shadow-[0_6px_18px_-4px_rgba(0,245,160,0.6)] hover:brightness-110 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Normalize Audio</span>
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-[#00A66C]/30 dark:border-[#00F5A0]/35 text-sm font-semibold text-[#002420] dark:text-[#D8F5EE] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}

      {report && file && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums text-center">
            <div className="rounded-xl border border-[#00A66C]/25 dark:border-[#00F5A0]/30 bg-[#F2FBF7] dark:bg-[#00231F] p-3">
              <div className="font-mono text-lg font-extrabold text-[#008C5C] dark:text-[#00F5A0]">
                {report.appliedGainDb >= 0 ? '+' : ''}{report.appliedGainDb.toFixed(2)} dB
              </div>
              <div className="text-[11px] text-[#1B544B] dark:text-[#D8F5EE]">Applied Gain</div>
            </div>
            <div className="rounded-xl border border-[#FF941F]/35 bg-[#FFF8F0] dark:bg-[#241600]/60 p-3">
              <div className="font-mono text-base font-extrabold text-[#D96B00] dark:text-[#FF941F]">
                {report.beforePeakDb.toFixed(1)} → {report.afterPeakDb.toFixed(1)} dB
              </div>
              <div className="text-[11px] text-[#6B3B00] dark:text-[#FFD8A8]">Peak Level</div>
            </div>
            <div className="rounded-xl border border-[#16E6E0]/35 bg-[#EEFCFC] dark:bg-[#002226]/60 p-3">
              <div className="font-mono text-base font-extrabold text-[#008C94] dark:text-[#16E6E0]">
                {report.beforeRmsDb.toFixed(1)} → {report.afterRmsDb.toFixed(1)} dB
              </div>
              <div className="text-[11px] text-[#005B61] dark:text-[#B5F7F5]">RMS Level</div>
            </div>
          </div>

          <AudioOutputPlayer
            blob={report.blob}
            filename={replaceFileExt(file.name, 'normalized', 'wav')}
            label="Normalized Audio Ready"
            metaText={`${mode.toUpperCase()} target ${targetDb.toFixed(1)} dBFS`}
          />
        </div>
      )}

      <PrivacyNotice />
    </div>
  );
}
