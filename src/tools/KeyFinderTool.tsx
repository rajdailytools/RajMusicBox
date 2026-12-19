import React, { useState } from 'react';
import { AlertTriangle, Music2 } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  decodeAudioFile,
  estimateKeyFromBuffer,
  KeyEstimateResult,
} from '../utils/audioEngine';

const CHROMA_LABELS = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];

export function KeyFinderTool() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<KeyEstimateResult | null>(null);
  const [inconclusive, setInconclusive] = useState(false);

  const handleFile = async (selected: File) => {
    setFile(selected);
    setError(null);
    setResult(null);
    setInconclusive(false);
    setIsLoading(true);
    try {
      const buffer = await decodeAudioFile(selected);
      // Defer DSP slightly so loading spinner paints smoothly
      await new Promise((r) => window.setTimeout(r, 20));
      const est = estimateKeyFromBuffer(buffer);
      if (!est) {
        setInconclusive(true);
      } else {
        setResult(est);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to analyze musical key.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setError(null);
    setResult(null);
    setInconclusive(false);
  };

  return (
    <div className="space-y-6">
      <AudioUploadBox
        onFileSelected={handleFile}
        selectedFile={file}
        onClear={handleClear}
        isLoading={isLoading}
        progressText="Extracting pitch-class chromagram (C3–B5) and correlating tonal profiles..."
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
              Musical Key Is Inconclusive
            </p>
            <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300">
              The uploaded clip appears silent, shorter than 1.5 seconds, percussive/unpitched, or lacks a strong tonal center. Try a harmonic instrument stem or full song excerpt.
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
                Moderate/low tonal correlation ({result.correlation.toFixed(2)}). Relative major/minor keys share identical pitch sets, and key changes or detuned recordings can lower certainty—verify against the candidate list below.
              </span>
            </div>
          )}

          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-6 sm:p-8 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B4B75] dark:text-[#B9ADD2]">
              Estimated Key Signature
            </p>
            <div className="mt-2 flex items-center justify-center gap-3">
              <Music2 className="w-8 h-8 text-[#7C3AED] dark:text-[#A855F7]" />
              <span className="text-4xl sm:text-5xl font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
                {result.keyName}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              Krumhansl–Schmuckler profile correlation:{' '}
              <strong className="font-mono text-[#24133D] dark:text-[#F5F2FF]">
                {result.correlation.toFixed(3)}
              </strong>{' '}
              (range −1 to +1)
            </p>
          </div>

          {/* 12-note Chromagram bar chart */}
          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
            <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF] mb-1">
              12-Note Pitch-Class Energy (Chromagram)
            </h3>
            <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2] mb-5">
              Relative acoustic energy detected per chromatic pitch class across C3–B5.
            </p>
            <div className="grid grid-cols-12 gap-1.5 sm:gap-2 items-end h-40">
              {result.chroma.map((val, idx) => {
                const isTonic = CHROMA_LABELS[idx] === result.tonic;
                const pct = Math.max(4, Math.round(val * 100));
                return (
                  <div key={CHROMA_LABELS[idx]} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-mono text-[#5B4B75] dark:text-[#B9ADD2] hidden sm:inline">
                      {Math.round(val * 100)}
                    </span>
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        isTonic
                          ? 'bg-gradient-to-t from-[#7C3AED] to-[#EC4899]'
                          : 'bg-gradient-to-t from-[#4C1D95]/70 to-[#06B6D4]'
                      }`}
                      style={{ height: `${pct}%` }}
                      title={`${CHROMA_LABELS[idx]}: ${Math.round(val * 100)}%`}
                    />
                    <span
                      className={`text-[11px] font-bold ${
                        isTonic
                          ? 'text-[#7C3AED] dark:text-[#EC4899]'
                          : 'text-[#24133D] dark:text-[#E5DCF8]'
                      }`}
                    >
                      {CHROMA_LABELS[idx]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
            <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF] mb-3">
              Top 4 Key Candidates
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.topCandidates.map((c, idx) => (
                <div
                  key={c.keyName}
                  className={`rounded-xl border px-4 py-3 flex items-center justify-between ${
                    idx === 0
                      ? 'border-[#7C3AED] dark:border-[#A855F7] bg-[#7C3AED]/[0.06] dark:bg-[#A855F7]/15'
                      : 'border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF]/60 dark:bg-[#140E24]'
                  }`}
                >
                  <span className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
                    {c.keyName}
                  </span>
                  <span className="text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2]">
                    r = {c.correlation.toFixed(3)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <PrivacyNotice text="Key analysis runs a Goertzel DFT chromagram and Krumhansl–Schmuckler profile matching directly in your browser. Non-standard tunings, atonality, and unpitched percussion may be flagged as inconclusive." />
    </div>
  );
}
