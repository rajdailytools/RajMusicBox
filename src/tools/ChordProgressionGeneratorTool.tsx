import React, { useMemo, useState } from 'react';
import { Check, Copy, Play, Shuffle } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import { CHROMATIC_FLATS, CHROMATIC_SHARPS, midiToFrequency } from '../utils/musicMath';
import { getAudioContextCtor } from '../utils/audioEngine';

interface ProgressionTemplate {
  id: string;
  label: string;
  style: string;
  degrees: number[]; // 0..6 index into diatonic scale
  numerals: string[];
}

const MAJOR_TEMPLATES: ProgressionTemplate[] = [
  { id: 'pop-axis', label: 'I – V – vi – IV', style: 'Pop / Anthem', degrees: [0, 4, 5, 3], numerals: ['I', 'V', 'vi', 'IV'] },
  { id: 'fifties', label: 'I – vi – IV – V', style: 'Classic / Doo-Wop', degrees: [0, 5, 3, 4], numerals: ['I', 'vi', 'IV', 'V'] },
  { id: 'jazz-251', label: 'ii – V – I – vi', style: 'Jazz / Neo-Soul', degrees: [1, 4, 0, 5], numerals: ['ii', 'V', 'I', 'vi'] },
  { id: 'emotional', label: 'vi – IV – I – V', style: 'Cinematic / Ballad', degrees: [5, 3, 0, 4], numerals: ['vi', 'IV', 'I', 'V'] },
  { id: 'folk-145', label: 'I – IV – V – IV', style: 'Rock / Folk', degrees: [0, 3, 4, 3], numerals: ['I', 'IV', 'V', 'IV'] },
  { id: 'canon', label: 'I – V – vi – iii – IV – I – IV – V', style: 'Baroque / Epic', degrees: [0, 4, 5, 2, 3, 0, 3, 4], numerals: ['I', 'V', 'vi', 'iii', 'IV', 'I', 'IV', 'V'] },
];

const MINOR_TEMPLATES: ProgressionTemplate[] = [
  { id: 'min-pop', label: 'i – VI – III – VII', style: 'Modern / Cinematic', degrees: [0, 5, 2, 6], numerals: ['i', 'VI', 'III', 'VII'] },
  { id: 'andalusian', label: 'i – VII – VI – v', style: 'Flamenco / Dramatic', degrees: [0, 6, 5, 4], numerals: ['i', 'VII', 'VI', 'v'] },
  { id: 'min-lofi', label: 'i – iv – VII – III', style: 'Lo-Fi / Chill', degrees: [0, 3, 6, 2], numerals: ['i', 'iv', 'VII', 'III'] },
  { id: 'min-rock', label: 'i – iv – v – i', style: 'Rock / Blues Minor', degrees: [0, 3, 4, 0], numerals: ['i', 'iv', 'v', 'i'] },
  { id: 'min-sad', label: 'i – VI – iv – v', style: 'Ballad / R&B', degrees: [0, 5, 3, 4], numerals: ['i', 'VI', 'iv', 'v'] },
  { id: 'min-251', label: 'ii° – v – i – VI', style: 'Minor Jazz / Soul', degrees: [1, 4, 0, 5], numerals: ['ii°', 'v', 'i', 'VI'] },
];

const ROOTS = [
  { label: 'C', semi: 0, flat: false },
  { label: 'C♯', semi: 1, flat: false },
  { label: 'D', semi: 2, flat: false },
  { label: 'E♭', semi: 3, flat: true },
  { label: 'E', semi: 4, flat: false },
  { label: 'F', semi: 5, flat: true },
  { label: 'F♯', semi: 6, flat: false },
  { label: 'G', semi: 7, flat: false },
  { label: 'A♭', semi: 8, flat: true },
  { label: 'A', semi: 9, flat: false },
  { label: 'B♭', semi: 10, flat: true },
  { label: 'B', semi: 11, flat: false },
];

function playChordBlock(midiNotes: number[], durationSec = 0.95) {
  const Ctor = getAudioContextCtor();
  if (!Ctor) return;
  const ctx = new Ctor();
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.24 / Math.max(1, midiNotes.length), now + 0.03);
  master.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
  master.connect(ctx.destination);

  midiNotes.forEach((m) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(midiToFrequency(m), now);
    osc.connect(master);
    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  });
  window.setTimeout(() => ctx.close().catch(() => {}), (durationSec + 0.2) * 1000);
}

export function ChordProgressionGeneratorTool() {
  const [rootIdx, setRootIdx] = useState(0);
  const [mode, setMode] = useState<'major' | 'minor'>('major');
  const [templateIdx, setTemplateIdx] = useState(0);
  const [useSevenths, setUseSevenths] = useState(false);
  const [activeChordIdx, setActiveChordIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPlayingAll, setIsPlayingAll] = useState(false);

  const templates = mode === 'major' ? MAJOR_TEMPLATES : MINOR_TEMPLATES;
  const safeTemplate = templates[templateIdx % templates.length];
  const root = ROOTS[rootIdx];

  const chords = useMemo(() => {
    const scaleSteps = mode === 'major' ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10];
    const triadQuals =
      mode === 'major'
        ? ['', 'm', 'm', '', '', 'm', 'dim']
        : ['m', 'dim', '', 'm', 'm', '', ''];
    const seventhQuals =
      mode === 'major'
        ? ['maj7', 'm7', 'm7', 'maj7', '7', 'm7', 'm7b5']
        : ['m7', 'm7b5', 'maj7', 'm7', 'm7', 'maj7', '7'];
    const names = root.flat ? CHROMATIC_FLATS : CHROMATIC_SHARPS;

    return safeTemplate.degrees.map((deg, i) => {
      const semi = (root.semi + scaleSteps[deg]) % 12;
      const thirdSemi = (root.semi + scaleSteps[(deg + 2) % 7]) % 12;
      const fifthSemi = (root.semi + scaleSteps[(deg + 4) % 7]) % 12;
      const seventhSemi = (root.semi + scaleSteps[(deg + 6) % 7]) % 12;

      const baseMidi = 60 + ((semi - 0 + 12) % 12);
      const lift = (targetSemi: number, ref: number) => {
        let m = 60 + targetSemi;
        while (m <= ref) m += 12;
        return m;
      };
      const m1 = baseMidi - 12;
      const m3 = lift(thirdSemi, baseMidi - 1);
      const m5 = lift(fifthSemi, m3);
      const midi = useSevenths ? [m1, baseMidi, m3, m5, lift(seventhSemi, m5)] : [m1, baseMidi, m3, m5];

      const chordName = `${names[semi]}${useSevenths ? seventhQuals[deg] : triadQuals[deg]}`;
      const noteList = useSevenths
        ? [names[semi], names[thirdSemi], names[fifthSemi], names[seventhSemi]]
        : [names[semi], names[thirdSemi], names[fifthSemi]];

      return {
        numeral: safeTemplate.numerals[i] + (useSevenths ? '⁷' : ''),
        name: chordName,
        notes: noteList,
        midi,
      };
    });
  }, [root, mode, safeTemplate, useSevenths]);

  const randomize = () => {
    setRootIdx(Math.floor(Math.random() * ROOTS.length));
    setTemplateIdx(Math.floor(Math.random() * templates.length));
  };

  const playProgression = () => {
    if (isPlayingAll) return;
    setIsPlayingAll(true);
    chords.forEach((chord, idx) => {
      window.setTimeout(() => {
        setActiveChordIdx(idx);
        playChordBlock(chord.midi, 0.9);
        if (idx === chords.length - 1) {
          window.setTimeout(() => {
            setActiveChordIdx(null);
            setIsPlayingAll(false);
          }, 950);
        }
      }, idx * 950);
    });
  };

  const copyChart = async () => {
    const line = `${root.label} ${mode === 'major' ? 'Major' : 'Minor'} (${safeTemplate.style})\n${chords
      .map((c) => `${c.numeral}: ${c.name}`)
      .join(' | ')}`;
    try {
      await navigator.clipboard.writeText(line);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
        <div className="space-y-1.5">
          <label htmlFor="cp-root" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Root Key
          </label>
          <select
            id="cp-root"
            value={rootIdx}
            onChange={(e) => setRootIdx(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          >
            {ROOTS.map((r, i) => (
              <option key={r.label} value={i}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] block">Scale Mode</span>
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] p-1">
            {(['major', 'minor'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setTemplateIdx(0);
                }}
                className={`py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                  mode === m ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="cp-template" className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Progression Style
          </label>
          <select
            id="cp-template"
            value={templateIdx}
            onChange={(e) => setTemplateIdx(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          >
            {templates.map((t, i) => (
              <option key={t.id} value={i}>
                {t.label} ({t.style})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] cursor-pointer">
          <input
            type="checkbox"
            checked={useSevenths}
            onChange={(e) => setUseSevenths(e.target.checked)}
            className="w-4 h-4 accent-[#7C3AED]"
          />
          <span>Add 7th chord extensions (maj7 / m7 / 7)</span>
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={randomize}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED] cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Randomize</span>
          </button>
          <button
            type="button"
            onClick={() => void copyChart()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED] cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Chart'}</span>
          </button>
          <button
            type="button"
            onClick={playProgression}
            disabled={isPlayingAll}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isPlayingAll ? 'Playing...' : 'Play Progression'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {chords.map((chord, idx) => (
          <button
            key={`${chord.name}-${idx}`}
            type="button"
            onClick={() => {
              setActiveChordIdx(idx);
              playChordBlock(chord.midi, 0.9);
              window.setTimeout(() => setActiveChordIdx(null), 900);
            }}
            className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
              activeChordIdx === idx
                ? 'border-[#EC4899] bg-[#EC4899]/10 dark:bg-[#EC4899]/15 scale-[1.02]'
                : 'border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] hover:border-[#7C3AED]'
            }`}
          >
            <p className="text-xs font-mono font-bold text-[#7C3AED] dark:text-[#06B6D4]">
              {chord.numeral}
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
              {chord.name}
            </p>
            <p className="mt-2 text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2]">
              {chord.notes.join(' · ')}
            </p>
          </button>
        ))}
      </div>

      <PrivacyNotice text="Chord synthesis runs locally in your browser using Web Audio API triangle oscillators." />
    </div>
  );
}
