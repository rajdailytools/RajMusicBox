import React, { useState } from 'react';
import { Gauge, RotateCcw } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import {
  audioBufferToWavBlob,
  changeSpeedBuffer,
  decodeAudioFile,
  formatTimeMs,
  replaceFileExt,
} from '../utils/audioEngine';

const SPEED_PRESETS = [0.5, 0.75, 0.9, 1.0, 1.25, 1.5, 2.0];

export function AudioSpeedChangerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rate, setRate] = useState(1.0);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);

  const handleFile = async (f: File) => {
    setFile(f);
    setBuffer(null);
    setOutputBlob(null);
    setError(null);
    setLoading(true);
    try {
      const decoded = await decodeAudioFile(f);
      setBuffer(decoded);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode file.');
    } finally {
      setLoading(false);
    }
  };

  const handleProcess = async () => {
    if (!buffer) return;
    setProcessing(true);
    setError(null);
    try {
      const rendered = await changeSpeedBuffer(buffer, rate);
      setOutputBlob(audioBufferToWavBlob(rendered, 16));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Speed processing failed.');
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setBuffer(null);
    setOutputBlob(null);
    setError(null);
    setRate(1.0);
  };

  const semitoneShift = 12 * Math.log2(rate);
  const newDuration = buffer ? buffer.duration / rate : 0;

  return (
    <div className="space-y-6">
      <AudioUploadBox selectedFile={file} onFileSelected={handleFile} onClear={handleReset} isLoading={loading} error={error} />

      {buffer && (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="spd-range" className="text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]">
                Playback Speed Factor
              </label>
              <span className="font-mono tabular-nums text-lg font-extrabold text-[#7C3AED] dark:text-[#A855F7]">
                {rate.toFixed(2)}×
              </span>
            </div>
            <input
              id="spd-range"
              type="range"
              min={0.25}
              max={4.0}
              step={0.05}
              value={rate}
              onChange={(e) => {
                setRate(Number(e.target.value));
                setOutputBlob(null);
              }}
              className="w-full"
            />
            <div className="flex flex-wrap gap-2">
              {SPEED_PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setRate(p);
                    setOutputBlob(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                    Math.abs(rate - p) < 0.001
                      ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                      : 'bg-white dark:bg-[#1A132D] border-[#E6DEFA] dark:border-[#2D224A] text-[#24133D] dark:text-[#F5F2FF]'
                  }`}
                >
                  {p}×
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-4">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Original Duration</p>
              <p className="font-mono tabular-nums text-lg font-bold text-[#24133D] dark:text-[#F5F2FF] mt-1">
                {formatTimeMs(buffer.duration)}
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-4">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">New Duration</p>
              <p className="font-mono tabular-nums text-lg font-bold text-[#06B6D4] mt-1">
                {formatTimeMs(newDuration)}
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-4">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Linked Pitch Shift (Varispeed)</p>
              <p className="font-mono tabular-nums text-lg font-bold text-[#EC4899] mt-1">
                {semitoneShift >= 0 ? `+${semitoneShift.toFixed(2)}` : semitoneShift.toFixed(2)} st
              </p>
            </div>
          </div>

          <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
            Uses clean OfflineAudioContext varispeed resampling: speed and pitch move together proportionally (no phase-vocoder artifacts).
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={handleProcess}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <Gauge className="w-4 h-4" />
              <span>{processing ? 'Rendering...' : 'Render Speed Change (WAV)'}</span>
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
              filename={replaceFileExt(file.name, `-${rate.toFixed(2)}x`, 'wav')}
              metaText={`Speed ${rate.toFixed(2)}× · ${formatTimeMs(newDuration)}`}
            />
          )}
        </div>
      )}
    </div>
  );
}
