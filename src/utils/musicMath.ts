// Pure, verified music theory, rhythm, and audio engineering calculation utilities

export interface TempoMarking {
  term: string;
  range: string;
  description: string;
}

export function getTempoMarking(bpm: number): TempoMarking {
  if (bpm < 40) return { term: 'Grave', range: '< 40 BPM', description: 'Very slow and solemn' };
  if (bpm < 60) return { term: 'Largo', range: '40–59 BPM', description: 'Broadly and slowly' };
  if (bpm < 66) return { term: 'Larghetto', range: '60–65 BPM', description: 'Rather broadly' };
  if (bpm < 76) return { term: 'Adagio', range: '66–75 BPM', description: 'Slow and stately' };
  if (bpm < 108) return { term: 'Andante', range: '76–107 BPM', description: 'At a walking pace' };
  if (bpm < 120) return { term: 'Moderato', range: '108–119 BPM', description: 'At a moderate speed' };
  if (bpm < 156) return { term: 'Allegro', range: '120–155 BPM', description: 'Fast, quick, and bright' };
  if (bpm < 176) return { term: 'Vivace', range: '156–175 BPM', description: 'Lively and fast' };
  if (bpm < 200) return { term: 'Presto', range: '176–199 BPM', description: 'Very fast' };
  return { term: 'Prestissimo', range: '200+ BPM', description: 'Extremely fast' };
}

export function formatDurationSeconds(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
  mmss: string;
  hhmmss: string;
} {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = Math.floor(safe % 60);
  const milliseconds = Math.round((safe - Math.floor(safe)) * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  const totalMins = Math.floor(safe / 60);
  const mmss = `${pad(totalMins)}:${pad(seconds)}`;
  const hhmmss = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  return { hours, minutes, seconds, milliseconds, mmss, hhmmss };
}

// Note pitch classes and enharmonic helpers
export interface PitchOption {
  id: string;
  label: string;
  semitone: number; // 0 = C ... 11 = B
  preferFlats: boolean;
}

export const PITCH_OPTIONS: PitchOption[] = [
  { id: 'C', label: 'C', semitone: 0, preferFlats: false },
  { id: 'C#', label: 'C♯', semitone: 1, preferFlats: false },
  { id: 'Db', label: 'D♭', semitone: 1, preferFlats: true },
  { id: 'D', label: 'D', semitone: 2, preferFlats: false },
  { id: 'D#', label: 'D♯', semitone: 3, preferFlats: false },
  { id: 'Eb', label: 'E♭', semitone: 3, preferFlats: true },
  { id: 'E', label: 'E', semitone: 4, preferFlats: false },
  { id: 'F', label: 'F', semitone: 5, preferFlats: true },
  { id: 'F#', label: 'F♯', semitone: 6, preferFlats: false },
  { id: 'Gb', label: 'G♭', semitone: 6, preferFlats: true },
  { id: 'G', label: 'G', semitone: 7, preferFlats: false },
  { id: 'G#', label: 'G♯', semitone: 8, preferFlats: false },
  { id: 'Ab', label: 'A♭', semitone: 8, preferFlats: true },
  { id: 'A', label: 'A', semitone: 9, preferFlats: false },
  { id: 'A#', label: 'A♯', semitone: 10, preferFlats: false },
  { id: 'Bb', label: 'B♭', semitone: 10, preferFlats: true },
  { id: 'B', label: 'B', semitone: 11, preferFlats: false },
];

export const CHROMATIC_SHARPS = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
export const CHROMATIC_FLATS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];

export type ScaleMode = 'major' | 'minor' | 'harmonic-minor' | 'melodic-minor';

export interface KeySignatureData {
  rootId: string;
  rootLabel: string;
  mode: ScaleMode;
  scaleNotes: string[];
  scaleSemitones: number[];
  degrees: string[];
  diatonicTriads: { numeral: string; chord: string }[];
  relativeKey: string;
  parallelKey: string;
  accidentalsCount: number;
  accidentalType: 'sharps' | 'flats' | 'none';
  accidentalsList: string[];
  explanation: string;
}

const MAJOR_KEY_DATA: Record<
  string,
  {
    notes: string[];
    relativeMinor: string;
    accidentals: string[];
    type: 'sharps' | 'flats' | 'none';
  }
> = {
  C: { notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'], relativeMinor: 'A Minor', accidentals: [], type: 'none' },
  G: { notes: ['G', 'A', 'B', 'C', 'D', 'E', 'F♯'], relativeMinor: 'E Minor', accidentals: ['F♯'], type: 'sharps' },
  D: { notes: ['D', 'E', 'F♯', 'G', 'A', 'B', 'C♯'], relativeMinor: 'B Minor', accidentals: ['F♯', 'C♯'], type: 'sharps' },
  A: { notes: ['A', 'B', 'C♯', 'D', 'E', 'F♯', 'G♯'], relativeMinor: 'F♯ Minor', accidentals: ['F♯', 'C♯', 'G♯'], type: 'sharps' },
  E: { notes: ['E', 'F♯', 'G♯', 'A', 'B', 'C♯', 'D♯'], relativeMinor: 'C♯ Minor', accidentals: ['F♯', 'C♯', 'G♯', 'D♯'], type: 'sharps' },
  B: { notes: ['B', 'C♯', 'D♯', 'E', 'F♯', 'G♯', 'A♯'], relativeMinor: 'G♯ Minor', accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯'], type: 'sharps' },
  'F#': { notes: ['F♯', 'G♯', 'A♯', 'B', 'C♯', 'D♯', 'E♯'], relativeMinor: 'D♯ Minor', accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'E♯'], type: 'sharps' },
  'C#': { notes: ['C♯', 'D♯', 'E♯', 'F♯', 'G♯', 'A♯', 'B♯'], relativeMinor: 'A♯ Minor', accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'E♯', 'B♯'], type: 'sharps' },
  F: { notes: ['F', 'G', 'A', 'B♭', 'C', 'D', 'E'], relativeMinor: 'D Minor', accidentals: ['B♭'], type: 'flats' },
  Bb: { notes: ['B♭', 'C', 'D', 'E♭', 'F', 'G', 'A'], relativeMinor: 'G Minor', accidentals: ['B♭', 'E♭'], type: 'flats' },
  Eb: { notes: ['E♭', 'F', 'G', 'A♭', 'B♭', 'C', 'D'], relativeMinor: 'C Minor', accidentals: ['B♭', 'E♭', 'A♭'], type: 'flats' },
  Ab: { notes: ['A♭', 'B♭', 'C', 'D♭', 'E♭', 'F', 'G'], relativeMinor: 'F Minor', accidentals: ['B♭', 'E♭', 'A♭', 'D♭'], type: 'flats' },
  Db: { notes: ['D♭', 'E♭', 'F', 'G♭', 'A♭', 'B♭', 'C'], relativeMinor: 'B♭ Minor', accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭'], type: 'flats' },
  Gb: { notes: ['G♭', 'A♭', 'B♭', 'C♭', 'D♭', 'E♭', 'F'], relativeMinor: 'E♭ Minor', accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭', 'C♭'], type: 'flats' },
  'D#': { notes: ['E♭', 'F', 'G', 'A♭', 'B♭', 'C', 'D'], relativeMinor: 'C Minor', accidentals: ['B♭', 'E♭', 'A♭'], type: 'flats' },
  'G#': { notes: ['A♭', 'B♭', 'C', 'D♭', 'E♭', 'F', 'G'], relativeMinor: 'F Minor', accidentals: ['B♭', 'E♭', 'A♭', 'D♭'], type: 'flats' },
  'A#': { notes: ['B♭', 'C', 'D', 'E♭', 'F', 'G', 'A'], relativeMinor: 'G Minor', accidentals: ['B♭', 'E♭'], type: 'flats' },
};

const NATURAL_MINOR_KEY_DATA: Record<
  string,
  {
    notes: string[];
    relativeMajor: string;
    accidentals: string[];
    type: 'sharps' | 'flats' | 'none';
  }
> = {
  A: { notes: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], relativeMajor: 'C Major', accidentals: [], type: 'none' },
  E: { notes: ['E', 'F♯', 'G', 'A', 'B', 'C', 'D'], relativeMajor: 'G Major', accidentals: ['F♯'], type: 'sharps' },
  B: { notes: ['B', 'C♯', 'D', 'E', 'F♯', 'G', 'A'], relativeMajor: 'D Major', accidentals: ['F♯', 'C♯'], type: 'sharps' },
  'F#': { notes: ['F♯', 'G♯', 'A', 'B', 'C♯', 'D', 'E'], relativeMajor: 'A Major', accidentals: ['F♯', 'C♯', 'G♯'], type: 'sharps' },
  'C#': { notes: ['C♯', 'D♯', 'E', 'F♯', 'G♯', 'A', 'B'], relativeMajor: 'E Major', accidentals: ['F♯', 'C♯', 'G♯', 'D♯'], type: 'sharps' },
  'G#': { notes: ['G♯', 'A♯', 'B', 'C♯', 'D♯', 'E', 'F♯'], relativeMajor: 'B Major', accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯'], type: 'sharps' },
  'D#': { notes: ['D♯', 'E♯', 'F♯', 'G♯', 'A♯', 'B', 'C♯'], relativeMajor: 'F♯ Major', accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'E♯'], type: 'sharps' },
  'A#': { notes: ['A♯', 'B♯', 'C♯', 'D♯', 'E♯', 'F♯', 'G♯'], relativeMajor: 'C♯ Major', accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'E♯', 'B♯'], type: 'sharps' },
  D: { notes: ['D', 'E', 'F', 'G', 'A', 'B♭', 'C'], relativeMajor: 'F Major', accidentals: ['B♭'], type: 'flats' },
  G: { notes: ['G', 'A', 'B♭', 'C', 'D', 'E♭', 'F'], relativeMajor: 'B♭ Major', accidentals: ['B♭', 'E♭'], type: 'flats' },
  C: { notes: ['C', 'D', 'E♭', 'F', 'G', 'A♭', 'B♭'], relativeMajor: 'E♭ Major', accidentals: ['B♭', 'E♭', 'A♭'], type: 'flats' },
  F: { notes: ['F', 'G', 'A♭', 'B♭', 'C', 'D♭', 'E♭'], relativeMajor: 'A♭ Major', accidentals: ['B♭', 'E♭', 'A♭', 'D♭'], type: 'flats' },
  Bb: { notes: ['B♭', 'C', 'D♭', 'E♭', 'F', 'G♭', 'A♭'], relativeMajor: 'D♭ Major', accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭'], type: 'flats' },
  Eb: { notes: ['E♭', 'F', 'G♭', 'A♭', 'B♭', 'C♭', 'D♭'], relativeMajor: 'G♭ Major', accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭', 'C♭'], type: 'flats' },
  Ab: { notes: ['A♭', 'B♭', 'C♭', 'D♭', 'E♭', 'F♭', 'G♭'], relativeMajor: 'C♭ Major', accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭', 'C♭', 'F♭'], type: 'flats' },
  Db: { notes: ['C♯', 'D♯', 'E', 'F♯', 'G♯', 'A', 'B'], relativeMajor: 'E Major', accidentals: ['F♯', 'C♯', 'G♯', 'D♯'], type: 'sharps' },
  Gb: { notes: ['F♯', 'G♯', 'A', 'B', 'C♯', 'D', 'E'], relativeMajor: 'A Major', accidentals: ['F♯', 'C♯', 'G♯'], type: 'sharps' },
};

function raiseNoteBySemitone(note: string): string {
  if (note.endsWith('♭')) return note.slice(0, -1);
  if (note.endsWith('♯')) return `${note.slice(0, -1)}𝄪`;
  return `${note}♯`;
}

export function calculateMusicKey(rootId: string, mode: ScaleMode): KeySignatureData {
  const pitch = PITCH_OPTIONS.find((p) => p.id === rootId) ?? PITCH_OPTIONS[0];
  const rootSemitone = pitch.semitone;

  if (mode === 'major') {
    const data = MAJOR_KEY_DATA[rootId] ?? MAJOR_KEY_DATA.C;
    const intervals = [0, 2, 4, 5, 7, 9, 11];
    const scaleSemitones = intervals.map((step) => (rootSemitone + step) % 12);
    const qualities = ['', 'm', 'm', '', '', 'm', '°'];
    const numerals = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
    const diatonicTriads = data.notes.map((n, i) => ({
      numeral: numerals[i],
      chord: `${n}${qualities[i]}`,
    }));

    const accText =
      data.accidentals.length === 0
        ? 'no sharps or flats'
        : `${data.accidentals.length} ${data.type === 'sharps' ? (data.accidentals.length === 1 ? 'sharp' : 'sharps') : data.accidentals.length === 1 ? 'flat' : 'flats'} (${data.accidentals.join(', ')})`;

    return {
      rootId,
      rootLabel: data.notes[0],
      mode,
      scaleNotes: data.notes,
      scaleSemitones,
      degrees: ['1 (Tonic)', '2 (Supertonic)', '3 (Mediant)', '4 (Subdominant)', '5 (Dominant)', '6 (Submediant)', '7 (Leading Tone)'],
      diatonicTriads,
      relativeKey: data.relativeMinor,
      parallelKey: `${data.notes[0]} Minor`,
      accidentalsCount: data.accidentals.length,
      accidentalType: data.type,
      accidentalsList: data.accidentals,
      explanation: `${data.notes[0]} Major follows the standard major interval pattern (W-W-H-W-W-W-H) and carries ${accText} in its key signature. Its relative minor is ${data.relativeMinor}, which shares the exact same seven pitches starting from the 6th scale degree.`,
    };
  }

  const minorData = NATURAL_MINOR_KEY_DATA[rootId] ?? NATURAL_MINOR_KEY_DATA.A;
  const baseNotes = [...minorData.notes];
  let intervals = [0, 2, 3, 5, 7, 8, 10];
  let qualities = ['m', '°', '', 'm', 'm', '', ''];
  let numerals = ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'];
  let modeName = 'Natural Minor';
  let extraDetail = 'follows the natural minor (Aeolian) step formula W-H-W-W-H-W-W.';

  if (mode === 'harmonic-minor') {
    baseNotes[6] = raiseNoteBySemitone(baseNotes[6]);
    intervals = [0, 2, 3, 5, 7, 8, 11];
    qualities = ['m', '°', '+', 'm', '', '', '°'];
    numerals = ['i', 'ii°', 'III+', 'iv', 'V', 'VI', 'vii°'];
    modeName = 'Harmonic Minor';
    extraDetail = `raises the 7th degree to ${baseNotes[6]} to create a strong leading-tone pull back to ${baseNotes[0]} and a major dominant (V) chord.`;
  } else if (mode === 'melodic-minor') {
    baseNotes[5] = raiseNoteBySemitone(baseNotes[5]);
    baseNotes[6] = raiseNoteBySemitone(baseNotes[6]);
    intervals = [0, 2, 3, 5, 7, 9, 11];
    qualities = ['m', 'm', '+', '', '', '°', '°'];
    numerals = ['i', 'ii', 'III+', 'IV', 'V', 'vi°', 'vii°'];
    modeName = 'Melodic Minor (Ascending)';
    extraDetail = `raises both the 6th (${baseNotes[5]}) and 7th (${baseNotes[6]}) degrees when ascending to smooth the augmented-second gap found in harmonic minor.`;
  }

  const scaleSemitones = intervals.map((step) => (rootSemitone + step) % 12);
  const diatonicTriads = baseNotes.map((n, i) => ({
    numeral: numerals[i],
    chord: `${n}${qualities[i]}`,
  }));

  const accText =
    minorData.accidentals.length === 0
      ? 'no sharps or flats'
      : `${minorData.accidentals.length} ${minorData.type === 'sharps' ? (minorData.accidentals.length === 1 ? 'sharp' : 'sharps') : minorData.accidentals.length === 1 ? 'flat' : 'flats'} (${minorData.accidentals.join(', ')})`;

  return {
    rootId,
    rootLabel: baseNotes[0],
    mode,
    scaleNotes: baseNotes,
    scaleSemitones,
    degrees: [
      '1 (Tonic)',
      '2 (Supertonic)',
      '♭3 (Mediant)',
      '4 (Subdominant)',
      '5 (Dominant)',
      mode === 'melodic-minor' ? '6 (Raised 6th)' : '♭6 (Submediant)',
      mode === 'minor' ? '♭7 (Subtonic)' : '7 (Leading Tone)',
    ],
    diatonicTriads,
    relativeKey: minorData.relativeMajor,
    parallelKey: `${baseNotes[0]} Major`,
    accidentalsCount: minorData.accidentals.length,
    accidentalType: minorData.type,
    accidentalsList: minorData.accidentals,
    explanation: `${baseNotes[0]} ${modeName} shares its base key signature of ${accText} with its relative major (${minorData.relativeMajor}), and ${extraDetail}`,
  };
}

// Frequency to Note Conversion (12-TET)
export interface FrequencyNoteResult {
  noteSharp: string;
  noteFlat: string;
  octave: number;
  midiNote: number;
  exactNoteFrequency: number;
  centsDeviation: number;
  wavelengthMeters: number;
}

export function frequencyToNote(frequencyHz: number, a4RefHz = 440): FrequencyNoteResult {
  const safeFreq = Math.max(1, frequencyHz);
  const safeA4 = Math.max(200, Math.min(1000, a4RefHz));
  const exactMidi = 69 + 12 * Math.log2(safeFreq / safeA4);
  const nearestMidi = Math.round(exactMidi);
  const exactNoteFrequency = safeA4 * Math.pow(2, (nearestMidi - 69) / 12);
  const centsDeviation = 1200 * Math.log2(safeFreq / exactNoteFrequency);
  const noteIndex = ((nearestMidi % 12) + 12) % 12;
  const octave = Math.floor(nearestMidi / 12) - 1;
  const wavelengthMeters = 343 / safeFreq; // Speed of sound in air at 20°C ≈ 343 m/s

  return {
    noteSharp: CHROMATIC_SHARPS[noteIndex],
    noteFlat: CHROMATIC_FLATS[noteIndex],
    octave,
    midiNote: nearestMidi,
    exactNoteFrequency,
    centsDeviation,
    wavelengthMeters,
  };
}

export function midiToFrequency(midiNote: number, a4RefHz = 440): number {
  return a4RefHz * Math.pow(2, (midiNote - 69) / 12);
}

// Musical Interval Calculator
export interface IntervalResult {
  semitones: number;
  direction: 'Ascending' | 'Descending' | 'Unison';
  intervalName: string;
  shortName: string;
  simpleIntervalName: string;
  quality: string;
  inversionName: string;
  equalTempRatio: number;
  justRatioApprox: string;
  explanation: string;
}

const SIMPLE_INTERVALS: {
  name: string;
  short: string;
  quality: string;
  inversion: string;
  justRatio: string;
  explanation: string;
}[] = [
  {
    name: 'Perfect Unison',
    short: 'P1',
    quality: 'Perfect Consonance',
    inversion: 'Perfect Octave (P8)',
    justRatio: '1:1',
    explanation: 'Both pitches share the exact same frequency and pitch class with zero semitone separation.',
  },
  {
    name: 'Minor 2nd',
    short: 'm2',
    quality: 'Sharp Dissonance',
    inversion: 'Major 7th (M7)',
    justRatio: '16:15',
    explanation: 'A single half-step (semitone). Creates immediate melodic tension and chromatic pull.',
  },
  {
    name: 'Major 2nd',
    short: 'M2',
    quality: 'Mild Dissonance',
    inversion: 'Minor 7th (m7)',
    justRatio: '9:8',
    explanation: 'A whole step (two semitones). Forms the foundational step movement of major and minor scales.',
  },
  {
    name: 'Minor 3rd',
    short: 'm3',
    quality: 'Imperfect Consonance',
    inversion: 'Major 6th (M6)',
    justRatio: '6:5',
    explanation: 'Three semitones. Defines the warm, melancholic character of minor triads and minor keys.',
  },
  {
    name: 'Major 3rd',
    short: 'M3',
    quality: 'Imperfect Consonance',
    inversion: 'Minor 6th (m6)',
    justRatio: '5:4',
    explanation: 'Four semitones. Defines the bright, stable character of major triads and major tonalities.',
  },
  {
    name: 'Perfect 4th',
    short: 'P4',
    quality: 'Perfect Consonance',
    inversion: 'Perfect 5th (P5)',
    justRatio: '4:3',
    explanation: 'Five semitones. Open, resonant interval commonly used in guitar tuning and quartal harmony.',
  },
  {
    name: 'Tritone (Aug 4th / Dim 5th)',
    short: 'TT',
    quality: 'Dissonant Symmetry',
    inversion: 'Tritone (TT)',
    justRatio: '45:32',
    explanation: 'Six semitones—divides the 12-tone octave exactly in half. Drives dominant 7th chord resolution.',
  },
  {
    name: 'Perfect 5th',
    short: 'P5',
    quality: 'Perfect Consonance',
    inversion: 'Perfect 4th (P4)',
    justRatio: '3:2',
    explanation: 'Seven semitones. One of the strongest acoustic consonances, forming power chords and the Circle of Fifths.',
  },
  {
    name: 'Minor 6th',
    short: 'm6',
    quality: 'Imperfect Consonance',
    inversion: 'Major 3rd (M3)',
    justRatio: '8:5',
    explanation: 'Eight semitones. Expressive, yearning interval often heard in cinematic melodies and minor voicings.',
  },
  {
    name: 'Major 6th',
    short: 'M6',
    quality: 'Imperfect Consonance',
    inversion: 'Minor 3rd (m3)',
    justRatio: '5:3',
    explanation: 'Nine semitones. Sweet, open consonance frequently used in pastoral melodies and jazz sixth chords.',
  },
  {
    name: 'Minor 7th',
    short: 'm7',
    quality: 'Mild Dissonance',
    inversion: 'Major 2nd (M2)',
    justRatio: '16:9',
    explanation: 'Ten semitones. Essential color tone of dominant 7th and minor 7th chords in blues, funk, and jazz.',
  },
  {
    name: 'Major 7th',
    short: 'M7',
    quality: 'Sharp Dissonance',
    inversion: 'Minor 2nd (m2)',
    justRatio: '15:8',
    explanation: 'Eleven semitones. Lush, shimmering leading-tone interval that sits one semitone below the octave.',
  },
];

const COMPOUND_NAMES: Record<number, { name: string; short: string }> = {
  12: { name: 'Perfect Octave', short: 'P8' },
  13: { name: 'Minor 9th', short: 'm9' },
  14: { name: 'Major 9th', short: 'M9' },
  15: { name: 'Minor 10th', short: 'm10' },
  16: { name: 'Major 10th', short: 'M10' },
  17: { name: 'Perfect 11th', short: 'P11' },
  18: { name: 'Augmented 11th / Dim 12th', short: 'A11' },
  19: { name: 'Perfect 12th', short: 'P12' },
  20: { name: 'Minor 13th', short: 'm13' },
  21: { name: 'Major 13th', short: 'M13' },
  22: { name: 'Minor 14th', short: 'm14' },
  23: { name: 'Major 14th', short: 'M14' },
  24: { name: 'Double Octave (Perfect 15th)', short: 'P15' },
};

export function calculateMusicalInterval(midiA: number, midiB: number): IntervalResult {
  const diff = midiB - midiA;
  const absSemitones = Math.abs(diff);
  const direction: IntervalResult['direction'] =
    diff > 0 ? 'Ascending' : diff < 0 ? 'Descending' : 'Unison';
  const mod = absSemitones % 12;
  const octaves = Math.floor(absSemitones / 12);
  const simple = SIMPLE_INTERVALS[mod];

  let intervalName = simple.name;
  let shortName = simple.short;

  if (absSemitones > 0 && absSemitones <= 24 && COMPOUND_NAMES[absSemitones]) {
    intervalName = COMPOUND_NAMES[absSemitones].name;
    shortName = COMPOUND_NAMES[absSemitones].short;
  } else if (absSemitones > 24) {
    intervalName =
      mod === 0
        ? `${octaves} Octaves`
        : `${simple.name} + ${octaves} Octave${octaves > 1 ? 's' : ''}`;
    shortName = `${simple.short}+${octaves}oct`;
  }

  const equalTempRatio = Math.pow(2, absSemitones / 12);

  return {
    semitones: absSemitones,
    direction,
    intervalName,
    shortName,
    simpleIntervalName: absSemitones >= 12 && mod === 0 ? 'Perfect Octave (P8)' : simple.name,
    quality: absSemitones >= 12 && mod === 0 ? 'Perfect Consonance' : simple.quality,
    inversionName: absSemitones >= 12 && mod === 0 ? 'Perfect Unison (P1)' : simple.inversion,
    equalTempRatio,
    justRatioApprox: absSemitones === 12 ? '2:1' : simple.justRatio,
    explanation:
      absSemitones === 12
        ? 'Twelve semitones double the fundamental frequency (2:1 ratio), producing the same pitch class one octave higher or lower.'
        : simple.explanation,
  };
}

// Note durations from BPM
export type NoteValueKey = 'whole' | 'half' | 'quarter' | 'eighth' | 'sixteenth' | 'thirty-second';
export type NoteModifier = 'standard' | 'dotted' | 'triplet';

export const NOTE_VALUE_OPTIONS: { key: NoteValueKey; label: string; beatsIn44: number; symbol: string }[] = [
  { key: 'whole', label: 'Whole Note (1/1)', beatsIn44: 4, symbol: '1/1' },
  { key: 'half', label: 'Half Note (1/2)', beatsIn44: 2, symbol: '1/2' },
  { key: 'quarter', label: 'Quarter Note (1/4)', beatsIn44: 1, symbol: '1/4' },
  { key: 'eighth', label: 'Eighth Note (1/8)', beatsIn44: 0.5, symbol: '1/8' },
  { key: 'sixteenth', label: 'Sixteenth Note (1/16)', beatsIn44: 0.25, symbol: '1/16' },
  { key: 'thirty-second', label: 'Thirty-Second Note (1/32)', beatsIn44: 0.125, symbol: '1/32' },
];

export function calculateNoteDurationMs(
  bpm: number,
  noteKey: NoteValueKey,
  modifier: NoteModifier = 'standard'
): number {
  const safeBpm = Math.max(1, bpm);
  const quarterMs = 60000 / safeBpm;
  const note = NOTE_VALUE_OPTIONS.find((n) => n.key === noteKey) ?? NOTE_VALUE_OPTIONS[2];
  let ms = quarterMs * note.beatsIn44;
  if (modifier === 'dotted') ms *= 1.5;
  if (modifier === 'triplet') ms *= 2 / 3;
  return ms;
}

// Audio Sample Rate / Uncompressed PCM Size Calculation
export interface AudioSizeResult {
  totalBytes: number;
  kilobytesDecimal: number;
  megabytesDecimal: number;
  gigabytesDecimal: number;
  mebibytesBinary: number;
  gibibytesBinary: number;
  bitrateBps: number;
  bitrateKbps: number;
  bitrateMbps: number;
  mbPerMinute: number;
}

export function calculateUncompressedAudioSize(
  sampleRateHz: number,
  bitDepth: number,
  channels: number,
  durationSeconds: number
): AudioSizeResult {
  const sr = Math.max(1, sampleRateHz);
  const bd = Math.max(1, bitDepth);
  const ch = Math.max(1, channels);
  const dur = Math.max(0, durationSeconds);

  const bitrateBps = sr * bd * ch;
  const bytesPerSecond = bitrateBps / 8;
  const totalBytes = bytesPerSecond * dur;

  return {
    totalBytes,
    kilobytesDecimal: totalBytes / 1000,
    megabytesDecimal: totalBytes / 1_000_000,
    gigabytesDecimal: totalBytes / 1_000_000_000,
    mebibytesBinary: totalBytes / (1024 * 1024),
    gibibytesBinary: totalBytes / (1024 * 1024 * 1024),
    bitrateBps,
    bitrateKbps: bitrateBps / 1000,
    bitrateMbps: bitrateBps / 1_000_000,
    mbPerMinute: (bytesPerSecond * 60) / 1_000_000,
  };
}

// Subtle Web Audio API tone preview helper for Music Theory tools
export function playTonePreview(frequencies: number[], durationSec = 0.45): void {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.18 / Math.max(1, frequencies.length), now);
  master.connect(ctx.destination);

  frequencies.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + idx * 0.12);

    const start = now + idx * 0.12;
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(1, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + durationSec);

    osc.connect(gain);
    gain.connect(master);
    osc.start(start);
    osc.stop(start + durationSec + 0.05);
  });

  window.setTimeout(() => {
    ctx.close().catch(() => {});
  }, (durationSec + frequencies.length * 0.15 + 0.2) * 1000);
}
