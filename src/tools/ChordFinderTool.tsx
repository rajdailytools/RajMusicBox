import React, { useMemo, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import { CHROMATIC_SHARPS, midiToFrequency } from '../utils/musicMath';
import { getAudioContextCtor } from '../utils/audioEngine';

interface ChordFormula {
  name: string;
  suffix: string;
  intervals: number[];
}

const CHORD_FORMULAS: ChordFormula[] = [
  { name: 'Major', suffix: '', intervals: [0, 4, 7] },
  { name: 'Minor', suffix: 'm', intervals: [0, 3, 7] },
  { name: 'Diminished', suffix: 'dim', intervals: [0, 3, 6] },
  { name: 'Augmented', suffix: 'aug', intervals: [0, 4, 8] },
  { name: 'Suspended 2nd', suffix: 'sus2', intervals: [0, 2, 7] },
  { name: 'Suspended 4th', suffix: 'sus4', intervals: [0, 5, 7] },
  { name: 'Power Chord', suffix: '5', intervals: [0, 7] },
  { name: 'Dominant 7th', suffix: '7', intervals: [0, 4, 7, 10] },
  { name: 'Major 7th', suffix: 'maj7', intervals: [0, 4, 7, 11] },
  { name: 'Minor 7th', suffix: 'm7', intervals: [0, 3, 7, 10] },
  { name: 'Minor-Major 7th', suffix: 'm(maj7)', intervals: [0, 3, 7, 11] },
  { name: 'Half-Diminished 7th', suffix: 'm7♭5', intervals: [0, 3, 6, 10] },
  { name: 'Diminished 7th', suffix: 'dim7', intervals: [0, 3, 6, 9] },
  { name: 'Major 6th', suffix: '6', intervals: [0, 4, 7, 9] },
  { name: 'Minor 6th', suffix: 'm6', intervals: [0, 3, 7, 9] },
  { name: 'Add 9', suffix: 'add9', intervals: [0, 2, 4, 7] },
  { name: 'Minor Add 9', suffix: 'm(add9)', intervals: [0, 2, 3, 7] },
];

const BLACK_SEMIS = new Set([1, 3, 6, 8, 10]);

export function ChordFinderTool() {
  // 2 octaves: C4 (60) to B5 (83)
  const [selectedMidi, setSelectedMidi] = useState<number[]>([60, 64, 67]);

  const toggleKey = (midi: number) => {
    setSelectedMidi((prev) =>
      prev.includes(midi) ? prev.filter((m) => m !== midi) : [...prev, midi].sort((a, b) => a - b)
    );
  };

  const playSelected = () => {
    if (selectedMidi.length === 0) return;
    const Ctor = getAudioContextCtor();
    if (!Ctor) return;
    const ctx = new Ctor();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.28 / selectedMidi.length, now + 0.02);
    master.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
    master.connect(ctx.destination);

    selectedMidi.forEach((m) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFrequency(m), now);
      osc.connect(master);
      osc.start(now);
      osc.stop(now + 1.15);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1400);
  };

  const matches = useMemo(() => {
    if (selectedMidi.length < 2) return [];
    const sorted = [...selectedMidi].sort((a, b) => a - b);
    const bassSemi = sorted[0] % 12;
    const uniqueSemis = Array.from(new Set(sorted.map((m) => m % 12))).sort((a, b) => a - b);

    const found: { symbol: string; fullName: string; isExact: boolean; bassNote: string; intervals: string }[] = [];
    for (let root = 0; root < 12; root++) {
      const relative = uniqueSemis.map((s) => (s - root + 12) % 12).sort((a, b) => a - b);
      for (const f of CHORD_FORMULAS) {
        if (
          relative.length === f.intervals.length &&
          relative.every((val, i) => val === f.intervals[i])
        ) {
          const isInversion = bassSemi !== root;
          const symbol = `${CHROMATIC_SHARPS[root]}${f.suffix}${isInversion ? `/${CHROMATIC_SHARPS[bassSemi]}` : ''}`;
          found.push({
            symbol,
            fullName: `${CHROMATIC_SHARPS[root]} ${f.name}${isInversion ? ` (${CHROMATIC_SHARPS[bassSemi]} in bass)` : ''}`,
            isExact: !isInversion,
            bassNote: CHROMATIC_SHARPS[bassSemi],
            intervals: f.intervals.join(' – '),
          });
        }
      }
    }
    return found.sort((a, b) => (a.isExact === b.isExact ? 0 : a.isExact ? -1 : 1));
  }, [selectedMidi]);

  const keys = Array.from({ length: 24 }, (_, i) => {
    const midi = 60 + i;
    const semi = midi % 12;
    const oct = Math.floor(midi / 12) - 1;
    return {
      midi,
      name: `${CHROMATIC_SHARPS[semi]}${oct}`,
      noteOnly: CHROMATIC_SHARPS[semi],
      isBlack: BLACK_SEMIS.has(semi),
    };
  });

  const whiteKeys = keys.filter((k) => !k.isBlack);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#5B4B75] dark:text-[#B9ADD2]">
          Click piano keys below to select notes and identify matching chords and inversions.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedMidi([])}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
          <button
            type="button"
            onClick={playSelected}
            disabled={selectedMidi.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Play Chord</span>
          </button>
        </div>
      </div>

      {/* Interactive 2-Octave Piano */}
      <div className="overflow-x-auto pb-2">
        <div className="relative flex h-44 min-w-[580px] rounded-xl overflow-hidden border border-[#D8CCF5] dark:border-[#392B5E] select-none bg-[#24133D]">
          {whiteKeys.map((wk, wIdx) => {
            const active = selectedMidi.includes(wk.midi);
            const nextKey = keys.find((k) => k.midi === wk.midi + 1);
            const hasBlackRight = nextKey && nextKey.isBlack;
            const blackActive = nextKey ? selectedMidi.includes(nextKey.midi) : false;

            return (
              <div key={wk.midi} className="relative flex-1 h-full">
                <button
                  type="button"
                  onClick={() => toggleKey(wk.midi)}
                  aria-label={wk.name}
                  aria-pressed={active}
                  className={`w-full h-full border-r border-[#D8CCF5] dark:border-[#392B5E] flex flex-col justify-end items-center pb-2.5 text-[10px] font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#7C3AED] text-white'
                      : 'bg-white text-[#24133D] hover:bg-[#F3EEFF]'
                  }`}
                >
                  <span>{wk.noteOnly}</span>
                </button>
                {hasBlackRight && nextKey && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleKey(nextKey.midi);
                    }}
                    aria-label={nextKey.name}
                    aria-pressed={blackActive}
                    className={`absolute top-0 -right-[30%] w-[60%] h-[60%] z-10 rounded-b-md border border-[#100B1D] flex flex-col justify-end items-center pb-1.5 text-[9px] font-bold transition-colors cursor-pointer ${
                      blackActive
                        ? 'bg-[#EC4899] text-white'
                        : 'bg-[#24133D] text-[#E5DCF8] hover:bg-[#4C1D95]'
                    } ${wIdx === whiteKeys.length - 1 ? 'hidden' : ''}`}
                  >
                    <span>{nextKey.noteOnly}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected notes */}
      <div className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] px-4 py-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Selected Notes:</span>
        {selectedMidi.length === 0 ? (
          <span className="text-[#5B4B75] dark:text-[#B9ADD2]">None selected yet</span>
        ) : (
          selectedMidi.map((m) => (
            <span
              key={m}
              className="px-2.5 py-1 rounded-lg bg-[#7C3AED]/10 dark:bg-[#A855F7]/20 text-[#4C1D95] dark:text-[#F5F2FF] font-mono font-bold"
            >
              {CHROMATIC_SHARPS[m % 12]}
              {Math.floor(m / 12) - 1}
            </span>
          ))
        )}
      </div>

      {/* Matching chords */}
      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 space-y-3">
        <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
          Identified Chord Matches
        </h3>
        {matches.length === 0 ? (
          <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
            {selectedMidi.length < 2
              ? 'Select at least 2 notes on the keyboard to identify intervals and chords.'
              : 'No exact match found among the 17 built-in triad, suspended, 6th, 7th, and add9 chord formulas.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matches.map((m) => (
              <div
                key={m.symbol}
                className={`rounded-xl border p-4 ${
                  m.isExact
                    ? 'border-[#7C3AED] bg-white dark:bg-[#1F1736]'
                    : 'border-[#E6DEFA] dark:border-[#2D224A] bg-white/70 dark:bg-[#1A132D]'
                }`}
              >
                <p className="text-2xl font-extrabold text-[#7C3AED] dark:text-[#06B6D4]">
                  {m.symbol}
                </p>
                <p className="text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] mt-0.5">
                  {m.fullName}
                </p>
                <p className="text-[11px] font-mono text-[#5B4B75] dark:text-[#B9ADD2] mt-1">
                  Semitone intervals: [{m.intervals}]
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <PrivacyNotice text="Chord lookup and Web Audio playback run instantaneously inside your browser." />
    </div>
  );
}
