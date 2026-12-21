export type CategorySlug =
  // 15 Final Approved Music & Audio Categories
  | 'audio-editing-tools'
  | 'audio-converter-tools'
  | 'mp3-audio-cutter-tools'
  | 'audio-merger-joiner-tools'
  | 'audio-compressor-tools'
  | 'volume-sound-enhancement-tools'
  | 'audio-recording-tools'
  | 'music-player-playlist-tools'
  | 'music-creation-composition-tools'
  | 'music-tempo-bpm-tools'
  | 'audio-frequency-spectrum-tools'
  | 'audio-trimmer-extractor-tools'
  | 'audio-format-metadata-tools'
  | 'music-practice-learning-tools'
  | 'audio-analysis-utility-tools'
  // Preserved legacy category slugs for backwards URL compatibility (zero 404s)
  | 'audio-editing'
  | 'music-analysis'
  | 'music-theory'
  | 'recording-and-sound'
  | 'music-productivity'
  | 'tempo-and-rhythm'
  | 'audio-engineering'
  | 'music-production'
  | 'music-practice'
  | 'guitar-and-piano';

export type NeonAccent = 'emerald' | 'orange' | 'pink' | 'cyan' | 'purple';

export interface MusicCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  shortDescription: string;
  longDescription: string;
  seoTitle: string;
  seoDescription: string;
  subcategories: string[];
  accent: NeonAccent;
  iconName:
    | 'Scissors'
    | 'RefreshCw'
    | 'Combine'
    | 'Minimize2'
    | 'Volume2'
    | 'Mic'
    | 'ListMusic'
    | 'Music2'
    | 'Gauge'
    | 'BarChart3'
    | 'AudioWaveform'
    | 'FileCheck'
    | 'CalendarCheck2'
    | 'Sliders'
    | 'Timer'
    | 'Disc3'
    | 'Piano';
  accentClass: string;
  primary: boolean;
}

export const CATEGORIES: MusicCategory[] = [
  {
    slug: 'audio-editing-tools',
    name: 'Audio Editing Tools',
    shortName: 'Audio Editing',
    shortDescription: 'Trim, cut, fade, reverse, pitch-shift, normalize, and remove silence locally.',
    longDescription:
      'Browser-native audio editing utilities powered by the Web Audio API. Edit tracks cleanly with live waveform preview, real-time playback, and lossless WAV export directly on your device.',
    seoTitle: 'Audio Editing Tools — Trim, Fade, Pitch, Reverse | RajMusicBox',
    seoDescription:
      'Free online audio editing tools: trimmer, MP3 cutter, fade in/out, silence remover, speed changer, pitch changer, reverse tool, and normalizer.',
    subcategories: ['Trimmer', 'Fade In/Out', 'Silence Remover', 'Pitch & Speed', 'Reverse', 'Normalizer'],
    accent: 'emerald',
    iconName: 'Sliders',
    accentClass: 'text-[#00F5A0]',
    primary: true,
  },
  {
    slug: 'audio-converter-tools',
    name: 'Audio Converter Tools',
    shortName: 'Audio Converter',
    shortDescription: 'Convert WAV, MP3, OGG, FLAC, AAC, and M4A audio plus sample rates and channels.',
    longDescription:
      'Convert browser-decoded audio files into clean uncompressed WAV, change sample rates between 22.05–96 kHz, switch Mono and Stereo channels, and check format compatibility privately.',
    seoTitle: 'Audio Converter Tools — WAV, MP3, FLAC, OGG, M4A | RajMusicBox',
    seoDescription:
      'Convert audio files locally in your browser with our Audio Converter, Sample Rate Converter, Channel Converter, and Format Checker.',
    subcategories: ['Audio Converter', 'Sample Rate', 'Mono/Stereo', 'Format Checker'],
    accent: 'cyan',
    iconName: 'RefreshCw',
    accentClass: 'text-[#16E6E0]',
    primary: true,
  },
  {
    slug: 'mp3-audio-cutter-tools',
    name: 'MP3 & Audio Cutter Tools',
    shortName: 'Audio Cutter',
    shortDescription: 'Cut out middle sections, slice rings/clips, and remove unwanted audio parts.',
    longDescription:
      'Precision audio cutting utilities built for ringtones, podcast intros, vocal cleanup, and quick clip creation. Visually pick start and end points and export clean WAV audio instantly.',
    seoTitle: 'MP3 & Audio Cutter Tools — Cut & Slice Audio Online | RajMusicBox',
    seoDescription:
      'Cut MP3 and WAV audio files precisely in your browser with waveform selection, section removal, silence removal, and lossless export.',
    subcategories: ['MP3 Cutter', 'Section Cut', 'Silence Cut', 'Fade Out'],
    accent: 'orange',
    iconName: 'Scissors',
    accentClass: 'text-[#FF941F]',
    primary: true,
  },
  {
    slug: 'audio-merger-joiner-tools',
    name: 'Audio Merger & Joiner Tools',
    shortName: 'Audio Merger',
    shortDescription: 'Combine multiple audio tracks, voice clips, or loops into one seamless file.',
    longDescription:
      'Join multiple WAV, MP3, OGG, FLAC, AAC, or M4A clips in any order with automatic sample-rate matching, gap/crossfade planning, and instant lossless WAV download.',
    seoTitle: 'Audio Merger & Joiner Tools — Combine Tracks Online | RajMusicBox',
    seoDescription:
      'Merge multiple audio files into one track directly in your browser. Supports playlist timing, channel matching, and lossless WAV export.',
    subcategories: ['Track Joiner', 'Channel Match', 'Duration Sum', 'Export WAV'],
    accent: 'pink',
    iconName: 'Combine',
    accentClass: 'text-[#F000B8]',
    primary: true,
  },
  {
    slug: 'audio-compressor-tools',
    name: 'Audio Compressor Tools',
    shortName: 'Compressor',
    shortDescription: 'Control dynamic range, optimize loudness, and plan compressed audio file sizes.',
    longDescription:
      'Shape punch and balance with a real Web Audio dynamic range compressor (threshold, ratio, attack, release, makeup gain), plus bitrate and file-size calculators for MP3, AAC, FLAC, and WAV.',
    seoTitle: 'Audio Compressor Tools — Dynamics & Bitrate Planning | RajMusicBox',
    seoDescription:
      'Compress audio dynamics online with threshold, ratio, attack/release controls, normalize levels, and calculate audio file sizes.',
    subcategories: ['Dynamics Compressor', 'Peak Normalizer', 'Bitrate Math', 'Sample Rate Size'],
    accent: 'purple',
    iconName: 'Minimize2',
    accentClass: 'text-[#A12BFF]',
    primary: true,
  },
  {
    slug: 'volume-sound-enhancement-tools',
    name: 'Volume & Sound Enhancement Tools',
    shortName: 'Volume & Boost',
    shortDescription: 'Boost quiet audio safely, normalize Peak/RMS levels, compress, and add smooth fades.',
    longDescription:
      'Improve clarity and loudness of recordings, lectures, podcasts, and music stems using gain boost with clipping warnings, Peak/RMS normalization, compression, and fade shaping.',
    seoTitle: 'Volume & Sound Enhancement Tools — Booster & Normalizer | RajMusicBox',
    seoDescription:
      'Increase audio volume, normalize Peak/RMS levels, reduce dynamic spikes, add smooth fades, and analyze noise floors locally.',
    subcategories: ['Volume Booster', 'Normalizer', 'Fade Shaping', 'Compressor', 'Noise Analyzer'],
    accent: 'emerald',
    iconName: 'Volume2',
    accentClass: 'text-[#00F5A0]',
    primary: true,
  },
  {
    slug: 'audio-recording-tools',
    name: 'Audio Recording Tools',
    shortName: 'Recording',
    shortDescription: 'Record voice notes, test microphones safely, and measure ambient noise levels.',
    longDescription:
      'Browser-local recording and microphone verification tools with strictly opt-in permissions. Record audio clips, inspect live input meters, analyze noise floors, and generate test signals.',
    seoTitle: 'Audio Recording Tools — Voice Recorder & Mic Test | RajMusicBox',
    seoDescription:
      'Record audio online, test microphones safely, analyze room noise levels, and generate calibration tones privately in your browser.',
    subcategories: ['Voice Recorder', 'Mic Test', 'Noise Level', 'Test Tones'],
    accent: 'pink',
    iconName: 'Mic',
    accentClass: 'text-[#F000B8]',
    primary: true,
  },
  {
    slug: 'music-player-playlist-tools',
    name: 'Music Player & Playlist Tools',
    shortName: 'Playlists',
    shortDescription: 'Calculate total playlist lengths, song durations, setlists, and formatted lyrics.',
    longDescription:
      'Plan DJ sets, concerts, podcasts, and rehearsals with exact track-sum duration calculators, bar-to-time converters, speed duration math, and a full Lyrics Formatter with LRC export.',
    seoTitle: 'Music Player & Playlist Tools — Setlists & Lyrics | RajMusicBox',
    seoDescription:
      'Sum playlist and setlist durations, calculate song lengths from bars and BPM, adjust playback speed timing, and format song lyrics.',
    subcategories: ['Playlist Duration', 'Song Duration', 'Speed Timing', 'Lyrics Formatter'],
    accent: 'cyan',
    iconName: 'ListMusic',
    accentClass: 'text-[#16E6E0]',
    primary: true,
  },
  {
    slug: 'music-creation-composition-tools',
    name: 'Music Creation & Composition Tools',
    shortName: 'Composition',
    shortDescription: 'Generate chord progressions, find chords, transpose charts, format lyrics, and synthesize waves.',
    longDescription:
      'Write songs faster with interactive chord progression builders, chord identifiers, instant key transposing, scale explorers, lyrics formatting, and pure waveform/tone generators.',
    seoTitle: 'Music Creation & Composition Tools — Chords & Lyrics | RajMusicBox',
    seoDescription:
      'Create music online with chord progression generator, chord finder, transposer, music key calculator, lyrics formatter, and sound wave generator.',
    subcategories: ['Chord Progressions', 'Chord Finder', 'Transposer', 'Lyrics Formatter', 'Synths'],
    accent: 'orange',
    iconName: 'Music2',
    accentClass: 'text-[#FF941F]',
    primary: true,
  },
  {
    slug: 'music-tempo-bpm-tools',
    name: 'Music Tempo & BPM Tools',
    shortName: 'Tempo & BPM',
    shortDescription: 'Detect BPM from audio, tap live tempo, run a metronome, and calculate speed shifts.',
    longDescription:
      'Every timing tool for DJs, producers, and musicians: onset-based BPM finder, keyboard/touch tap tempo counter, drift-free Web Audio metronome, tempo/delay converter, note durations, and speed math.',
    seoTitle: 'Music Tempo & BPM Tools — Finder, Tap Tempo & Metronome | RajMusicBox',
    seoDescription:
      'Calculate BPM from audio files, tap live tempo, practice with a Web Audio metronome, convert delay ms, and compute speed/BPM shifts.',
    subcategories: ['BPM Calculator', 'Tap Tempo', 'Metronome', 'Speed Calculator', 'Song Duration'],
    accent: 'orange',
    iconName: 'Gauge',
    accentClass: 'text-[#FF941F]',
    primary: true,
  },
  {
    slug: 'audio-frequency-spectrum-tools',
    name: 'Audio Frequency & Spectrum Tools',
    shortName: 'Frequency',
    shortDescription: 'Inspect FFT spectra, dominant frequencies, waveforms, Hz-to-note, and pure tones.',
    longDescription:
      'Visualize acoustic energy across the 20 Hz – 20 kHz range with real FFT spectrum analyzers, pitch-to-note converters, sound wave generators, tone generators, and white/pink/brown noise.',
    seoTitle: 'Audio Frequency & Spectrum Tools — FFT & Pitch Analysis | RajMusicBox',
    seoDescription:
      'Analyze audio frequencies and FFT spectra online, convert Hz to musical notes, visualize waveforms, and synthesize sine/square/noise signals.',
    subcategories: ['Spectrum Analyzer', 'Frequency Analyzer', 'Hz to Note', 'Tone & Wave Synth'],
    accent: 'cyan',
    iconName: 'BarChart3',
    accentClass: 'text-[#16E6E0]',
    primary: true,
  },
  {
    slug: 'audio-trimmer-extractor-tools',
    name: 'Audio Trimmer & Extractor Tools',
    shortName: 'Trimmer',
    shortDescription: 'Trim start/end tails, strip silence, cut clips, and apply smooth edge fades.',
    longDescription:
      'Clean up intros, outros, dead air, and voice recordings with precision trim bounds, automatic silence stripping, section cutting, fade-in/out shaping, and instant WAV export.',
    seoTitle: 'Audio Trimmer & Extractor Tools — Trim & Remove Silence | RajMusicBox',
    seoDescription:
      'Trim audio start and end times, extract clean clips, remove silent gaps automatically, and apply smooth fade curves online.',
    subcategories: ['Audio Trimmer', 'Silence Remover', 'Audio Cutter', 'Fade In/Out'],
    accent: 'emerald',
    iconName: 'AudioWaveform',
    accentClass: 'text-[#00F5A0]',
    primary: true,
  },
  {
    slug: 'audio-format-metadata-tools',
    name: 'Audio Format & Metadata Tools',
    shortName: 'Format & Tags',
    shortDescription: 'Inspect real ID3/RIFF metadata tags, verify file headers, bitrates, and PCM sizes.',
    longDescription:
      'Read actual embedded metadata (ID3v2/ID3v1/RIFF INFO) and container signatures locally without uploading files. Verify codec compatibility, estimate bitrate, and calculate uncompressed WAV storage.',
    seoTitle: 'Audio Format & Metadata Tools — ID3 Viewer & Checker | RajMusicBox',
    seoDescription:
      'Inspect audio metadata tags, check file headers and codec support, calculate bitrates, and plan WAV/FLAC/MP3 storage online.',
    subcategories: ['Metadata Viewer', 'Format Checker', 'Bitrate Calculator', 'Sample Rate Math'],
    accent: 'purple',
    iconName: 'FileCheck',
    accentClass: 'text-[#A12BFF]',
    primary: true,
  },
  {
    slug: 'music-practice-learning-tools',
    name: 'Music Practice & Learning Tools',
    shortName: 'Practice',
    shortDescription: 'Track daily practice sessions, tune guitars, master keys, scales, intervals, and tempo.',
    longDescription:
      'Dedicated tools for students, singers, guitarists, and pianists: local practice time tracker with countdown timer, Web Audio metronome, guitar tuning reference, scales, chords, and ear-training intervals.',
    seoTitle: 'Music Practice & Learning Tools — Timer, Tuner & Theory | RajMusicBox',
    seoDescription:
      'Track music practice locally, tune guitars, practice with a metronome, learn musical keys, intervals, and chords online.',
    subcategories: ['Practice Tracker', 'Guitar Tuner', 'Metronome', 'Keys & Intervals'],
    accent: 'emerald',
    iconName: 'CalendarCheck2',
    accentClass: 'text-[#00F5A0]',
    primary: true,
  },
  {
    slug: 'audio-analysis-utility-tools',
    name: 'Audio Analysis & Utility Tools',
    shortName: 'Analysis',
    shortDescription: 'Analyze BPM, key, noise floor, silence segments, waveforms, and acoustic metadata.',
    longDescription:
      'Run genuine client-side audio diagnostics on your files: onset BPM estimation, chromagram key detection, silence segment scanning, noise floor reporting, waveform rendering, and metadata inspection.',
    seoTitle: 'Audio Analysis & Utility Tools — BPM, Key & Noise Floor | RajMusicBox',
    seoDescription:
      'Analyze audio files locally with BPM Finder, Key Finder, Silence Detector, Noise Level Analyzer, Waveform Visualizer, and Metadata Viewer.',
    subcategories: ['BPM Finder', 'Key Finder', 'Silence Detector', 'Noise Floor', 'Waveforms'],
    accent: 'cyan',
    iconName: 'BarChart3',
    accentClass: 'text-[#16E6E0]',
    primary: true,
  },
];

export const LEGACY_CATEGORIES: MusicCategory[] = [
  {
    slug: 'audio-editing',
    name: 'Audio Editing & Conversion',
    shortName: 'Audio Editing',
    shortDescription: 'Convert, cut, trim, merge, speed-shift, amplify, compress, and inspect audio files.',
    longDescription: 'Browser-native audio editing and conversion utilities powered by the Web Audio API.',
    seoTitle: 'Audio Editing & Conversion Tools — RajMusicBox',
    seoDescription: 'Free browser-based audio converter, cutter, trimmer, merger, speed changer, volume changer, and compressor.',
    subcategories: ['Converter', 'Cutter', 'Trimmer', 'Merger'],
    accent: 'emerald',
    iconName: 'Scissors',
    accentClass: 'text-[#00F5A0]',
    primary: false,
  },
  {
    slug: 'music-analysis',
    name: 'Music Analysis',
    shortName: 'Analysis',
    shortDescription: 'Estimate BPM, detect musical key, visualize waveforms, and inspect spectra.',
    longDescription: 'Analyze real uploaded audio files or live microphone input directly inside your browser.',
    seoTitle: 'Music Analysis Tools — BPM, Key & Spectrum | RajMusicBox',
    seoDescription: 'Analyze music in your browser with BPM finder, key finder, frequency, waveform, and spectrum tools.',
    subcategories: ['BPM Finder', 'Key Finder', 'Spectrum', 'Silence'],
    accent: 'cyan',
    iconName: 'BarChart3',
    accentClass: 'text-[#16E6E0]',
    primary: false,
  },
  {
    slug: 'music-theory',
    name: 'Music Creation & Theory',
    shortName: 'Theory',
    shortDescription: 'Chord progressions, scale finder, chord identifier, transposer, and guitar tuner.',
    longDescription: 'Write songs, explore harmony, tune instruments, and practice in time.',
    seoTitle: 'Music Creation & Theory Tools — RajMusicBox',
    seoDescription: 'Free online chord progression generator, scale finder, chord finder, transposer, and metronome.',
    subcategories: ['Chords', 'Scales', 'Transposer', 'Tuning'],
    accent: 'pink',
    iconName: 'Music2',
    accentClass: 'text-[#F000B8]',
    primary: false,
  },
  {
    slug: 'recording-and-sound',
    name: 'Recording & Sound',
    shortName: 'Recording',
    shortDescription: 'Voice recorder, microphone test, noise analyzer, wave, tone, and noise generators.',
    longDescription: 'Capture clean browser recordings and test microphones safely with opt-in permission.',
    seoTitle: 'Recording & Sound Tools — RajMusicBox',
    seoDescription: 'Online voice recorder, microphone test, noise analyzer, tone generator, and white noise.',
    subcategories: ['Recorder', 'Mic Test', 'Noise', 'Tone'],
    accent: 'orange',
    iconName: 'Mic',
    accentClass: 'text-[#FF941F]',
    primary: false,
  },
  {
    slug: 'music-productivity',
    name: 'Music Productivity',
    shortName: 'Productivity',
    shortDescription: 'Playlist duration math, practice timer, file size, bitrate, and sample rate.',
    longDescription: 'Stay organized across rehearsals, podcasts, albums, and studio exports.',
    seoTitle: 'Music Productivity Tools — RajMusicBox',
    seoDescription: 'Free playlist duration calculator, practice tracker, bitrate calculator, and sample rate tools.',
    subcategories: ['Playlist', 'Practice', 'Bitrate', 'Sample Rate'],
    accent: 'purple',
    iconName: 'Gauge',
    accentClass: 'text-[#A12BFF]',
    primary: false,
  },
  {
    slug: 'tempo-and-rhythm',
    name: 'Tempo and Rhythm',
    shortName: 'Tempo',
    shortDescription: 'BPM counters, Web Audio metronome, beat calculations, and song timing.',
    longDescription: 'Measure live song speeds, practice with a drift-free metronome, and translate BPM.',
    seoTitle: 'Tempo and Rhythm Tools — RajMusicBox',
    seoDescription: 'Accurate online BPM finder, tap tempo counter, metronome, and timing calculators.',
    subcategories: ['BPM', 'Metronome', 'Timing'],
    accent: 'orange',
    iconName: 'Timer',
    accentClass: 'text-[#FF941F]',
    primary: false,
  },
  {
    slug: 'audio-engineering',
    name: 'Audio Engineering',
    shortName: 'Engineering',
    shortDescription: 'Sample rates, bitrates, pitch frequencies, noise levels, and file size math.',
    longDescription: 'Precision utilities for recording engineers, acoustic technicians, and mastering workflows.',
    seoTitle: 'Audio Engineering Calculators — RajMusicBox',
    seoDescription: 'Calculate audio file sizes, bitrates, sample rates, noise levels, and frequencies online.',
    subcategories: ['Sample Rate', 'Bitrate', 'Frequency'],
    accent: 'cyan',
    iconName: 'Sliders',
    accentClass: 'text-[#16E6E0]',
    primary: false,
  },
  {
    slug: 'music-production',
    name: 'Music Production',
    shortName: 'Production',
    shortDescription: 'Track duration, delay sync times, compression, audio formats, and studio planning.',
    longDescription: 'Speed up studio sessions with arrangement math, audio editing tools, and format checks.',
    seoTitle: 'Music Production Utilities — RajMusicBox',
    seoDescription: 'Calculate song length from bars and BPM, compress and edit audio, and plan storage.',
    subcategories: ['Editing', 'Duration', 'Mixing'],
    accent: 'pink',
    iconName: 'Disc3',
    accentClass: 'text-[#F000B8]',
    primary: false,
  },
  {
    slug: 'music-practice',
    name: 'Music Practice',
    shortName: 'Practice',
    shortDescription: 'Practice timer, goal tracking, local session logs, and rehearsal tools.',
    longDescription: 'Track focused instrument practice sessions locally in your browser.',
    seoTitle: 'Music Practice Tools — RajMusicBox',
    seoDescription: 'Track daily and weekly music practice goals and log rehearsal history locally.',
    subcategories: ['Timer', 'Goals', 'Metronome'],
    accent: 'emerald',
    iconName: 'CalendarCheck2',
    accentClass: 'text-[#00F5A0]',
    primary: false,
  },
  {
    slug: 'guitar-and-piano',
    name: 'Guitar and Piano',
    shortName: 'Instruments',
    shortDescription: 'Tuning reference, chord finder, intervals, scales, and note frequencies.',
    longDescription: 'Reference string and keyboard pitches in Hertz, identify chords, and transpose charts.',
    seoTitle: 'Guitar and Piano Reference Tools — RajMusicBox',
    seoDescription: 'Tune guitars, identify chords, transpose progressions, and convert Hz to notes.',
    subcategories: ['Guitar', 'Chords', 'Scales'],
    accent: 'purple',
    iconName: 'Piano',
    accentClass: 'text-[#A12BFF]',
    primary: false,
  },
];

export const ALL_CATEGORIES: MusicCategory[] = [...CATEGORIES, ...LEGACY_CATEGORIES];

export function getCategoryBySlug(slug: string): MusicCategory | undefined {
  return ALL_CATEGORIES.find((c) => c.slug === slug);
}
