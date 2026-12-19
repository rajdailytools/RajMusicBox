import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { CopyButton } from '../components/CopyButton';
import {
  ContainerInspection,
  decodeAudioFile,
  formatBytes,
  formatTimeMs,
  inspectAudioContainer,
} from '../utils/audioEngine';

export function AudioFormatCheckerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [inspection, setInspection] = useState<ContainerInspection | null>(null);
  const [decodedMeta, setDecodedMeta] = useState<{
    sampleRate: number;
    channels: number;
    duration: number;
    samples: number;
    avgBitrateKbps: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (f: File) => {
    setFile(f);
    setInspection(null);
    setDecodedMeta(null);
    setError(null);
    setLoading(true);
    try {
      const info = await inspectAudioContainer(f);
      setInspection(info);
      try {
        const buf = await decodeAudioFile(f);
        setDecodedMeta({
          sampleRate: buf.sampleRate,
          channels: buf.numberOfChannels,
          duration: buf.duration,
          samples: buf.length,
          avgBitrateKbps: buf.duration > 0 ? (f.size * 8) / (buf.duration * 1000) : 0,
        });
      } catch (decodeErr) {
        setError(decodeErr instanceof Error ? decodeErr.message : 'Header inspected, but browser could not decode audio stream.');
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to read file headers.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setInspection(null);
    setDecodedMeta(null);
    setError(null);
  };

  const copyText = inspection && file
    ? `File: ${file.name} (${formatBytes(inspection.fileSizeBytes)})\nDetected Container: ${inspection.detectedFormat}\nExtension: ${inspection.extension} (${inspection.matchesExtension ? 'Matches' : 'Check mismatch'})\nHeader Hex: ${inspection.headerHex}${
        decodedMeta
          ? `\nSample Rate: ${decodedMeta.sampleRate} Hz\nChannels: ${decodedMeta.channels}\nDuration: ${formatTimeMs(decodedMeta.duration)}\nAvg Bitrate: ${decodedMeta.avgBitrateKbps.toFixed(1)} kbps`
          : ''
      }`
    : '';

  return (
    <div className="space-y-6">
      <AudioUploadBox selectedFile={file} onFileSelected={handleFile} onClear={handleReset} isLoading={loading} error={error} />

      {inspection && file && (
        <div className="space-y-5">
          <div className={`rounded-2xl border p-5 flex items-start gap-3 ${
            inspection.matchesExtension
              ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-100'
              : 'border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 text-amber-900 dark:text-amber-100'
          }`}>
            {inspection.matchesExtension ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1 text-sm">
              <p className="font-bold">
                Detected: {inspection.detectedFormat}
              </p>
              <p className="text-xs opacity-90">{inspection.notes}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] overflow-hidden">
            <table className="w-full text-left text-sm border-collapse">
              <tbody className="divide-y divide-[#EFE9FC] dark:divide-[#261C40]">
                {[
                  ['Filename', file.name],
                  ['File Extension', inspection.extension],
                  ['Container Family', inspection.containerFamily],
                  ['MIME Type', inspection.mimeType],
                  ['File Size', `${formatBytes(inspection.fileSizeBytes)} (${inspection.fileSizeBytes.toLocaleString()} bytes)`],
                  ['Header Signature (Hex)', inspection.headerHex],
                  ...(decodedMeta
                    ? [
                        ['Sample Rate', `${decodedMeta.sampleRate.toLocaleString()} Hz (${(decodedMeta.sampleRate / 1000).toFixed(1)} kHz)`],
                        ['Channels', decodedMeta.channels === 1 ? 'Mono (1)' : decodedMeta.channels === 2 ? 'Stereo (2)' : `${decodedMeta.channels} channels`],
                        ['Exact Duration', `${formatTimeMs(decodedMeta.duration)} (${decodedMeta.duration.toFixed(3)} s)`],
                        ['Total Sample Frames', decodedMeta.samples.toLocaleString()],
                        ['Avg. Bitrate (file size / duration)', `${decodedMeta.avgBitrateKbps.toFixed(1)} kbps`],
                      ]
                    : []),
                ].map(([label, val]) => (
                  <tr key={label} className="bg-white dark:bg-[#1A132D]">
                    <th className="py-3 px-4 font-semibold text-xs text-[#5B4B75] dark:text-[#B9ADD2] w-1/3">
                      {label}
                    </th>
                    <td className="py-3 px-4 font-mono text-xs sm:text-sm text-[#24133D] dark:text-[#F5F2FF] break-all">
                      {val}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Check Another File</span>
            </button>
            <CopyButton text={copyText} label="Copy Report" />
          </div>
        </div>
      )}
    </div>
  );
}
