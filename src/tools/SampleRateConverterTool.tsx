import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  decodeAudioFile,
  formatBytes,
  replaceFileExt,
  resampleAudioBuffer,
  WavBitDepth,
} from '../utils/audioEngine';

const SAMPLE_RATES = [8000, 16000, 22050, 44100, 48000, 88200, 96000];

export function SampleRateConverterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [targetRate, setTargetRate] = useState(48000);
  const [bitDepth, setBitDepth] = useState<WavBitDepth>(24);
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputRate, setOutputRate] = useState(0);

  const handleFile = async (selected: File) => {
    setFile(selected);
    setError(null);
    setOutputBlob(null);
    setBuffer(null);
    setIsLoading(true);
    try {
      const decoded = await decodeAudioFile(selected);
      setBuffer(decoded);
      setTargetRate(decoded.sampleRate === 44100 ? 48000 : 44100);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode audio file.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConvert = async () => {
    if (!buffer) return;
    setIsProcessing(true);
    setError(null);
    try {
      const resampled = await resampleAudioBuffer(buffer, targetRate);
      const wav = audioBufferToWavBlob(resampled, bitDepth);
      setOutputBlob(wav);
      setOutputRate(resampled.sampleRate);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Resampling failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <AudioUploadBox
        onFileSelected={handleFile}
        selectedFile={file}
        onClear={() => {
          setFile(null);
          setBuffer(null);
          setOutputBlob(null);
        }}
        isLoading={isLoading}
        error={error}
      />

      {buffer && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
            <div className="space-y-1.5">
              <label htmlFor="src-rate" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] block">
                Target Sample Rate (Hz)
              </label>
              <select
                id="src-rate"
                value={targetRate}
                onChange={(e) => setTargetRate(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]"
              >
                {SAMPLE_RATES.map((sr) => (
                  <option key={sr} value={sr}>
                    {sr.toLocaleString()} Hz {sr === 44100 ? '(CD)' : sr === 48000 ? '(Video / Film)' : sr === 96000 ? '(Hi-Res)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="src-depth" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] block">
                Output Bit Depth (WAV)
              </label>
              <select
                id="src-depth"
                value={bitDepth}
                onChange={(e) => setBitDepth(Number(e.target.value) as WavBitDepth)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]"
              >
                <option value={16}>16-bit PCM (Standard)</option>
                <option value={24}>24-bit PCM (Studio)</option>
                <option value={32}>32-bit IEEE Float</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Decoded Source</p>
              <p className="mt-1 font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
                {buffer.sampleRate.toLocaleString()} Hz · {buffer.numberOfChannels} ch · {file ? formatBytes(file.size) : ''}
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Target Output</p>
              <p className="mt-1 font-mono font-bold text-[#7C3AED] dark:text-[#06B6D4]">
                {targetRate.toLocaleString()} Hz · {bitDepth}-bit WAV
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => void handleConvert()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-sm font-bold cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
            <span>{isProcessing ? 'Resampling...' : 'Convert Sample Rate & Export WAV'}</span>
          </button>

          {outputBlob && file && (
            <AudioOutputPlayer
              blob={outputBlob}
              filename={replaceFileExt(file.name, `-${outputRate}hz`, 'wav')}
              label="Resampled WAV Output"
              metaText={`${outputRate.toLocaleString()} Hz · ${bitDepth}-bit`}
            />
          )}
        </div>
      )}

      <PrivacyNotice text="Resampling uses browser-native OfflineAudioContext interpolation. Upsampling cannot restore frequencies already removed from lower-sample-rate recordings." />
    </div>
  );
}
