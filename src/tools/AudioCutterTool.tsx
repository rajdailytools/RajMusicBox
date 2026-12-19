import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Scissors } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { useTheme } from '../context/ThemeContext';
import {
  audioBufferToWavBlob,
  cutOutAudioBuffer,
  decodeAudioFile,
  drawWaveformToCanvas,
  formatTimeMs,
  replaceFileExt,
  sliceAudioBuffer,
} from '../utils/audioEngine';

export function AudioCutterTool() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startSec, setStartSec] = useState(0);
  const [endSec, setEndSec] = useState(0);
  const [mode, setMode] = useState<'keep' | 'remove'>('keep');
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!buffer || !canvasRef.current) return;
    drawWaveformToCanvas(canvasRef.current, buffer, {
      selectionStartRatio: startSec / buffer.duration,
      selectionEndRatio: endSec / buffer.duration,
      selectionColor:
        mode === 'keep'
          ? theme === 'dark' ? 'rgba(6,182,212,0.24)' : 'rgba(124,58,237,0.18)'
          : theme === 'dark' ? 'rgba(236,72,153,0.26)' : 'rgba(236,72,153,0.18)',
      isDark: theme === 'dark',
    });
  }, [buffer, startSec, endSec, mode, theme]);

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

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!buffer || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const clicked = Math.round(ratio * buffer.duration * 100) / 100;
    if (Math.abs(clicked - startSec) < Math.abs(clicked - endSec)) {
      setStartSec(Math.min(clicked, Math.max(0, endSec - 0.1)));
    } else {
      setEndSec(Math.max(clicked, Math.min(buffer.duration, startSec + 0.1)));
    }
    setOutputBlob(null);
  };

  const handleCut = () => {
    if (!buffer) return;
    if (endSec <= startSec + 0.05) {
      setError('End time must be at least 0.05 seconds after start time.');
      return;
    }
    setError(null);
    setProcessing(true);
    try {
      const result =
        mode === 'keep'
          ? sliceAudioBuffer(buffer, startSec, endSec, 0.005, 0.005)
          : cutOutAudioBuffer(buffer, startSec, endSec, 15);
      setOutputBlob(audioBufferToWavBlob(result, 16));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to process cut.');
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setBuffer(null);
    setOutputBlob(null);
    setError(null);
    setStartSec(0);
    setEndSec(0);
  };

  const resultDuration = buffer
    ? mode === 'keep'
      ? Math.max(0, endSec - startSec)
      : Math.max(0, buffer.duration - (endSec - startSec))
    : 0;

  return (
    <div className="space-y-6">
      <AudioUploadBox
        selectedFile={file}
        onFileSelected={handleFile}
        onClear={handleReset}
        isLoading={loading}
        error={error}
      />

      {buffer && (
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              <span>Click anywhere on the waveform to move the nearest handle</span>
              <span className="font-mono tabular-nums">Total: {formatTimeMs(buffer.duration)}</span>
            </div>
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="w-full h-36 sm:h-44 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] cursor-crosshair block"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]">
                <label htmlFor="cut-start">Start Time (s)</label>
                <span className="font-mono tabular-nums text-[#7C3AED] dark:text-[#06B6D4]">{formatTimeMs(startSec)}</span>
              </div>
              <input
                id="cut-start"
                type="range"
                min={0}
                max={buffer.duration}
                step={0.01}
                value={startSec}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setStartSec(Math.min(v, Math.max(0, endSec - 0.05)));
                  setOutputBlob(null);
                }}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF]">
                <label htmlFor="cut-end">End Time (s)</label>
                <span className="font-mono tabular-nums text-[#7C3AED] dark:text-[#06B6D4]">{formatTimeMs(endSec)}</span>
              </div>
              <input
                id="cut-end"
                type="range"
                min={0}
                max={buffer.duration}
                step={0.01}
                value={endSec}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setEndSec(Math.max(v, Math.min(buffer.duration, startSec + 0.05)));
                  setOutputBlob(null);
                }}
                className="w-full"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('keep');
                setOutputBlob(null);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                mode === 'keep'
                  ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                  : 'bg-white dark:bg-[#1A132D] border-[#E6DEFA] dark:border-[#2D224A] text-[#24133D] dark:text-[#F5F2FF]'
              }`}
            >
              Keep Selection (Extract Clip)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('remove');
                setOutputBlob(null);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                mode === 'remove'
                  ? 'bg-[#EC4899] border-[#EC4899] text-white'
                  : 'bg-white dark:bg-[#1A132D] border-[#E6DEFA] dark:border-[#2D224A] text-[#24133D] dark:text-[#F5F2FF]'
              }`}
            >
              Remove Selection (Cut Out)
            </button>
            <span className="ml-auto font-mono tabular-nums text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              Output Length: <strong className="text-[#24133D] dark:text-[#F5F2FF]">{formatTimeMs(resultDuration)}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={handleCut}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <Scissors className="w-4 h-4" />
              <span>{processing ? 'Processing...' : mode === 'keep' ? 'Extract Clip to WAV' : 'Cut Out Selection'}</span>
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
              filename={replaceFileExt(file.name, mode === 'keep' ? '-clip' : '-cut', 'wav')}
              metaText={`Output: ${formatTimeMs(resultDuration)}`}
            />
          )}
        </div>
      )}
    </div>
  );
}
