export type CategorySlug =
  | 'audio-editing'
  | 'music-analysis'
  | 'music-theory'
  | 'recording-and-sound'
  | 'music-productivity'
  // Preserved legacy category slugs for backwards URL compatibility (zero 404s)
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
    | 'Scissors'
    | 'BarChart3'
    | 'Music2'
    | 'Mic'
    | 'Gauge'
    | 'Timer'
    | 'Sliders'
    | 'Disc3'
    | 'CalendarCheck2'
    | 'Piano';
  accentClass: string;
  primary: boolean;
}

export const CATEGORIES: MusicCategory[] = [
  {
    slug: 'audio-editing',
    name: 'Audio Editing & Conversion',
    shortDescription: 'Convert, cut, trim, merge, speed-shift, amplify, compress, and inspect audio files locally.',
    longDescription:
      'Browser-native audio editing and conversion utilities powered by the Web Audio API. Upload WAV, MP3, OGG, FLAC, AAC, or M4A files (as supported by your browser), preview edits live, and export clean lossless WAV output privately on your device.',
    seoTitle: 'Audio Editing & Conversion Tools — RajMusicBox',
    seoDescription:
      'Free browser-based audio converter, cutter, trimmer, merger, speed changer, volume changer, compressor, and format checker on RajMusicBox.',
    subcategories: ['Audio converter', 'Audio cutter', 'Trimmer & fades', 'Merger', 'Speed & volume', 'Compressor', 'Format checker'],
    iconName: 'Scissors',
    accentClass: 'text-[#7C3AED] dark:text-[#A855F7]',
    primary: true,
  },
  {
    slug: 'music-analysis',
    name: 'Music Analysis',
    shortDescription: 'Estimate BPM, detect musical key, visualize waveforms, inspect spectrums, and spot silence.',
    longDescription:
      'Analyze real uploaded audio files or live microphone input directly inside your browser. Measure tap or onset-based tempo, estimate key signatures with chromagram correlation, draw high-DPI waveforms, inspect FFT frequency spectra, and detect silent passages.',
    seoTitle: 'Music Analysis Tools — BPM, Key, Waveform & Spectrum | RajMusicBox',
    seoDescription:
      'Analyze music in your browser with our BPM finder, tap tempo counter, key finder, frequency analyzer, waveform visualizer, spectrum analyzer, and silence detector.',
    subcategories: ['BPM finder', 'Tap tempo', 'Key finder', 'Frequency analyzer', 'Waveform viewer', 'Spectrum analyzer', 'Silence detector'],
    iconName: 'BarChart3',
    accentClass: 'text-[#06B6D4] dark:text-[#22D3EE]',
    primary: true,
  },
  {
    slug: 'music-theory',
    name: 'Music Creation & Theory',
    shortDescription: 'Chord progressions, scale finder, chord identifier, transposer, guitar tuner, and metronome.',
    longDescription:
      'Write songs, explore harmony, tune instruments, and practice in time with precision music theory utilities. Every calculation uses exact 12-tone equal temperament, proper enharmonic spelling, and real Web Audio playback.',
    seoTitle: 'Music Creation & Theory Tools — Chords, Scales & Metronome | RajMusicBox',
    seoDescription:
      'Free online chord progression generator, scale finder, chord finder, transposer, guitar tuning reference, metronome, note frequency, and interval calculators.',
    subcategories: ['Chord progressions', 'Scale finder', 'Chord finder', 'Transposer', 'Guitar tuning', 'Metronome', 'Note frequencies', 'Intervals'],
    iconName: 'Music2',
    accentClass: 'text-[#EC4899] dark:text-[#F472B6]',
    primary: true,
  },
  {
    slug: 'recording-and-sound',
    name: 'Recording & Sound',
    shortDescription: 'Voice recorder, microphone test, noise analyzer, wave, tone, and white noise generators.',
    longDescription:
      'Capture clean browser recordings, test microphones safely with explicit user permission, measure digital RMS and noise floors, and synthesize pure sine, square, triangle, sawtooth, and ambient noise signals locally.',
    seoTitle: 'Recording & Sound Tools — Recorder, Mic Test & Generators | RajMusicBox',
    seoDescription:
      'Online voice recorder, microphone test, audio noise level analyzer, sound wave generator, tone generator, and white/pink/brown noise generator.',
    subcategories: ['Voice recorder', 'Microphone test', 'Noise analyzer', 'Sound waves', 'Tone generator', 'White/pink/brown noise'],
    iconName: 'Mic',
    accentClass: 'text-[#7C3AED] dark:text-[#A855F7]',
    primary: true,
  },
  {
    slug: 'music-productivity',
    name: 'Music Productivity',
    shortDescription: 'Playlist duration math, practice timer, audio file size, bitrate, sample rate, and channels.',
    longDescription:
      'Stay organized across rehearsals, podcasts, albums, and studio exports. Time focused practice sessions locally, sum track durations, estimate compressed and uncompressed storage, resample audio buffers, and convert between Mono and Stereo.',
    seoTitle: 'Music Productivity & Audio Engineering Tools — RajMusicBox',
    seoDescription:
      'Free playlist duration calculator, practice session timer, music file size calculator, audio bitrate calculator, sample rate converter, and channel converter.',
    subcategories: ['Playlist duration', 'Practice timer', 'File size math', 'Bitrate calculator', 'Sample rate converter', 'Mono / Stereo'],
    iconName: 'Gauge',
    accentClass: 'text-[#4C1D95] dark:text-[#A855F7]',
    primary: true,
  },
];

export const LEGACY_CATEGORIES: MusicCategory[] = [
  {
    slug: 'tempo-and-rhythm',
    name: 'Tempo and Rhythm',
    shortDescription: 'BPM counters, Web Audio metronome, beat calculations, and song timing.',
    longDescription: 'Measure live song speeds, practice with a drift-free metronome, and translate BPM into millisecond timing values.',
    seoTitle: 'Tempo and Rhythm Tools — BPM & Metronome | RajMusicBox',
    seoDescription: 'Accurate online BPM finder, tap tempo counter, Web Audio metronome, tempo converter, and timing calculators.',
    subcategories: ['BPM', 'Metronome', 'Beat calculations', 'Song timing'],
    iconName: 'Timer',
    accentClass: 'text-[#7C3AED] dark:text-[#A855F7]',
    primary: false,
  },
  {
    slug: 'audio-engineering',
    name: 'Audio Engineering',
    shortDescription: 'Sample rates, bitrates, pitch frequencies, noise levels, and file size math.',
    longDescription: 'Precision utilities for recording engineers, acoustic technicians, and mastering workflows.',
    seoTitle: 'Audio Engineering Calculators — Sample Rate & Frequency | RajMusicBox',
    seoDescription: 'Calculate uncompressed audio file sizes, bitrates, sample rates, noise levels, and frequency conversions online.',
    subcategories: ['Sample rates', 'Bitrates', 'Frequency', 'Noise levels', 'File size'],
    iconName: 'Sliders',
    accentClass: 'text-[#06B6D4] dark:text-[#22D3EE]',
    primary: false,
  },
  {
    slug: 'music-production',
    name: 'Music Production',
    shortDescription: 'Track duration, delay sync times, compression, audio formats, and studio planning.',
    longDescription: 'Speed up studio sessions with arrangement math, audio editing tools, dynamic compression, and format checks.',
    seoTitle: 'Music Production Utilities & Studio Calculators — RajMusicBox',
    seoDescription: 'Calculate song length from bars and BPM, compress and edit audio, and plan studio storage.',
    subcategories: ['Audio editing', 'Track duration', 'Audio formats', 'Mixing utilities'],
    iconName: 'Disc3',
    accentClass: 'text-[#EC4899] dark:text-[#F472B6]',
    primary: false,
  },
  {
    slug: 'music-practice',
    name: 'Music Practice',
    shortDescription: 'Practice timer, goal tracking, local session logs, and rehearsal tools.',
    longDescription: 'Track focused instrument practice sessions locally in your browser and pair your routine with a Web Audio metronome.',
    seoTitle: 'Music Practice Tools — Practice Timer & Metronome | RajMusicBox',
    seoDescription: 'Track daily and weekly music practice goals, log rehearsal history locally, and practice in time.',
    subcategories: ['Practice timer', 'Session tracker', 'Metronome', 'Tuning'],
    iconName: 'CalendarCheck2',
    accentClass: 'text-[#7C3AED] dark:text-[#A855F7]',
    primary: false,
  },
  {
    slug: 'guitar-and-piano',
    name: 'Guitar and Piano',
    shortDescription: 'Tuning reference, chord finder, intervals, scales, and note frequencies.',
    longDescription: 'Reference string and keyboard pitches in Hertz, identify chords, transpose charts, and explore scales.',
    seoTitle: 'Guitar and Piano Reference Tools — Tuning & Chords | RajMusicBox',
    seoDescription: 'Tune guitars, identify chords, transpose progressions, and convert frequencies to musical notes.',
    subcategories: ['Guitar tuning', 'Chord finder', 'Scales', 'Intervals'],
    iconName: 'Piano',
    accentClass: 'text-[#06B6D4] dark:text-[#22D3EE]',
    primary: false,
  },
];

export const ALL_CATEGORIES: MusicCategory[] = [...CATEGORIES, ...LEGACY_CATEGORIES];

export function getCategoryBySlug(slug: string): MusicCategory | undefined {
  return ALL_CATEGORIES.find((c) => c.slug === slug);
}
