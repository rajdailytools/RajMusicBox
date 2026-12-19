import React, { useState } from 'react';
import { Split } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  ChannelConversionMode,
  convertChannelsBuffer,
  decodeAudioFile,
  replaceFileExt,
} from '../utils/audioEngine';

const ROUTING_MODES: { id: ChannelConversionMode; label: string; desc: string }[] = [
  { id: 'stereo-to-mono-avg', label: 'Stereo → Mono (L + R Average)', desc: 'Sums left and right equally into a centered mono file.' },
  { id: 'stereo-to-mono-left', label: 'Extract Left Channel (Mono)', desc: 'Keeps only the left channel (useful for dual-mic interviews).' },
  { id: 'stereo-to-mono-right', label: 'Extract Right Channel (Mono)', desc: 'Keeps only the right channel.' },
  { id: 'stereo-side-diff', label: 'Mid/Side Diff (L − R Mono)', desc: 'Removes panned-center signals (side energy check).' },
  { id: 'mono-to-stereo-dual', label: 'Mono → Dual Stereo (Equal-Power Pan)', desc: 'Upmixes mono to 2-channel stereo with optional pan control.' },
  { id: 'swap-lr', label: 'Swap Left ↔ Right', desc: 'Flips stereo L and R channels.' },
];

export function AudioChannelConverterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [mode, setMode] = useState<ChannelConversionMode>('stereo-to-mono-avg');
  const [pan, setPan] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputCh, setOutputCh] = useState(1);

  const handleFile = async (selected: File) => {
    setFile(selected);
    setError(null);
    setOutputBlob(null);
    setBuffer(null);
    setIsLoading(true);
    try {
      const decoded = await decodeAudioFile(selected);
      setBuffer(decoded);
      if (decoded.numberOfChannels === 1) setMode('mono-to-stereo-dual');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to decode audio file.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConvert = () => {
    if (!buffer) return;
    setError(null);
    const converted = convertChannelsBuffer(buffer, mode, pan);
    setOutputCh(converted.numberOfChannels);
    setOutputBlob(audioBufferToWavBlob(converted, 16));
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ROUTING_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`text-left rounded-2xl border p-4 cursor-pointer transition-colors ${
                  mode === m.id
                    ? 'border-[#7C3AED] bg-[#7C3AED]/10 dark:bg-[#A855F7]/15'
                    : 'border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] hover:border-[#7C3AED]'
                }`}
              >
                <p className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">{m.label}</p>
                <p className="mt-0.5 text-xs text-[#5B4B75] dark:text-[#B9ADD2]">{m.desc}</p>
              </button>
            ))}
          </div>

          {mode === 'mono-to-stereo-dual' && (
            <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor="ch-pan" className="text-[#24133D] dark:text-[#F5F2FF]">
                  Equal-Power Stereo Pan Position
                </label>
                <span className="font-mono text-[#06B6D4]">
                  {pan === 0 ? 'Center' : pan < 0 ? `${Math.round(Math.abs(pan) * 100)}% Left` : `${Math.round(pan * 100)}% Right`}
                </span>
              </div>
              <input
                id="ch-pan"
                type="range"
                min={-1}
                max={1}
                step={0.05}
                value={pan}
                onChange={(e) => setPan(Number(e.target.value))}
                className="w-full accent-[#06B6D4]"
              />
            </div>
          )}

          <button
            type="button"
            onClick={handleConvert}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-sm font-bold cursor-pointer"
          >
            <Split className="w-4 h-4" />
            <span>Convert Channels & Export WAV</span>
          </button>

          {outputBlob && file && (
            <AudioOutputPlayer
              blob={outputBlob}
              filename={replaceFileExt(file.name, `-${outputCh === 1 ? 'mono' : 'stereo'}`, 'wav')}
              label={`Converted ${outputCh === 1 ? 'Mono' : 'Stereo'} Output`}
              metaText={`${outputCh} ch · ${buffer.sampleRate.toLocaleString()} Hz · 16-bit WAV`}
            />
          )}
        </div>
      )}

      <PrivacyNotice text="Channel routing operates directly on PCM sample buffers inside your browser." />
    </div>
  );
}
