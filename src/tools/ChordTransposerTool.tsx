import React, { useMemo, useState } from 'react';
import { Check, Copy, Minus, Plus } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';

const SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

const NOTE_TO_SEMI: Record<string, number> = {
  C: 0, 'B#': 0,
  'C#': 1, Db: 1,
  D: 2,
  'D#': 3, Eb: 3,
  E: 4, Fb: 4,
  F: 5, 'E#': 5,
  'F#': 6, Gb: 6,
  G: 7,
  'G#': 8, Ab: 8,
  A: 9,
  'A#': 10, Bb: 10,
  B: 11, Cb: 11,
};

function transposeNote(note: string, semitones: number, preferFlats: boolean): string {
  const semi = NOTE_TO_SEMI[note];
  if (semi === undefined) return note;
  const shifted = ((semi + semitones) % 12 + 12) % 12;
  return preferFlats ? FLATS[shifted] : SHARPS[shifted];
}

const CHORD_TOKEN_REGEX =
  /^([A-G][#b]?)(maj7|maj9|maj|min7|min|m7b5|m7|m9|m|dim7|dim|aug|sus2|sus4|add9|add11|5|6|7|9|11|13|°|\+)?(\/([A-G][#b]?))?$/;

function transposeSheet(input: string, semitones: number, preferFlats: boolean): string {
  return input
    .split('\n')
    .map((line) => {
      // Handle bracketed chords like [G]lyric [D]lyric
      if (line.includes('[') && line.includes(']')) {
        return line.replace(/\[([^\]]+)\]/g, (_, token: string) => {
          const m = token.trim().match(CHORD_TOKEN_REGEX);
          if (!m) return `[${token}]`;
          const root = transposeNote(m[1], semitones, preferFlats);
          const qual = m[2] || '';
          const bass = m[4] ? `/${transposeNote(m[4], semitones, preferFlats)}` : '';
          return `[${root}${qual}${bass}]`;
        });
      }

      // Check if the line is primarily chord symbols
      const parts = line.split(/(\s+)/);
      const nonEmpty = parts.filter((p) => p.trim().length > 0);
      if (nonEmpty.length === 0) return line;
      const chordCount = nonEmpty.filter((p) => CHORD_TOKEN_REGEX.test(p.trim())).length;
      if (chordCount / nonEmpty.length < 0.6) {
        return line;
      }

      return parts
        .map((part) => {
          const trimmed = part.trim();
          const m = trimmed.match(CHORD_TOKEN_REGEX);
          if (!m) return part;
          const root = transposeNote(m[1], semitones, preferFlats);
          const qual = m[2] || '';
          const bass = m[4] ? `/${transposeNote(m[4], semitones, preferFlats)}` : '';
          const replacement = `${root}${qual}${bass}`;
          return part.replace(trimmed, replacement);
        })
        .join('');
    })
    .join('\n');
}

const SAMPLE_SHEET = `Verse 1
G        D/F#     Em7      Cadd9
Morning light across the open floor
G        D        C        G
Every chord rings clearer than before

Chorus
[Em]Hold the rhythm [C]steady as we [G]play [D]
[Em]Shift the key and [C]let the echoes [D]stay`;

export function ChordTransposerTool() {
  const [input, setInput] = useState(SAMPLE_SHEET);
  const [semitones, setSemitones] = useState(2);
  const [preferFlats, setPreferFlats] = useState(false);
  const [copied, setCopied] = useState(false);

  const output = useMemo(
    () => transposeSheet(input, semitones, preferFlats),
    [input, semitones, preferFlats]
  );

  const copyOutput = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">Shift:</span>
          <button
            type="button"
            onClick={() => setSemitones((s) => Math.max(-12, s - 1))}
            className="p-2 rounded-lg border border-[#D8CCF5] dark:border-[#392B5E] text-[#24133D] dark:text-[#F5F2FF] cursor-pointer"
            aria-label="Transpose down one semitone"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-mono font-extrabold text-lg text-[#7C3AED] dark:text-[#06B6D4] min-w-[4.5rem] text-center">
            {semitones > 0 ? `+${semitones}` : semitones} st
          </span>
          <button
            type="button"
            onClick={() => setSemitones((s) => Math.min(12, s + 1))}
            className="p-2 rounded-lg border border-[#D8CCF5] dark:border-[#392B5E] text-[#24133D] dark:text-[#F5F2FF] cursor-pointer"
            aria-label="Transpose up one semitone"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] p-1">
          <button
            type="button"
            onClick={() => setPreferFlats(false)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              !preferFlats ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Sharps (♯)
          </button>
          <button
            type="button"
            onClick={() => setPreferFlats(true)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              preferFlats ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Flats (♭)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="transposer-input" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Original Chord / Lyric Sheet
          </label>
          <textarea
            id="transposer-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={11}
            spellCheck={false}
            className="w-full rounded-2xl border border-[#D8CCF5] dark:border-[#392B5E] bg-white dark:bg-[#140E24] p-4 font-mono text-xs sm:text-sm text-[#24133D] dark:text-[#F5F2FF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">
              Transposed Output
            </span>
            <button
              type="button"
              onClick={() => void copyOutput()}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#7C3AED] text-white text-xs font-semibold cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Output'}</span>
            </button>
          </div>
          <pre className="w-full min-h-[16.5rem] rounded-2xl border border-[#7C3AED]/30 dark:border-[#A855F7]/40 bg-[#F8F5FF] dark:bg-[#160F29] p-4 font-mono text-xs sm:text-sm text-[#24133D] dark:text-[#F5F2FF] overflow-x-auto whitespace-pre">
            {output}
          </pre>
        </div>
      </div>

      <PrivacyNotice text="Chord sheet parsing and transposition run completely inside your browser. Your lyrics and charts are never sent anywhere." />
    </div>
  );
}
