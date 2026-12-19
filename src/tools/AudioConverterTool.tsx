import React, { useState } from 'react';
import { RefreshCw, RotateCcw } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import {
  audioBufferToWavBlob,
  decodeAudioFile,
  formatBytes,
  formatTimeMs,
  replaceFileExt,
  resampleAudioBuffer,
  WavBitDepth,
} from '../utils/audioEngine';

const SAMPLE_RATES = [
  { label: 'Keep Original', value: 0 },
  { label: '44.1 kHz (CD)', value: 44100 },
  { label: '48 kHz (Video/Studio)', value: 48000 },
  { label: '88.2 kHz', value: 88200 },
  { label: '96 kHz (Hi-Res)', value: 96000 },
];

export function AudioConverterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bitDepth, setBitDepth] = useState<WavBitDepth>(16);
  const [targetRate, setTargetRate] = useState<number>(0);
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
      setError(e instanceof Error ? e.message : 'Failed to decode audio file.');
    } finally {
      setLoading(false);
    }
  };

  const handleConvert = async () => {
    if (!buffer) return;
    setProcessing(true);
    setError(null);
    setOutputBlob(null);
    try {
      const outBuf =
        targetRate > 0 && targetRate !== buffer.sampleRate
          ? await resampleAudioBuffer(buffer, targetRate)
          : buffer;
      const wav = audioBufferToWavBlob(outBuf, bitDepth);
      setOutputBlob(wav);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Conversion failed.');
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setBuffer(null);
    setOutputBlob(null);
    setError(null);
    setBitDepth(16);
    setTargetRate(0);
  };

  const finalRate = buffer ? (targetRate > 0 ? targetRate : buffer.sampleRate) : 48000;
  const estBytes = buffer ? 44 + Math.ceil(buffer.duration * finalRate) * buffer.numberOfChannels * (bitDepth / 8) : 0;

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
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-3.5">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Duration</p>
              <p className="font-mono tabular-nums font-bold text-[#24133D] dark:text-[#F5F2FF] mt-0.5">
                {formatTimeMs(buffer.duration)}
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-3.5">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Original Rate</p>
              <p className="font-mono tabular-nums font-bold text-[#24133D] dark:text-[#F5F2FF] mt-0.5">
                {(buffer.sampleRate / 1000).toFixed(1)} kHz
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-3.5">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Channels</p>
              <p className="font-mono tabular-nums font-bold text-[#24133D] dark:text-[#F5F2FF] mt-0.5">
                {buffer.numberOfChannels === 1 ? 'Mono (1)' : buffer.numberOfChannels === 2 ? 'Stereo (2)' : `${buffer.numberOfChannels} ch`}
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] p-3.5">
              <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Est. WAV Size</p>
              <p className="font-mono tabular-nums font-bold text-[#7C3AED] dark:text-[#A855F7] mt-0.5">
                {formatBytes(estBytes)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] mb-2">
                Output Format &amp; WAV Bit Depth
              </label>
              <div className="grid grid-cols-3 gap-2">
                {([16, 24, 32] as WavBitDepth[]).map((bd) => (
                  <button
                    key={bd}
                    type="button"
                    onClick={() => {
                      setBitDepth(bd);
                      setOutputBlob(null);
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                      bitDepth === bd
                        ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                        : 'bg-white dark:bg-[#1A132D] border-[#E6DEFA] dark:border-[#2D224A] text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED]'
                    }`}
                  >
                    WAV {bd}-bit{bd === 32 ? 'f' : ''}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
                Browser-native lossless export outputs RIFF/WAV only. Encoding MP3, FLAC, AAC, or M4A requires server-side FFmpeg.
              </p>
            </div>

            <div>
              <label htmlFor="conv-sr" className="block text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] mb-2">
                Output Sample Rate
              </label>
              <select
                id="conv-sr"
                value={targetRate}
                onChange={(e) => {
                  setTargetRate(Number(e.target.value));
                  setOutputBlob(null);
                }}
                className="w-full rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] px-4 py-2.5 text-sm font-medium text-[#24133D] dark:text-[#F5F2FF] focus:border-[#7C3AED] focus:outline-none"
              >
                {SAMPLE_RATES.map((sr) => (
                  <option key={sr.value} value={sr.value}>
                    {sr.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={processing}
              onClick={handleConvert}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold shadow-sm hover:opacity-95 disabled:opacity-50 transition-opacity cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${processing ? 'animate-spin' : ''}`} />
              <span>{processing ? 'Converting...' : 'Convert to Lossless WAV'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          {outputBlob && file && (
            <AudioOutputPlayer
              blob={outputBlob}
              filename={replaceFileExt(file.name, `-${bitDepth}bit`, 'wav')}
              metaText={`${(finalRate / 1000).toFixed(1)} kHz · ${bitDepth}-bit WAV`}
            />
          )}
        </div>
      )}
    </div>
  );
}
