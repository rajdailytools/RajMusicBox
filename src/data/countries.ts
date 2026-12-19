export type CountryCode =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface CountryDefinition {
  code: CountryCode;
  name: string;
  flag: string;
  path: string;
  nativeLabel: string;
  languageOptions: { code: string; label: string; greeting: string; searchHint: string; toolsHeading: string }[];
  regionalTerms: string[];
  summary: string;
  seoTitle: string;
  seoDescription: string;
  featuredToolSlugs: string[];
  searchKeywords: string[];
  concertPitchNote: string;
}

export const COUNTRIES: CountryDefinition[] = [
  {
    code: 'india',
    name: 'India',
    flag: '🇮🇳',
    path: '/country/india/',
    nativeLabel: 'India · भारत',
    languageOptions: [
      {
        code: 'en-IN',
        label: 'English (India)',
        greeting: 'Free browser-based music & audio tools for creators across India.',
        searchHint: 'Search BPM, tuner, key finder, audio cutter...',
        toolsHeading: 'Recommended Tools for India',
      },
      {
        code: 'hi-IN',
        label: 'हिन्दी (Terminology)',
        greeting: 'भारत के संगीतकारों, गायकों और ऑडियो क्रिएटर्स के लिए मुफ्त ऑनलाइन म्यूज़िक और ऑडियो टूल्स।',
        searchHint: 'BPM, मेट्रोनोम, की फाइंडर, ऑडियो कटर खोजें...',
        toolsHeading: 'भारत के लिए लोकप्रिय ऑडियो टूल्स',
      },
    ],
    regionalTerms: ['Swara / Pitch Reference (Hz)', 'Taal / Tempo (BPM)', 'Tanpura-style Drone (Tone Generator)', 'Voiceover Cleanup'],
    summary:
      'Support for singers, independent producers, classical learners, podcasters, and video creators using browser-based audio editing, tempo, pitch, and recording tools without software installation.',
    seoTitle: 'Free Online Music & Audio Tools for India — RajMusicBox',
    seoDescription:
      'Explore browser-based music calculators, audio cutter, voice recorder, BPM finder, key finder, and metronome tailored for musicians and creators in India.',
    featuredToolSlugs: [
      'tone-generator',
      'bpm-finder',
      'key-finder',
      'audio-cutter',
      'online-voice-recorder',
      'music-key-calculator',
      'metronome',
      'guitar-tuning-reference',
    ],
    searchKeywords: ['india', 'indian', 'hindi', 'mumbai', 'delhi', 'bengaluru', 'chennai', 'swara', 'taal', 'bollywood tempo'],
    concertPitchNote: 'Standard international A4 = 440 Hz (customizable in the Musical Note Frequency Calculator and Tone Generator for vocal or ensemble tuning).',
  },
  {
    code: 'usa',
    name: 'USA',
    flag: '🇺🇸',
    path: '/country/usa/',
    nativeLabel: 'United States',
    languageOptions: [
      {
        code: 'en-US',
        label: 'English (US)',
        greeting: 'Free browser-based music production, audio editing, and theory tools for creators across the United States.',
        searchHint: 'Search audio converter, BPM, chord finder, mic test...',
        toolsHeading: 'Popular Tools in the United States',
      },
      {
        code: 'es-US',
        label: 'Español (Terminology)',
        greeting: 'Herramientas gratuitas de música y audio directamente en tu navegador.',
        searchHint: 'Buscar BPM, metrónomo, acordes, editor de audio...',
        toolsHeading: 'Herramientas destacadas',
      },
    ],
    regionalTerms: ['Whole / Half / Quarter Notes', '48 kHz Broadcast Audio', 'Podcast & Voiceover Prep', 'Beatmaking Tempo Tools'],
    summary:
      'Fast browser utilities built for songwriters, bedroom producers, podcasters, students, and audio engineers working with US musical terminology (quarter/eighth/sixteenth notes and 48 kHz video audio).',
    seoTitle: 'Free Online Music & Audio Tools for USA — RajMusicBox',
    seoDescription:
      'Use 36 free browser-based music and audio tools in the USA: audio converter, cutter, BPM finder, chord progression generator, mic test, and file size calculators.',
    featuredToolSlugs: [
      'audio-converter',
      'audio-compressor',
      'bpm-finder',
      'chord-progression-generator',
      'microphone-test',
      'playlist-duration-calculator',
      'audio-bitrate-calculator',
      'sample-rate-converter',
    ],
    searchKeywords: ['usa', 'us', 'united states', 'america', 'nashville', 'la', 'nyc', 'quarter note', 'podcast'],
    concertPitchNote: 'Uses ISO 16 / ANSI standard A4 = 440 Hz by default with US rhythmic terminology (whole, half, quarter, eighth, sixteenth notes).',
  },
  {
    code: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    path: '/country/uk/',
    nativeLabel: 'United Kingdom',
    languageOptions: [
      {
        code: 'en-GB',
        label: 'English (UK)',
        greeting: 'Free browser-based music, audio editing, and music theory tools for creators across the United Kingdom.',
        searchHint: 'Search BPM, metronome, intervals, WAV converter...',
        toolsHeading: 'Popular Tools in the United Kingdom',
      },
    ],
    regionalTerms: ['Semibreve / Minim / Crotchet / Quaver', 'Grade Exam Theory Prep', 'Studio Mix & Mastering Math', 'Mono/Stereo Checks'],
    summary:
      'Reliable online tools for UK songwriters, music students preparing for theory exams, vocal coaches, DJs, and studio engineers—covering pitch intervals, scales, waveform inspection, and lossless WAV editing.',
    seoTitle: 'Free Online Music & Audio Tools for United Kingdom — RajMusicBox',
    seoDescription:
      'Free online audio utilities, BPM finder, chord transposer, music scale finder, and waveform visualizers for musicians and producers in the UK.',
    featuredToolSlugs: [
      'music-key-calculator',
      'musical-interval-calculator',
      'audio-waveform-visualizer',
      'audio-spectrum-analyzer',
      'chord-transposer',
      'metronome',
      'audio-channel-converter',
      'practice-time-tracker',
    ],
    searchKeywords: ['uk', 'united kingdom', 'britain', 'london', 'manchester', 'crotchet', 'quaver', 'semibreve'],
    concertPitchNote: 'Default A4 = 440 Hz (easily adjustable to 415 Hz Baroque pitch or orchestral 442 Hz inside pitch and frequency tools).',
  },
  {
    code: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    path: '/country/canada/',
    nativeLabel: 'Canada',
    languageOptions: [
      {
        code: 'en-CA',
        label: 'English (Canada)',
        greeting: 'Free online music and audio processing utilities for Canadian musicians, students, and creators.',
        searchHint: 'Search audio trimmer, recorder, scale finder...',
        toolsHeading: 'Recommended Tools for Canada',
      },
      {
        code: 'fr-CA',
        label: 'Français (Terminology)',
        greeting: 'Outils audio et musicaux gratuits dans votre navigateur, sans téléchargement.',
        searchHint: 'Rechercher BPM, métronome, accords, convertisseur audio...',
        toolsHeading: 'Outils populaires au Canada',
      },
    ],
    regionalTerms: ['Bilingual Music Workflows', 'Voice Recorder & Mic Check', 'Home Studio Preparation', 'Playlist Timing'],
    summary:
      'Accessible music theory, tempo, recording, and audio conversion tools designed for English- and French-speaking musicians, educators, podcasters, and content creators across Canada.',
    seoTitle: 'Free Online Music & Audio Tools for Canada — RajMusicBox',
    seoDescription:
      'Browser-based audio editing, BPM detection, online voice recorder, chord finder, and practice timers for musicians and creators in Canada.',
    featuredToolSlugs: [
      'online-voice-recorder',
      'audio-trimmer',
      'audio-merger',
      'chord-finder',
      'bpm-counter',
      'silence-detector',
      'song-duration-calculator',
      'white-noise-generator',
    ],
    searchKeywords: ['canada', 'canadian', 'toronto', 'montreal', 'vancouver', 'french', 'bilingual'],
    concertPitchNote: 'Supports A4 = 440 Hz concert pitch and manual sharp/flat enharmonic note spelling across all theory calculators.',
  },
  {
    code: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    path: '/country/australia/',
    nativeLabel: 'Australia',
    languageOptions: [
      {
        code: 'en-AU',
        label: 'English (Australia)',
        greeting: 'Fast, free browser-based music & audio tools for musicians, podcasters, and studios across Australia.',
        searchHint: 'Search guitar tuner, audio cutter, sample rate...',
        toolsHeading: 'Popular Tools in Australia',
      },
    ],
    regionalTerms: ['Acoustic & Live Band Tools', 'Podcast Silence Detection', 'Guitar Tuning Reference', 'Mobile-Friendly Practice'],
    summary:
      'Lightweight, mobile-ready music utilities built for touring bands, guitarists, bedroom producers, and podcasters across Australia—running locally in the browser even on slower connections.',
    seoTitle: 'Free Online Music & Audio Tools for Australia — RajMusicBox',
    seoDescription:
      'Explore free online guitar tuning reference, audio trimmer, BPM counter, metronome, and audio format checker tools for creators in Australia.',
    featuredToolSlugs: [
      'guitar-tuning-reference',
      'audio-format-checker',
      'audio-volume-changer',
      'silence-detector',
      'audio-speed-changer',
      'metronome',
      'music-frequency-analyzer',
      'audio-sample-rate-calculator',
    ],
    searchKeywords: ['australia', 'australian', 'sydney', 'melbourne', 'brisbane', 'perth', 'aussie'],
    concertPitchNote: 'Standard A4 = 440 Hz with alternate guitar tuning presets (Drop D, Half-Step Down, Open G, DADGAD) built in.',
  },
  {
    code: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    path: '/country/germany/',
    nativeLabel: 'Deutschland',
    languageOptions: [
      {
        code: 'en-DE',
        label: 'English (Germany)',
        greeting: 'Precision browser-based audio engineering, music theory, and editing utilities for creators in Germany.',
        searchHint: 'Search spectrum analyzer, sample rate, BPM...',
        toolsHeading: 'Recommended Tools for Germany',
      },
      {
        code: 'de-DE',
        label: 'Deutsch (Terminology)',
        greeting: 'Kostenlose Online-Musik- und Audio-Tools direkt im Browser — lokale Verarbeitung ohne Datei-Upload.',
        searchHint: 'BPM, Metronom, Tonart, Audio-Konverter suchen...',
        toolsHeading: 'Beliebte Audio-Tools in Deutschland',
      },
    ],
    regionalTerms: ['Local-First Audio Privacy', '442 Hz / 440 Hz Orchestral Tuning', 'Spectrum & Noise Analysis', 'PCM Bitrate Math'],
    summary:
      'Privacy-focused, browser-local audio engineering and music theory utilities suited for German musicians, electronic producers, and sound engineers—no external audio uploads required.',
    seoTitle: 'Free Online Music & Audio Tools for Germany — RajMusicBox',
    seoDescription:
      'Privacy-first browser audio tools for Germany: spectrum analyzer, sample rate converter, noise analyzer, BPM finder, key finder, and WAV editor.',
    featuredToolSlugs: [
      'audio-spectrum-analyzer',
      'audio-noise-level-analyzer',
      'sample-rate-converter',
      'sound-wave-generator',
      'frequency-to-note',
      'audio-bitrate-calculator',
      'audio-compressor',
      'bpm-finder',
    ],
    searchKeywords: ['germany', 'deutschland', 'german', 'berlin', 'munich', 'hamburg', '442hz', 'stimmung'],
    concertPitchNote: 'Frequency to Note Calculator supports tuning references from 415 Hz up to 466 Hz, including common German orchestral 442 Hz / 443 Hz.',
  },
  {
    code: 'france',
    name: 'France',
    flag: '🇫🇷',
    path: '/country/france/',
    nativeLabel: 'France',
    languageOptions: [
      {
        code: 'en-FR',
        label: 'English (France)',
        greeting: 'Free browser-based music creation, theory, and audio tools for musicians and creators in France.',
        searchHint: 'Search chord finder, transposer, waveform...',
        toolsHeading: 'Recommended Tools for France',
      },
      {
        code: 'fr-FR',
        label: 'Français (Terminology)',
        greeting: 'Outils gratuits de musique et d’audio en ligne — traitement local dans votre navigateur.',
        searchHint: 'Rechercher BPM, tonalité, métronome, découpe audio...',
        toolsHeading: 'Outils populaires en France',
      },
    ],
    regionalTerms: ['Solfège (Do Ré Mi Fa Sol La Si)', 'Harmonic & Melodic Minor', 'Audio Editing in Browser', 'Acoustic Waveform View'],
    summary:
      'Clean music theory, chord progression, waveform inspection, and browser audio editing utilities tailored for French composers, conservatory students, DJs, and producers.',
    seoTitle: 'Free Online Music & Audio Tools for France — RajMusicBox',
    seoDescription:
      'Free online music tools for France: scale finder, chord transposer, audio converter, waveform visualizer, BPM finder, and voice recorder.',
    featuredToolSlugs: [
      'chord-progression-generator',
      'chord-transposer',
      'chord-finder',
      'music-key-calculator',
      'audio-waveform-visualizer',
      'audio-cutter',
      'key-finder',
      'musical-interval-calculator',
    ],
    searchKeywords: ['france', 'french', 'paris', 'lyon', 'solfege', 'do re mi', 'francais'],
    concertPitchNote: 'Supports standard A4 = 440 Hz and European 442 Hz reference tuning inside frequency and tone tools.',
  },
  {
    code: 'uae',
    name: 'UAE',
    flag: '🇦🇪',
    path: '/country/uae/',
    nativeLabel: 'United Arab Emirates · الإمارات',
    languageOptions: [
      {
        code: 'en-AE',
        label: 'English (UAE)',
        greeting: 'Free online music, audio editing, and podcast production tools for creators across the UAE.',
        searchHint: 'Search audio merger, volume booster, voice recorder...',
        toolsHeading: 'Recommended Tools for UAE',
      },
      {
        code: 'ar-AE',
        label: 'العربية (Terminology)',
        greeting: 'أدوات موسيقية وصوتية مجانية مباشرة في المتصفح مع معالجة محلية آمنة.',
        searchHint: 'ابحث عن BPM، مسجل الصوت، محول الصوت...',
        toolsHeading: 'أدوات شائعة في الإمارات',
      },
    ],
    regionalTerms: ['Podcast & Media Voice Prep', 'Multilingual Audio Editing', 'Event Setlist Duration Math', 'Zero-Install Browser Studio'],
    summary:
      'Fast browser-based audio editing, recording, noise measurement, and setlist planning tools for DJs, media creators, podcasters, and musicians across Dubai, Abu Dhabi, and the UAE.',
    seoTitle: 'Free Online Music & Audio Tools for UAE — RajMusicBox',
    seoDescription:
      'Use free browser-based audio tools in the UAE: audio converter, volume changer, voice recorder, playlist duration calculator, and BPM tools.',
    featuredToolSlugs: [
      'audio-merger',
      'audio-volume-changer',
      'online-voice-recorder',
      'playlist-duration-calculator',
      'bpm-finder',
      'microphone-test',
      'audio-channel-converter',
      'white-noise-generator',
    ],
    searchKeywords: ['uae', 'emirates', 'dubai', 'abu dhabi', 'arabic', 'sharjah', 'middle east'],
    concertPitchNote: 'Adjustable A4 reference pitch and manual tone generation support both contemporary productions and acoustic ensemble tuning.',
  },
  {
    code: 'singapore',
    name: 'Singapore',
    flag: '🇸🇬',
    path: '/country/singapore/',
    nativeLabel: 'Singapore',
    languageOptions: [
      {
        code: 'en-SG',
        label: 'English (Singapore)',
        greeting: 'Lightweight, fast online music and audio utilities for creators, educators, and studios in Singapore.',
        searchHint: 'Search audio converter, silence detector, practice timer...',
        toolsHeading: 'Recommended Tools for Singapore',
      },
    ],
    regionalTerms: ['Content Creator Audio Prep', 'Music Classroom Practice Timer', 'Clean WAV Export', 'Mobile & Desktop Ready'],
    summary:
      'Instant browser-based music calculators, recording checks, format inspectors, and audio editing tools built for music students, podcasters, and digital producers in Singapore.',
    seoTitle: 'Free Online Music & Audio Tools for Singapore — RajMusicBox',
    seoDescription:
      'Free online audio converter, practice session timer, microphone test, chord finder, and BPM counter tools for musicians and creators in Singapore.',
    featuredToolSlugs: [
      'audio-converter',
      'practice-time-tracker',
      'microphone-test',
      'audio-format-checker',
      'silence-detector',
      'sound-wave-generator',
      'song-duration-calculator',
      'music-frequency-analyzer',
    ],
    searchKeywords: ['singapore', 'sg', 'southeast asia', 'asia studio', 'mandarin', 'malay'],
    concertPitchNote: 'All calculations follow international ISO 16 pitch reference (A4 = 440 Hz, user-adjustable) and metric SI file sizes alongside binary MiB.',
  },
  {
    code: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    path: '/country/japan/',
    nativeLabel: 'Japan · 日本',
    languageOptions: [
      {
        code: 'en-JP',
        label: 'English (Japan)',
        greeting: 'Precision browser-based music theory, audio analysis, and sound synthesis tools for creators in Japan.',
        searchHint: 'Search BPM, synthesizer wave, chord progression...',
        toolsHeading: 'Recommended Tools for Japan',
      },
      {
        code: 'ja-JP',
        label: '日本語 (Terminology)',
        greeting: 'ブラウザ上で安全に使える無料音楽・オーディオツール集。インストール不要でローカル処理に対応。',
        searchHint: 'BPM、メトロノーム、コード、音声カットを検索...',
        toolsHeading: '日本で人気の音楽・オーディオツール',
      },
    ],
    regionalTerms: ['Synth & Sound Wave Design', 'Hi-Res PCM (48/96 kHz)', 'Chord Progression Workshop', 'Precision Tempo & Click'],
    summary:
      'High-precision tempo, waveform, chord progression, sample-rate conversion, and sound synthesis tools tailored for composers, game audio creators, guitarists, and studio engineers in Japan.',
    seoTitle: 'Free Online Music & Audio Tools for Japan — RajMusicBox',
    seoDescription:
      'Free browser-based music tools for Japan: sound wave generator, BPM counter, chord progression generator, key finder, and hi-res PCM calculators.',
    featuredToolSlugs: [
      'sound-wave-generator',
      'audio-spectrum-analyzer',
      'chord-progression-generator',
      'sample-rate-converter',
      'bpm-counter',
      'metronome',
      'audio-speed-changer',
      'tone-generator',
    ],
    searchKeywords: ['japan', 'japanese', 'tokyo', 'osaka', 'synth', 'dtm', 'hi-res', 'nihongo'],
    concertPitchNote: 'Supports standard A4 = 440 Hz as well as 442 Hz commonly used across Japanese studio and orchestral sessions.',
  },
];

export function getCountryByCode(code: string): CountryDefinition | undefined {
  return COUNTRIES.find((c) => c.code === code.toLowerCase());
}

export function isValidCountryCode(code: string): code is CountryCode {
  return COUNTRIES.some((c) => c.code === code);
}
