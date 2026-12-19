import React, { useEffect, useRef, useState } from 'react';
import { ImageDown, Pause, Play, ZoomIn, ZoomOut } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  decodeAudioFile,
  drawWaveformToCanvas,
  formatTimeMs,
  getAudioContextCtor,
  replaceFileExt,
} from '../utils/audioEngine';

const COLOR_THEMES = [
  { id: 'violet', label: 'Violet Glow', primary: '#7C3AED' },
  { id: 'cyan', label: 'Electric Cyan', primary: '#06B6D4' },
  { id: 'pink', label: 'Music Pink', primary: '#EC4899' },
  { id: 'midnight', label: 'Midnight Indigo', primary: '#4C1D95' },
];

export function AudioWaveformVisualizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offsetRatio, setOffsetRatio] = useState(0);
  const [themeColor, setThemeColor] = useState('#7C3AED');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playheadRatio, setPlayheadRatio] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const startCtxTimeRef = useRef(0);
  const startOffsetSecRef = useRef(0);

  const stopPlayback = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (sourceRef.current) {
      try {
        sourceRef.current.stop();
      } catch {
        // already stopped
      }
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopPlayback();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current || !buffer) return;
    const isDark = document.documentElement.classList.contains('dark');
    drawWaveformToCanvas(canvasRef.current, buffer, {
      color: themeColor,
      zoom,
      offsetRatio,
      playheadRatio,
      isDark,
    });
  }, [buffer, zoom, offsetRatio, themeColor, playheadRatio]);

  const handleFile = async (selected: File) => {
    stopPlayback();
    setFile(selected);
    setError(null);
    setBuffer(null);
    setZoom(1);
    setOffsetRatio(0);
    setPlayheadRatio(0);
    setIsLoading(true);
    try {
      const decoded = await decodeAudioFile(selected);
      setBuffer(decoded);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode audio file.');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlay = async (fromRatio?: number) => {
    if (!buffer) return;
    if (isPlaying && fromRatio === undefined) {
      stopPlayback();
      return;
    }
    stopPlayback();

    const Ctor = getAudioContextCtor();
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new Ctor();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') await ctx.resume();

    const ratio = fromRatio ?? (playheadRatio >= 0.995 ? 0 : playheadRatio);
    const offsetSec = ratio * buffer.duration;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);
    startCtxTimeRef.current = ctx.currentTime;
    startOffsetSecRef.current = offsetSec;
    src.onended = () => {
      if (sourceRef.current === src) {
        stopPlayback();
        setPlayheadRatio(0);
      }
    };
    sourceRef.current = src;
    src.start(0, offsetSec);
    setIsPlaying(true);

    const tick = () => {
      if (!audioCtxRef.current) return;
      const elapsed = audioCtxRef.current.currentTime - startCtxTimeRef.current;
      const pos = startOffsetSecRef.current + elapsed;
      const nextRatio = Math.min(1, pos / buffer.duration);
      setPlayheadRatio(nextRatio);
      if (nextRatio < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!buffer || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const visibleFraction = 1 / zoom;
    const startFraction = offsetRatio * (1 - visibleFraction);
    const ratio = Math.max(0, Math.min(1, startFraction + (clickX / rect.width) * visibleFraction));
    setPlayheadRatio(ratio);
    if (isPlaying) {
      void togglePlay(ratio);
    }
  };

  const exportPng = () => {
    if (!canvasRef.current || !file) return;
    const link = document.createElement('a');
    link.download = replaceFileExt(file.name, '-waveform', 'png');
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      <AudioUploadBox
        onFileSelected={handleFile}
        selectedFile={file}
        onClear={() => {
          stopPlayback();
          setFile(null);
          setBuffer(null);
          setError(null);
        }}
        isLoading={isLoading}
        error={error}
      />

      {buffer && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void togglePlay()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <span className="text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2]">
                  {formatTimeMs(playheadRatio * buffer.duration)} / {formatTimeMs(buffer.duration)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, z / 2))}
                  disabled={zoom <= 1}
                  className="p-2 rounded-lg border border-[#D8CCF5] dark:border-[#392B5E] text-[#24133D] dark:text-[#F5F2FF] disabled:opacity-40 cursor-pointer"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-semibold text-[#24133D] dark:text-[#F5F2FF] min-w-[3rem] text-center">
                  {zoom}×
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(16, z * 2))}
                  disabled={zoom >= 16}
                  className="p-2 rounded-lg border border-[#D8CCF5] dark:border-[#392B5E] text-[#24133D] dark:text-[#F5F2FF] disabled:opacity-40 cursor-pointer"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={exportPng}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#7C3AED]/40 dark:border-[#A855F7]/50 text-[#4C1D95] dark:text-[#E5DCF8] text-xs font-semibold hover:bg-[#7C3AED]/[0.08] cursor-pointer"
                >
                  <ImageDown className="w-3.5 h-3.5" />
                  <span>Export PNG</span>
                </button>
              </div>
            </div>

            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="w-full h-48 sm:h-56 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] cursor-pointer"
              aria-label="Interactive audio waveform canvas. Click anywhere to scrub."
            />

            {zoom > 1 && (
              <div className="space-y-1">
                <label htmlFor="waveform-scroll" className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">
                  Scroll Position ({Math.round(offsetRatio * 100)}%)
                </label>
                <input
                  id="waveform-scroll"
                  type="range"
                  min={0}
                  max={1}
                  step={0.005}
                  value={offsetRatio}
                  onChange={(e) => setOffsetRatio(parseFloat(e.target.value))}
                  className="w-full accent-[#7C3AED]"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2] mr-1">
                Waveform Theme:
              </span>
              {COLOR_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeColor(t.primary)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                    themeColor === t.primary
                      ? 'border-[#7C3AED] bg-[#7C3AED]/10 text-[#4C1D95] dark:text-white'
                      : 'border-[#E6DEFA] dark:border-[#2D224A] text-[#5B4B75] dark:text-[#B9ADD2]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: t.primary }}
                  />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-3.5">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Duration</p>
              <p className="mt-1 font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">{formatTimeMs(buffer.duration)}</p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-3.5">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Sample Rate</p>
              <p className="mt-1 font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">{buffer.sampleRate.toLocaleString()} Hz</p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-3.5">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Channels</p>
              <p className="mt-1 font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">{buffer.numberOfChannels === 1 ? 'Mono (1)' : `Stereo (${buffer.numberOfChannels})`}</p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-3.5">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Total Frames</p>
              <p className="mt-1 font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">{buffer.length.toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}

      <PrivacyNotice text="Waveforms are rendered onto a local HiDPI HTML5 Canvas directly from your decoded AudioBuffer. Exported PNG images are generated client-side." />
    </div>
  );
}
