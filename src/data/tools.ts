import { CategorySlug } from './categories';
import { COUNTRIES, CountryCode } from './countries';

export type ToolSlug =
  // A. Audio Editing and Conversion Tools (8)
  | 'audio-converter'
  | 'audio-cutter'
  | 'audio-trimmer'
  | 'audio-merger'
  | 'audio-speed-changer'
  | 'audio-volume-changer'
  | 'audio-compressor'
  | 'audio-format-checker'
  // B. Music Analysis Tools (8)
  | 'bpm-finder'
  | 'bpm-counter'
  | 'key-finder'
  | 'music-frequency-analyzer'
  | 'audio-waveform-visualizer'
  | 'audio-spectrum-analyzer'
  | 'song-duration-calculator'
  | 'silence-detector'
  // C. Music Creation and Theory Tools (8)
  | 'chord-progression-generator'
  | 'music-key-calculator'
  | 'chord-finder'
  | 'chord-transposer'
  | 'guitar-tuning-reference'
  | 'metronome'
  | 'frequency-to-note'
  | 'musical-interval-calculator'
  // D. Recording and Sound Tools (6)
  | 'online-voice-recorder'
  | 'microphone-test'
  | 'audio-noise-level-analyzer'
  | 'sound-wave-generator'
  | 'tone-generator'
  | 'white-noise-generator'
  // E. Music Productivity Tools (6)
  | 'playlist-duration-calculator'
  | 'practice-time-tracker'
  | 'audio-sample-rate-calculator'
  | 'audio-bitrate-calculator'
  | 'sample-rate-converter'
  | 'audio-channel-converter'
  // Newly added missing tools (8)
  | 'lyrics-formatter'
  | 'audio-fade-tool'
  | 'audio-silence-remover'
  | 'audio-pitch-changer'
  | 'audio-reverse-tool'
  | 'audio-normalizer'
  | 'audio-metadata-viewer'
  | 'audio-speed-calculator'
  // Preserved legacy routes (still accessible & working, excluded from duplicate catalogue counts)
  | 'tempo-converter'
  | 'note-duration-calculator';

export type ToolType =
  | 'audio-editing'
  | 'music-analysis'
  | 'music-theory'
  | 'recording'
  | 'productivity';

export type ToolIconName =
  | 'Activity'
  | 'Gauge'
  | 'Clock'
  | 'KeyRound'
  | 'Waves'
  | 'GitCompareArrows'
  | 'RefreshCw'
  | 'Music4'
  | 'Hourglass'
  | 'HardDrive'
  | 'Scissors'
  | 'Combine'
  | 'Volume2'
  | 'Sliders'
  | 'FileCheck'
  | 'BarChart3'
  | 'AudioWaveform'
  | 'Sparkles'
  | 'ListMusic'
  | 'ArrowLeftRight'
  | 'Guitar'
  | 'Mic'
  | 'Radio'
  | 'VolumeX'
  | 'CloudRain'
  | 'Calculator'
  | 'Speaker'
  | 'Cpu'
  | 'Disc3'
  | 'Minimize2';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: ToolSlug;
  name: string;
  shortTitle: string;
  category: CategorySlug;
  secondaryCategories: CategorySlug[];
  toolType: ToolType;
  catalogPrimary: boolean;
  shortDescription: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  formats: string[];
  countries: CountryCode[];
  popular: boolean;
  featured: boolean;
  recentlyAdded: boolean;
  requiresAudioUpload: boolean;
  usesMicrophone: boolean;
  iconName: ToolIconName;
  howItWorks: string;
  howToUse: string[];
  supportedFormatsText: string;
  limitationsText: string;
  privacyNote: string;
  formulaTitle: string;
  formulaExpression: string;
  formulaExplanation: string;
  practicalExample: {
    scenario: string;
    inputs: string[];
    outcome: string;
  };
  keyFeatures: string[];
  relatedSlugs: ToolSlug[];
  faqs: ToolFaq[];
  educationalHeading: string;
  educationalParagraphs: string[];
}

const ALL_COUNTRIES: CountryCode[] = COUNTRIES.map((c) => c.code);

const LOCAL_AUDIO_PRIVACY =
  'Your uploaded audio files are decoded, processed, and exported strictly inside your browser using the Web Audio API. No files are uploaded to RajMusicBox or any external server.';

const MIC_PRIVACY =
  'Microphone access is requested only after you click the start button. Audio input stays strictly inside your browser and is never transmitted to external servers.';

const CALC_PRIVACY =
  'All calculations and synthesized sound previews run locally inside your browser. No personal audio files or account data are required.';

export const TOOLS: ToolDefinition[] = [
  // ==========================================
  // A. AUDIO EDITING AND CONVERSION TOOLS (8)
  // ==========================================
  {
    slug: 'audio-converter',
    name: 'Audio Converter',
    shortTitle: 'Audio Converter',
    category: 'audio-editing',
    secondaryCategories: ['music-production', 'audio-engineering'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Decode browser-supported audio files and export lossless WAV (16-bit, 24-bit, or 32-bit float) locally.',
    intro:
      'Convert MP3, WAV, OGG, FLAC, AAC, M4A, or WebM audio (as decoded by your browser) into clean uncompressed RIFF/WAV files with selectable bit depth and sample rate.',
    seoTitle: 'Online Audio Converter (to Lossless WAV) — RajMusicBox',
    seoDescription:
      'Convert browser-supported audio files to lossless 16-bit, 24-bit, or 32-bit float WAV locally in your browser with zero file uploads on RajMusicBox.',
    keywords: ['audio converter', 'mp3 to wav', 'ogg to wav', 'flac to wav', 'm4a to wav', 'wav converter', 'pcm export', 'local audio'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'RefreshCw',
    howItWorks:
      'The browser decodes your uploaded file via AudioContext.decodeAudioData() into uncompressed floating-point PCM audio. An optional OfflineAudioContext resamples it to your target sample rate, and a pure JavaScript RIFF/WAVE encoder writes 16-bit PCM, 24-bit PCM, or 32-bit IEEE float output.',
    howToUse: [
      'Upload or drag-and-drop a supported audio file (up to 100 MB).',
      'Inspect the detected duration, channels, and original sample rate.',
      'Choose your output WAV bit depth (16-bit, 24-bit, or 32-bit float) and optional target sample rate.',
      'Click Convert to WAV, preview the converted audio, and download the output file.',
    ],
    supportedFormatsText:
      'Input: WAV, MP3, OGG, FLAC, M4A, AAC, and WebM (depends on your browser’s built-in decoders). Output: Lossless WAV (16-bit PCM, 24-bit PCM, or 32-bit float).',
    limitationsText:
      'Encoding directly to compressed MP3, AAC, M4A, or FLAC in pure frontend JavaScript requires a server-side FFmpeg service or dedicated WASM codec bundle. This tool focuses transparently on lossless WAV export so output quality is never compromised or misrepresented.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Uncompressed WAV Output Size',
    formulaExpression: 'Size (Bytes) = 44 + (Sample Rate × (Bit Depth / 8) × Channels × Seconds)',
    formulaExplanation:
      'Every WAV file adds a 44-byte RIFF header followed by interleaved linear PCM samples for every channel and second of audio.',
    practicalExample: {
      scenario: 'A producer needs a 24-bit / 48 kHz WAV copy of a compressed MP3 reference track for video editing.',
      inputs: ['Input: 3-minute stereo MP3', 'Output: 48 kHz / 24-bit PCM WAV'],
      outcome: 'Decodes cleanly in browser and exports a 51.84 MB uncompressed 48 kHz / 24-bit stereo WAV file.',
    },
    keyFeatures: [
      'True local RIFF/WAVE PCM encoding (16-bit, 24-bit, 32-bit float)',
      'Optional sample rate conversion (44.1 kHz, 48 kHz, 88.2 kHz, 96 kHz)',
      'Built-in audio preview player and instant download',
      'Transparent format support notice without fake MP3 encoding',
    ],
    relatedSlugs: ['sample-rate-converter', 'audio-format-checker', 'audio-sample-rate-calculator', 'audio-cutter'],
    faqs: [
      {
        question: 'Can this tool export MP3, FLAC, or M4A directly?',
        answer:
          'This frontend browser tool exports genuine lossless WAV files (16-bit, 24-bit, and 32-bit float). Encoding MP3, FLAC, AAC, or M4A requires a server-side FFmpeg pipeline or external encoder library, so we transparently label output as WAV only.',
      },
      {
        question: 'Will converting MP3 to WAV restore lost MP3 compression quality?',
        answer:
          'No. Exporting a lossy MP3 to WAV preserves the exact decoded audio without adding further compression artifacts, but cannot recover frequencies already discarded during MP3 encoding.',
      },
      {
        question: 'Are my files uploaded to a server?',
        answer: 'No. Decoding, resampling, and WAV encoding run 100% locally in your browser.',
      },
    ],
    educationalHeading: 'Why WAV Is Ideal for Local Audio Conversion',
    educationalParagraphs: [
      'Uncompressed WAV (RIFF WAVE) is universally accepted across DAWs, video editors, podcast platforms, and mastering tools. Exporting to 24-bit WAV preserves full dynamic headroom without adding generation loss from repeated lossy encoding.',
      'For archival masters or final uploads requiring MP3/AAC/FLAC distribution files, convert to WAV here and encode inside your DAW or FFmpeg pipeline as the final step.',
    ],
  },
  {
    slug: 'audio-cutter',
    name: 'Audio Cutter',
    shortTitle: 'Audio Cutter',
    category: 'audio-editing',
    secondaryCategories: ['music-production'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Visually select a segment on the waveform to remove or extract, then export clean WAV audio.',
    intro:
      'Cut unwanted sections out of a recording—or isolate a single highlight—using an interactive high-DPI waveform editor directly in your browser.',
    seoTitle: 'Online Audio Cutter — Cut & Extract Audio Visually | RajMusicBox',
    seoDescription:
      'Cut out unwanted audio sections or extract clips with a visual waveform editor and lossless WAV download directly in your browser.',
    keywords: ['audio cutter', 'cut mp3', 'cut wav', 'remove section audio', 'clip extractor', 'waveform cutter'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Scissors',
    howItWorks:
      'After decoding your file to PCM samples, the tool paints the exact waveform on an HTML Canvas. Choosing "Keep Selection" slices [Start, End] directly; choosing "Remove Selection" splices audio before Start and after End with a smooth 15 ms crossfade to eliminate clicks.',
    howToUse: [
      'Upload your audio file to render the full waveform.',
      'Set Start and End timestamps using the sliders, numeric inputs, or clicking directly on the waveform.',
      'Choose either "Keep Selection" (extract) or "Remove Selection" (cut out middle section).',
      'Click Process Cut, preview the resulting clip, and download your WAV file.',
    ],
    supportedFormatsText:
      'Input: browser-decoded WAV, MP3, OGG, FLAC, AAC, M4A, WebM. Output: Lossless WAV matching your original sample rate and channels.',
    limitationsText:
      'Files over 100 MB or very long multi-hour recordings may consume significant browser RAM when decoded into uncompressed PCM.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Cut Duration Calculation',
    formulaExpression: 'Kept = (End − Start)  |  Removed Output = Total − (End − Start)',
    formulaExplanation:
      'Frame indices are computed by multiplying timestamp seconds by the buffer sample rate, guaranteeing sample-accurate cuts.',
    practicalExample: {
      scenario: 'A podcaster wants to remove a 4.5-second cough between 00:12.000 and 00:16.500.',
      inputs: ['Original length: 01:00.000', 'Mode: Remove Selection', 'Start: 12.0s, End: 16.5s'],
      outcome: 'Joins 00:00.000–00:12.000 with 00:16.500–01:00.000 using a 15 ms click-free crossfade (output: 55.5s).',
    },
    keyFeatures: [
      'Interactive Canvas waveform visualization with highlighted cut range',
      'Both Keep Selection (extract clip) and Remove Selection (cut middle)',
      '15 ms splice crossfade prevents pops and clicks when cutting sections',
      'Exact millisecond Start/End precision with preview and WAV export',
    ],
    relatedSlugs: ['audio-trimmer', 'audio-merger', 'silence-detector', 'audio-waveform-visualizer'],
    faqs: [
      {
        question: 'What is the difference between Audio Cutter and Audio Trimmer?',
        answer:
          'Audio Cutter lets you remove a middle section OR extract a clip, while Audio Trimmer specializes in trimming leading/trailing silence and adding smooth fade-in and fade-out curves.',
      },
      {
        question: 'Does cutting audio leave clicks or pops at the splice point?',
        answer:
          'When removing a middle section, RajMusicBox applies a short 15 ms crossfade across the splice boundary to smooth abrupt waveform jumps.',
      },
    ],
    educationalHeading: 'Clean Editing with Sample-Accurate Cuts',
    educationalParagraphs: [
      'Tight audio edits remove stumbles, room bumps, and dead air while preserving natural pacing. Visual waveform editing makes it straightforward to spot loud transients and place cut boundaries right between phrases or drum hits.',
    ],
  },
  {
    slug: 'audio-trimmer',
    name: 'Audio Trimmer',
    shortTitle: 'Audio Trimmer',
    category: 'audio-editing',
    secondaryCategories: ['music-production'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Trim the start and end of any track, auto-detect silence edges, and apply smooth fade-in/fade-out curves.',
    intro:
      'Clean up intros, outros, and excess leading/trailing silence from recordings, voice memos, or sound effects with precision fade controls.',
    seoTitle: 'Online Audio Trimmer with Auto-Trim & Fades — RajMusicBox',
    seoDescription:
      'Trim start and end points, auto-trim leading and trailing silence, and apply smooth fade-in and fade-out curves locally in your browser.',
    keywords: ['audio trimmer', 'trim audio', 'auto trim silence', 'fade in fade out', 'crop wav', 'crop mp3'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Minimize2',
    howItWorks:
      'Auto-Trim scans from both ends of the decoded PCM buffer to find the first and last frames exceeding your chosen dB threshold. Linear fade-in and fade-out ramps are then applied sample-by-sample.',
    howToUse: [
      'Upload an audio file to load its waveform.',
      'Adjust Start/End trim handles manually or click Auto-Trim Silence.',
      'Configure optional Fade In and Fade Out durations (in seconds).',
      'Click Trim & Render to preview and download the trimmed WAV file.',
    ],
    supportedFormatsText: 'Input: browser-decoded audio formats. Output: Lossless WAV.',
    limitationsText: 'Exports uncompressed WAV to preserve fade smoothness and sample accuracy.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Silence Edge Threshold',
    formulaExpression: 'Amplitude Threshold = 10^(Threshold dB / 20)',
    formulaExplanation:
      'Converting decibels (e.g., −42 dB ≈ 0.0079 linear amplitude) lets the trimmer cleanly distinguish quiet background hiss from real musical transients.',
    practicalExample: {
      scenario: 'A guitarist recorded a 38-second riff with 4 seconds of setup noise before playing.',
      inputs: ['Auto-Trim Threshold: −42 dB', 'Fade In: 0.05 s', 'Fade Out: 0.50 s'],
      outcome: 'Automatically trims dead lead-in and adds a clean half-second tail fade.',
    },
    keyFeatures: [
      'One-click Auto-Trim Silence edge detection',
      'Adjustable Fade In and Fade Out durations',
      'Interactive waveform selection preview',
      'Sample-accurate lossless WAV export',
    ],
    relatedSlugs: ['audio-cutter', 'silence-detector', 'audio-volume-changer', 'audio-converter'],
    faqs: [
      {
        question: 'What threshold should I use for Auto-Trim Silence?',
        answer:
          '−42 dB works well for clean studio recordings. For noisier room recordings, raise it to −30 dB; for quiet classical tails, lower it to −55 dB.',
      },
    ],
    educationalHeading: 'Why Short Fades Matter When Trimming',
    educationalParagraphs: [
      'Even a tiny 5 ms fade-in or 20 ms fade-out eliminates DC clicks caused by starting or stopping a waveform away from zero amplitude. Longer fade-outs give songs and voice cues a natural, broadcast-ready finish.',
    ],
  },
  {
    slug: 'audio-merger',
    name: 'Audio Merger',
    shortTitle: 'Audio Merger',
    category: 'audio-editing',
    secondaryCategories: ['music-production'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Combine multiple audio clips sequentially with custom silence gaps, reorder tracks, and export one WAV.',
    intro:
      'Join intros, podcast segments, drum loops, or voiceover takes into a single continuous audio file right in your browser.',
    seoTitle: 'Online Audio Merger — Join Multiple Audio Files | RajMusicBox',
    seoDescription:
      'Merge multiple WAV, MP3, OGG, FLAC, or M4A audio clips sequentially with custom gap timing and download one lossless WAV file.',
    keywords: ['audio merger', 'join audio files', 'combine mp3', 'merge wav', 'audio joiner', 'concatenate audio'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Combine',
    howItWorks:
      'Each uploaded clip is decoded locally via Web Audio. An OfflineAudioContext automatically aligns sample rates and channel counts, schedules each buffer sequentially with your optional gap, and renders one seamless WAV output.',
    howToUse: [
      'Upload two or more audio files (you can add more clips anytime).',
      'Reorder clips using Move Up / Move Down or remove unwanted files.',
      'Set an optional silence gap (in seconds) between consecutive clips.',
      'Click Merge Audio Files, preview the combined result, and download the WAV file.',
    ],
    supportedFormatsText: 'Input: browser-decoded WAV, MP3, OGG, FLAC, AAC, M4A, WebM. Output: Lossless WAV.',
    limitationsText: 'Keep combined duration reasonable for browser memory (ideally under 15–20 minutes total uncompressed PCM).',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Merged Duration',
    formulaExpression: 'Total (s) = Σ Clip Durations + (Clips − 1) × Gap (s)',
    formulaExplanation: 'OfflineAudioContext resamples mismatched clip rates automatically to the highest sample rate among your clips.',
    practicalExample: {
      scenario: 'Joining a 15-second podcast intro, a 2-minute interview clip, and a 10-second outro with 0.5-second pauses.',
      inputs: ['3 clips (15s, 120s, 10s)', 'Gap: 0.5 s'],
      outcome: 'Produces a single 146.0-second stereo WAV file.',
    },
    keyFeatures: [
      'Multi-file drag-and-drop upload with individual clip reordering',
      'Automatic sample-rate and mono/stereo channel matching',
      'Optional configurable silence gap between tracks',
      'Full combined duration summary, preview player, and WAV export',
    ],
    relatedSlugs: ['audio-cutter', 'audio-trimmer', 'playlist-duration-calculator', 'audio-converter'],
    faqs: [
      {
        question: 'Can I merge a mono recording with a stereo music track?',
        answer: 'Yes. OfflineAudioContext automatically upmixes mono clips to match stereo output when any clip has two channels.',
      },
    ],
    educationalHeading: 'Seamless Multi-Clip Assembly in the Browser',
    educationalParagraphs: [
      'When combining clips recorded on different devices, matching sample rates is critical to prevent chipmunk or slowed-down playback. Our Web Audio offline renderer handles resampling automatically before exporting one unified file.',
    ],
  },
  {
    slug: 'audio-speed-changer',
    name: 'Audio Speed Changer',
    shortTitle: 'Speed Changer',
    category: 'audio-editing',
    secondaryCategories: ['music-practice', 'tempo-and-rhythm'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Slow down or speed up audio from 0.25× to 4.0× with real-time resampling and export WAV.',
    intro:
      'Practice tricky solos at half speed, audition tempo shifts, or create tape-style speed effects directly in your browser.',
    seoTitle: 'Online Audio Speed Changer (0.25× to 4.0×) — RajMusicBox',
    seoDescription:
      'Change audio playback speed from 0.25x to 4.0x in your browser. Slow down tracks for practice or speed them up and download lossless WAV.',
    keywords: ['audio speed changer', 'slow down audio', 'speed up song', 'varispeed', 'playback rate', 'practice speed'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Gauge',
    howItWorks:
      'Uses Web Audio OfflineAudioContext with precise playbackRate varispeed resampling. Because pure rate resampling ties speed and pitch together (like analog tape), this tool explicitly displays the resulting semitone pitch shift.',
    howToUse: [
      'Upload an audio file.',
      'Choose a speed preset (0.5×, 0.75×, 1.25×, 1.5×, 2.0×) or drag the speed slider (0.25×–4.0×).',
      'Review the new estimated duration and linked semitone pitch shift.',
      'Click Render Speed Change to preview and download the WAV file.',
    ],
    supportedFormatsText: 'Input: browser-decoded audio formats. Output: Lossless WAV.',
    limitationsText:
      'This tool performs high-quality varispeed resampling (speed and pitch move together, like tape or vinyl). Independent pitch-preserving time-stretching requires dedicated granular/phase-vocoder DSP.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Duration & Linked Pitch Shift',
    formulaExpression: 'New Duration = Original / Rate  |  Semitones = 12 × log₂(Rate)',
    formulaExplanation: 'Doubling playback speed halves duration and raises pitch by exactly 12 semitones (one octave).',
    practicalExample: {
      scenario: 'Slowing a 2-minute track down to 0.75× speed.',
      inputs: ['Duration: 120 s', 'Rate: 0.75×'],
      outcome: 'Output length becomes 160 s (2:40) with a −4.98 semitone pitch shift.',
    },
    keyFeatures: [
      'Smooth 0.25× to 4.0× speed range with instant musical presets',
      'Shows exact new duration and semitone pitch shift readout',
      'Optional BPM preview calculator alongside speed factor',
      'Clean OfflineAudioContext resampling with WAV export',
    ],
    relatedSlugs: ['bpm-finder', 'audio-cutter', 'tempo-converter', 'sample-rate-converter'],
    faqs: [
      {
        question: 'Does changing speed also change the pitch?',
        answer:
          'Yes. Because this tool uses clean analog-style varispeed resampling via Web Audio playbackRate, slowing down lowers pitch and speeding up raises pitch without metallic vocoder artifacts.',
      },
    ],
    educationalHeading: 'Understanding Varispeed vs. Time-Stretching',
    educationalParagraphs: [
      'Analog tape machines and turntables alter speed and pitch proportionally—known as varispeed. It produces zero phase artifacts and is widely loved for lo-fi textures, vocal pitch shifts, and crisp sound design.',
    ],
  },
  {
    slug: 'audio-volume-changer',
    name: 'Audio Volume Changer',
    shortTitle: 'Volume Changer',
    category: 'audio-editing',
    secondaryCategories: ['audio-engineering'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Boost or attenuate audio gain in dB or percentage, auto-normalize peaks, and prevent digital clipping.',
    intro:
      'Fix quiet recordings or tame overly loud audio files using precise decibel gain control, peak normalization, and optional soft limiting.',
    seoTitle: 'Online Audio Volume Changer & Normalizer (dB / %) — RajMusicBox',
    seoDescription:
      'Adjust audio volume in dB or percentage, normalize peak levels to −1 dBFS, prevent clipping with soft limiting, and download lossless WAV.',
    keywords: ['audio volume changer', 'volume booster', 'normalize audio', 'gain db', 'audio loudener', 'prevent clipping'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Volume2',
    howItWorks:
      'Measures exact Peak and RMS dBFS across all channels, multiplies PCM samples by the linear gain factor 10^(dB/20), and optionally applies smooth tanh soft-limiting so peaks never harshly clip past 0 dBFS.',
    howToUse: [
      'Upload your audio file to measure original Peak and RMS levels.',
      'Adjust volume in dB (−24 to +24 dB) or click "Normalize to −1 dBFS".',
      'Toggle Soft Peak Limiter on to safely tame sudden overshoots.',
      'Click Apply Volume Change, inspect before/after dBFS levels, and download WAV.',
    ],
    supportedFormatsText: 'Input: browser-decoded audio formats. Output: Lossless WAV.',
    limitationsText: 'Boosting very quiet noisy recordings also raises the underlying room noise floor.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Decibel to Linear Gain Conversion',
    formulaExpression: 'Gain (linear) = 10^(dB / 20)  |  Percentage = Gain × 100%',
    formulaExplanation: 'A +6.02 dB boost approximately doubles signal amplitude (200%), while −6.02 dB halves it (50%).',
    practicalExample: {
      scenario: 'A quiet voiceover peaks at −12 dBFS and needs safe loudness headroom.',
      inputs: ['Peak before: −12.0 dBFS', 'Action: Normalize to −1.0 dBFS'],
      outcome: 'Applies +11.0 dB clean gain, raising peak level accurately to −1.0 dBFS with zero clipping.',
    },
    keyFeatures: [
      'Dual decibel (dB) and percentage (%) gain adjustment',
      'One-click Peak Normalization to −1 dBFS or 0 dBFS',
      'Soft-limiter safety toggle with clipped-sample counter',
      'Before/after Peak & RMS dBFS comparison',
    ],
    relatedSlugs: ['audio-compressor', 'audio-noise-level-analyzer', 'audio-trimmer', 'audio-converter'],
    faqs: [
      {
        question: 'Why normalize to −1 dBFS instead of 0 dBFS?',
        answer:
          'Leaving 1 dB of headroom prevents inter-sample peaking when audio is later encoded to MP3/AAC or played through consumer DACs.',
      },
    ],
    educationalHeading: 'Peak Normalization vs. Perceived Loudness',
    educationalParagraphs: [
      'Normalization shifts the entire file equally until its single loudest peak hits your target ceiling. If one clap or pop dominates a quiet recording, consider applying gentle dynamic compression first so overall volume rises smoothly.',
    ],
  },
  {
    slug: 'audio-compressor',
    name: 'Audio Compressor',
    shortTitle: 'Audio Compressor',
    category: 'audio-editing',
    secondaryCategories: ['audio-engineering', 'music-production'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Apply real Web Audio dynamic range compression with threshold, ratio, attack, release, and makeup gain.',
    intro:
      'Smooth uneven vocals, podcasts, drums, or instrument recordings using the browser’s native DynamicsCompressorNode rendered cleanly offline.',
    seoTitle: 'Online Audio Compressor (Threshold, Ratio & Makeup) — RajMusicBox',
    seoDescription:
      'Compress audio dynamic range online with threshold, ratio, knee, attack, release, and makeup gain controls using the Web Audio API.',
    keywords: ['audio compressor', 'dynamic range compression', 'vocal compressor', 'podcast compressor', 'wav compressor'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Sliders',
    howItWorks:
      'Routes decoded audio through a real Web Audio DynamicsCompressorNode followed by a makeup GainNode inside an OfflineAudioContext, then exports the processed WAV buffer.',
    howToUse: [
      'Upload your audio file.',
      'Start with a preset (Vocal Smooth, Podcast Leveler, Drum Punch, Gentle Bus) or dial parameters manually.',
      'Set Threshold, Ratio, Knee, Attack, Release, and Makeup Gain.',
      'Click Compress Audio, compare before/after RMS and dynamic range, and download WAV.',
    ],
    supportedFormatsText: 'Input: browser-decoded audio formats. Output: Lossless WAV.',
    limitationsText: 'Uses Web Audio DynamicsCompressorNode; extreme ratios may sound pumping if release is too short.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Gain Reduction Ratio',
    formulaExpression: 'Output dB = Threshold + (Input dB − Threshold) / Ratio',
    formulaExplanation: 'With a −20 dB threshold and 4:1 ratio, a signal peaking at −8 dB (12 dB over) is reduced to −17 dB (3 dB over).',
    practicalExample: {
      scenario: 'Evening out spoken-word podcast levels so whispered phrases match loud laughs.',
      inputs: ['Threshold: −20 dB', 'Ratio: 4:1', 'Attack: 0.008 s', 'Release: 0.18 s', 'Makeup: +4 dB'],
      outcome: 'Reduces peak crest factor while bringing average RMS loudness up cleanly.',
    },
    keyFeatures: [
      'Real Web Audio DynamicsCompressorNode offline processing',
      'Practical presets for Vocals, Podcasts, Drums, and Gentle Mastering',
      'Full control over Threshold, Knee, Ratio, Attack, Release, and Makeup Gain',
      'Before/after Peak dBFS, RMS dBFS, and Crest Factor measurements',
    ],
    relatedSlugs: ['audio-volume-changer', 'audio-noise-level-analyzer', 'audio-converter', 'audio-waveform-visualizer'],
    faqs: [
      {
        question: 'Does this compressor reduce file size or dynamic range?',
        answer:
          'It compresses audio dynamic range (the volume gap between quiet and loud sounds). To calculate compressed file sizes like MP3, use our Audio Bitrate Calculator.',
      },
    ],
    educationalHeading: 'Balancing Dynamic Range Without Losing Life',
    educationalParagraphs: [
      'Dynamic range compression narrows the distance between your loudest transients and softest details. Slower attack times let drum or vocal consonants punch through naturally, while faster attacks glue peaks tightly.',
    ],
  },
  {
    slug: 'audio-format-checker',
    name: 'Audio Format Checker',
    shortTitle: 'Format Checker',
    category: 'audio-editing',
    secondaryCategories: ['audio-engineering'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Inspect real file header magic bytes, container format, sample rate, channels, duration, and bitrate.',
    intro:
      'Verify what is really inside an audio file—even if its extension was renamed or corrupted. Inspects raw header bytes and decodes stream metadata privately in your browser.',
    seoTitle: 'Online Audio Format Checker & Header Inspector — RajMusicBox',
    seoDescription:
      'Inspect real audio file container signatures, MIME type, sample rate, channels, duration, and estimated bitrate locally in your browser.',
    keywords: ['audio format checker', 'audio metadata', 'magic bytes audio', 'wav header', 'mp3 checker', 'bitrate checker'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM', 'AIFF'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'FileCheck',
    howItWorks:
      'Reads the first 16 binary bytes of the selected file via File.slice() to identify container signatures (RIFF/WAVE, fLaC, OggS, ID3/MPEG, ftyp/M4A, EBML/WebM, FORM/AIFF), then attempts Web Audio decoding to extract real duration, channels, and sample rate.',
    howToUse: [
      'Upload or drop any audio file.',
      'Check the detected container format and whether it matches the file extension.',
      'Inspect the decoded sample rate, channel count, exact duration, and average bitrate.',
      'Copy the full diagnostic report with one click.',
    ],
    supportedFormatsText: 'Header inspection supports WAV, MP3, OGG, FLAC, AAC (ADTS), M4A/MP4, WebM, and AIFF.',
    limitationsText: 'Browsers do not expose internal codec profile sub-tags (e.g., exact LAME VBR preset strings) directly through Web Audio.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Average Container Bitrate',
    formulaExpression: 'Average Bitrate (kbps) = (File Size in Bytes × 8) / (Duration × 1,000)',
    formulaExplanation: 'Combines audio payload and container overhead to give an accurate real-world bitrate estimate.',
    practicalExample: {
      scenario: 'A creator received a file named "master.wav" that looks suspiciously small.',
      inputs: ['File: master.wav (4.2 MB)', 'Header hex: 49 44 33 03 ... ("ID3")'],
      outcome: 'Detects it is actually an MP3 file renamed to .wav and flags the extension mismatch.',
    },
    keyFeatures: [
      'Real binary magic-byte header inspection with hex preview',
      'Extension vs. container mismatch detection',
      'Decoded sample rate, channels, total samples, and exact duration',
      'Average bitrate calculation and copyable diagnostic summary',
    ],
    relatedSlugs: ['audio-converter', 'audio-bitrate-calculator', 'audio-sample-rate-calculator', 'sample-rate-converter'],
    faqs: [
      {
        question: 'How does it detect renamed audio files?',
        answer:
          'Every standard audio format starts with recognizable binary magic bytes (such as "RIFF...WAVE" for WAV or "fLaC" for FLAC). Checking those bytes reveals the true container regardless of filename.',
      },
    ],
    educationalHeading: 'Spotting Fake Extensions and Mismatched Sample Rates',
    educationalParagraphs: [
      'Before importing client stems or broadcast deliveries, confirming the true container format and sample rate prevents costly relinking errors or unexpected sample-rate mismatches.',
    ],
  },

  // ==========================================
  // B. MUSIC ANALYSIS TOOLS (8)
  // ==========================================
  {
    slug: 'bpm-finder',
    name: 'BPM Finder',
    shortTitle: 'BPM Finder',
    category: 'music-analysis',
    secondaryCategories: ['tempo-and-rhythm', 'music-production'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Analyze uploaded audio files using real onset-energy autocorrelation to estimate tempo (BPM).',
    intro:
      'Upload a song, drum loop, or vocal stem to measure its approximate BPM using real browser-based onset detection and autocorrelation—never guessed or fabricated.',
    seoTitle: 'Online Audio BPM Finder (Real Onset Analysis) — RajMusicBox',
    seoDescription:
      'Detect approximate BPM from uploaded WAV, MP3, OGG, FLAC, or M4A audio files using real browser onset autocorrelation with confidence scoring.',
    keywords: ['bpm finder', 'song bpm detector', 'audio tempo analyzer', 'detect bpm online', 'track tempo', 'beat analyzer'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Activity',
    howItWorks:
      'Extracts a 10 ms RMS energy envelope from up to 60 seconds of downmixed mono audio, computes positive onset flux, and runs normalized autocorrelation across lags corresponding to 60–200 BPM to locate the strongest rhythmic periodicity.',
    howToUse: [
      'Upload an audio file at least 2.5 seconds long.',
      'Click Analyze BPM to run onset-energy autocorrelation locally.',
      'Inspect the primary estimated BPM, confidence score, and alternate half/double candidates.',
      'If confidence is low or the track has variable tempo, confirm using our Tap Tempo BPM Counter.',
    ],
    supportedFormatsText: 'Input: browser-decoded WAV, MP3, OGG, FLAC, AAC, M4A, WebM.',
    limitationsText:
      'Automatic BPM detection is approximate. Tracks with live drifting tempo, rubato passages, ambient drones, or weak percussion may return low confidence or inconclusive results—which this tool explicitly reports rather than inventing a number.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Autocorrelation Tempo Estimation',
    formulaExpression: 'BPM = (60 × Envelope Frames/sec) / Peak Lag',
    formulaExplanation: 'Repeating percussive transients align periodically at the lag matching one beat interval, maximizing normalized autocorrelation.',
    practicalExample: {
      scenario: 'Checking the approximate tempo of a steady electronic drum loop.',
      inputs: ['File: house-loop.wav (16 seconds)'],
      outcome: 'Detects a strong autocorrelation peak at 124.0 BPM along with half-time (62.0 BPM) reference.',
    },
    keyFeatures: [
      'Real onset-flux + autocorrelation tempo engine (zero fake values)',
      'Explicit confidence percentage and top candidate BPM list',
      'Half-time and double-time quick comparison',
      'Reports inconclusive state honestly for silent or unrhythmic audio',
    ],
    relatedSlugs: ['bpm-counter', 'key-finder', 'tempo-converter', 'metronome'],
    faqs: [
      {
        question: 'Why might BPM Finder detect half or double tempo?',
        answer:
          'Rhythmic grooves often emphasize both beat and subdivision intervals equally (for example, 70 BPM vs 140 BPM). Always compare the listed half/double candidates by ear.',
      },
      {
        question: 'What happens if I upload ambient rain or silence?',
        answer:
          'If no steady rhythmic periodicity is present or audio RMS is near silence, the analyzer honestly returns an inconclusive notice rather than displaying a fabricated BPM.',
      },
    ],
    educationalHeading: 'How Automatic Beat Tracking Works',
    educationalParagraphs: [
      'When drums or rhythmic chords strike, short-term acoustic energy spikes sharply. Measuring how often those spikes repeat across time reveals the underlying pulse—though complex polyrhythms and live rubato always benefit from human ear verification with Tap Tempo.',
    ],
  },
  {
    slug: 'bpm-counter',
    name: 'Tap Tempo BPM Counter',
    shortTitle: 'Tap Tempo BPM',
    category: 'music-analysis',
    secondaryCategories: ['tempo-and-rhythm', 'music-practice'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Tap along to any song or groove with mouse or keyboard to measure exact beats per minute.',
    intro:
      'Find the tempo of any track, live rehearsal, or rhythmic idea in seconds. Tap the pad or press your Spacebar in time with the beat to measure both instant and rolling average BPM with millisecond precision.',
    seoTitle: 'Tap Tempo BPM Counter — Free Online Beat Counter | RajMusicBox',
    seoDescription:
      'Measure song tempo accurately with the free RajMusicBox Tap Tempo BPM Counter. Supports mouse tap, Spacebar keyboard tapping, average BPM, and instant reset.',
    keywords: ['tap tempo', 'bpm counter', 'beats per minute', 'song speed', 'dj tempo', 'rhythm'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: false,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Activity',
    howItWorks:
      'Uses the browser’s high-resolution performance.now() clock to compute time intervals between consecutive taps, averages up to the last 16 taps, and converts average ms into BPM.',
    howToUse: [
      'Listen to the steady pulse (quarter-note beat) of the song or audio track.',
      'Click the large Tap Beat button or press the Spacebar on every beat.',
      'Continue tapping for 6 to 12 beats so the rolling average stabilizes cleanly.',
      'Review the average BPM, instant BPM, half/double tempo, and copy the result.',
    ],
    supportedFormatsText: 'Interactive browser tool — no file upload required.',
    limitationsText: 'Accuracy depends on steady human tapping rhythm. Long pauses (>3.5 s) auto-reset the tap buffer.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Beats Per Minute from Tap Intervals',
    formulaExpression: 'BPM = 60,000 / Average Interval (ms)',
    formulaExplanation:
      'Dividing 60,000 milliseconds (one minute) by the average interval between taps gives beats per minute directly.',
    practicalExample: {
      scenario: 'A DJ wants to verify the tempo of a live house record.',
      inputs: ['8 consecutive taps spaced ~483.9 ms apart'],
      outcome: '60,000 / 483.9 ms ≈ 124.0 BPM (Allegro).',
    },
    keyFeatures: [
      'High-resolution performance.now() interval tracking',
      'Full keyboard support via Spacebar or Enter (and R to reset)',
      'Rolling average BPM, instant tap BPM, and nearest whole BPM',
      'Half-time and double-time reference with Italian tempo markings',
    ],
    relatedSlugs: ['bpm-finder', 'metronome', 'tempo-converter', 'song-duration-calculator'],
    faqs: [
      {
        question: 'How many taps are needed for an accurate BPM reading?',
        answer:
          'You get an initial reading after 2 taps, but tapping steadily for 8 to 16 beats smooths natural human jitter for a rock-solid average.',
      },
      {
        question: 'Why did my BPM read half or double what I expected?',
        answer:
          'Tapping half-notes gives half-time; tapping eighth-notes gives double-time. Check the half/double-time values displayed beside the readout.',
      },
    ],
    educationalHeading: 'Understanding BPM and Tap Tempo Consistency',
    educationalParagraphs: [
      'Beats Per Minute (BPM) defines the pacing of music by counting pulse beats in sixty seconds. Watching both instant BPM and rolling average BPM distinguishes between a steady studio grid and an organic live tempo.',
    ],
  },
  {
    slug: 'key-finder',
    name: 'Key Finder',
    shortTitle: 'Key Finder',
    category: 'music-analysis',
    secondaryCategories: ['music-theory', 'music-production'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Estimate the approximate musical key of an uploaded audio file via real chromagram & Krumhansl-Schmuckler analysis.',
    intro:
      'Analyze an uploaded track to estimate its tonal center using real Goertzel pitch-class extraction and Krumhansl-Schmuckler major/minor key correlation.',
    seoTitle: 'Online Audio Key Finder (Chromagram Analysis) — RajMusicBox',
    seoDescription:
      'Estimate the musical key and relative major/minor of uploaded audio files locally in your browser using real chromagram profile correlation.',
    keywords: ['key finder', 'song key detector', 'audio key analyzer', 'detect musical key', 'chromagram', 'major minor detector'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'KeyRound',
    howItWorks:
      'Samples up to 24 evenly spaced Hann-windowed frames across the uploaded audio, computes energy across MIDI notes C3–B5 using Goertzel DFT filters, builds a normalized 12-note chromagram, and correlates it against standard Krumhansl-Schmuckler Major and Minor tonal profiles.',
    howToUse: [
      'Upload a harmonic audio file (song, piano loop, chord progression, or vocal take ≥ 1.5s).',
      'Click Detect Musical Key to compute the 12-note chromagram locally.',
      'Review the estimated key, correlation score, chroma energy bars, and top 4 candidate keys.',
      'Always verify ambiguous tracks or relative major/minor pairs by ear using our Music Scale Finder.',
    ],
    supportedFormatsText: 'Input: browser-decoded WAV, MP3, OGG, FLAC, AAC, M4A, WebM.',
    limitationsText:
      'Automatic key detection is approximate. Tracks tuned away from A440, unpitched drums, modulations, or heavily distorted mixes may return low confidence or inconclusive results—we never fabricate keys when correlation is weak.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Krumhansl-Schmuckler Pearson Correlation',
    formulaExpression: 'r = cov(Chroma, Profile) / (σ_Chroma × σ_Profile)',
    formulaExplanation: 'Each of the 24 major and minor key rotations is scored from −1 to +1 against observed pitch-class energy.',
    practicalExample: {
      scenario: 'Finding the likely key of a piano chord loop before adding bass.',
      inputs: ['File: keys-loop.wav (12 s)'],
      outcome: 'Reports dominant chromagram peaks across C, E, G, A, F and ranks C Major vs A Minor candidates honestly with correlation scores.',
    },
    keyFeatures: [
      'Genuine Goertzel DFT 12-pitch chromagram analysis',
      'Krumhansl-Schmuckler correlation across all 24 major/minor keys',
      'Interactive pitch-class energy bar chart (C through B)',
      'Honest inconclusive warning for quiet, unpitched, or ambiguous files',
    ],
    relatedSlugs: ['music-key-calculator', 'bpm-finder', 'chord-finder', 'music-frequency-analyzer'],
    faqs: [
      {
        question: 'Why does a song sometimes show its relative minor or major instead?',
        answer:
          'Relative keys (like C Major and A Minor) contain the exact same seven pitches. Checking the bass root note or final resolving chord confirms which tonic feels like home.',
      },
      {
        question: 'Can it analyze pure drum loops?',
        answer:
          'No—unpitched percussion lacks harmonic tone energy, so the analyzer will show low confidence or report an inconclusive result.',
      },
    ],
    educationalHeading: 'Understanding Tonal Profiles & Chromagrams',
    educationalParagraphs: [
      'A chromagram collapses every musical octave into twelve pitch classes (C through B), showing which notes carry the most energy throughout a song. Comparing that energy fingerprint to cognitive tonal profiles gives a transparent, mathematically grounded key estimate.',
    ],
  },
  {
    slug: 'music-frequency-analyzer',
    name: 'Music Frequency Analyzer',
    shortTitle: 'Frequency Analyzer',
    category: 'music-analysis',
    secondaryCategories: ['audio-engineering'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Detect the dominant frequency (Hz), nearest musical note, and cents deviation from uploaded audio or live microphone.',
    intro:
      'Spot fundamental pitches, resonant room frequencies, or instrument harmonics in real time using FFT peak analysis on uploaded audio or opt-in microphone input.',
    seoTitle: 'Music Frequency Analyzer (Hz & Note Peak Detector) — RajMusicBox',
    seoDescription:
      'Analyze dominant audio frequencies in Hz, nearest musical notes, and cents offset from uploaded files or live microphone input locally in your browser.',
    keywords: ['music frequency analyzer', 'dominant frequency', 'fft analyzer', 'pitch peak', 'resonance finder', 'hz detector'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: true,
    iconName: 'Radio',
    howItWorks:
      'Uses Web Audio AnalyserNode (8192-point FFT) to inspect real-time spectral magnitudes, locate the strongest peak frequency bin, refine it with parabolic interpolation, and map Hz to the nearest 12-TET note and cents offset.',
    howToUse: [
      'Choose either Audio File Mode (upload & play) or Live Microphone Mode (explicit permission click).',
      'Watch the live dominant frequency (Hz), nearest musical note, cents deviation, and FFT curve.',
      'Adjust A4 reference pitch if your ensemble uses 432 Hz, 442 Hz, or another tuning standard.',
    ],
    supportedFormatsText: 'File Mode: browser-decoded audio formats. Live Mode: device microphone (explicit click required).',
    limitationsText: 'Polyphonic mixes contain many simultaneous notes; the analyzer reports the loudest instantaneous spectral peak.',
    privacyNote: `${LOCAL_AUDIO_PRIVACY} ${MIC_PRIVACY}`,
    formulaTitle: 'FFT Bin Frequency Mapping',
    formulaExpression: 'f = (Bin Index × Sample Rate) / FFT Size',
    formulaExplanation: 'At 48 kHz with an 8192-point FFT, each frequency bin covers ~5.86 Hz before parabolic interpolation.',
    practicalExample: {
      scenario: 'Checking a hum or resonant bass ring inside a vocal take.',
      inputs: ['Peak bin near 110 Hz', 'A4 = 440 Hz'],
      outcome: 'Identifies A2 (110.0 Hz) so you can apply a surgical EQ notch if desired.',
    },
    keyFeatures: [
      'Real-time 8192-point FFT dominant frequency detection',
      'Supports both uploaded audio files and opt-in live mic input',
      'Live nearest note name, octave, MIDI number, and cents offset',
      'Clean HiDPI Canvas spectrum visualization',
    ],
    relatedSlugs: ['audio-spectrum-analyzer', 'frequency-to-note', 'guitar-tuning-reference', 'microphone-test'],
    faqs: [
      {
        question: 'Does Live Mic mode record or upload my voice?',
        answer: 'Never. Live microphone audio flows strictly into an in-browser AnalyserNode and is discarded immediately.',
      },
    ],
    educationalHeading: 'Bridging Spectral Peaks and Musical Pitch',
    educationalParagraphs: [
      'Translating raw Hertz readings into familiar musical notes makes mixing and acoustics intuitive—whether you are tuning a kick drum fundamental or locating a room resonance ring.',
    ],
  },
  {
    slug: 'audio-waveform-visualizer',
    name: 'Audio Waveform Visualizer',
    shortTitle: 'Waveform Visualizer',
    category: 'music-analysis',
    secondaryCategories: ['audio-engineering'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Render crisp high-DPI waveforms from audio files with zoom, scroll, color themes, and PNG image export.',
    intro:
      'Inspect audio dynamics, transient peaks, and stereo structure visually—and export high-resolution waveform graphics as PNG images for previews or cover art.',
    seoTitle: 'Online Audio Waveform Visualizer & PNG Exporter — RajMusicBox',
    seoDescription:
      'Visualize uploaded audio waveforms in high resolution with zoom, color customization, playhead scrub, and instant PNG image export in your browser.',
    keywords: ['audio waveform visualizer', 'waveform generator', 'waveform png', 'sound wave viewer', 'audio visualizer'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'AudioWaveform',
    howItWorks:
      'Decodes the uploaded file to PCM float samples, calculates min/max amplitude buckets per pixel across your chosen zoom level, and paints a Retina-sharp Canvas graphic that exports cleanly via canvas.toBlob().',
    howToUse: [
      'Upload any browser-supported audio file.',
      'Adjust zoom (1× to 16×), scroll position, and waveform color theme.',
      'Play audio to watch the live playhead move across the waveform.',
      'Click Export PNG to save the crisp rendered waveform image.',
    ],
    supportedFormatsText: 'Input: browser-decoded audio formats. Export: High-DPI PNG image.',
    limitationsText: 'Very long multi-hour files take longer to decode in browser memory.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Peak Bucket Rendering',
    formulaExpression: 'Samples per Pixel = Visible Frames / Canvas Width (px)',
    formulaExplanation: 'Plotting true minimum and maximum values per column preserves transient spikes faithfully even when zoomed out.',
    practicalExample: {
      scenario: 'Exporting a clean waveform graphic for a podcast teaser thumbnail.',
      inputs: ['File: promo.wav (30 s)', 'Color: Electric Violet → Cyan'],
      outcome: 'Downloads a crisp transparent/themed high-DPI PNG waveform graphic.',
    },
    keyFeatures: [
      'HiDPI Retina Canvas waveform rendering with min/max peak accuracy',
      'Interactive 1×–16× zoom and pan scroll slider',
      'Multiple RajMusicBox brand gradient color palettes',
      'One-click PNG export and synchronized playback playhead',
    ],
    relatedSlugs: ['audio-spectrum-analyzer', 'audio-cutter', 'silence-detector', 'sound-wave-generator'],
    faqs: [
      {
        question: 'Can I save the waveform as an image?',
        answer: 'Yes. Click Export PNG anytime to save the currently zoomed view directly to your device.',
      },
    ],
    educationalHeading: 'Reading Audio Dynamics at a Glance',
    educationalParagraphs: [
      'Waveforms reveal structure instantly: tall thin spikes mark percussive transients, dense rectangular blocks indicate heavy compression or limiting, and flat horizontal lines reveal silence or dropouts.',
    ],
  },
  {
    slug: 'audio-spectrum-analyzer',
    name: 'Audio Spectrum Analyzer',
    shortTitle: 'Spectrum Analyzer',
    category: 'music-analysis',
    secondaryCategories: ['audio-engineering'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Real-time logarithmic FFT spectrum analyzer with peak hold and scrolling spectrogram view.',
    intro:
      'Visualize sub-bass, midrange, and high-frequency energy across 20 Hz to 20 kHz using an interactive Canvas FFT analyzer for uploaded files or opt-in live microphone input.',
    seoTitle: 'Online Audio Spectrum Analyzer (FFT & Spectrogram) — RajMusicBox',
    seoDescription:
      'Inspect audio frequency content from 20 Hz to 20 kHz with real-time FFT bars, peak hold, and spectrogram visualization in your browser.',
    keywords: ['audio spectrum analyzer', 'fft spectrum', 'spectrogram', 'frequency spectrum', 'rta analyzer', 'live spectrum'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: true,
    iconName: 'BarChart3',
    howItWorks:
      'Feeds real-time audio from either an uploaded file or explicit user-approved microphone stream into a Web Audio AnalyserNode, mapping linear FFT bins onto a human-perceived logarithmic frequency axis.',
    howToUse: [
      'Select Audio File or Live Microphone mode.',
      'Choose Spectrum Bars (with optional peak hold) or Scrolling Spectrogram view.',
      'Start playback or mic monitoring to inspect bass, midrange, and treble balance in real time.',
    ],
    supportedFormatsText: 'File Mode: browser-decoded audio formats. Live Mode: device microphone (explicit click required).',
    limitationsText: 'Device microphones roll off extreme sub-bass and ultrasonic frequencies based on hardware specs.',
    privacyNote: `${LOCAL_AUDIO_PRIVACY} ${MIC_PRIVACY}`,
    formulaTitle: 'Logarithmic Frequency Axis',
    formulaExpression: 'x(f) = width × log₁₀(f / 20) / log₁₀(20000 / 20)',
    formulaExplanation: 'Logarithmic scaling aligns visual spacing with human octave perception across three decades (20 Hz to 20 kHz).',
    practicalExample: {
      scenario: 'Checking if a podcast mix has muddy rumble below 80 Hz.',
      inputs: ['Mode: Audio File', 'FFT Size: 2048', 'Smoothing: 0.8'],
      outcome: 'Clearly visualizes low-end buildup under 80 Hz against speech fundamentals around 120–300 Hz.',
    },
    keyFeatures: [
      'Logarithmic 20 Hz–20 kHz FFT Real-Time Analyzer (RTA)',
      'Toggle between Spectrum Bars (with Peak Hold) and Scrolling Spectrogram',
      'Works with both uploaded files and opt-in microphone input',
      'Selectable FFT resolution (1024, 2048, 4096)',
    ],
    relatedSlugs: ['music-frequency-analyzer', 'audio-waveform-visualizer', 'audio-noise-level-analyzer', 'sound-wave-generator'],
    faqs: [
      {
        question: 'What is the difference between Spectrum and Spectrogram?',
        answer:
          'Spectrum shows live amplitude by frequency at this instant. Spectrogram scrolls time left-to-right using color brightness to reveal how frequencies evolve.',
      },
    ],
    educationalHeading: 'Why Logarithmic Frequency Scales Matter',
    educationalParagraphs: [
      'Humans hear pitch logarithmically—one octave from 100 Hz to 200 Hz sounds just as wide musically as 1,000 Hz to 2,000 Hz. Logarithmic analyzers prevent the lower half of the musical spectrum from cramming into the left edge.',
    ],
  },
  {
    slug: 'song-duration-calculator',
    name: 'Audio Duration Calculator',
    shortTitle: 'Audio Duration',
    category: 'music-analysis',
    secondaryCategories: ['music-production', 'tempo-and-rhythm'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Calculate exact track length from bars & BPM OR inspect exact duration directly from an uploaded audio file.',
    intro:
      'Plan song arrangements from bar counts, BPM, and time signature—or upload an audio file to read its exact millisecond runtime, sample count, and frame duration locally.',
    seoTitle: 'Audio Duration Calculator (Bars/BPM & File Length) — RajMusicBox',
    seoDescription:
      'Calculate exact song duration from musical bars, BPM, and time signature—or inspect exact duration directly from any uploaded audio file.',
    keywords: ['audio duration calculator', 'song duration calculator', 'bars to seconds', 'track length', 'bpm to time', 'file duration'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: false,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Clock',
    howItWorks:
      'In Bars & BPM mode, multiplies measures by quarter-note beats per bar and divides by tempo. In Audio File mode, decodes the file locally to read exact AudioBuffer.duration and total frame count.',
    howToUse: [
      'Switch between "Bars & BPM" calculator mode or "Inspect Audio File" mode.',
      'For Bars & BPM, enter bar count, tempo, and time signature (e.g., 4/4, 3/4, 6/8).',
      'For Audio File, upload a track to read exact HH:MM:SS.mmm duration, sample rate, and channel count.',
    ],
    supportedFormatsText: 'Calculator works without files. File Inspector reads browser-decoded WAV, MP3, OGG, FLAC, AAC, M4A, WebM.',
    limitationsText: 'When a song changes tempo midway, calculate each tempo section separately and sum them.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Song Length from Bars, Beats, and BPM',
    formulaExpression: 'Duration (s) = (Bars × Beats per Bar × 60) / BPM',
    formulaExplanation: 'Multiplies total beats (adjusted when using denominator units) by 60 seconds and divides by BPM.',
    practicalExample: {
      scenario: 'A 96-bar arrangement in 4/4 time at 128 BPM.',
      inputs: ['Bars: 96', 'BPM: 128', 'Time Signature: 4/4'],
      outcome: 'Total beats = 384 → exactly 180.00 seconds (03:00).',
    },
    keyFeatures: [
      'Dual mode: Bars & BPM math AND real uploaded audio file duration inspector',
      'Supports 4/4, 3/4, 6/8, 5/4, 7/8, and custom time signatures',
      'Formats output in MM:SS, HH:MM:SS, exact milliseconds, and seconds per bar',
      'One-click copy summary',
    ],
    relatedSlugs: ['playlist-duration-calculator', 'tempo-converter', 'audio-sample-rate-calculator', 'bpm-counter'],
    faqs: [
      {
        question: 'Can I measure exact millisecond length of an MP3 or WAV?',
        answer: 'Yes. Switch to the "Inspect Audio File" tab to decode any audio file locally and inspect exact duration to the millisecond.',
      },
    ],
    educationalHeading: 'Structuring Arrangements and Film Cues by Bar Count',
    educationalParagraphs: [
      'Knowing how musical bars translate to clock seconds ensures commercial cues, intro hooks, and transitions land right on target without awkward fade-outs.',
    ],
  },
  {
    slug: 'silence-detector',
    name: 'Silence Detector',
    shortTitle: 'Silence Detector',
    category: 'music-analysis',
    secondaryCategories: ['audio-editing', 'audio-engineering'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Scan audio files for silent pauses with customizable dB threshold and minimum duration; export timestamps.',
    intro:
      'Automatically locate long pauses, dead air, or drop-outs inside podcasts, voiceovers, interviews, or live recordings—visualized right on the waveform with CSV/JSON timestamp export.',
    seoTitle: 'Online Audio Silence Detector & Pause Finder — RajMusicBox',
    seoDescription:
      'Detect silent segments inside uploaded audio files with adjustable dB threshold and duration. View highlights on waveform and export CSV/JSON timestamps.',
    keywords: ['silence detector', 'find silence audio', 'dead air detector', 'podcast silence finder', 'audio pause analyzer'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'VolumeX',
    howItWorks:
      'Scans decoded PCM audio in 20 ms windows across all channels, flagging every contiguous block whose peak amplitude stays below your dB threshold for at least the minimum silence duration.',
    howToUse: [
      'Upload an audio file to load its waveform.',
      'Adjust the Silence Threshold (dB) and Minimum Silence Duration (seconds).',
      'Inspect highlighted pink regions on the waveform and the timestamp table.',
      'Copy timestamps or export them as CSV.',
    ],
    supportedFormatsText: 'Input: browser-decoded WAV, MP3, OGG, FLAC, AAC, M4A, WebM.',
    limitationsText: 'Very noisy room recordings may require raising the threshold (e.g., −28 dB to −32 dB) so hiss counts as silence.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Windowed Silence Detection',
    formulaExpression: 'max(|sample|) < 10^(Threshold dB / 20)  for Δt ≥ Min Duration',
    formulaExplanation: 'Evaluating maximum absolute sample amplitude across 20 ms frames catches dropouts accurately.',
    practicalExample: {
      scenario: 'Finding dead pauses longer than 1.2 seconds in a podcast track.',
      inputs: ['Threshold: −40 dB', 'Minimum Duration: 1.2 s'],
      outcome: 'Lists every start time, end time, duration, and total silence percentage with CSV export.',
    },
    keyFeatures: [
      'Adjustable dB threshold (−70 dB to −10 dB) and minimum duration',
      'Highlights detected pauses directly on the Canvas waveform',
      'Calculates total silent time and speech/music density percentage',
      'One-click CSV export and clipboard copy',
    ],
    relatedSlugs: ['audio-trimmer', 'audio-cutter', 'audio-noise-level-analyzer', 'audio-waveform-visualizer'],
    faqs: [
      {
        question: 'Why did it miss quiet pauses with air-conditioning hum?',
        answer:
          'Background noise sits above −45 dB. Raise the threshold slider closer to −30 dB until the hum falls below threshold.',
      },
    ],
    educationalHeading: 'Speeding Up Podcast & Dialogue Editing',
    educationalParagraphs: [
      'Spotting silence percentages and exact pause timestamps helps editors tighten conversations cleanly and verify whether a live recording dropped signal mid-take.',
    ],
  },

  // ==========================================
  // C. MUSIC CREATION AND THEORY TOOLS (8)
  // ==========================================
  {
    slug: 'chord-progression-generator',
    name: 'Chord Progression Generator',
    shortTitle: 'Chord Progressions',
    category: 'music-theory',
    secondaryCategories: ['guitar-and-piano', 'music-production'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Generate musical chord progressions by key, scale, and style with Web Audio playback and Roman numerals.',
    intro:
      'Spark song ideas instantly. Pick any key and style mood—Pop, Lo-Fi, Jazz, Rock, Ballad, or Cinematic—audition chords straight through your speakers, and copy chord charts cleanly.',
    seoTitle: 'Chord Progression Generator with Audio Playback — RajMusicBox',
    seoDescription:
      'Generate diatonic chord progressions in any key and mood with Roman numerals, chord notes, Web Audio playback, and randomizer on RajMusicBox.',
    keywords: ['chord progression generator', 'song chord maker', 'roman numeral chords', 'diatonic progressions', 'music songwriting'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Sparkles',
    howItWorks:
      'Builds properly spelled diatonic triads and optional 7th chords from your selected key signature and maps curated Roman numeral progressions across genres, synthesized live with Web Audio oscillators.',
    howToUse: [
      'Select your Root Note and Mode (Major or Natural Minor).',
      'Pick a progression mood or click Randomize for fresh ideas.',
      'Toggle 7th extensions if you want richer jazz/lo-fi voicings.',
      'Click Play Progression to hear each chord in time, or Copy Chart.',
    ],
    supportedFormatsText: 'Interactive browser synthesizer — no upload needed.',
    limitationsText: 'Uses triads/7th chords voiced in root position; experiment with inversions in your instrument or DAW.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Roman Numeral Harmony',
    formulaExpression: 'Major: I · ii · iii · IV · V · vi · vii°  |  Minor: i · ii° · III · iv · v · VI · VII',
    formulaExplanation: 'Roman numerals represent harmonic function relative to the tonic, allowing instant transposition across all 12 keys.',
    practicalExample: {
      scenario: 'Writing an uplifting pop chorus in G Major.',
      inputs: ['Key: G Major', 'Progression: I – V – vi – IV'],
      outcome: 'Outputs G – D – Em – C with individual chord tones and live playback at your chosen BPM.',
    },
    keyFeatures: [
      'Curated progressions for Pop, Rock, Jazz, Lo-Fi, Ballad, Blues, and Cinematic',
      'Proper enharmonic spelling for all 12 keys (Major & Minor)',
      'Optional 7th chord extensions and adjustable playback BPM',
      'Randomize button, live Web Audio playback, and one-click copy',
    ],
    relatedSlugs: ['music-key-calculator', 'chord-finder', 'chord-transposer', 'metronome'],
    faqs: [
      {
        question: 'Can I use these generated progressions commercially in my songs?',
        answer: 'Yes. Standard diatonic chord progressions are fundamental public musical structures.',
      },
    ],
    educationalHeading: 'Why Roman Numerals Unlock Fast Songwriting',
    educationalParagraphs: [
      'Thinking in I–V–vi–IV instead of fixed chord names lets you move a song to fit any singer’s vocal range immediately while keeping its emotional arc intact.',
    ],
  },
  {
    slug: 'music-key-calculator',
    name: 'Music Scale Finder',
    shortTitle: 'Scale Finder',
    category: 'music-theory',
    secondaryCategories: ['guitar-and-piano', 'music-production'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Explore Major, Minor, Harmonic, Melodic, Pentatonic, Blues, and Greek modes with diatonic triads and audio preview.',
    intro:
      'Look up any musical scale, mode, key signature, relative key, and diatonic chord family with accurate theoretical note spelling and Web Audio playback.',
    seoTitle: 'Music Scale Finder & Key Calculator (Modes, Chords & Signatures) — RajMusicBox',
    seoDescription:
      'Find notes, intervals, diatonic chords, relative keys, and key signatures for Major, Minor, Pentatonic, Blues, and church modes on RajMusicBox.',
    keywords: ['music scale finder', 'music key calculator', 'scale notes', 'pentatonic scale', 'blues scale', 'modes', 'key signature', 'diatonic chords'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: false,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'KeyRound',
    howItWorks:
      'Constructs exact scale degrees from semitone step intervals starting on your chosen tonic note, applying proper key signature spelling for diatonic keys and auditioning the scale via Web Audio.',
    howToUse: [
      'Select your root note (including sharp and flat enharmonic choices).',
      'Choose a scale or mode (Major, Natural/Harmonic/Melodic Minor, Pentatonic, Blues, Dorian, Phrygian, Lydian, Mixolydian, Locrian).',
      'Inspect every scale degree, semitone formula, relative key, and diatonic triads (for 7-note keys).',
      'Click Play Scale to hear the ascending scale through your speakers.',
    ],
    supportedFormatsText: 'Manual music theory reference tool — no audio file upload required.',
    limitationsText: 'For analyzing uploaded audio files automatically, use our Key Finder tool instead.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Core Scale Step Formulas',
    formulaExpression: 'Major: W-W-H-W-W-W-H | Minor: W-H-W-W-H-W-W | Minor Pent.: 3-2-2-3-2',
    formulaExplanation: 'Whole steps (W = 2 semitones) and half steps (H = 1 semitone) define the color and interval feel of every mode.',
    practicalExample: {
      scenario: 'Exploring chords and notes in E♭ Major.',
      inputs: ['Root: E♭', 'Scale: Major'],
      outcome: 'E♭ – F – G – A♭ – B♭ – C – D (3 flats; relative minor C Minor; triads E♭, Fm, Gm, A♭, B♭, Cm, D°).',
    },
    keyFeatures: [
      '12 scales & modes: Major, Natural/Harmonic/Melodic Minor, Pentatonics, Blues & Greek modes',
      'Proper enharmonic spelling for sharp and flat key signatures',
      'Diatonic triad table with Roman numeral functions',
      'Built-in Web Audio scale audition and copy summary',
    ],
    relatedSlugs: ['key-finder', 'chord-progression-generator', 'chord-finder', 'musical-interval-calculator'],
    faqs: [
      {
        question: 'Does this tool detect keys from MP3 files?',
        answer:
          'No—this is a manual scale and key reference. To estimate the key of an uploaded audio file, use the Key Finder tool.',
      },
    ],
    educationalHeading: 'Navigating Modes, Pentatonics & Key Signatures',
    educationalParagraphs: [
      'Major and natural minor scales anchor Western harmony, while pentatonic and blues scales remove half-step tensions for fluid soloing. Greek modes like Dorian (minor with raised 6th) and Mixolydian (major with flat 7th) offer distinct colors without leaving familiar diatonic patterns.',
    ],
  },
  {
    slug: 'chord-finder',
    name: 'Chord Finder',
    shortTitle: 'Chord Finder',
    category: 'music-theory',
    secondaryCategories: ['guitar-and-piano'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Click notes on an interactive piano keyboard to identify exact chords, inversions, intervals, and audition sound.',
    intro:
      'Press any combination of notes on the 2-octave keyboard to immediately identify matching major, minor, diminished, augmented, suspended, and 7th/9th chords—plus inversions.',
    seoTitle: 'Interactive Chord Finder & Reverse Chord Lookup — RajMusicBox',
    seoDescription:
      'Identify chords and inversions by clicking notes on an interactive piano keyboard. Includes interval breakdowns and Web Audio chord playback.',
    keywords: ['chord finder', 'reverse chord finder', 'piano chord identifier', 'chord lookup', 'what chord is this'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Music4',
    howItWorks:
      'Normalizes your selected MIDI notes into pitch classes modulo 12, compares intervals against a comprehensive chord formula library across every possible root, and ranks exact root-position matches and slash inversions.',
    howToUse: [
      'Click keys on the interactive 2-octave piano (click again to deselect).',
      'Inspect matching chord names, root vs inversion labels, and interval formulas.',
      'Click Play Chord to hear your selected voicing together.',
      'Press Clear to start a new chord lookup.',
    ],
    supportedFormatsText: 'Interactive keyboard & Web Audio synthesizer.',
    limitationsText: 'Detects standard triads, suspended chords, sixths, sevenths, add9, and power chords (5th).',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Chord Interval Templates (Semitones from Root)',
    formulaExpression: 'Major: [0,4,7] | Minor: [0,3,7] | Maj7: [0,4,7,11] | m7: [0,3,7,10]',
    formulaExplanation: 'Checking every active pitch class as a potential root automatically reveals inversions and enharmonic equivalents (like Am7 / C6).',
    practicalExample: {
      scenario: 'Identifying the notes E, G, C played together.',
      inputs: ['Selected: E4, G4, C5'],
      outcome: 'Identifies C Major (1st inversion: C/E) with intervals 1 – 3 – 5.',
    },
    keyFeatures: [
      'Interactive 2-octave playable piano keyboard',
      'Identifies exact matches, slash inversions, and enharmonic relatives',
      'Displays semitone intervals and pitch-class breakdown',
      'Play selected notes individually or together as a chord',
    ],
    relatedSlugs: ['chord-progression-generator', 'chord-transposer', 'music-key-calculator', 'musical-interval-calculator'],
    faqs: [
      {
        question: 'Why does clicking C, E, G, A match both C6 and Am7?',
        answer:
          'C6 and A minor 7 share the exact same four pitches. The lowest note you selected usually indicates which chord name fits best (slash chord context).',
      },
    ],
    educationalHeading: 'Recognizing Chords by Interval Structure',
    educationalParagraphs: [
      'Reverse chord lookup helps pianists, guitarists, and producers name unfamiliar voicings found by ear—building intuition for how inversions, suspended tones, and extensions reshape harmonic color.',
    ],
  },
  {
    slug: 'chord-transposer',
    name: 'Chord Transposer',
    shortTitle: 'Chord Transposer',
    category: 'music-theory',
    secondaryCategories: ['guitar-and-piano'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Transpose chord charts and lyric sheets up or down by semitones or target key while preserving formatting.',
    intro:
      'Shift any song chart or chord progression to match a singer’s vocal range or capo fret—preserving lyrics, line alignment, slash bass notes, and chord extensions.',
    seoTitle: 'Online Chord Transposer (Semitones & Key Shift) — RajMusicBox',
    seoDescription:
      'Transpose chords and lyric sheets accurately up or down by semitones or target key, keeping slash chords and extensions intact.',
    keywords: ['chord transposer', 'transpose chords', 'key changer', 'capo transposer', 'song chart transposer'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'ArrowLeftRight',
    howItWorks:
      'Uses a context-aware chord regex parser that recognizes standard chord lines, root notes, accidentals (#/b), quality suffixes (m, maj7, sus4, add9, dim, aug), and slash bass notes (/F#), shifting each pitch modulo 12 cleanly.',
    howToUse: [
      'Paste a chord progression or full chord-over-lyrics chart (or click Load Example).',
      'Shift semitones with − / + buttons or pick Original Key → Target Key.',
      'Choose sharp (♯) or flat (♭) output spelling preference.',
      'Copy the transposed chart directly to your rehearsal sheet.',
    ],
    supportedFormatsText: 'Plain text chord charts and chord-over-lyric sheets.',
    limitationsText: 'Ambiguous standalone words like "A" inside lyric sentences are ignored when a line is clearly prose rather than a chord line.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Modular Chromatic Transposition',
    formulaExpression: 'New Pitch = (Old Pitch Index + Semitones + 12) mod 12',
    formulaExplanation: 'Both chord roots and slash bass notes shift together by the exact same semitone offset.',
    practicalExample: {
      scenario: 'Transposing a song from G Major up +2 semitones to A Major.',
      inputs: ['Input: G  D/F#  Em7  Cadd9', 'Shift: +2 semitones'],
      outcome: 'Outputs: A  E/G#  F#m7  Dadd9.',
    },
    keyFeatures: [
      'Preserves line spacing, chord suffixes, and slash bass chords',
      'Supports both semitone step shifting (−12 to +12) and Key-to-Key mapping',
      'Selectable Sharp (#) or Flat (b) spelling preference',
      'Instant copy button and sample song preset',
    ],
    relatedSlugs: ['chord-finder', 'chord-progression-generator', 'music-key-calculator', 'guitar-tuning-reference'],
    faqs: [
      {
        question: 'Does it transpose slash chords like D/F# or C/G correctly?',
        answer: 'Yes. Both the main chord root and the bass note after the slash shift identically.',
      },
    ],
    educationalHeading: 'Transposing for Vocalists and Guitar Capos',
    educationalParagraphs: [
      'Moving a chord chart down by 2–4 semitones brings high choruses comfortably into a singer’s sweet spot. On guitar, transposing down by the fret number shows which open chord shapes to play with a capo.',
    ],
  },
  {
    slug: 'guitar-tuning-reference',
    name: 'Guitar Tuning Reference',
    shortTitle: 'Guitar Tuning',
    category: 'music-theory',
    secondaryCategories: ['guitar-and-piano', 'recording-and-sound'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Play reference tones for Standard, Drop D, Half-Step Down, Open G, DADGAD, and Bass—plus optional live mic tuner.',
    intro:
      'Tune acoustic, electric, 7-string, or bass guitars by ear using plucked Web Audio reference strings, or enable the opt-in live microphone pitch tuner to check cents accuracy.',
    seoTitle: 'Guitar Tuning Reference & Live Pitch Tuner — RajMusicBox',
    seoDescription:
      'Tune guitars with plucked reference tones for Standard, Drop D, Eb, Open G, DADGAD, and Bass plus an optional browser microphone pitch tuner.',
    keywords: ['guitar tuning reference', 'guitar tuner', 'standard tuning hz', 'drop d tuner', 'dadgad tuning', 'bass tuner'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: true,
    iconName: 'Guitar',
    howItWorks:
      'Reference mode synthesizes warm plucked string tones using filtered sawtooth + triangle oscillators at exact 12-TET frequencies. Optional Live Mic mode runs autocorrelation pitch detection locally to show real-time Hz and cents offset.',
    howToUse: [
      'Select a tuning preset (Standard E, Drop D, Half-Step Down E♭, Open G, Open D, DADGAD, 7-String, or 4-String Bass).',
      'Click any string button to hear its plucked pitch and view exact Hz & MIDI number.',
      'Optionally adjust A4 reference pitch (e.g., 440 Hz or 442 Hz).',
      'Or click Start Mic Tuner to measure live string pitch with explicit microphone permission.',
    ],
    supportedFormatsText: 'Web Audio plucked tone synthesis + optional live microphone input.',
    limitationsText: 'Live microphone tuning works best in a quiet room on one ringing string at a time.',
    privacyNote: MIC_PRIVACY,
    formulaTitle: 'Standard Guitar String Frequencies (A4 = 440 Hz)',
    formulaExpression: 'E2 82.41 · A2 110.00 · D3 146.83 · G3 196.00 · B3 246.94 · E4 329.63 Hz',
    formulaExplanation: 'Every frequency scales proportionally when adjusting the A4 reference tuning.',
    practicalExample: {
      scenario: 'Dropping the low E string to D for Drop D tuning.',
      inputs: ['Tuning: Drop D', 'String 6: D2'],
      outcome: 'Exact target pitch drops 2 semitones from 82.41 Hz (E2) to 73.42 Hz (D2).',
    },
    keyFeatures: [
      '8 tuning presets covering Guitar, Alternate Tunings, 7-String, and Bass',
      'Realistic filtered plucked string Web Audio reference tones',
      'Optional live autocorrelation microphone pitch meter (−50 to +50 cents)',
      'Adjustable A4 reference pitch (415–466 Hz)',
    ],
    relatedSlugs: ['frequency-to-note', 'microphone-test', 'music-frequency-analyzer', 'metronome'],
    faqs: [
      {
        question: 'Does the microphone tuner run automatically when I open the page?',
        answer: 'No. Microphone permission is only requested when you explicitly click "Start Mic Tuner".',
      },
    ],
    educationalHeading: 'Tuning by Ear vs. Chromatic Pitch Detection',
    educationalParagraphs: [
      'Listening to plucked reference tones strengthens relative pitch and trains your ear to hear acoustic beating slow down as strings lock into unison. Pairing ear tuning with the live cents gauge verifies dead-on intonation.',
    ],
  },
  {
    slug: 'metronome',
    name: 'Metronome',
    shortTitle: 'Metronome',
    category: 'music-theory',
    secondaryCategories: ['tempo-and-rhythm', 'music-practice', 'guitar-and-piano'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Drift-free Web Audio API metronome with accents, time signatures, and selectable click tones.',
    intro:
      'Practice scales, drum rudiments, and tight studio takes with a precision Web Audio API metronome. Customize BPM, beats per measure, first-beat accents, click timbre, and output volume without timing drift.',
    seoTitle: 'Free Online Metronome with Web Audio Precision — RajMusicBox',
    seoDescription:
      'Stay locked in time with the RajMusicBox online metronome. Features Web Audio API scheduling, custom time signatures, accented downbeats, and volume control.',
    keywords: ['metronome', 'online metronome', 'click track', 'time signature', 'practice rhythm', 'web audio'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: false,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Gauge',
    howItWorks:
      'Schedules every synthesized click ahead of time directly on the Web Audio API hardware clock (AudioContext.currentTime) using a lookahead queue—avoiding visual timer jitter completely.',
    howToUse: [
      'Set your tempo (30 to 300 BPM) via slider, numeric box, or quick increment buttons.',
      'Select a time signature preset (4/4, 3/4, 6/8, etc.) or custom beats per measure.',
      'Choose click timbre, toggle the accented Beat 1 downbeat, and adjust volume.',
      'Click Start (or press Spacebar) to begin the precision click.',
    ],
    supportedFormatsText: 'Built-in Web Audio API click synthesizer — no file downloads required.',
    limitationsText: 'Ensure your mobile device mute switch is disabled and media volume is turned up.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Audio-Clock Beat Scheduling',
    formulaExpression: 'Beat Period (s) = 60 / BPM',
    formulaExplanation: 'Direct AudioContext hardware clock scheduling yields sub-millisecond stability even under UI load.',
    practicalExample: {
      scenario: 'Guitar alternate-picking practice in 3/4 waltz meter.',
      inputs: ['96 BPM', '3/4', 'Accent Beat 1: On'],
      outcome: 'Triggers an accented click every 1.875s bar (0.625s per beat).',
    },
    keyFeatures: [
      'Drift-free Web Audio API lookahead clock scheduler',
      '30–300 BPM range with fine +/-1 and +/-5 buttons',
      'Custom 1–16 beats per measure with first-beat accent toggle',
      'Three synthesized click sounds and live visual beat indicators',
    ],
    relatedSlugs: ['bpm-counter', 'practice-time-tracker', 'bpm-finder', 'tempo-converter'],
    faqs: [
      {
        question: 'Why does this metronome avoid MP3 loops?',
        answer: 'Hardware-clocked oscillator synthesis eliminates loop seams, loading delay, and jitter when changing BPM live.',
      },
    ],
    educationalHeading: 'Building Internal Time with a Precision Click',
    educationalParagraphs: [
      'Practicing slow at 60–70% of target speed and nudging up by 4–6 BPM builds accurate muscle memory cleanly. Try accenting off-beats or muting Beat 1 to deepen rhythmic independence.',
    ],
  },
  {
    slug: 'frequency-to-note',
    name: 'Musical Note Frequency Calculator',
    shortTitle: 'Note Frequency',
    category: 'music-theory',
    secondaryCategories: ['audio-engineering', 'guitar-and-piano'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Convert bidirectionally between frequency (Hz) and musical note/octave with cents offset, MIDI number, and wavelength.',
    intro:
      'Translate Hz frequencies into exact musical notes with cents deviation—or pick any note and octave to calculate its exact frequency in Hertz under customizable A4 concert pitch.',
    seoTitle: 'Musical Note Frequency Calculator (Hz ↔ Note & MIDI) — RajMusicBox',
    seoDescription:
      'Convert frequency in Hz to musical notes and cents deviation—or look up exact Hz frequencies for any note and octave with customizable A4 pitch.',
    keywords: ['musical note frequency calculator', 'frequency to note', 'note to hz', 'hz to note', 'cents deviation', 'a440', 'midi note'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: false,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Waves',
    howItWorks:
      'Uses exact 12-tone equal temperament logarithmic equations anchored to your selectable A4 reference (default 440 Hz, adjustable 415–466 Hz) plus 343 m/s acoustic wavelength estimation.',
    howToUse: [
      'Enter any frequency in Hz (20–20,000 Hz) OR click any note/octave selector in Note → Hz mode.',
      'Adjust the A4 reference pitch if working with 432 Hz, 442 Hz, or Baroque 415 Hz.',
      'Read exact pitch, cents flat/sharp, MIDI note, target Hz, and acoustic wavelength.',
      'Click Play Tone to audition the pitch via Web Audio.',
    ],
    supportedFormatsText: 'Interactive acoustic calculator with Web Audio tone playback.',
    limitationsText: 'Wavelength assumes speed of sound in dry air at 20 °C (~343 m/s).',
    privacyNote: CALC_PRIVACY,
    formulaTitle: '12-Tone Equal Temperament Pitch Formula',
    formulaExpression: 'f = f_A4 × 2^((MIDI − 69) / 12)  |  MIDI = 69 + 12 × log₂(f / f_A4)',
    formulaExplanation: 'Each octave doubles frequency and splits logarithmically into 12 equal semitones (100 cents each).',
    practicalExample: {
      scenario: 'Finding the note closest to a 112 Hz room mode resonance.',
      inputs: ['Frequency: 112 Hz', 'A4: 440 Hz'],
      outcome: 'Nearest note: A2 (110.00 Hz), MIDI 45, sharp by +31.19 cents.',
    },
    keyFeatures: [
      'Bidirectional Hz → Note and Note → Hz calculation',
      'Customizable A4 reference tuning (415–466 Hz)',
      'Visual cents deviation gauge with explicit Flat / In Tune / Sharp labels',
      'Displays MIDI note number, acoustic wavelength, and tone preview',
    ],
    relatedSlugs: ['music-frequency-analyzer', 'musical-interval-calculator', 'guitar-tuning-reference', 'tone-generator'],
    faqs: [
      {
        question: 'What is a cent in pitch measurement?',
        answer: 'One cent equals 1/100th of a semitone (1/1200th of an octave). 0 cents indicates exact equal-tempered pitch.',
      },
    ],
    educationalHeading: 'Connecting Acoustics (Hz) with Musical Pitch',
    educationalParagraphs: [
      'Knowing that low E2 on guitar vibrates at 82.41 Hz or Middle C4 at 261.63 Hz lets engineers tune drums to key and apply surgical EQ cuts effortlessly.',
    ],
  },
  {
    slug: 'musical-interval-calculator',
    name: 'Music Interval Calculator',
    shortTitle: 'Interval Calculator',
    category: 'music-theory',
    secondaryCategories: ['guitar-and-piano'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Measure semitone distance, interval name, inversion, consonance, and frequency ratio between any two notes.',
    intro:
      'Compare any two musical notes across octaves—including sharp and flat enharmonic spellings—to inspect semitone distance, simple and compound interval names, inversions, and ratios.',
    seoTitle: 'Music Interval Calculator (Semitones & Ratios) — RajMusicBox',
    seoDescription:
      'Calculate exact semitone distance, interval name, inversion, consonance, and frequency ratio between any two musical notes online at RajMusicBox.',
    keywords: ['music interval calculator', 'musical interval calculator', 'semitone distance', 'note interval', 'chord intervals'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: true,
    recentlyAdded: false,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'GitCompareArrows',
    howItWorks:
      'Maps both chosen notes and octaves to standard MIDI indices (C4 = 60, A4 = 69), computes direction and absolute chromatic span, and calculates equal-temperament ratio 2^(n/12).',
    howToUse: [
      'Pick the first note pitch class and octave.',
      'Pick the second note pitch class and octave.',
      'Read semitone distance, direction, interval name, inversion, and frequency ratio.',
      'Click Play Interval to hear both notes back to back.',
    ],
    supportedFormatsText: 'Interactive music theory tool with Web Audio playback.',
    limitationsText: 'Interval names follow standard 12-tone equal temperament class spacing.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Semitone Distance & Frequency Ratio',
    formulaExpression: 'Semitones = |MIDI₂ − MIDI₁|  |  Ratio = 2^(Semitones / 12)',
    formulaExplanation: 'Inverting an interval inside one octave always sums to 12 semitones (e.g., P5 + P4 = 7 + 5 = 12).',
    practicalExample: {
      scenario: 'Checking a vocal leap from G4 up to E5.',
      inputs: ['First: G4 (MIDI 67)', 'Second: E5 (MIDI 76)'],
      outcome: '9 ascending semitones — Major 6th (M6), equal-temp ratio 1.6818:1 (near 5:3).',
    },
    keyFeatures: [
      '17-option enharmonic pitch selector (natural, sharp, flat)',
      'Simple and compound intervals up to double octave and beyond',
      'Equal-temperament and just-intonation ratio reference',
      'Swap notes, copy summary, and Web Audio audition',
    ],
    relatedSlugs: ['music-key-calculator', 'chord-finder', 'frequency-to-note', 'chord-transposer'],
    faqs: [
      {
        question: 'What is a compound interval?',
        answer: 'Any interval wider than one octave (12 semitones), such as a Major 9th (14 semitones) or Major 13th (21 semitones).',
      },
    ],
    educationalHeading: 'Intervals: The Building Blocks of Chords and Melodies',
    educationalParagraphs: [
      'Every chord and melody relies on interval distance rather than absolute pitch. Recognizing intervals by sight and sound dramatically accelerates improvisation, arranging, and ear training.',
    ],
  },

  // ==========================================
  // D. RECORDING AND SOUND TOOLS (6)
  // ==========================================
  {
    slug: 'online-voice-recorder',
    name: 'Online Voice Recorder',
    shortTitle: 'Voice Recorder',
    category: 'recording-and-sound',
    secondaryCategories: ['music-practice', 'music-production'],
    toolType: 'recording',
    catalogPrimary: true,
    shortDescription: 'Record voice memos, song ideas, or demos right in your browser with live level meter and WAV/WebM export.',
    intro:
      'Capture quick vocal melodies, instrument sketches, or podcast notes locally without installing software. Explicit mic permission, pause/resume controls, live waveform level meter, and lossless WAV download.',
    seoTitle: 'Free Online Voice Recorder (Private Browser Recording) — RajMusicBox',
    seoDescription:
      'Record audio privately in your browser with live waveform meter, pause/resume, playback preview, and instant WAV or WebM download.',
    keywords: ['online voice recorder', 'browser recorder', 'mic recorder', 'audio recorder', 'record voice wav'],
    formats: ['WAV', 'WebM', 'OGG'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: true,
    iconName: 'Mic',
    howItWorks:
      'Requests microphone access only after you click Record. Audio is captured via the MediaRecorder API with live Web Audio level monitoring, then converted into a downloadable browser recording—with an optional local decode-to-WAV export.',
    howToUse: [
      'Select your microphone if multiple inputs exist, and optionally disable echo cancellation/noise suppression for music.',
      'Click Start Recording and allow browser microphone permission.',
      'Watch the live level meter, pause or resume as needed, then click Stop.',
      'Preview your recording and download as native WebM/OGG/MP4 or convert directly to lossless WAV.',
    ],
    supportedFormatsText: 'Downloads native MediaRecorder format (WebM/Opus, OGG, or MP4 depending on browser) plus optional lossless WAV export.',
    limitationsText: 'Requires a modern browser with microphone permission granted on HTTPS or localhost.',
    privacyNote: MIC_PRIVACY,
    formulaTitle: 'Local Capture & Storage',
    formulaExpression: '16-bit / 48 kHz Mono WAV ≈ 5.76 MB / minute',
    formulaExplanation: 'Recordings reside strictly in temporary browser memory until downloaded or cleared.',
    practicalExample: {
      scenario: 'Humming a quick melody idea during a commute or desk session.',
      inputs: ['Input: Built-in Mic', 'Format: Lossless WAV export'],
      outcome: 'Captures clean mono audio locally with immediate preview and download.',
    },
    keyFeatures: [
      'Explicit permission request with clear error handling',
      'Live animated Canvas waveform and clipping monitor',
      'Pause, Resume, Stop, Discard, and multiple takes list',
      'Export native recording OR one-click lossless WAV conversion',
    ],
    relatedSlugs: ['microphone-test', 'audio-trimmer', 'audio-volume-changer', 'audio-noise-level-analyzer'],
    faqs: [
      {
        question: 'Should I turn off Echo Cancellation when recording guitar or singing?',
        answer:
          'Yes! Browser voice-processing flags (Echo Cancellation, Noise Suppression, Auto Gain) help calls sound clear, but disabling them gives cleaner, more natural musical recordings.',
      },
    ],
    educationalHeading: 'Tips for Cleaner Browser Recordings',
    educationalParagraphs: [
      'Stay 15–20 cm from the microphone, watch the level meter so peaks stay comfortably below red clipping, and choose a quiet room away from laptop fan noise.',
    ],
  },
  {
    slug: 'microphone-test',
    name: 'Microphone Test',
    shortTitle: 'Microphone Test',
    category: 'recording-and-sound',
    secondaryCategories: ['audio-engineering'],
    toolType: 'recording',
    catalogPrimary: true,
    shortDescription: 'Test any microphone safely with live dBFS meter, waveform oscilloscope, device info, and clipping detector.',
    intro:
      'Verify your microphone is connected, unmuted, and free from distortion before a call, stream, or recording session. Requests permission only when you click Start Test.',
    seoTitle: 'Online Microphone Test — Live Level & Waveform Check | RajMusicBox',
    seoDescription:
      'Test your microphone online with real-time dBFS level metering, live waveform oscilloscope, clipping detection, and device diagnostics.',
    keywords: ['microphone test', 'mic test online', 'check mic', 'mic level meter', 'webcam mic check', 'clipping test'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: true,
    iconName: 'Mic',
    howItWorks:
      'Connects your chosen microphone stream directly to a local Web Audio AnalyserNode to render live time-domain waveform and compute RMS/Peak dBFS levels without saving or recording any audio.',
    howToUse: [
      'Click Start Microphone Test and grant browser permission.',
      'Select your preferred input device if you have multiple microphones.',
      'Speak or clap normally and check the live dBFS level bar, waveform, and Peak Clipping indicator.',
      'Click Stop Test to release the microphone hardware completely.',
    ],
    supportedFormatsText: 'Live device microphone stream — zero recording or file storage.',
    limitationsText: 'Requires HTTPS/localhost and explicit user permission.',
    privacyNote: 'Never records or transmits microphone input. Audio is analyzed strictly in real time and immediately discarded when you click Stop.',
    formulaTitle: 'Digital Full-Scale Level (dBFS)',
    formulaExpression: 'dBFS = 20 × log₁₀(RMS Amplitude)',
    formulaExplanation: '0 dBFS represents maximum digital level before clipping; healthy speech peaks usually sit between −12 and −3 dBFS.',
    practicalExample: {
      scenario: 'Testing a USB condenser mic before recording a podcast.',
      inputs: ['Device: USB Condenser', 'Speaking normally at 15 cm'],
      outcome: 'Confirms healthy −14 dBFS average, −5 dBFS peaks, 0 clipped samples, and 48 kHz sample rate.',
    },
    keyFeatures: [
      'Never activates mic automatically—strictly user-initiated',
      'Live RMS & Peak dBFS level meters with clipping alert',
      'Real-time Canvas waveform monitor',
      'Displays active sample rate, device label, and channel count',
    ],
    relatedSlugs: ['online-voice-recorder', 'audio-noise-level-analyzer', 'music-frequency-analyzer', 'guitar-tuning-reference'],
    faqs: [
      {
        question: 'Why does the browser show a permission denied error?',
        answer:
          'Check your browser’s site permissions (lock/sliders icon in the address bar) and confirm your operating system allows the browser to access microphones.',
      },
    ],
    educationalHeading: 'Setting Ideal Input Gain Before Recording',
    educationalParagraphs: [
      'Aim for normal speaking or singing peaks around −12 dBFS to −6 dBFS. That leaves comfortable headroom for sudden loud moments while staying far above background noise.',
    ],
  },
  {
    slug: 'audio-noise-level-analyzer',
    name: 'Audio Noise Level Analyzer',
    shortTitle: 'Noise Analyzer',
    category: 'recording-and-sound',
    secondaryCategories: ['audio-engineering', 'music-analysis'],
    toolType: 'recording',
    catalogPrimary: true,
    shortDescription: 'Measure RMS dBFS, Peak dBFS, noise floor, dynamic range (crest factor), and estimated SNR from audio files or live mic.',
    intro:
      'Diagnose hiss, clipping, loudness consistency, and signal-to-noise ratio in recordings using real browser-based digital dBFS measurements.',
    seoTitle: 'Audio Noise Level Analyzer (dBFS, Noise Floor & SNR) — RajMusicBox',
    seoDescription:
      'Measure digital audio Peak dBFS, RMS dBFS, estimated noise floor, crest factor, and SNR from uploaded audio files or live microphone input.',
    keywords: ['audio noise level analyzer', 'noise floor meter', 'snr calculator', 'dbfs meter', 'dynamic range analyzer', 'clipping detector'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: true,
    iconName: 'BarChart3',
    howItWorks:
      'Slices audio into 50 ms RMS frames, computes overall Peak/RMS dBFS, estimates the quietest 10th-percentile background floor, and calculates Crest Factor (Peak − RMS) and estimated SNR (RMS − Noise Floor).',
    howToUse: [
      'Upload an audio file for a full diagnostic report, OR click Start Live Monitor for real-time mic dBFS.',
      'Inspect Peak dBFS, RMS dBFS, Noise Floor, Crest Factor, SNR estimate, and clipped sample count.',
      'Use the plain-language feedback to adjust gain or apply trimming/compression.',
    ],
    supportedFormatsText: 'File Mode: browser-decoded audio formats. Live Mode: device microphone (explicit click).',
    limitationsText:
      'Measures relative digital dBFS inside software—NOT calibrated physical acoustic SPL (dB SPL) from a certified sound pressure meter.',
    privacyNote: `${LOCAL_AUDIO_PRIVACY} ${MIC_PRIVACY}`,
    formulaTitle: 'Digital SNR & Crest Factor',
    formulaExpression: 'Crest Factor (dB) = Peak − RMS  |  Est. SNR (dB) ≈ RMS − 10th-Pct Floor',
    formulaExplanation: 'Higher SNR indicates cleaner separation between your main signal and background hiss.',
    practicalExample: {
      scenario: 'Evaluating room tone on a home voiceover recording.',
      inputs: ['File: voiceover-raw.wav'],
      outcome: 'Reports Peak −2.1 dBFS, RMS −19.4 dBFS, Noise Floor −58.2 dBFS, SNR ~38.8 dB, 0 clips.',
    },
    keyFeatures: [
      'Complete file diagnostic report: Peak, RMS, Noise Floor, Crest Factor, SNR, Clips',
      'Optional real-time live microphone dBFS monitor',
      'Clear distinction between digital dBFS and calibrated SPL dB',
      'One-click copy diagnostic report',
    ],
    relatedSlugs: ['microphone-test', 'audio-compressor', 'audio-volume-changer', 'silence-detector'],
    faqs: [
      {
        question: 'Is this the same as an OSHA/room dB SPL decibel meter?',
        answer:
          'No. Because consumer microphones are uncalibrated, browsers can only report relative digital dBFS values rather than certified acoustic SPL decibels.',
      },
    ],
    educationalHeading: 'Understanding Digital Headroom & Noise Floor',
    educationalParagraphs: [
      'A clean studio recording typically keeps background room noise below −55 dBFS while speech or instruments average between −20 and −14 dBFS, yielding plenty of clarity with zero digital clipping.',
    ],
  },
  {
    slug: 'sound-wave-generator',
    name: 'Sound Wave Generator',
    shortTitle: 'Sound Wave Gen',
    category: 'recording-and-sound',
    secondaryCategories: ['audio-engineering', 'music-theory'],
    toolType: 'recording',
    catalogPrimary: true,
    shortDescription: 'Generate Sine, Square, Triangle, and Sawtooth waves with live oscilloscope Canvas and lossless WAV export.',
    intro:
      'Explore classic synthesizer waveforms interactively. Adjust frequency, wave shape, volume, and detune while watching the live oscilloscope—and download clean WAV test loops.',
    seoTitle: 'Online Sound Wave Generator (Sine, Square, Triangle, Saw) — RajMusicBox',
    seoDescription:
      'Generate and visualize Sine, Square, Triangle, and Sawtooth sound waves with live Web Audio oscilloscope and WAV download on RajMusicBox.',
    keywords: ['sound wave generator', 'oscillator online', 'sine wave', 'square wave', 'sawtooth wave', 'triangle wave', 'oscilloscope'],
    formats: ['WAV'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Waves',
    howItWorks:
      'Uses Web Audio OscillatorNode for real-time playback and an OfflineAudioContext renderer to export exact click-free PCM WAV files.',
    howToUse: [
      'Pick a waveform: Sine, Square, Triangle, or Sawtooth.',
      'Adjust frequency (20–4000 Hz), detune (cents), and safe output volume.',
      'Click Play Wave to hear and observe the live oscilloscope Canvas.',
      'Choose a duration (1–10 seconds) and click Export WAV to download.',
    ],
    supportedFormatsText: 'Exports clean lossless 16-bit / 48 kHz mono WAV.',
    limitationsText: 'Always lower headphone/speaker volume before playing high-pitched Square or Sawtooth waves.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Waveform Harmonic Content',
    formulaExpression: 'Sine: Fundamental only | Square/Triangle: Odd harmonics | Sawtooth: All harmonics',
    formulaExplanation: 'Richer harmonic series produce brighter, buzzier timbres ideal for subtractive synthesis.',
    practicalExample: {
      scenario: 'Creating a 3-second 220 Hz (A3) sawtooth synth reference sample.',
      inputs: ['Wave: Sawtooth', 'Frequency: 220 Hz', 'Duration: 3 s'],
      outcome: 'Downloads a clean 48 kHz mono WAV file ready to drop into any sampler.',
    },
    keyFeatures: [
      '4 classic waveforms: Sine, Square, Triangle, Sawtooth',
      'Live synchronized Canvas oscilloscope',
      'Fine frequency, detune cents, and volume controls',
      'Instant clean WAV export (1–10 seconds)',
    ],
    relatedSlugs: ['tone-generator', 'white-noise-generator', 'frequency-to-note', 'audio-spectrum-analyzer'],
    faqs: [
      {
        question: 'Which waveform sounds warmest or sharpest?',
        answer:
          'Sine is pure and smooth, Triangle is soft and hollow, Square sounds woody/retro, and Sawtooth is bright and rich—classic for synth leads and basses.',
      },
    ],
    educationalHeading: 'Acoustics of Classic Synthesizer Waveforms',
    educationalParagraphs: [
      'Every musical tone is built from a fundamental pitch layered with harmonic overtones. Watching how Sine, Triangle, Square, and Sawtooth shapes differ on the oscilloscope makes sound design immediately intuitive.',
    ],
  },
  {
    slug: 'tone-generator',
    name: 'Tone Generator',
    shortTitle: 'Tone Generator',
    category: 'recording-and-sound',
    secondaryCategories: ['audio-engineering', 'guitar-and-piano'],
    toolType: 'recording',
    catalogPrimary: true,
    shortDescription: 'Generate precision single or dual reference tones (Hz), test sweeps, or stereo-panned frequencies with WAV export.',
    intro:
      'Produce exact calibration tones, ear-training pitches, speaker test frequencies, or subtle dual-tone drones with clean Web Audio synthesis and WAV export.',
    seoTitle: 'Online Tone Generator (Precision Hz & Dual Tone) — RajMusicBox',
    seoDescription:
      'Generate exact audio test tones in Hz (20–20,000 Hz), musical note presets, optional dual-tone stereo mode, and downloadable WAV files.',
    keywords: ['tone generator', 'frequency generator', 'hz generator', 'test tone', '440hz tone', 'speaker test', 'drone generator'],
    formats: ['WAV'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Speaker',
    howItWorks:
      'Synthesizes pure phase-accurate tones with Web Audio OscillatorNode and StereoPannerNode, smoothly ramped to avoid start/stop pops. Dual-tone mode lets you set independent Left and Right frequencies.',
    howToUse: [
      'Enter any frequency (20–20,000 Hz) or tap a preset (100 Hz, 261.63 Hz C4, 432 Hz, 440 Hz A4, 1 kHz).',
      'Optionally enable Dual Stereo Tone to output a second frequency on the right channel.',
      'Adjust stereo pan and comfortable volume, then press Play Tone.',
      'Click Export WAV to save a clean test tone file.',
    ],
    supportedFormatsText: 'Exports clean lossless 16-bit / 48 kHz WAV.',
    limitationsText: 'Protect your hearing and tweeters—avoid loud playback above 4 kHz or sustained high volumes.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Pure Sinusoidal Signal',
    formulaExpression: 'y(t) = A × sin(2π × f × t)',
    formulaExplanation: 'A pure sine tone concentrates 100% of its energy at one exact frequency f (Hz).',
    practicalExample: {
      scenario: 'Generating a standard 1,000 Hz studio calibration tone.',
      inputs: ['Frequency: 1000 Hz', 'Volume: 20%', 'Duration: 5 s'],
      outcome: 'Plays and exports a clean −14 dBFS-range reference sine WAV.',
    },
    keyFeatures: [
      'Exact 20 Hz to 20,000 Hz digital frequency control',
      'Instant musical & studio presets (A440, 432 Hz, Middle C, 1 kHz, sub test)',
      'Optional Dual Stereo Tone mode (independent L/R frequencies)',
      'Clean start/stop volume ramping and WAV export',
    ],
    relatedSlugs: ['sound-wave-generator', 'frequency-to-note', 'white-noise-generator', 'guitar-tuning-reference'],
    faqs: [
      {
        question: 'Can I hear frequencies below 40 Hz on laptop speakers?',
        answer:
          'Small phone and laptop speakers physically roll off deep sub-bass. Use studio monitors or headphones at moderate volume to audition low frequencies.',
      },
    ],
    educationalHeading: 'Practical Uses for Pure Reference Tones',
    educationalParagraphs: [
      'Audio engineers rely on pure 1 kHz tones to check stereo balance and signal flow, vocalists use steady drones for intonation practice, and acoustic designers sweep frequencies to locate vibrating panels in studio rooms.',
    ],
  },
  {
    slug: 'white-noise-generator',
    name: 'White Noise Generator',
    shortTitle: 'Noise Generator',
    category: 'recording-and-sound',
    secondaryCategories: ['music-practice', 'audio-engineering'],
    toolType: 'recording',
    catalogPrimary: true,
    shortDescription: 'Generate smooth White, Pink, and Brown noise with tone filter, volume, sleep timer, and seamless WAV export.',
    intro:
      'Mask background distractions while practicing or working—or export clean White, Pink, and Brown noise beds for audio testing and sound design.',
    seoTitle: 'Online White, Pink & Brown Noise Generator — RajMusicBox',
    seoDescription:
      'Play and export genuine White, Pink, and Brown noise with adjustable low-pass warmth filter, volume control, and auto-stop timer.',
    keywords: ['white noise generator', 'pink noise', 'brown noise', 'ambient noise', 'focus noise', 'noise wav'],
    formats: ['WAV'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'CloudRain',
    howItWorks:
      'Generates true stereo DSP noise buffers inside the browser: White (flat energy per Hz), Pink (Paul Kellet −3 dB/octave filter), and Brown (integrated −6 dB/octave rumble), routed through an adjustable BiquadFilterNode.',
    howToUse: [
      'Select White, Pink, or Brown noise color.',
      'Drag the Warmth / Low-Pass Filter cutoff to soften high frequencies.',
      'Set volume and an optional auto-stop timer (15, 30, or 60 min).',
      'Click Play Noise—or export a clean 10-second seamless WAV loop.',
    ],
    supportedFormatsText: 'Exports clean lossless 16-bit / 48 kHz stereo WAV loop.',
    limitationsText: 'Keep volume moderate for comfortable extended listening.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Noise Spectral Density Slopes',
    formulaExpression: 'White: 0 dB/oct  |  Pink: −3 dB/oct  |  Brown: −6 dB/oct',
    formulaExplanation: 'Equal energy per octave makes Pink noise sound balanced to human ears, ideal for speaker testing.',
    practicalExample: {
      scenario: 'Softening Brown noise with a 600 Hz low-pass filter for quiet study.',
      inputs: ['Color: Brown', 'Cutoff: 600 Hz', 'Timer: 30 min'],
      outcome: 'Produces a warm, steady ocean-like ambience that stops automatically after 30 minutes.',
    },
    keyFeatures: [
      'True algorithmic White, Pink, and Brown stereo noise synthesis',
      'Adjustable low-pass warmth filter (150 Hz–16 kHz)',
      'Optional auto-stop timer (15 / 30 / 60 minutes)',
      'Export seamless stereo WAV audio loops',
    ],
    relatedSlugs: ['tone-generator', 'sound-wave-generator', 'audio-noise-level-analyzer', 'practice-time-tracker'],
    faqs: [
      {
        question: 'Which noise color is best for audio room testing?',
        answer:
          'Pink noise is standard for loudspeaker and EQ testing because its −3 dB/octave slope matches human logarithmic hearing perception.',
      },
    ],
    educationalHeading: 'Comparing White, Pink, and Brown Noise',
    educationalParagraphs: [
      'White noise sounds crisp and bright like steady hiss. Pink noise tapers treble smoothly like gentle rain, while Brown noise emphasizes deep, soothing low-end rumble.',
    ],
  },

  // ==========================================
  // E. MUSIC PRODUCTIVITY TOOLS (6)
  // ==========================================
  {
    slug: 'playlist-duration-calculator',
    name: 'Playlist Duration Calculator',
    shortTitle: 'Playlist Duration',
    category: 'music-productivity',
    secondaryCategories: ['music-production', 'music-practice'],
    toolType: 'productivity',
    catalogPrimary: true,
    shortDescription: 'Add track durations or bulk-paste MM:SS lists to calculate total runtime, average song length, and target gap.',
    intro:
      'Plan live setlists, albums, DJ mixes, podcasts, or workout playlists with instant total duration, average track length, remaining target time, and CSV export.',
    seoTitle: 'Playlist & Setlist Duration Calculator — RajMusicBox',
    seoDescription:
      'Sum multiple track lengths (MM:SS or H:MM:SS) or bulk paste a setlist to calculate total runtime, average duration, and remaining time target.',
    keywords: ['playlist duration calculator', 'setlist timer', 'add song lengths', 'album runtime', 'time calculator music'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'ListMusic',
    howItWorks:
      'Parses MM:SS and H:MM:SS entries into exact total seconds, computes aggregate sums, averages, min/max lengths, and compares against an optional target set duration.',
    howToUse: [
      'Add tracks individually with title and MM:SS duration—or use Bulk Paste.',
      'Optionally enter a target setlist duration (e.g., 45 minutes or 60 minutes).',
      'Inspect total runtime, average track length, shortest/longest song, and remaining/over time.',
      'Copy your formatted setlist or export as CSV.',
    ],
    supportedFormatsText: 'Works with plain text MM:SS and H:MM:SS timestamps.',
    limitationsText: 'Pure mathematical timer; does not stream or import playlists from third-party platforms.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Total Runtime & Target Delta',
    formulaExpression: 'Total (s) = Σ Track Durations  |  Delta = Target − Total',
    formulaExplanation: 'Exact integer-second summing prevents rounding errors across dozens of tracks.',
    practicalExample: {
      scenario: 'Checking whether a 10-song band set fits a 40-minute venue slot.',
      inputs: ['10 tracks averaging 03:45', 'Target: 40:00'],
      outcome: 'Total = 37:30 with 02:30 remaining buffer for stage transitions.',
    },
    keyFeatures: [
      'Individual track editor + rapid Bulk Paste parser',
      'Target slot calculator showing remaining or overtime status',
      'Shortest, longest, and average track duration metrics',
      'One-click Copy Setlist and CSV export',
    ],
    relatedSlugs: ['song-duration-calculator', 'practice-time-tracker', 'audio-merger', 'audio-sample-rate-calculator'],
    faqs: [
      {
        question: 'What time formats does Bulk Paste recognize?',
        answer:
          'Paste one track per line using MM:SS or H:MM:SS—such as "Track 1 - 3:42" or simply "04:15". The parser extracts timestamps automatically.',
      },
    ],
    educationalHeading: 'Pacing Albums, Podcasts & Live Setlists',
    educationalParagraphs: [
      'Leaving a 2–5% buffer in live performance sets accounts for applause and tuning breaks, while exact album runtime math ensures vinyl side splits stay balanced cleanly.',
    ],
  },
  {
    slug: 'practice-time-tracker',
    name: 'Practice Session Timer',
    shortTitle: 'Practice Timer',
    category: 'music-productivity',
    secondaryCategories: ['music-practice', 'guitar-and-piano'],
    toolType: 'productivity',
    catalogPrimary: true,
    shortDescription: 'Time practice sessions (stopwatch or countdown), set daily/weekly goals, and save history locally in your browser.',
    intro:
      'Build lasting musical habits with a distraction-free practice timer and goal tracker. Log focused instrument, vocal, or ear-training sessions stored privately in your browser.',
    seoTitle: 'Music Practice Session Timer & Local Tracker — RajMusicBox',
    seoDescription:
      'Track daily and weekly music practice goals with stopwatch or countdown timer modes and private browser-local history on RajMusicBox.',
    keywords: ['practice session timer', 'music practice tracker', 'practice timer', 'rehearsal log', 'daily practice goal'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Hourglass',
    howItWorks:
      'Uses wall-clock Date.now() deltas so timing stays accurate even across background browser tabs. Saves sessions and daily/weekly targets strictly in localStorage.',
    howToUse: [
      'Choose Stopwatch or Countdown Timer mode and enter your practice focus.',
      'Set your daily and weekly practice targets in minutes.',
      'Click Start Timer, pause anytime, then click Stop & Save to record the session.',
      'Review daily/7-day progress bars and delete or clear entries anytime.',
    ],
    supportedFormatsText: 'Browser-local tool powered by localStorage.',
    limitationsText: 'History stays local to this browser and device; clearing site data removes saved logs.',
    privacyNote: 'All practice sessions and targets stay strictly inside your browser localStorage. Nothing is uploaded anywhere.',
    formulaTitle: 'Daily & Weekly Goal Progress',
    formulaExpression: 'Progress (%) = min(100, (Logged Minutes / Goal Minutes) × 100)',
    formulaExplanation: 'Groups saved sessions by current local calendar day and rolling 7-day window.',
    practicalExample: {
      scenario: 'Tracking a 45-minute daily piano routine.',
      inputs: ['Morning warm-up: 15 min', 'Evening pieces: 32 min'],
      outcome: 'Logs 47 min total (100% daily target achieved).',
    },
    keyFeatures: [
      'Stopwatch AND Countdown Timer modes with optional end chime',
      'Customizable daily and weekly practice targets',
      'Wall-clock accurate timing across background tabs',
      'Private localStorage session history with delete/clear controls',
    ],
    relatedSlugs: ['metronome', 'playlist-duration-calculator', 'bpm-counter', 'music-key-calculator'],
    faqs: [
      {
        question: 'Where is my practice log stored?',
        answer: 'Strictly in your browser’s localStorage on your device—no account or external server is used.',
      },
    ],
    educationalHeading: 'Consistent Deliberate Practice Beats Marathon Cramming',
    educationalParagraphs: [
      'Short focused daily sessions build stronger muscle memory than infrequent multi-hour rehearsals. Naming each drill keeps practice structured and measurable.',
    ],
  },
  {
    slug: 'audio-sample-rate-calculator',
    name: 'Music File Size Calculator',
    shortTitle: 'File Size Calc',
    category: 'music-productivity',
    secondaryCategories: ['audio-engineering', 'music-production'],
    toolType: 'productivity',
    catalogPrimary: true,
    shortDescription: 'Calculate uncompressed WAV/PCM file size (KB, MB, GB) plus estimated FLAC, MP3, and AAC comparisons.',
    intro:
      'Estimate exact uncompressed WAV/AIFF storage requirements and compare compressed format sizes before recording multitrack sessions or exporting masters.',
    seoTitle: 'Music File Size Calculator (WAV, FLAC, MP3 & AAC) — RajMusicBox',
    seoDescription:
      'Calculate exact uncompressed WAV/PCM audio file sizes in KB, MB, and GB plus estimated FLAC, MP3, and AAC storage sizes on RajMusicBox.',
    keywords: ['music file size calculator', 'audio sample rate calculator', 'wav file size', 'pcm bitrate', 'mp3 size estimate', 'flac size'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'HardDrive',
    howItWorks:
      'Calculates exact linear PCM byte count from Sample Rate × Bit Depth × Channels × Duration / 8, then displays SI decimal (MB/GB) alongside binary (MiB/GiB) plus transparent estimate ranges for compressed codecs.',
    howToUse: [
      'Pick a sample rate preset (44.1, 48, 88.2, 96, 192 kHz) or custom Hz value.',
      'Select bit depth (8, 16, 24, 32-bit) and channel count.',
      'Enter duration in Hours, Minutes, and Seconds.',
      'Review exact WAV size, bitrate, Nyquist frequency, and FLAC/MP3/AAC estimates.',
    ],
    supportedFormatsText: 'Pure calculator — supports exact PCM/WAV math plus estimated lossy/FLAC comparisons.',
    limitationsText: 'FLAC compression varies (typically 40–65% of PCM) depending on musical density and silence.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Uncompressed PCM Storage Formula',
    formulaExpression: 'Bytes = (Sample Rate × Bit Depth × Channels × Seconds) / 8',
    formulaExplanation: 'Dividing total bits per second by 8 gives exact bytes per second before multiplying by duration.',
    practicalExample: {
      scenario: 'Recording a 45-minute live stereo master at 48 kHz / 24-bit.',
      inputs: ['48,000 Hz · 24-bit · 2 ch · 2,700 s'],
      outcome: '2,304 kbps → 777.60 MB exact PCM WAV (741.58 MiB).',
    },
    keyFeatures: [
      'Exact linear PCM/WAV calculation in Bytes, KB, MB, GB, MiB, and GiB',
      'Side-by-side estimated FLAC, MP3 (128/192/320 kbps), and AAC comparisons',
      'Shows uncompressed bitrate, MB/min, and Nyquist frequency limit',
      'One-click Copy Summary',
    ],
    relatedSlugs: ['audio-bitrate-calculator', 'sample-rate-converter', 'audio-converter', 'song-duration-calculator'],
    faqs: [
      {
        question: 'Why show both MB and MiB?',
        answer: 'Storage drives use decimal MB (1,000,000 bytes), while operating systems often show binary MiB (1,048,576 bytes).',
      },
    ],
    educationalHeading: 'Planning Multitrack Recording Storage',
    educationalParagraphs: [
      'A 16-track live recording at 48 kHz / 24-bit writes roughly 138 MB every minute—over 8 GB per hour. Checking storage math beforehand keeps recording drives safe mid-session.',
    ],
  },
  {
    slug: 'audio-bitrate-calculator',
    name: 'Audio Bitrate Calculator',
    shortTitle: 'Bitrate Calculator',
    category: 'music-productivity',
    secondaryCategories: ['audio-engineering'],
    toolType: 'productivity',
    catalogPrimary: true,
    shortDescription: 'Bidirectional calculator for bitrate (kbps), file size (MB), duration, and hourly streaming bandwidth.',
    intro:
      'Solve any missing variable between audio bitrate, target file size, and track duration—plus check how much bandwidth podcasts or audio streams consume per hour.',
    seoTitle: 'Audio Bitrate Calculator (kbps ↔ File Size & Bandwidth) — RajMusicBox',
    seoDescription:
      'Convert between audio bitrate (kbps), file size (MB/GB), and duration. Calculate hourly streaming bandwidth for MP3, AAC, Opus, and WAV.',
    keywords: ['audio bitrate calculator', 'kbps to mb', 'mb to kbps', 'podcast file size', 'streaming bandwidth calculator'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Calculator',
    howItWorks:
      'Provides three clean solve modes: Find File Size (from Bitrate & Duration), Find Required Bitrate (from Max File Size & Duration), and Find Max Duration (from Size & Bitrate).',
    howToUse: [
      'Select what you want to solve for (File Size, Bitrate, or Duration).',
      'Pick a common bitrate preset (64, 96, 128, 192, 256, 320, 1411 kbps) or type a custom value.',
      'Read exact decimal MB, binary MiB, MB per minute, and GB per hour.',
    ],
    supportedFormatsText: 'Pure mathematical calculator — applies to any constant bitrate (CBR) audio stream.',
    limitationsText: 'Variable bitrate (VBR) files fluctuate slightly around average target bitrates.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Bitrate, File Size & Duration',
    formulaExpression: 'Size (MB) = (Bitrate kbps × Seconds) / 8,000',
    formulaExplanation: 'Because 1 byte = 8 bits and 1 MB = 1,000,000 bytes, dividing kilobits by 8,000 gives decimal megabytes cleanly.',
    practicalExample: {
      scenario: 'Checking the size of a 60-minute stereo podcast at 128 kbps.',
      inputs: ['Bitrate: 128 kbps', 'Duration: 60 min (3,600 s)'],
      outcome: '57.60 MB (54.93 MiB) total file size (~0.96 MB/min).',
    },
    keyFeatures: [
      '3-way bidirectional solver: Size, Bitrate, or Max Duration',
      'Quick presets for voice, podcast, MP3, AAC, and CD PCM (1,411 kbps)',
      'Hourly bandwidth and per-minute storage readouts',
      'One-click copy summary',
    ],
    relatedSlugs: ['audio-sample-rate-calculator', 'audio-format-checker', 'audio-converter', 'playlist-duration-calculator'],
    faqs: [
      {
        question: 'What bitrate is common for spoken-word podcasts?',
        answer: 'Many podcasters use 96–128 kbps mono or stereo MP3/AAC for clear voice with modest download sizes.',
      },
    ],
    educationalHeading: 'Balancing Audio Quality vs. File Size',
    educationalParagraphs: [
      'Higher bitrates give audio encoders more data per second to preserve cymbal shimmer and stereo width. Voice needs far less data than dense orchestral mixes, making bitrate planning essential for fast mobile delivery.',
    ],
  },
  {
    slug: 'sample-rate-converter',
    name: 'Sample Rate Converter',
    shortTitle: 'Sample Rate Conv',
    category: 'music-productivity',
    secondaryCategories: ['audio-editing', 'audio-engineering'],
    toolType: 'productivity',
    catalogPrimary: true,
    shortDescription: 'Resample audio files between 8 kHz, 16 kHz, 22.05 kHz, 44.1 kHz, 48 kHz, 88.2 kHz, and 96 kHz locally.',
    intro:
      'Convert an audio file to a new sample rate using Web Audio OfflineAudioContext resampling—ideal for preparing 48 kHz video audio, 44.1 kHz CD tracks, or 16 kHz speech assets.',
    seoTitle: 'Online Audio Sample Rate Converter (44.1 / 48 / 96 kHz) — RajMusicBox',
    seoDescription:
      'Resample uploaded audio files to 8, 16, 22.05, 32, 44.1, 48, 88.2, or 96 kHz locally in your browser and download lossless WAV.',
    keywords: ['sample rate converter', '44.1 to 48 khz', '48 to 44.1 khz', 'resample audio', 'wav resampler', 'khz converter'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Cpu',
    howItWorks:
      'Decodes your uploaded file and renders it through an OfflineAudioContext configured at your chosen target sample rate, then encodes clean PCM WAV output.',
    howToUse: [
      'Upload an audio file to read its current sample rate and Nyquist limit.',
      'Select your desired target sample rate (8 kHz to 96 kHz) and output bit depth (16/24-bit).',
      'Click Convert Sample Rate, compare before/after specs and file sizes, and download WAV.',
    ],
    supportedFormatsText: 'Input: browser-decoded audio formats. Output: Lossless WAV.',
    limitationsText: 'Upsampling a 16 kHz recording to 96 kHz increases file size without restoring frequencies above 8 kHz.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Nyquist Frequency Limit',
    formulaExpression: 'Max Audio Frequency = Sample Rate / 2',
    formulaExplanation: 'A 48 kHz file captures frequencies cleanly up to 24 kHz; downsampling to 16 kHz limits audio to 8 kHz.',
    practicalExample: {
      scenario: 'Matching a 44.1 kHz music stem to a 48 kHz video editing timeline.',
      inputs: ['Input: 44.1 kHz WAV', 'Target: 48 kHz / 24-bit WAV'],
      outcome: 'Resamples cleanly while preserving exact track duration and pitch.',
    },
    keyFeatures: [
      'Supports 8, 11.025, 16, 22.05, 32, 44.1, 48, 88.2, and 96 kHz targets',
      'Choice of 16-bit or 24-bit PCM WAV output',
      'Shows before/after sample rate, Nyquist limit, and size delta',
      'Local OfflineAudioContext resampling with zero server uploads',
    ],
    relatedSlugs: ['audio-converter', 'audio-sample-rate-calculator', 'audio-format-checker', 'audio-speed-changer'],
    faqs: [
      {
        question: 'Does resampling change song speed or pitch?',
        answer: 'No. Proper sample-rate conversion preserves exact track duration and pitch.',
      },
    ],
    educationalHeading: 'When to Use 44.1 kHz vs. 48 kHz',
    educationalParagraphs: [
      '44.1 kHz remains the classic standard for CD audio and music libraries, while 48 kHz is standard across film, broadcast, YouTube, and video production pipelines.',
    ],
  },
  {
    slug: 'audio-channel-converter',
    name: 'Audio Channel Converter (Mono/Stereo)',
    shortTitle: 'Channel Converter',
    category: 'music-productivity',
    secondaryCategories: ['audio-editing', 'audio-engineering'],
    toolType: 'productivity',
    catalogPrimary: true,
    shortDescription: 'Convert Stereo to Mono, extract Left/Right channels, create Stereo from Mono, swap L/R, or isolate Side signal.',
    intro:
      'Fix one-sided microphone recordings, sum stereo tracks cleanly to mono for podcasts, swap reversed L/R channels, or inspect stereo difference signals right in your browser.',
    seoTitle: 'Audio Channel Converter — Stereo to Mono & Mono to Stereo | RajMusicBox',
    seoDescription:
      'Convert audio between Stereo and Mono, extract Left or Right channels, swap L/R, or isolate stereo sides locally with lossless WAV download.',
    keywords: ['audio channel converter', 'stereo to mono', 'mono to stereo', 'swap left right', 'extract left channel', 'fix one ear audio'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'AAC', 'M4A', 'WebM'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Disc3',
    howItWorks:
      'Reads raw Left and Right PCM channel arrays and applies exact sample math: (L+R)/2 mono summing, single-channel extraction, (L−R)/2 side isolation, L↔R swapping, or equal-power mono-to-stereo panning.',
    howToUse: [
      'Upload your Mono or Stereo audio file.',
      'Choose a conversion mode (Stereo→Mono Avg, Extract Left, Extract Right, Side Diff, Mono→Stereo Dual/Pan, or Swap L/R).',
      'Click Convert Channels, preview the balanced output, and download WAV.',
    ],
    supportedFormatsText: 'Input: browser-decoded audio formats. Output: Lossless WAV.',
    limitationsText: 'Exports clean lossless WAV preserving original sample rate.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Channel Sum & Difference Math',
    formulaExpression: 'Mono = (L + R) / 2  |  Side = (L − R) / 2',
    formulaExplanation: 'Extracting Left-only fixes interviews recorded solely on Channel 1 without cutting volume in half.',
    practicalExample: {
      scenario: 'Fixing a podcast interview where the guest only plays in the left headphone.',
      inputs: ['Input: Stereo file (active audio on L only)', 'Mode: Mono → Stereo (centered from Left)'],
      outcome: 'Extract Left first or center pan to restore balanced audio in both ears.',
    },
    keyFeatures: [
      '6 studio routing modes: Sum Mono, Left Only, Right Only, Side Diff, Mono→Stereo Pan, Swap L/R',
      'Equal-power pan slider for Mono→Stereo placement',
      'Halves file size automatically when exporting true Mono WAV',
      'Preview and lossless WAV download',
    ],
    relatedSlugs: ['audio-converter', 'audio-volume-changer', 'audio-sample-rate-calculator', 'audio-format-checker'],
    faqs: [
      {
        question: 'My voice only plays in the left ear. Which mode fixes it?',
        answer:
          'Choose "Extract Left Channel (Mono)"—every player routes true mono evenly to both left and right ears at full level.',
      },
    ],
    educationalHeading: 'Why Mono Compatibility Still Matters',
    educationalParagraphs: [
      'Summing stereo mixes to mono exposes phase cancellation quickly, while converting spoken-word podcasts to true mono halves uncompressed storage and ensures balanced playback on phones and single-speaker smart devices.',
    ],
  },

  // ==========================================
  // PRESERVED LEGACY ROUTES (accessible & working, kept outside primary 36 count)
  // ==========================================
  {
    slug: 'tempo-converter',
    name: 'Tempo Converter',
    shortTitle: 'Tempo Converter',
    category: 'music-productivity',
    secondaryCategories: ['tempo-and-rhythm', 'music-production', 'audio-engineering'],
    toolType: 'productivity',
    catalogPrimary: false,
    shortDescription: 'Convert BPM to milliseconds per beat, Hz LFO rates, and quarter, eighth, and sixteenth note delay timings.',
    intro:
      'Turn any project BPM into exact millisecond timing values and Hertz modulation rates. Essential for tempo-synced vocal delays, reverb pre-delays, compressor release times, and LFO speeds.',
    seoTitle: 'Tempo Converter — BPM to Milliseconds & Hz Calculator | RajMusicBox',
    seoDescription:
      'Convert BPM to milliseconds per beat, Hertz (Hz), and quarter, eighth, and sixteenth note delay timings with RajMusicBox Tempo Converter.',
    keywords: ['tempo converter', 'bpm to ms', 'delay time calculator', 'bpm to hz', 'reverb pre-delay'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: false,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'RefreshCw',
    howItWorks: 'Divides 60,000 ms by BPM for quarter-note time and scales across whole through 32nd subdivisions.',
    howToUse: [
      'Enter your track tempo in BPM (20–400).',
      'Scan Standard, Dotted (+50%), and Triplet (2/3) timing columns.',
      'Copy exact milliseconds or Hz into your DAW plugin.',
    ],
    supportedFormatsText: 'Pure calculator — no audio file upload required.',
    limitationsText: 'Applies to constant-tempo tracks.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'BPM to Milliseconds & Modulation Frequency',
    formulaExpression: 'Quarter Note (ms) = 60,000 / BPM  |  Beat Rate (Hz) = BPM / 60',
    formulaExplanation: 'Dotted notes multiply by 1.5 and triplets multiply by 2/3.',
    practicalExample: {
      scenario: 'Dotted-eighth delay at 100 BPM.',
      inputs: ['BPM: 100'],
      outcome: 'Quarter = 600 ms · Dotted 1/8 = 450 ms · Beat LFO = 1.667 Hz.',
    },
    keyFeatures: [
      'Standard, Dotted, and Triplet ms timing matrix',
      'LFO Hz conversion and samples-per-beat at 44.1 / 48 kHz',
      'One-click copy summary',
    ],
    relatedSlugs: ['bpm-counter', 'bpm-finder', 'song-duration-calculator', 'note-duration-calculator'],
    faqs: [
      {
        question: 'Why set reverb pre-delay using BPM math?',
        answer: 'Syncing pre-delay to a 1/32 or 1/64 note keeps dry vocals crisp while blooming rhythmically in time.',
      },
    ],
    educationalHeading: 'Using Millisecond Tempo Math in Modern Mixing',
    educationalParagraphs: [
      'Countless analog-modeled delays, reverbs, and hardware pedals use milliseconds or Hz instead of musical sync. Exact BPM conversion locks every effect cleanly to the groove.',
    ],
  },
  {
    slug: 'note-duration-calculator',
    name: 'Note Duration Calculator',
    shortTitle: 'Note Duration',
    category: 'music-productivity',
    secondaryCategories: ['tempo-and-rhythm', 'music-theory'],
    toolType: 'productivity',
    catalogPrimary: false,
    shortDescription: 'Select any BPM, note value, and dotted or triplet modifier to compute exact millisecond length.',
    intro:
      'Calculate the precise time length of any musical note value—from whole notes down to thirty-second notes, including dotted and triplet variations—at any tempo.',
    seoTitle: 'Note Duration Calculator (BPM, Dotted & Triplet Notes to ms) — RajMusicBox',
    seoDescription:
      'Calculate exact millisecond and second durations for whole, half, quarter, eighth, and sixteenth notes—including dotted and triplet rhythms.',
    keywords: ['note duration calculator', 'dotted note ms', 'triplet note duration', 'quarter note length'],
    formats: [],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: false,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Music4',
    howItWorks: 'Scales quarter-note duration (60,000 / BPM) by note fraction and rhythmic modifier.',
    howToUse: [
      'Enter tempo in BPM.',
      'Select note value (Whole through Thirty-second).',
      'Toggle Standard, Dotted, or Triplet modifier to compare lengths.',
    ],
    supportedFormatsText: 'Pure calculator — no upload required.',
    limitationsText: 'Assumes straight equal-timed meter.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Subdivision Duration Formula',
    formulaExpression: 'Duration (ms) = (60,000 / BPM) × Beat Multiplier × Modifier',
    formulaExplanation: 'Dotted adds +50% (×1.5); triplet fits 3 notes into 2 (×2/3).',
    practicalExample: {
      scenario: 'Eighth-note triplet gate length at 120 BPM.',
      inputs: ['120 BPM · 1/8 · Triplet'],
      outcome: '166.67 ms (0.1667 seconds).',
    },
    keyFeatures: [
      'Side-by-side Standard vs Dotted vs Triplet comparison',
      'Covers Whole (1/1) through Thirty-second (1/32)',
      'Shows exact seconds and Hz cycles',
    ],
    relatedSlugs: ['tempo-converter', 'song-duration-calculator', 'metronome', 'bpm-counter'],
    faqs: [
      {
        question: 'Why multiply triplets by 2/3?',
        answer: 'Three triplet notes occupy the time of two regular notes of the same value.',
      },
    ],
    educationalHeading: 'Mastering Dotted Rhythms and Triplet Subdivisions',
    educationalParagraphs: [
      'Dotted notes introduce bounce and syncopation, while triplets bring swing and rolling momentum to melodies and percussion.',
    ],
  },
  // ==========================================
  // NEWLY ADDED REAL BROWSER-LOCAL TOOLS (8)
  // ==========================================
  {
    slug: 'lyrics-formatter',
    name: 'Lyrics Formatter',
    shortTitle: 'Lyrics Formatter',
    category: 'music-creation-composition-tools',
    secondaryCategories: ['music-player-playlist-tools', 'music-practice-learning-tools'],
    toolType: 'music-theory',
    catalogPrimary: true,
    shortDescription: 'Format, clean, tag [Verse]/[Chorus] sections, strip LRC timestamps, and export song lyrics.',
    intro:
      'Organize rough song drafts, remove messy spacing or LRC timestamps, strip chord brackets, count words and singing time, and export clean .TXT or timed .LRC files locally.',
    seoTitle: 'Lyrics Formatter — Clean, Tag & Export Lyrics | RajMusicBox',
    seoDescription:
      'Free online lyrics formatter to clean whitespace, strip LRC timestamps, auto-tag song sections, count words/lines, and export TXT or LRC files.',
    keywords: ['lyrics formatter', 'song lyrics', 'lrc', 'lyrics cleaner', 'verse chorus', 'format lyrics'],
    formats: ['TXT', 'LRC'],
    countries: ALL_COUNTRIES,
    popular: true,
    featured: true,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'ListMusic',
    howItWorks: 'Runs instant deterministic regex formatting inside your browser with live stats and optional LRC timestamp export.',
    howToUse: [
      'Paste raw song lyrics, chord sheets, or timestamped LRC text into the input box.',
      'Toggle formatting options such as stripping timestamps, capitalizing lines, or auto-bracketing sections.',
      'Review word/line/section counts and copy or download clean .TXT or .LRC files.',
    ],
    supportedFormatsText: 'Plain text (.txt), synced lyric sheets (.lrc), and clipboard text.',
    limitationsText: 'Automatic vocal time is an estimate based on average lyrical phrasing (~2.2 words/second).',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Estimated Vocal Duration',
    formulaExpression: 'Est. Time (sec) = Total Lyric Words ÷ 2.2',
    formulaExplanation: 'Divides lyric word count by a moderate average vocal cadence to approximate verse/chorus run time.',
    practicalExample: {
      scenario: 'Cleaning an LRC sheet for a vocal booth lyric stand.',
      inputs: ['Strip LRC timestamps: On', 'Auto-bracket sections: On', 'Capitalize lines: On'],
      outcome: 'Produces neat printable lyrics with clear [Verse] and [Chorus] headings and accurate line counts.',
    },
    keyFeatures: [
      'One-click LRC timestamp and [Chord] bracket stripping',
      'Automatic section heading brackets ([Verse], [Chorus], [Bridge])',
      'Live word, line, section, and singing-time counters',
      'Instant Copy, .TXT download, and timed .LRC export',
    ],
    relatedSlugs: ['chord-transposer', 'chord-progression-generator', 'song-duration-calculator'],
    faqs: [
      {
        question: 'Does this download copyrighted lyrics from the internet?',
        answer: 'No. RajMusicBox only formats lyrics that you write or paste directly into your browser.',
      },
    ],
    educationalHeading: 'Formatting Lyrics for Studio Recording & Live Sets',
    educationalParagraphs: [
      'Clean, consistently spaced lyrics reduce mistakes during vocal takes, rehearsals, and teleprompter sessions.',
    ],
  },
  {
    slug: 'audio-fade-tool',
    name: 'Audio Fade In & Fade Out',
    shortTitle: 'Fade In / Out',
    category: 'audio-editing-tools',
    secondaryCategories: ['volume-sound-enhancement-tools', 'audio-trimmer-extractor-tools'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Apply smooth sine, linear, or exponential fade-in and fade-out curves and export WAV.',
    intro:
      'Create silky intros, smooth song endings, or clean podcast transitions with real browser-side fade envelopes and waveform preview.',
    seoTitle: 'Audio Fade In & Fade Out Tool — Smooth WAV Fades | RajMusicBox',
    seoDescription:
      'Add smooth sine, linear, or exponential fade-in and fade-out envelopes to WAV, MP3, OGG, FLAC, or M4A audio privately in your browser.',
    keywords: ['audio fade in', 'fade out', 'audio fade', 'smooth intro', 'song ending', 'envelope'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'M4A', 'AAC'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Waves',
    howItWorks: 'Multiplies decoded PCM samples by a mathematical fade curve (sine, linear, or exponential) and encodes lossless 16-bit WAV.',
    howToUse: [
      'Upload an audio file from your device.',
      'Adjust fade-in and fade-out sliders and pick a curve shape.',
      'Click Apply Fade & Render WAV to preview and download.',
    ],
    supportedFormatsText: 'Browser-decoded input (WAV, MP3, OGG, FLAC, M4A, AAC); lossless WAV output.',
    limitationsText: 'Processing runs in browser memory (up to 100 MB input recommended).',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Fade Envelope Curves',
    formulaExpression: 'Sine: sin(t·π/2) · Linear: t · Exponential: t²',
    formulaExplanation: 'Normalizes sample position t ∈ [0,1] inside the fade window and scales amplitude smoothly to avoid clicks.',
    practicalExample: {
      scenario: 'Softening the ending of a 3-minute acoustic track.',
      inputs: ['Fade In: 1.5s', 'Fade Out: 4.0s', 'Curve: Smooth Sine'],
      outcome: 'Removes abrupt start clicks and delivers a natural ending fade exported as WAV.',
    },
    keyFeatures: ['Sine, linear, and exponential curves', 'Waveform preview', 'Instant WAV export', 'Zero server upload'],
    relatedSlugs: ['audio-trimmer', 'audio-normalizer', 'audio-volume-changer'],
    faqs: [
      {
        question: 'Which fade curve sounds most natural for music?',
        answer: 'Smooth Sine usually feels the most balanced to human hearing across intros and outros.',
      },
    ],
    educationalHeading: 'Why Fade Curves Prevent Audio Clicks',
    educationalParagraphs: [
      'Cutting audio mid-waveform introduces audible pops. Short or long fade envelopes guide amplitude smoothly from or to zero.',
    ],
  },
  {
    slug: 'audio-silence-remover',
    name: 'Audio Silence Remover',
    shortTitle: 'Silence Remover',
    category: 'audio-editing-tools',
    secondaryCategories: ['mp3-audio-cutter-tools', 'audio-trimmer-extractor-tools'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Automatically detect and remove long silent pauses from voiceovers, podcasts, and tracks.',
    intro:
      'Tighten recordings by automatically cutting dead-air gaps below your chosen dBFS threshold while preserving natural padding and micro-crossfades.',
    seoTitle: 'Audio Silence Remover — Cut Dead Air Online | RajMusicBox',
    seoDescription:
      'Automatically detect and strip silent pauses from podcasts, voice notes, and audio files locally in your browser with WAV export.',
    keywords: ['silence remover', 'remove silence', 'cut dead air', 'podcast cleanup', 'auto trim'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'M4A', 'AAC'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'VolumeX',
    howItWorks: 'Scans RMS energy windows to locate segments below your dBFS threshold, keeps requested padding, and joins active audio with short 4 ms crossfades.',
    howToUse: [
      'Upload a voice recording, podcast, or music stem.',
      'Set threshold (dBFS), minimum silence duration, and keep padding (ms).',
      'Click Remove Silent Gaps to preview saved time and download WAV.',
    ],
    supportedFormatsText: 'Browser-decoded input (WAV, MP3, OGG, FLAC, M4A, AAC); lossless WAV output.',
    limitationsText: 'Very noisy rooms may require a slightly higher threshold (e.g., -30 dBFS) to detect pauses.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'RMS Gate Detection',
    formulaExpression: 'Level (dBFS) = 20 × log₁₀(RMS)',
    formulaExplanation: 'Flags contiguous regions staying below the threshold for longer than the minimum silence duration.',
    practicalExample: {
      scenario: 'Tightening a 5-minute voiceover with pauses.',
      inputs: ['Threshold: -38 dBFS', 'Min Silence: 0.5s', 'Padding: 80 ms'],
      outcome: 'Automatically trims dead air while leaving crisp breathing space between sentences.',
    },
    keyFeatures: ['Adjustable dBFS threshold', 'Natural padding control', 'Micro-crossfades prevent pops', 'Time-saved summary'],
    relatedSlugs: ['silence-detector', 'audio-trimmer', 'audio-normalizer'],
    faqs: [
      {
        question: 'Why keep padding around cuts?',
        answer: 'Keeping 60–120 ms of padding prevents clipping soft word endings and breaths.',
      },
    ],
    educationalHeading: 'Speeding Up Podcast & Voiceover Editing',
    educationalParagraphs: [
      'Automatic silence stripping saves minutes of manual timeline slicing while keeping natural vocal cadence intact.',
    ],
  },
  {
    slug: 'audio-pitch-changer',
    name: 'Audio Pitch Changer',
    shortTitle: 'Pitch Changer',
    category: 'audio-editing-tools',
    secondaryCategories: ['music-creation-composition-tools', 'music-practice-learning-tools'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Shift audio pitch up or down in semitones and cents using clean browser resampling.',
    intro:
      'Raise or lower song keys, vocal demos, or samples by up to ±12 semitones with ±50 cents fine tuning using clean varispeed resampling.',
    seoTitle: 'Audio Pitch Changer — Shift Semitones & Cents | RajMusicBox',
    seoDescription:
      'Shift audio pitch up or down in semitones and cents locally in your browser with honest varispeed resampling and lossless WAV export.',
    keywords: ['pitch changer', 'pitch shifter', 'semitone shift', 'change key audio', 'transpose audio'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'M4A', 'AAC'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Music4',
    howItWorks: 'Applies exact equal-temperament resampling ratio 2^(semitones/12) via OfflineAudioContext for artifact-free pitch shifting.',
    howToUse: [
      'Upload your audio file.',
      'Dial in semitones (-12 to +12) and optional fine-tune cents.',
      'Click Shift Pitch & Render WAV to preview and download.',
    ],
    supportedFormatsText: 'Browser-decoded input; lossless 16-bit WAV output.',
    limitationsText: 'Uses clean varispeed resampling, meaning playback speed shifts proportionally with pitch.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Equal-Temperament Pitch Ratio',
    formulaExpression: 'Ratio = 2^(semitones / 12)',
    formulaExplanation: 'An upward shift of +12 semitones doubles frequency (ratio 2.0); -12 halves frequency (ratio 0.5).',
    practicalExample: {
      scenario: 'Dropping a vocal demo by 2 semitones.',
      inputs: ['Semitones: -2 st', 'Cents: 0'],
      outcome: 'Shifts pitch down a whole step cleanly at 89.1% speed.',
    },
    keyFeatures: ['±12 semitone range', '±50 cents fine tuning', 'Live ratio & duration readout', 'Zero phase artifacts'],
    relatedSlugs: ['audio-speed-changer', 'audio-speed-calculator', 'chord-transposer'],
    faqs: [
      {
        question: 'Does this keep the exact original tempo?',
        answer: 'No. Clean browser varispeed resampling pairs pitch and speed naturally without robotic granular artifacts.',
      },
    ],
    educationalHeading: 'Understanding Semitones, Cents & Tape-Style Pitch Shifting',
    educationalParagraphs: [
      'Every octave spans 12 semitones (1,200 cents). Classic tape varispeed adjusts pitch and tempo together for maximum sonic clarity.',
    ],
  },
  {
    slug: 'audio-reverse-tool',
    name: 'Audio Reverse Tool',
    shortTitle: 'Audio Reverse',
    category: 'audio-editing-tools',
    secondaryCategories: ['audio-analysis-utility-tools'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Reverse any audio clip sample-for-sample across all channels with waveform preview.',
    intro:
      'Flip vocals, guitar swells, cymbals, or full tracks backwards for creative reverse-reverb risers, sound design, and audio inspection.',
    seoTitle: 'Audio Reverse Tool — Reverse WAV & MP3 Locally | RajMusicBox',
    seoDescription:
      'Reverse audio files backwards sample-by-sample in your browser with waveform preview and lossless WAV export.',
    keywords: ['audio reverse', 'reverse audio', 'backwards audio', 'reverse mp3', 'reverse wav'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'M4A', 'AAC'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'ArrowLeftRight',
    howItWorks: 'Creates a matching AudioBuffer and copies every channel array from last sample index back to zero.',
    howToUse: [
      'Upload an audio file.',
      'Click Reverse Audio to invert PCM sample order across all channels.',
      'Inspect the flipped waveform, preview playback, and download WAV.',
    ],
    supportedFormatsText: 'Browser-decoded input; lossless 16-bit WAV output.',
    limitationsText: 'Very long files use extra memory during PCM buffer reversal.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Sample-Index Inversion',
    formulaExpression: 'y[i] = x[N − 1 − i]',
    formulaExplanation: 'Maps each audio frame strictly from the end of the buffer toward the beginning with zero loss.',
    practicalExample: {
      scenario: 'Creating a cinematic reverse cymbal swell.',
      inputs: ['Input: cymbal-crash.wav (3.2s)'],
      outcome: 'Produces a smooth crescendo swell leading directly into a beat drop.',
    },
    keyFeatures: ['Bit-exact channel reversal', 'Before/after waveform view', 'Instant WAV export', 'Zero uploads'],
    relatedSlugs: ['audio-cutter', 'audio-fade-tool', 'audio-waveform-visualizer'],
    faqs: [
      {
        question: 'Does reversing audio reduce sound quality?',
        answer: 'No. Reversing sample order is completely lossless when exported as WAV.',
      },
    ],
    educationalHeading: 'Creative Uses for Reversed Audio',
    educationalParagraphs: [
      'Producers commonly reverse reverberated vocal phrases and cymbal hits to build anticipation right before choruses and drops.',
    ],
  },
  {
    slug: 'audio-normalizer',
    name: 'Audio Normalizer',
    shortTitle: 'Audio Normalizer',
    category: 'audio-editing-tools',
    secondaryCategories: ['volume-sound-enhancement-tools', 'audio-compressor-tools'],
    toolType: 'audio-editing',
    catalogPrimary: true,
    shortDescription: 'Normalize audio to a target Peak or RMS dBFS loudness with anti-clipping protection.',
    intro:
      'Bring quiet recordings up to consistent loudness levels without distorting peaks. Compare before-and-after Peak and RMS dBFS readings instantly.',
    seoTitle: 'Audio Normalizer — Peak & RMS Normalization | RajMusicBox',
    seoDescription:
      'Normalize WAV, MP3, OGG, FLAC, or M4A audio to target Peak or RMS dBFS levels safely in your browser with WAV export.',
    keywords: ['audio normalizer', 'normalize audio', 'peak normalize', 'rms loudness', 'volume level'],
    formats: ['WAV', 'MP3', 'OGG', 'FLAC', 'M4A', 'AAC'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'Volume2',
    howItWorks: 'Measures peak and RMS energy, computes exact linear gain to reach your target dBFS, clamps RMS mode at a -0.1 dBFS ceiling, and exports WAV.',
    howToUse: [
      'Upload your audio file.',
      'Choose Peak Normalization or RMS Loudness Target and set target dBFS.',
      'Click Normalize Audio to inspect applied gain and download WAV.',
    ],
    supportedFormatsText: 'Browser-decoded input; lossless 16-bit WAV output.',
    limitationsText: 'RMS normalization is automatically capped so peak samples never exceed -0.1 dBFS.',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Linear Gain Calculation',
    formulaExpression: 'Gain = 10^(targetDb / 20) ÷ Measured Level',
    formulaExplanation: 'Applies uniform gain across every sample to hit the exact target amplitude without altering dynamic balance.',
    practicalExample: {
      scenario: 'Leveling a quiet acoustic guitar demo.',
      inputs: ['Mode: Peak', 'Target: -1.0 dBFS'],
      outcome: 'Raises the entire recording cleanly so the loudest peak sits at -1.0 dBFS.',
    },
    keyFeatures: ['Peak & RMS target modes', 'Safety ceiling against clipping', 'Before/after dBFS report', 'Lossless WAV export'],
    relatedSlugs: ['audio-volume-changer', 'audio-compressor', 'audio-noise-level-analyzer'],
    faqs: [
      {
        question: 'Peak vs. RMS normalization—which should I pick?',
        answer: 'Use Peak normalization (-1.0 dBFS) for music stems and clean headroom; use RMS mode for spoken-word consistency.',
      },
    ],
    educationalHeading: 'Normalization vs. Dynamic Compression',
    educationalParagraphs: [
      'Normalization raises or lowers the entire file by one fixed gain amount, whereas compression reduces the gap between loud and quiet moments.',
    ],
  },
  {
    slug: 'audio-metadata-viewer',
    name: 'Audio Metadata Viewer',
    shortTitle: 'Metadata Viewer',
    category: 'audio-format-metadata-tools',
    secondaryCategories: ['audio-analysis-utility-tools', 'audio-converter-tools'],
    toolType: 'music-analysis',
    catalogPrimary: true,
    shortDescription: 'Inspect real ID3v2/ID3v1/RIFF INFO tags, duration, sample rate, channels, and bitrate.',
    intro:
      'Read embedded metadata tags and real container headers from MP3, WAV, OGG, FLAC, and M4A files directly inside your browser—with copy and JSON export.',
    seoTitle: 'Audio Metadata Viewer — ID3 & WAV Tag Inspector | RajMusicBox',
    seoDescription:
      'Inspect ID3v2, ID3v1, and RIFF WAVE metadata tags, sample rate, duration, channels, and estimated bitrate privately in your browser.',
    keywords: ['audio metadata', 'id3 viewer', 'mp3 tags', 'wav metadata', 'audio info', 'tag inspector'],
    formats: ['MP3', 'WAV', 'OGG', 'FLAC', 'M4A', 'AAC'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: true,
    usesMicrophone: false,
    iconName: 'FileCheck',
    howItWorks: 'Parses binary ID3v2/ID3v1 and RIFF LIST/INFO header chunks with DataView and reads decoded stream specs via Web Audio.',
    howToUse: [
      'Drop or choose an audio file.',
      'Inspect technical stream specs alongside embedded ID3/RIFF tags.',
      'Copy or export the complete metadata report as JSON.',
    ],
    supportedFormatsText: 'Binary tag parsing for ID3v2/ID3v1 (MP3) and RIFF LIST-INFO (WAV); stream specs for browser-decoded audio.',
    limitationsText: 'Reads metadata only (does not rewrite tags inside compressed containers).',
    privacyNote: LOCAL_AUDIO_PRIVACY,
    formulaTitle: 'Estimated Average Bitrate',
    formulaExpression: 'kbps = (File Bytes × 8) ÷ Duration (s) ÷ 1000',
    formulaExplanation: 'Computes average overall bitrate directly from total byte size and decoded duration.',
    practicalExample: {
      scenario: 'Checking release title, artist, sample rate, and bitrate before distribution.',
      inputs: ['File: master-track.mp3'],
      outcome: 'Displays exact ID3 tags, 44.1 kHz stereo specs, and estimated kbps immediately.',
    },
    keyFeatures: ['ID3v2, ID3v1 & WAV LIST/INFO parsing', 'Decoded sample rate & duration', 'Copy & JSON export', '100% local'],
    relatedSlugs: ['audio-format-checker', 'audio-bitrate-calculator', 'audio-sample-rate-calculator'],
    faqs: [
      {
        question: 'Are my files uploaded to read ID3 tags?',
        answer: 'Never. Only the header/footer bytes are read locally in browser memory.',
      },
    ],
    educationalHeading: 'Why Checking Audio Metadata Matters',
    educationalParagraphs: [
      'Verifying sample rate, channel count, and ID3 credits before delivery prevents playback glitches and missing track info in players.',
    ],
  },
  {
    slug: 'audio-speed-calculator',
    name: 'Audio Speed Calculator',
    shortTitle: 'Speed Calculator',
    category: 'music-tempo-bpm-tools',
    secondaryCategories: ['music-player-playlist-tools', 'audio-editing-tools'],
    toolType: 'productivity',
    catalogPrimary: true,
    shortDescription: 'Calculate new track duration, BPM, and semitone pitch shift from playback speed or target BPM.',
    intro:
      'Quickly figure out how playback speed affects track length, DJ BPM matching, podcast listening time, and varispeed pitch shift in semitones and cents.',
    seoTitle: 'Audio Speed Calculator — Duration, BPM & Pitch Shift | RajMusicBox',
    seoDescription:
      'Calculate new audio duration, BPM, and semitone/cents pitch shift from speed percentage or solve speed from target BPM.',
    keywords: ['audio speed calculator', 'playback speed', 'bpm speed', 'podcast speed', 'varispeed pitch'],
    formats: ['Calculator'],
    countries: ALL_COUNTRIES,
    popular: false,
    featured: false,
    recentlyAdded: true,
    requiresAudioUpload: false,
    usesMicrophone: false,
    iconName: 'Gauge',
    howItWorks: 'Applies inverse duration scaling (D/ratio), linear tempo scaling (BPM×ratio), and logarithmic pitch shift (12·log₂(ratio)).',
    howToUse: [
      'Enter original track minutes, seconds, and BPM.',
      'Choose Speed % or Target BPM mode and enter your value.',
      'Read exact new duration, BPM, speed ratio, and pitch shift.',
    ],
    supportedFormatsText: 'Instant numeric calculator — works for any audio length or genre.',
    limitationsText: 'Time-stretching plugins preserve pitch independently; pitch shift readout reflects classic varispeed.',
    privacyNote: CALC_PRIVACY,
    formulaTitle: 'Speed, Duration & Pitch Formulas',
    formulaExpression: 'New Dur = D / r · New BPM = BPM × r · Semitones = 12·log₂(r)',
    formulaExplanation: 'Where r = Speed% / 100 or Target BPM / Original BPM.',
    practicalExample: {
      scenario: 'Speeding a 3:30, 120 BPM song up to 125%.',
      inputs: ['Duration: 3:30', 'BPM: 120', 'Speed: 125%'],
      outcome: 'New duration 2:48, new tempo 150 BPM, and +3.86 semitones (+386 cents) without time-stretch.',
    },
    keyFeatures: ['Speed % and Target BPM modes', 'Quick preset buttons (50%–200%)', 'Exact semitone/cents readout', 'Instant'],
    relatedSlugs: ['audio-speed-changer', 'bpm-finder', 'song-duration-calculator'],
    faqs: [
      {
        question: 'How much shorter is a song at 125% speed?',
        answer: 'It plays in 1 / 1.25 = 80% of the original duration (saving 20% time).',
      },
    ],
    educationalHeading: 'DJ Pitch Faders, Podcasts & Time-Stretch Math',
    educationalParagraphs: [
      'Understanding exact speed ratios helps DJs transition smoothly between keys and lets podcasters estimate run times accurately.',
    ],
  },
];

// Primary official 44-tool catalogue (strictly zero duplicates)
export const CATALOG_TOOLS: ToolDefinition[] = TOOLS.filter((t) => t.catalogPrimary);

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(categorySlug: CategorySlug): ToolDefinition[] {
  return CATALOG_TOOLS.filter(
    (t) => t.category === categorySlug || t.secondaryCategories.includes(categorySlug)
  );
}

export function getPrimaryToolsByCategory(categorySlug: CategorySlug): ToolDefinition[] {
  return CATALOG_TOOLS.filter((t) => t.category === categorySlug);
}

export function searchTools(query: string, pool: ToolDefinition[] = CATALOG_TOOLS): ToolDefinition[] {
  const q = query.trim().toLowerCase();
  if (!q) return pool;
  const tokens = q.split(/\s+/).filter(Boolean);

  return pool
    .map((tool) => {
      const countryKeywords = tool.countries
        .map((c) => COUNTRIES.find((cd) => cd.code === c))
        .filter(Boolean)
        .map((cd) => `${cd!.name} ${cd!.searchKeywords.join(' ')}`)
        .join(' ');

      const haystack = [
        tool.name,
        tool.shortTitle,
        tool.shortDescription,
        tool.category.replace(/-/g, ' '),
        tool.toolType.replace(/-/g, ' '),
        ...tool.secondaryCategories.map((c) => c.replace(/-/g, ' ')),
        ...tool.keywords,
        ...tool.formats,
        countryKeywords,
      ]
        .join(' ')
        .toLowerCase();

      const matchesAll = tokens.every((tok) => haystack.includes(tok));
      if (!matchesAll) return null;

      // Simple relevance weighting
      let score = 0;
      const lowerName = tool.name.toLowerCase();
      if (lowerName === q) score += 100;
      else if (lowerName.startsWith(q)) score += 60;
      else if (lowerName.includes(q)) score += 40;
      if (tool.keywords.some((k) => k.toLowerCase().includes(q))) score += 20;
      if (tool.formats.some((f) => f.toLowerCase() === q)) score += 18;
      if (tool.popular) score += 6;
      return { tool, score };
    })
    .filter((entry): entry is { tool: ToolDefinition; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.tool);
}
