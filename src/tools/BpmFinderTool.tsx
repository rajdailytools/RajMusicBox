import React, { useState } from 'react';
import { Activity, AlertTriangle, Gauge } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  BpmEstimateResult,
  decodeAudioFile,
  estimateBpmFromBuffer,
  formatTimeCompact,
} from '../utils/audioEngine';

export function BpmFinderTool() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BpmEstimateResult | null>(null);
  const [inconclusive, setInconclusive] = useState(false);
  const [duration, setDuration] = useState(0);
  const [displayMultiplier, setDisplayMultiplier] = useState<0.5 | 1 | 2>(1);

  const handleFile = async (selected: File) => {
    setFile(selected);
    setError(null);
    setResult(null);
    setInconclusive(false);
    setDisplayMultiplier(1);
    setIsLoading(true);
    try {
      const buffer = await decodeAudioFile(selected);
      setDuration(buffer.duration);
      const est = estimateBpmFromBuffer(buffer);
      if (!est) {
        setInconclusive(true);
      } else {
        setResult(est);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to analyze audio tempo.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setError(null);
    setResult(null);
    setInconclusive(false);
    setDuration(0);
    setDisplayMultiplier(1);
  };

  const adjustedBpm = result ? Math.round(result.bpm * displayMultiplier * 10) / 10 : 0;

  return (
    <div className="space-y-6">
      <AudioUploadBox
        onFileSelected={handleFile}
        selectedFile={file}
        onClear={handleClear}
        isLoading={isLoading}
        progressText="Decoding audio and running onset-energy autocorrelation..."
        error={error}
      />

      {inconclusive && (
        <div
          role="status"
          className="rounded-2xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 p-5 flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
              Tempo Could Not Be Determined Reliably
            </p>
            <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300">
              This file may be shorter than 2.5 seconds, silent, spoken word, ambient sound, or lacking a clear rhythmic pulse. Try a rhythmic clip or use the manual{' '}
              <a href="/tools/bpm-counter/" className="underline font-semibold">
                BPM Counter (Tap Tempo)
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-5">
          {result.isLowConfidence && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Low rhythmic confidence ({Math.round(result.confidence * 100)}%). Tracks with variable tempo, heavy reverb, rubato phrasing, or subtle percussion can produce half-time or double-time estimates—compare candidates below.
              </span>
            </div>
          )}

          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-6 sm:p-8 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B4B75] dark:text-[#B9ADD2]">
              Estimated Tempo
            </p>
            <div className="mt-2 flex items-baseline justify-center gap-2">
              <span className="text-5xl sm:text-6xl font-extrabold font-mono text-[#24133D] dark:text-[#F5F2FF]">
                {adjustedBpm.toFixed(1)}
              </span>
              <span className="text-xl font-bold text-[#7C3AED] dark:text-[#A855F7]">BPM</span>
            </div>
            <p className="mt-2 text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              Confidence score: <strong className="font-mono text-[#24133D] dark:text-[#F5F2FF]">{Math.round(result.confidence * 100)}%</strong> · Analyzed first {formatTimeCompact(result.analyzedSeconds)} of {formatTimeCompact(duration)}
            </p>

            <div className="mt-5 inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-white dark:bg-[#1F1736] p-1">
              {[
                { label: 'Half (÷2)', val: 0.5 as const },
                { label: 'Detected (1×)', val: 1 as const },
                { label: 'Double (×2)', val: 2 as const },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setDisplayMultiplier(opt.val)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    displayMultiplier === opt.val
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-[#5B4B75] dark:text-[#B9ADD2] hover:text-[#24133D] dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-[#06B6D4]" />
              <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
                Top Tempo Candidates
              </h3>
            </div>
            <div className="space-y-3">
              {result.candidates.map((cand, i) => (
                <div key={`${cand.bpm}-${i}`} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-[#24133D] dark:text-[#F5F2FF]">
                      {cand.bpm.toFixed(1)} BPM
                      {i === 0 && (
                        <span className="ml-2 text-[#7C3AED] dark:text-[#A855F7] font-sans">Primary match</span>
                      )}
                    </span>
                    <span className="font-mono text-[#5B4B75] dark:text-[#B9ADD2]">
                      {Math.round(cand.score * 100)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EDE6FC] dark:bg-[#2A1F46] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#06B6D4]"
                      style={{ width: `${Math.max(4, Math.min(100, cand.score * 100))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-4">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2] flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-[#7C3AED]" /> Beat Duration
              </p>
              <p className="mt-1 text-base font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
                {adjustedBpm > 0 ? `${(60000 / adjustedBpm).toFixed(1)} ms` : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-4">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Half-Time Reference</p>
              <p className="mt-1 text-base font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
                {(adjustedBpm / 2).toFixed(1)} BPM
              </p>
            </div>
            <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-4">
              <p className="text-[#5B4B75] dark:text-[#B9ADD2]">Double-Time Reference</p>
              <p className="mt-1 text-base font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
                {(adjustedBpm * 2).toFixed(1)} BPM
              </p>
            </div>
          </div>
        </div>
      )}

      <PrivacyNotice text="Tempo estimation uses client-side onset-energy autocorrelation inside your browser. No audio is uploaded or stored on any server, and inconclusive tracks are flagged transparently rather than guessed." />
    </div>
  );
}
