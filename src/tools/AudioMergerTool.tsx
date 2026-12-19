import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Combine, RotateCcw, Trash2 } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import {
  audioBufferToWavBlob,
  decodeAudioFile,
  formatBytes,
  formatTimeMs,
  mergeAudioBuffers,
} from '../utils/audioEngine';

interface ClipEntry {
  id: string;
  file: File;
  buffer: AudioBuffer;
}

export function AudioMergerTool() {
  const [clips, setClips] = useState<ClipEntry[]>([]);
  const [gapSec, setGapSec] = useState(0);
  const [loading, setLoading] = useState(false);
  const [merging, setMerging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);

  const handleFiles = async (files: File[]) => {
    setLoading(true);
    setError(null);
    setOutputBlob(null);
    try {
      const added: ClipEntry[] = [];
      for (const f of files) {
        const buffer = await decodeAudioFile(f);
        added.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, file: f, buffer });
      }
      setClips((prev) => [...prev, ...added]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode one of the selected files.');
    } finally {
      setLoading(false);
    }
  };

  const moveClip = (index: number, dir: -1 | 1) => {
    const next = [...clips];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setClips(next);
    setOutputBlob(null);
  };

  const removeClip = (id: string) => {
    setClips((prev) => prev.filter((c) => c.id !== id));
    setOutputBlob(null);
  };

  const handleMerge = async () => {
    if (clips.length < 2) {
      setError('Add at least 2 audio files to merge.');
      return;
    }
    setMerging(true);
    setError(null);
    try {
      const merged = await mergeAudioBuffers(clips.map((c) => c.buffer), gapSec);
      setOutputBlob(audioBufferToWavBlob(merged, 16));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to merge audio clips.');
    } finally {
      setMerging(false);
    }
  };

  const handleReset = () => {
    setClips([]);
    setGapSec(0);
    setError(null);
    setOutputBlob(null);
  };

  const totalDuration =
    clips.reduce((sum, c) => sum + c.buffer.duration, 0) + Math.max(0, clips.length - 1) * gapSec;

  return (
    <div className="space-y-6">
      <AudioUploadBox
        multiple
        onMultipleFiles={handleFiles}
        onFileSelected={(f) => handleFiles([f])}
        isLoading={loading}
        error={error}
        compact={clips.length > 0}
      />

      {clips.length > 0 && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] divide-y divide-[#EFE9FC] dark:divide-[#261C40] overflow-hidden">
            {clips.map((clip, idx) => (
              <div
                key={clip.id}
                className="flex items-center justify-between gap-3 px-4 py-3 bg-white dark:bg-[#1A132D]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#7C3AED] dark:text-[#A855F7] w-6 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] truncate">
                      {clip.file.name}
                    </p>
                    <p className="text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2]">
                      {formatTimeMs(clip.buffer.duration)} · {(clip.buffer.sampleRate / 1000).toFixed(1)} kHz ·{' '}
                      {clip.buffer.numberOfChannels === 1 ? 'Mono' : 'Stereo'} · {formatBytes(clip.file.size)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveClip(idx, -1)}
                    aria-label="Move clip up"
                    className="p-1.5 rounded-lg text-[#5B4B75] hover:text-[#7C3AED] disabled:opacity-30"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === clips.length - 1}
                    onClick={() => moveClip(idx, 1)}
                    aria-label="Move clip down"
                    className="p-1.5 rounded-lg text-[#5B4B75] hover:text-[#7C3AED] disabled:opacity-30"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeClip(clip.id)}
                    aria-label="Remove clip"
                    className="p-1.5 rounded-lg text-[#5B4B75] hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-4">
            <div className="flex items-center gap-3">
              <label htmlFor="merge-gap" className="text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]">
                Silence Gap Between Clips:
              </label>
              <input
                id="merge-gap"
                type="number"
                min={0}
                max={10}
                step={0.1}
                value={gapSec}
                onChange={(e) => {
                  setGapSec(Math.max(0, Math.min(10, Number(e.target.value) || 0)));
                  setOutputBlob(null);
                }}
                className="w-20 rounded-lg border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]"
              />
              <span className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">sec</span>
            </div>
            <p className="font-mono tabular-nums text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              Total Merged Duration: <strong className="text-[#7C3AED] dark:text-[#06B6D4]">{formatTimeMs(totalDuration)}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={merging || clips.length < 2}
              onClick={handleMerge}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <Combine className="w-4 h-4" />
              <span>{merging ? 'Merging...' : `Merge ${clips.length} Clips to WAV`}</span>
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

          {outputBlob && (
            <AudioOutputPlayer
              blob={outputBlob}
              filename="rajmusicbox-merged.wav"
              metaText={`${clips.length} clips · ${formatTimeMs(totalDuration)}`}
            />
          )}
        </div>
      )}
    </div>
  );
}
