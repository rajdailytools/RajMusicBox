import React, { useState } from 'react';
import { Music2, RotateCcw } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  decodeAudioFile,
  formatTimeMs,
  replaceFileExt,
  shiftPitchVarispeedBuffer,
} from '../utils/audioEngine';

export function AudioPitchChangerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [semitones, setSemitones] = useState(0);
  const [cents, setCents] = useState(0);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);

  const totalSemitones = semitones + cents / 100;
  const ratio = Math.pow(2, totalSemitones / 12);

  const handleFile = async (f: File) => {
    setFile(f);
    setError(null);
    setOutputBlob(null);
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

  const handleProcess = async () => {
    if (!buffer) return;
    setProcessing(true);
    setError(null);
    try {
      const shifted = await shiftPitchVarispeedBuffer(buffer, totalSemitones);
      setOutputBlob(audioBufferToWavBlob(shifted, 16));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Pitch shifting failed.');
    } finally {
      setProcessing(false);
    }
  };

  const reset = () => {
    setFile(null);
    setBuffer(null);
    setOutputBlob(null);
    setSemitones(0);
    setCents(0);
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
          <p className="text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE] rounded-xl border border-[#16E6E0]/30 bg-[#EEFCFC] dark:bg-[#002226]/70 px-4 py-3">
            <strong>Processing note:</strong> Browser-local pitch shifting uses clean varispeed
            resampling (no robotic phase artifacts). Raising pitch speeds playback slightly and
            lowering pitch slows playback proportionally.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Semitones ({semitones >= 0 ? '+' : ''}{semitones} st)
              </span>
              <input
                type="range"
                min={-12}
                max={12}
                step={1}
                value={semitones}
                onChange={(e) => setSemitones(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]">
                Fine Tune ({cents >= 0 ? '+' : ''}{cents} cents)
              </span>
              <input
                type="range"
                min={-50}
                max={50}
                step={5}
                value={cents}
                onChange={(e) => setCents(Number(e.target.value))}
                className="w-full"
              />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-3 tabular-nums text-center">
            <div className="rounded-xl border border-[#00A66C]/25 dark:border-[#00F5A0]/30 bg-[#F2FBF7] dark:bg-[#00231F] p-3">
              <div className="font-mono text-lg font-extrabold text-[#008C5C] dark:text-[#00F5A0]">
                {totalSemitones >= 0 ? '+' : ''}{totalSemitones.toFixed(2)} st
              </div>
              <div className="text-[11px] text-[#1B544B] dark:text-[#D8F5EE]">Pitch Shift</div>
            </div>
            <div className="rounded-xl border border-[#FF941F]/35 bg-[#FFF8F0] dark:bg-[#241600]/60 p-3">
              <div className="font-mono text-lg font-extrabold text-[#D96B00] dark:text-[#FF941F]">
                {(ratio * 100).toFixed(1)}%
              </div>
              <div className="text-[11px] text-[#6B3B00] dark:text-[#FFD8A8]">Speed Factor</div>
            </div>
            <div className="rounded-xl border border-[#F000B8]/35 bg-[#FFF2FC] dark:bg-[#26001E]/60 p-3">
              <div className="font-mono text-lg font-extrabold text-[#C90098] dark:text-[#F000B8]">
                {formatTimeMs(buffer.duration / ratio)}
              </div>
              <div className="text-[11px] text-[#7D005F] dark:text-[#FFC2F0]">Est. Duration</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleProcess}
              disabled={processing}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F000B8] to-[#A12BFF] text-white text-sm font-bold shadow-[0_6px_18px_-4px_rgba(240,0,184,0.6)] hover:brightness-110 disabled:opacity-50 cursor-pointer"
            >
              <Music2 className="w-4 h-4" />
              <span>{processing ? 'Rendering...' : 'Shift Pitch & Render WAV'}</span>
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
          filename={replaceFileExt(file.name, `pitch-${semitones}st`, 'wav')}
          label="Pitch-Shifted Audio"
          metaText={`${totalSemitones >= 0 ? '+' : ''}${totalSemitones.toFixed(2)} semitones`}
        />
      )}

      <PrivacyNotice />
    </div>
  );
}
