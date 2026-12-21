import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  AudioMetadataReport,
  downloadBlob,
  formatBytes,
  formatTimeMs,
  parseAudioMetadata,
} from '../utils/audioEngine';

export function AudioMetadataViewerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [report, setReport] = useState<AudioMetadataReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFile = async (f: File) => {
    setFile(f);
    setError(null);
    setReport(null);
    setLoading(true);
    try {
      const parsed = await parseAudioMetadata(f);
      setReport(parsed);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to inspect metadata for this file.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setReport(null);
    setError(null);
  };

  const handleCopyJson = async () => {
    if (!report) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(report, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleExportJson = () => {
    if (!report) return;
    downloadBlob(
      new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }),
      `${report.fileName.replace(/\.[^.]+$/, '')}-metadata.json`
    );
  };

  return (
    <div className="space-y-6">
      <AudioUploadBox
        onFileSelected={handleFile}
        selectedFile={file}
        onClear={reset}
        isLoading={loading}
        progressText="Parsing container headers and ID3/RIFF tags locally..."
        error={error}
      />

      {report && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-mono text-[#008C5C] dark:text-[#00F5A0]">
              Tag standard: {report.tagFormat}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#00A66C]/35 dark:border-[#00F5A0]/40 text-xs font-bold text-[#002420] dark:text-[#D8F5EE] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied JSON' : 'Copy JSON'}</span>
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 tabular-nums">
            <div className="rounded-2xl border border-[#00A66C]/25 dark:border-[#00F5A0]/30 bg-[#F2FBF7] dark:bg-[#00231F] p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-[#002420] dark:text-white">Technical Stream Info</h3>
              <dl className="divide-y divide-[#00A66C]/15 dark:divide-[#00F5A0]/15 text-xs">
                {[
                  ['File Name', report.fileName],
                  ['File Size', formatBytes(report.fileSizeBytes)],
                  ['Detected Format', report.formatLabel],
                  ['Extension / MIME', `${report.extension || '—'} · ${report.mimeType}`],
                  ['Duration', report.durationSec !== null ? formatTimeMs(report.durationSec) : 'Not decoded by browser'],
                  ['Sample Rate', report.sampleRate !== null ? `${report.sampleRate.toLocaleString()} Hz` : '—'],
                  ['Channels', report.channels !== null ? (report.channels === 1 ? 'Mono (1)' : report.channels === 2 ? 'Stereo (2)' : `${report.channels}`) : '—'],
                  ['Est. Avg. Bitrate', report.estimatedBitrateKbps !== null ? `${report.estimatedBitrateKbps} kbps` : '—'],
                ].map(([label, val]) => (
                  <div key={label} className="py-2 flex items-start justify-between gap-4">
                    <dt className="text-[#1B544B] dark:text-[#9FD8CB]">{label}</dt>
                    <dd className="font-mono font-semibold text-right text-[#002420] dark:text-white break-all">
                      {val}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-2xl border border-[#F000B8]/25 dark:border-[#F000B8]/35 bg-[#FFF5FD] dark:bg-[#1E0A1B]/70 p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-[#002420] dark:text-white">Embedded Metadata Tags</h3>
              <dl className="divide-y divide-[#F000B8]/15 text-xs">
                {[
                  ['Title', report.tags.title],
                  ['Artist', report.tags.artist],
                  ['Album', report.tags.album],
                  ['Year / Date', report.tags.year],
                  ['Genre', report.tags.genre],
                  ['Track #', report.tags.track],
                  ['Encoder / Software', report.tags.encoder],
                  ['Comment', report.tags.comment],
                ].map(([label, val]) => (
                  <div key={label} className="py-2 flex items-start justify-between gap-4">
                    <dt className="text-[#7D005F] dark:text-[#FFC2F0]">{label}</dt>
                    <dd className="font-mono font-semibold text-right text-[#002420] dark:text-white break-all">
                      {val || 'Not present'}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="pt-2 text-[11px] leading-relaxed text-[#7D005F] dark:text-[#FFC2F0]/90">
                Note: Parses ID3v2/ID3v1 (MP3) and RIFF LIST/INFO (WAV) headers directly in the browser. Other formats still show full file &amp; decoded Web Audio stream properties.
              </p>
            </div>
          </div>
        </div>
      )}

      <PrivacyNotice />
    </div>
  );
}
