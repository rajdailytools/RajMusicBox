import React, { useEffect, useRef, useState } from 'react';
import { Minimize2, RotateCcw, Wand2 } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { useTheme } from '../context/ThemeContext';
import {
  audioBufferToWavBlob,
  decodeAudioFile,
  drawWaveformToCanvas,
  findTrimBounds,
  formatTimeMs,
  replaceFileExt,
  sliceAudioBuffer,
} from '../utils/audioEngine';

export function AudioTrimmerTool() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startSec, setStartSec] = useState(0);
  const [endSec, setEndSec] = useState(0);
  const [fadeInSec, setFadeInSec] = useState(0.05);
  const [fadeOutSec, setFadeOutSec] = useState(0.25);
  const [thresholdDb, setThresholdDb] = useState(-42);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);

  useEffect(() => {
    if (!buffer || !canvasRef.current) return;
    drawWaveformToCanvas(canvasRef.current, buffer, {
      selectionStartRatio: startSec / buffer.duration,
      selectionEndRatio: endSec / buffer.duration,
      isDark: theme === 'dark',
    });
  }, [buffer, startSec, endSec, theme]);

  const handleFile = async (f: File) => {
    setFile(f);
    setBuffer(null);
    setOutputBlob(null);
    setError(null);
    setLoading(true);
    try {
      const decoded = await decodeAudioFile(f);
      setBuffer(decoded);
      setStartSec(0);
      setEndSec(Math.round(decoded.duration * 100) / 100);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode file.');
    } finally {
      setLoading(false);
    }
  };

  const handleAutoTrim = () => {
    if (!buffer) return;
    const bounds = findTrimBounds(buffer, thresholdDb);
    setStartSec(Math.round(bounds.startSec * 1000) / 1000);
    setEndSec(Math.round(bounds.endSec * 1000) / 1000);
    setOutputBlob(null);
  };

  const handleTrim = () => {
    if (!buffer) return;
    if (endSec <= startSec + 0.05) {
      setError('End trim point must be at least 0.05 seconds after start.');
      return;
    }
    setError(null);
    const trimmed = sliceAudioBuffer(buffer, startSec, endSec, fadeInSec, fadeOutSec);
    setOutputBlob(audioBufferToWavBlob(trimmed, 16));
  };

  const handleReset = () => {
    setFile(null);
    setBuffer(null);
    setOutputBlob(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      <AudioUploadBox selectedFile={file} onFileSelected={handleFile} onClear={handleReset} isLoading={loading} error={error} />

      {buffer && (
        <div className="space-y-6">
          <canvas
            ref={canvasRef}
            className="w-full h-36 sm:h-40 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] block"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="tr-start" className="block text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] mb-1">
                Trim Start ({formatTimeMs(startSec)})
              </label>
              <input
                id="tr-start"
                type="range"
                min={0}
                max={buffer.duration}
                step={0.01}
                value={startSec}
                onChange={(e) => {
                  setStartSec(Math.min(Number(e.target.value), Math.max(0, endSec - 0.05)));
                  setOutputBlob(null);
                }}
                className="w-full"
              />
            </div>
            <div>
              <label htmlFor="tr-end" className="block text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] mb-1">
                Trim End ({formatTimeMs(endSec)})
              </label>
              <input
                id="tr-end"
                type="range"
                min={0}
                max={buffer.duration}
                step={0.01}
                value={endSec}
                onChange={(e) => {
                  setEndSec(Math.max(Number(e.target.value), Math.min(buffer.duration, startSec + 0.05)));
                  setOutputBlob(null);
                }}
                className="w-full"
              />
            </div>
            <div>
              <label htmlFor="tr-fi" className="block text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] mb-1">
                Fade In ({fadeInSec.toFixed(2)}s)
              </label>
              <input
                id="tr-fi"
                type="range"
                min={0}
                max={Math.min(5, Math.max(0.5, (endSec - startSec) / 2))}
                step={0.05}
                value={fadeInSec}
                onChange={(e) => {
                  setFadeInSec(Number(e.target.value));
                  setOutputBlob(null);
                }}
                className="w-full"
              />
            </div>
            <div>
              <label htmlFor="tr-fo" className="block text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] mb-1">
                Fade Out ({fadeOutSec.toFixed(2)}s)
              </label>
              <input
                id="tr-fo"
                type="range"
                min={0}
                max={Math.min(5, Math.max(0.5, (endSec - startSec) / 2))}
                step={0.05}
                value={fadeOutSec}
                onChange={(e) => {
                  setFadeOutSec(Number(e.target.value));
                  setOutputBlob(null);
                }}
                className="w-full"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-4">
            <label htmlFor="tr-thresh" className="text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]">
              Auto-Trim Threshold: <span className="font-mono text-[#7C3AED] dark:text-[#06B6D4]">{thresholdDb} dB</span>
            </label>
            <input
              id="tr-thresh"
              type="range"
              min={-65}
              max={-18}
              step={1}
              value={thresholdDb}
              onChange={(e) => setThresholdDb(Number(e.target.value))}
              className="w-40"
            />
            <button
              type="button"
              onClick={handleAutoTrim}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#7C3AED]/40 bg-white dark:bg-[#1A132D] text-[#7C3AED] dark:text-[#A855F7] hover:bg-[#7C3AED] hover:text-white transition-colors"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Auto-Trim Silence</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleTrim}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold hover:opacity-95 cursor-pointer"
            >
              <Minimize2 className="w-4 h-4" />
              <span>Trim &amp; Export WAV</span>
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

          {outputBlob && file && (
            <AudioOutputPlayer
              blob={outputBlob}
              filename={replaceFileExt(file.name, '-trimmed', 'wav')}
              metaText={`Trimmed: ${formatTimeMs(Math.max(0, endSec - startSec))}`}
            />
          )}
        </div>
      )}
    </div>
  );
}
