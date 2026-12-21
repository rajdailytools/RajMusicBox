import React, { useMemo, useState } from 'react';
import { Copy, Check, Download, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { downloadBlob } from '../utils/audioEngine';

const SAMPLE_LYRICS = `[00:00.00] Midnight echoes in the emerald room
[00:05.20] turning every quiet beat to neon bloom
[00:10.40] 
[00:11.00] turn the fader up   feel the sub-bass glide
[00:16.50] every melody is glowing deep inside

[00:22.00] chorus
[00:23.00] we make music in the browser light
[00:28.10] cutting waveforms through the silver night`;

const SECTION_KEYWORDS = /^(verse|chorus|pre-chorus|bridge|intro|outro|hook|drop|refrain|solo|interlude)(\s*\d*)?:?$/i;

export function LyricsFormatterTool() {
  const [text, setText] = useState(SAMPLE_LYRICS);
  const [stripTimestamps, setStripTimestamps] = useState(true);
  const [capitalizeLines, setCapitalizeLines] = useState(true);
  const [removeExtraSpaces, setRemoveExtraSpaces] = useState(true);
  const [autoTagSections, setAutoTagSections] = useState(true);
  const [removeChordBrackets, setRemoveChordBrackets] = useState(false);
  const [trimBlankLines, setTrimBlankLines] = useState(true);
  const [copied, setCopied] = useState(false);
  const [lrcStartSec, setLrcStartSec] = useState(0);
  const [lrcStepSec, setLrcStepSec] = useState(4);

  const formatted = useMemo(() => {
    const rawLines = text.replace(/\r\n/g, '\n').split('\n');
    const out: string[] = [];
    let lastWasBlank = false;

    for (let raw of rawLines) {
      let line = raw;
      if (stripTimestamps) {
        line = line.replace(/^\s*\[\d{1,2}:\d{2}(?:\.\d{1,3})?\]\s*/g, '');
      }
      if (removeChordBrackets) {
        line = line.replace(/\[[A-G][#b]?[a-zA-Z0-9/+]*\]/g, '');
      }
      if (removeExtraSpaces) {
        line = line.replace(/[ \t]{2,}/g, ' ').trim();
      } else {
        line = line.trimEnd();
      }

      if (!line.trim()) {
        if (trimBlankLines) {
          if (!lastWasBlank && out.length > 0) {
            out.push('');
            lastWasBlank = true;
          }
        } else {
          out.push('');
        }
        continue;
      }

      lastWasBlank = false;
      const cleanSectionCandidate = line.replace(/^\[|\]$/g, '').trim();
      if (autoTagSections && SECTION_KEYWORDS.test(cleanSectionCandidate)) {
        const titled = cleanSectionCandidate
          .replace(/:$/, '')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        out.push(`[${titled}]`);
        continue;
      }

      if (capitalizeLines && /^[a-z]/.test(line)) {
        line = line.charAt(0).toUpperCase() + line.slice(1);
      }

      out.push(line);
    }

    while (out.length > 0 && out[out.length - 1] === '') out.pop();
    return out.join('\n');
  }, [
    text,
    stripTimestamps,
    capitalizeLines,
    removeExtraSpaces,
    autoTagSections,
    removeChordBrackets,
    trimBlankLines,
  ]);

  const stats = useMemo(() => {
    const lines = formatted.split('\n');
    const nonEmpty = lines.filter((l) => l.trim().length > 0 && !/^\[.+\]$/.test(l.trim()));
    const sections = lines.filter((l) => /^\[.+\]$/.test(l.trim())).length;
    const words = nonEmpty
      .join(' ')
      .split(/\s+/)
      .filter(Boolean).length;
    const estSingSec = Math.round((words / 2.2) || 0);
    return {
      lines: nonEmpty.length,
      sections,
      words,
      chars: formatted.length,
      estSingMin: `${Math.floor(estSingSec / 60)}:${String(estSingSec % 60).padStart(2, '0')}`,
    };
  }, [formatted]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const handleDownloadTxt = () => {
    downloadBlob(new Blob([formatted], { type: 'text/plain;charset=utf-8' }), 'formatted-lyrics.txt');
  };

  const handleDownloadLrc = () => {
    const lines = formatted.split('\n');
    let t = Math.max(0, lrcStartSec);
    const lrcLines = lines.map((line) => {
      if (!line.trim() || /^\[.+\]$/.test(line.trim())) return '';
      const mins = String(Math.floor(t / 60)).padStart(2, '0');
      const secs = (t % 60).toFixed(2).padStart(5, '0');
      t += Math.max(1, lrcStepSec);
      return `[${mins}:${secs}] ${line}`;
    }).filter(Boolean);
    downloadBlob(new Blob([lrcLines.join('\n')], { type: 'text/plain;charset=utf-8' }), 'lyrics.lrc');
  };

  return (
    <div className="space-y-6">
      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          { label: 'Strip LRC timestamps', checked: stripTimestamps, set: setStripTimestamps },
          { label: 'Capitalize line starts', checked: capitalizeLines, set: setCapitalizeLines },
          { label: 'Clean extra spaces', checked: removeExtraSpaces, set: setRemoveExtraSpaces },
          { label: 'Auto-bracket sections', checked: autoTagSections, set: setAutoTagSections },
          { label: 'Remove [Chord] brackets', checked: removeChordBrackets, set: setRemoveChordBrackets },
          { label: 'Collapse blank lines', checked: trimBlankLines, set: setTrimBlankLines },
        ].map((opt) => (
          <label
            key={opt.label}
            className="flex items-center gap-2.5 rounded-xl border border-[#00A66C]/25 dark:border-[#00F5A0]/25 bg-[#F2FBF7] dark:bg-[#001E1B]/70 px-3.5 py-2.5 text-sm text-[#002420] dark:text-[#D8F5EE] cursor-pointer select-none"
          >
            <input
              type="checkbox"
              checked={opt.checked}
              onChange={(e) => opt.set(e.target.checked)}
              className="w-4 h-4 accent-[#00D978]"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      {/* Editor Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="lyrics-input" className="text-sm font-bold text-[#002420] dark:text-white">
              Raw Lyrics Input
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setText(SAMPLE_LYRICS)}
                className="text-xs font-semibold text-[#008C5C] dark:text-[#00F5A0] hover:underline cursor-pointer"
              >
                Load sample
              </button>
              <button
                type="button"
                onClick={() => setText('')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C90098] dark:text-[#F000B8] hover:underline cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>
          <textarea
            id="lyrics-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            placeholder="Paste song lyrics, LRC lines, or chord sheets here..."
            className="w-full rounded-2xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 bg-white dark:bg-[#001815] p-4 font-mono text-sm leading-relaxed text-[#002420] dark:text-[#E8FFF8] focus:border-[#00F5A0] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="lyrics-output" className="text-sm font-bold text-[#002420] dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C90098] dark:text-[#F000B8]" aria-hidden="true" />
              <span>Formatted Output</span>
            </label>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00A66C] dark:bg-[#00F5A0] text-white dark:text-[#00241A] text-xs font-bold hover:opacity-90 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <textarea
            id="lyrics-output"
            readOnly
            value={formatted}
            rows={12}
            className="w-full rounded-2xl border border-[#C90098]/30 dark:border-[#F000B8]/40 bg-[#F9FFF8] dark:bg-[#001614] p-4 font-mono text-sm leading-relaxed text-[#002420] dark:text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 tabular-nums">
        {[
          { label: 'Lyric Lines', value: stats.lines },
          { label: 'Sections', value: stats.sections },
          { label: 'Words', value: stats.words },
          { label: 'Characters', value: stats.chars },
          { label: 'Est. Vocal Time', value: stats.estSingMin },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-[#00A66C]/20 dark:border-[#00F5A0]/25 bg-[#F2FBF7] dark:bg-[#00231F] px-3.5 py-3 text-center"
          >
            <div className="font-mono text-lg font-extrabold text-[#008C5C] dark:text-[#00F5A0]">
              {item.value}
            </div>
            <div className="text-[11px] text-[#1B544B] dark:text-[#D8F5EE]">{item.label}</div>
          </div>
        ))}
      </div>

      {/* Export Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#00A66C]/20 dark:border-[#00F5A0]/20">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#1B544B] dark:text-[#D8F5EE]">
          <label className="flex items-center gap-1.5">
            <span>LRC Start (s)</span>
            <input
              type="number"
              min={0}
              max={600}
              value={lrcStartSec}
              onChange={(e) => setLrcStartSec(Number(e.target.value) || 0)}
              className="w-16 rounded-lg border border-[#00A66C]/30 dark:border-[#00F5A0]/30 bg-white dark:bg-[#001815] px-2 py-1 font-mono text-[#002420] dark:text-white"
            />
          </label>
          <label className="flex items-center gap-1.5">
            <span>Step (s/line)</span>
            <input
              type="number"
              min={1}
              max={30}
              value={lrcStepSec}
              onChange={(e) => setLrcStepSec(Number(e.target.value) || 4)}
              className="w-16 rounded-lg border border-[#00A66C]/30 dark:border-[#00F5A0]/30 bg-white dark:bg-[#001815] px-2 py-1 font-mono text-[#002420] dark:text-white"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadTxt}
            disabled={!formatted}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold disabled:opacity-45 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download .TXT</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadLrc}
            disabled={!formatted}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F000B8] to-[#A12BFF] text-white text-sm font-bold disabled:opacity-45 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export .LRC</span>
          </button>
          <button
            type="button"
            onClick={() => setText(SAMPLE_LYRICS)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#00A66C]/30 dark:border-[#00F5A0]/35 text-sm font-semibold text-[#002420] dark:text-[#D8F5EE] hover:border-[#00F5A0] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
