import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { AudioOutputPlayer } from '../components/AudioOutputPlayer';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  audioBufferToWavBlob,
  decodeAudioFile,
  drawWaveformToCanvas,
  formatTimeMs,
  replaceFileExt,
  reverseAudioBuffer,
} from '../utils/audioEngine';

export function AudioReverseTool() {
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [reversedBuffer, setReversedBuffer] = useState<AudioBuffer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFile = async (f: File) => {
    setFile(f);
    setError(null);
    setOutputBlob(null);
    setReversedBuffer(null);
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

  useEffect(() => {
    const active = reversedBuffer ?? buffer;
    if (!active || !canvasRef.current) return;
    drawWaveformToCanvas(canvasRef.current, active, {
      color: reversedBuffer ? '#F000B8' : '#00F5A0',
    });
  }, [buffer, reversedBuffer]);

  const handleReverse = () => {
    if (!buffer) return;
    const rev = reverseAudioBuffer(buffer);
    setReversedBuffer(rev);
    setOutputBlob(audioBufferToWavBlob(rev, 16));
  };

  const reset = () => {
    setFile(null);
    setBuffer(null);
    setReversedBuffer(null);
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
              <span>{reversedBuffer ? 'Preview: Reversed PCM' : 'Preview: Original PCM'}</span>
              <span>
                {formatTimeMs(buffer.duration)} · {buffer.sampleRate} Hz · {buffer.numberOfChannels} ch
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReverse}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#16E6E0] to-[#00B8D4] text-[#001F24] text-sm font-bold shadow-[0_6px_18px_-4px_rgba(22,230,224,0.6)] hover:brightness-110 cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>Reverse Audio</span>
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
          filename={replaceFileExt(file.name, 'reversed', 'wav')}
          label="Reversed Audio Ready"
          metaText="All channels reversed sample-for-sample"
        />
      )}

      <PrivacyNotice />
    </div>
  );
}
