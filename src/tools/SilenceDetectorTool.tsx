import React, { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  decodeAudioFile,
  detectSilences,
  downloadBlob,
  drawWaveformToCanvas,
  formatTimeMs,
  replaceFileExt,
  SilenceSegment,
} from '../utils/audioEngine';

export function SilenceDetectorTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [thresholdDb, setThresholdDb] = useState(-40);
  const [minDurationSec, setMinDurationSec] = useState(0.5);
  const [segments, setSegments] = useState<SilenceSegment[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFile = async (selected: File) => {
    setFile(selected);
    setError(null);
    setBuffer(null);
    setSegments([]);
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

  useEffect(() => {
    if (!buffer) {
      setSegments([]);
      return;
    }
    const found = detectSilences(buffer, thresholdDb, minDurationSec);
    setSegments(found);
  }, [buffer, thresholdDb, minDurationSec]);

  useEffect(() => {
    if (!buffer || !canvasRef.current) return;
    const isDark = document.documentElement.classList.contains('dark');
    drawWaveformToCanvas(canvasRef.current, buffer, {
      silences: segments,
      isDark,
    });
  }, [buffer, segments]);

  const totalSilenceSec = segments.reduce((sum, s) => sum + s.durationSec, 0);
  const silencePct = buffer && buffer.duration > 0 ? (totalSilenceSec / buffer.duration) * 100 : 0;

  const exportCsv = () => {
    if (!file || segments.length === 0) return;
    const rows = [
      'Index,Start (s),End (s),Duration (s),Start Time,End Time',
      ...segments.map(
        (s, i) =>
          `${i + 1},${s.startSec.toFixed(3)},${s.endSec.toFixed(3)},${s.durationSec.toFixed(3)},${formatTimeMs(s.startSec)},${formatTimeMs(s.endSec)}`
      ),
    ];
    downloadBlob(
      new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' }),
      replaceFileExt(file.name, '-silences', 'csv')
    );
  };

  return (
    <div className="space-y-6">
      <AudioUploadBox
        onFileSelected={handleFile}
        selectedFile={file}
        onClear={() => {
          setFile(null);
          setBuffer(null);
          setSegments([]);
        }}
        isLoading={isLoading}
        error={error}
      />

      {buffer && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor="silence-thresh" className="text-[#24133D] dark:text-[#F5F2FF]">
                  Silence Threshold
                </label>
                <span className="font-mono text-[#7C3AED] dark:text-[#A855F7]">{thresholdDb} dBFS</span>
              </div>
              <input
                id="silence-thresh"
                type="range"
                min={-70}
                max={-15}
                step={1}
                value={thresholdDb}
                onChange={(e) => setThresholdDb(parseInt(e.target.value, 10))}
                className="w-full accent-[#7C3AED]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor="silence-min-dur" className="text-[#24133D] dark:text-[#F5F2FF]">
                  Minimum Silence Duration
                </label>
                <span className="font-mono text-[#7C3AED] dark:text-[#A855F7]">{minDurationSec.toFixed(1)} s</span>
              </div>
              <input
                id="silence-min-dur"
                type="range"
                min={0.1}
                max={5}
                step={0.1}
                value={minDurationSec}
                onChange={(e) => setMinDurationSec(parseFloat(e.target.value))}
                className="w-full accent-[#7C3AED]"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              <span>Waveform with detected silent gaps shaded in pink</span>
              <span className="font-mono">{segments.length} gap{segments.length === 1 ? '' : 's'}</span>
            </div>
            <canvas
              ref={canvasRef}
              className="w-full h-36 sm:h-44 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A]"
              aria-label="Waveform showing highlighted silent segments"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Silent Segments Found</p>
              <p className="mt-1 text-2xl font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
                {segments.length}
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Total Silence Time</p>
              <p className="mt-1 text-2xl font-mono font-bold text-[#EC4899]">
                {totalSilenceSec.toFixed(2)} s
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Percentage of Track</p>
              <p className="mt-1 text-2xl font-mono font-bold text-[#06B6D4]">
                {silencePct.toFixed(1)}%
              </p>
            </div>
          </div>

          {segments.length > 0 && (
            <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#E6DEFA] dark:border-[#2D224A] flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
                  Detected Silence Intervals
                </h3>
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#F8F5FF] dark:bg-[#140E24] text-[#5B4B75] dark:text-[#B9ADD2] sticky top-0">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">#</th>
                      <th className="px-4 py-2.5 font-semibold">Start</th>
                      <th className="px-4 py-2.5 font-semibold">End</th>
                      <th className="px-4 py-2.5 font-semibold text-right">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE6FC] dark:divide-[#271D42]">
                    {segments.map((s, idx) => (
                      <tr key={`${s.startSec}-${idx}`} className="font-mono text-[#24133D] dark:text-[#F5F2FF]">
                        <td className="px-4 py-2">{idx + 1}</td>
                        <td className="px-4 py-2">{formatTimeMs(s.startSec)}</td>
                        <td className="px-4 py-2">{formatTimeMs(s.endSec)}</td>
                        <td className="px-4 py-2 text-right font-semibold text-[#EC4899]">
                          {s.durationSec.toFixed(2)} s
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      <PrivacyNotice text="Silence detection scans 20 ms amplitude windows locally inside your browser. Exported CSV reports are generated directly on your device." />
    </div>
  );
}
