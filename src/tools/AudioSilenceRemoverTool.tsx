import React, { useState } from 'react';
import { RotateCcw, Scissors } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  decodeAudioFile,
  formatTimeMs,
  removeSilencesBuffer,
  replaceFileExt,
} from '../utils/audioEngine';

export function AudioSilenceRemoverTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [thresholdDb, setThresholdDb] = useState(-38);
  const [minSilenceSec, setMinSilenceSec] = useState(0.5);
  const [paddingMs, setPaddingMs] = useState(80);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    blob: Blob;
    removedSegments: number;
    removedSec: number;
    newDurationSec: number;
  } | null>(null);

  const handleFile = async (f: File) => {
    setFile(f);
    setError(null);
    setResult(null);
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

  const handleProcess = () => {
    if (!buffer) return;
    const processed = removeSilencesBuffer(buffer, thresholdDb, minSilenceSec, paddingMs / 1000);
    setResult({
      blob: audioBufferToWavBlob(processed.buffer, 16),
      removedSegments: processed.removedSegments,
      removedSec: processed.removedSec,
      newDurationSec: processed.buffer.duration,
    });
  };

  const reset = () => {
    setFile(null);
    setBuffer(null);
    setResult(null);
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Silence Threshold ({thresholdDb} dBFS)
              </span>
              <input
                type="range"
                min={-60}
                max={-18}
                step={1}
                value={thresholdDb}
                onChange={(e) => setThresholdDb(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Min Silence Length ({minSilenceSec.toFixed(1)}s)
              </span>
              <input
                type="range"
                min={0.2}
                max={3.0}
                step={0.1}
                value={minSilenceSec}
                onChange={(e) => setMinSilenceSec(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Keep Padding ({paddingMs} ms)
              </span>
              <input
                type="range"
                min={0}
                max={300}
                step={10}
                value={paddingMs}
                onChange={(e) => setPaddingMs(Number(e.target.value))}
                className="w-full"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleProcess}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF941F] to-[#FF6A00] text-[#1A0900] text-sm font-bold shadow-[0_6px_18px_-4px_rgba(255,148,31,0.6)] hover:brightness-110 cursor-pointer"
            >
              <Scissors className="w-4 h-4" />
              <span>Remove Silent Gaps</span>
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

      {result && file && buffer && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3 tabular-nums">
            <div className="rounded-xl border border-[#00A66C]/25 dark:border-[#00F5A0]/30 bg-[#F2FBF7] dark:bg-[#00231F] p-3 text-center">
              <div className="font-mono text-lg font-extrabold text-[#008C5C] dark:text-[#00F5A0]">
                {result.removedSegments}
              </div>
              <div className="text-[11px] text-[#1B544B] dark:text-[#D8F5EE]">Gaps Removed</div>
            </div>
            <div className="rounded-xl border border-[#FF941F]/35 bg-[#FFF8F0] dark:bg-[#241600]/60 p-3 text-center">
              <div className="font-mono text-lg font-extrabold text-[#D96B00] dark:text-[#FF941F]">
                -{result.removedSec.toFixed(1)}s
              </div>
              <div className="text-[11px] text-[#6B3B00] dark:text-[#FFD8A8]">Time Saved</div>
            </div>
            <div className="rounded-xl border border-[#16E6E0]/35 bg-[#EEFCFC] dark:bg-[#002226]/60 p-3 text-center">
              <div className="font-mono text-lg font-extrabold text-[#008C94] dark:text-[#16E6E0]">
                {formatTimeMs(result.newDurationSec)}
              </div>
              <div className="text-[11px] text-[#005B61] dark:text-[#B5F7F5]">New Length</div>
            </div>
          </div>
          <AudioOutputPlayer
            blob={result.blob}
            filename={replaceFileExt(file.name, 'trimmed-silence', 'wav')}
            label="Silence-Removed Audio"
            metaText={`Original ${formatTimeMs(buffer.duration)} → ${formatTimeMs(result.newDurationSec)}`}
          />
        </div>
      )}

      <PrivacyNotice />
    </div>
  );
}
