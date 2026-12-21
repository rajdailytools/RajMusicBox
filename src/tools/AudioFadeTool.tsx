import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  applyFadeBuffer,
  audioBufferToWavBlob,
  decodeAudioFile,
  drawWaveformToCanvas,
  FadeCurve,
  formatTimeMs,
  replaceFileExt,
} from '../utils/audioEngine';

export function AudioFadeTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [fadeInSec, setFadeInSec] = useState(2);
  const [fadeOutSec, setFadeOutSec] = useState(3);
  const [curve, setCurve] = useState<FadeCurve>('sine');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFile = async (f: File) => {
    setFile(f);
    setError(null);
    setOutputBlob(null);
    setLoading(true);
    try {
      const decoded = await decodeAudioFile(f);
      setBuffer(decoded);
      setFadeInSec(Math.min(2, Number((decoded.duration * 0.25).toFixed(1))));
      setFadeOutSec(Math.min(3, Number((decoded.duration * 0.25).toFixed(1))));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode this audio file.');
      setBuffer(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!buffer || !canvasRef.current) return;
    const dur = Math.max(0.001, buffer.duration);
    drawWaveformToCanvas(canvasRef.current, buffer, {
      color: '#00F5A0',
      selectionStartRatio: Math.min(1, Math.max(0, fadeInSec / dur)),
      selectionEndRatio: Math.min(1, Math.max(fadeInSec / dur, (dur - fadeOutSec) / dur)),
      selectionColor: 'rgba(22, 230, 224, 0.14)',
    });
  }, [buffer, fadeInSec, fadeOutSec]);

  const handleProcess = () => {
    if (!buffer) return;
    const processed = applyFadeBuffer(buffer, fadeInSec, fadeOutSec, curve);
    setOutputBlob(audioBufferToWavBlob(processed, 16));
  };

  const reset = () => {
    setFile(null);
    setBuffer(null);
    setOutputBlob(null);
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
          <div className="rounded-2xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-[#001A17] p-4">
            <canvas ref={canvasRef} className="w-full h-36 rounded-xl" width={900} height={144} />
            <div className="mt-2 flex items-center justify-between text-xs font-mono text-[#D8F5EE]">
              <span>Fade In: 0.00s → {fadeInSec.toFixed(2)}s</span>
              <span>Duration: {formatTimeMs(buffer.duration)}</span>
              <span>Fade Out: last {fadeOutSec.toFixed(2)}s</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Fade In Duration ({fadeInSec.toFixed(1)}s)
              </span>
              <input
                type="range"
                min={0}
                max={Math.min(30, buffer.duration)}
                step={0.1}
                value={fadeInSec}
                onChange={(e) => setFadeInSec(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Fade Out Duration ({fadeOutSec.toFixed(1)}s)
              </span>
              <input
                type="range"
                min={0}
                max={Math.min(30, buffer.duration)}
                step={0.1}
                value={fadeOutSec}
                onChange={(e) => setFadeOutSec(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">Fade Curve</span>
              <select
                value={curve}
                onChange={(e) => setCurve(e.target.value as FadeCurve)}
                className="w-full rounded-xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-white dark:bg-[#001815] px-3 py-2 text-sm text-[#002420] dark:text-white"
              >
                <option value="sine">Smooth Sine (Equal-Feel)</option>
                <option value="linear">Linear Ramp</option>
                <option value="exponential">Exponential (Slow Start)</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleProcess}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold shadow-[0_6px_18px_-4px_rgba(0,245,160,0.6)] hover:brightness-110 cursor-pointer"
            >
              <Sliders className="w-4 h-4" />
              <span>Apply Fade &amp; Render WAV</span>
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

      {outputBlob && file && (
        <AudioOutputPlayer
          blob={outputBlob}
          filename={replaceFileExt(file.name, 'faded', 'wav')}
          label="Faded Audio Ready"
          metaText={`${fadeInSec.toFixed(1)}s in / ${fadeOutSec.toFixed(1)}s out · ${curve}`}
        />
      )}

      <PrivacyNotice />
    </div>
  );
}
