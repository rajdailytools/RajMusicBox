export type CategorySlug =
  | 'music-theory'
  | 'tempo-and-rhythm'
  | 'audio-engineering'
  | 'music-production'
  | 'music-practice'
  | 'guitar-and-piano';

export interface MusicCategory {
  slug: CategorySlug;
  name: string;
  shortDescription: string;
  longDescription: string;
  seoTitle: string;
  seoDescription: string;
  subcategories: string[];
  iconName:
    | 'Music2'
    | 'Timer'
    | 'Sliders'
    | 'Disc3'
    | 'CalendarCheck2'
    | 'Piano';
  accentClass: string;
}

export const CATEGORIES: MusicCategory[] = [
  {
    slug: 'music-theory',
    name: 'Music Theory',
    shortDescription: 'Keys, scales, musical notes, intervals, chords, and tempo foundations.',
    longDescription:
      'Explore essential music theory calculators built for composers, songwriters, students, and instrumentalists. Work through key signatures, scale notes, relative keys, and harmonic intervals with exact musical spelling.',
    seoTitle: 'Music Theory Tools & Calculators — RajMusicBox',
    seoDescription:
      'Free online music theory calculators for music keys, scales, musical intervals, notes, and relative keys on RajMusicBox.',
    subcategories: ['Music keys', 'Musical notes', 'Intervals', 'Scales', 'Chords', 'Tempo'],
    iconName: 'Music2',
    accentClass: 'text-[#7C3AED] dark:text-[#A78BFA]',
  },
  {
    slug: 'tempo-and-rhythm',
    name: 'Tempo and Rhythm',
    shortDescription: 'BPM counters, Web Audio metronome, beat calculations, and song timing.',
    longDescription:
      'Dial in steady grooves, measure live song speeds, and translate BPM into millisecond timing values. Ideal for drummers, DJs, producers, and ensemble rehearsals.',
    seoTitle: 'Tempo and Rhythm Tools — BPM & Metronome | RajMusicBox',
    seoDescription:
      'Accurate online BPM counter, Web Audio metronome, tempo converter, and rhythmic beat timing calculators.',
    subcategories: ['BPM', 'Metronome', 'Beat calculations', 'Song timing', 'Rhythm practice'],
    iconName: 'Timer',
    accentClass: 'text-[#4F46E5] dark:text-[#818CF8]',
  },
  {
    slug: 'audio-engineering',
    name: 'Audio Engineering',
    shortDescription: 'Sample rates, bitrates, pitch frequencies, decibels, and file size math.',
    longDescription:
      'Precision utilities for recording engineers, acoustic technicians, and mastering workflows. Convert acoustic frequencies to exact musical pitches and estimate uncompressed PCM audio storage.',
    seoTitle: 'Audio Engineering Calculators — Sample Rate & Frequency | RajMusicBox',
    seoDescription:
      'Calculate uncompressed audio file sizes, bitrates, sample rates, and frequency-to-note conversions online.',
    subcategories: [
      'Sample rates',
      'Bitrates',
      'Frequency',
      'Decibels',
      'Audio duration',
      'File size calculations',
    ],
    iconName: 'Sliders',
    accentClass: 'text-[#7C3AED] dark:text-[#A78BFA]',
  },
  {
    slug: 'music-production',
    name: 'Music Production',
    shortDescription: 'Track duration, delay sync times, audio formats, and studio planning.',
    longDescription:
      'Speed up DAW sessions with instant bar-to-time arrangement math, tempo-synced delay and pre-delay note durations, and studio hard drive storage estimates.',
    seoTitle: 'Music Production Utilities & Studio Calculators — RajMusicBox',
    seoDescription:
      'Calculate song length from bars and BPM, tempo-synced note durations in milliseconds, and studio recording storage.',
    subcategories: [
      'Recording calculations',
      'Track duration',
      'Audio formats',
      'Studio planning',
      'Mixing utilities',
    ],
    iconName: 'Disc3',
    accentClass: 'text-[#4F46E5] dark:text-[#818CF8]',
  },
  {
    slug: 'music-practice',
    name: 'Music Practice',
    shortDescription: 'Practice timer, goal tracking, local session logs, and rehearsal tools.',
    longDescription:
      'Stay consistent with dedicated rehearsal utilities. Track focused instrument practice sessions locally in your browser and pair your routine with a drift-free Web Audio metronome.',
    seoTitle: 'Music Practice Tools — Practice Timer & Metronome | RajMusicBox',
    seoDescription:
      'Track daily and weekly music practice goals, log rehearsal history locally, and practice in time with our online metronome.',
    subcategories: ['Practice timer', 'Practice planner', 'Session tracker', 'Rehearsal planning'],
    iconName: 'CalendarCheck2',
    accentClass: 'text-[#7C3AED] dark:text-[#A78BFA]',
  },
  {
    slug: 'guitar-and-piano',
    name: 'Guitar and Piano',
    shortDescription: 'Tuning frequency reference, pitch intervals, chord scales, and note lookup.',
    longDescription:
      'Reference exact string and keyboard pitches in Hertz, measure fret or key intervals, and explore major and minor scales for guitarists, pianists, and vocal accompanists.',
    seoTitle: 'Guitar and Piano Reference Tools — Tuning & Intervals | RajMusicBox',
    seoDescription:
      'Convert tuning frequencies to guitar and piano notes, inspect scale notes, and calculate chord intervals.',
    subcategories: [
      'Guitar tuning reference',
      'Chord interval calculations',
      'Piano note reference',
      'Frequency-to-note conversion',
    ],
    iconName: 'Piano',
    accentClass: 'text-[#4F46E5] dark:text-[#818CF8]',
  },
];

export function getCategoryBySlug(slug: string): MusicCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
