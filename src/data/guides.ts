import { ToolSlug } from './tools';
import { NeonVariant } from '../components/Circular3DIcon';

export type GuideTopicCategory =
  | 'Audio Basics'
  | 'Formats & Compression'
  | 'Editing & Mixing'
  | 'Recording & Noise'
  | 'Music Theory & Production'
  | 'Metadata & Legal';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface AudioGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category: GuideTopicCategory;
  variant: NeonVariant;
  readTimeMinutes: number;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  relatedToolSlugs: ToolSlug[];
}

export const GUIDE_CATEGORIES: GuideTopicCategory[] = [
  'Audio Basics',
  'Formats & Compression',
  'Editing & Mixing',
  'Recording & Noise',
  'Music Theory & Production',
  'Metadata & Legal',
];

export const AUDIO_GUIDES: AudioGuide[] = [
  {
    slug: 'music-and-audio-basics',
    title: 'Music and Audio Basics: Sound Waves, Pitch, Tempo & Dynamics',
    shortTitle: 'Music & Audio Basics',
    category: 'Audio Basics',
    variant: 'emerald',
    readTimeMinutes: 5,
    seoTitle: 'Music and Audio Basics Explained | RajMusicBox Guides',
    seoDescription:
      'Learn the core building blocks of sound and music: frequency, pitch, amplitude, timbre, tempo (BPM), and dynamics with interactive browser tools.',
    summary:
      'Understand how vibrations become musical notes, chords, rhythms, and digital recordings inside everyday audio software.',
    keyTakeaways: [
      'Frequency measured in Hertz (Hz) controls perceived pitch; doubling frequency raises a note by one octave.',
      'Amplitude controls loudness and is typically measured in decibels (dB) inside digital editors.',
      'Tempo (BPM) sets musical speed, while dynamics describe the range between soft and loud passages.',
    ],
    sections: [
      {
        heading: 'How Sound Waves Work',
        paragraphs: [
          'Sound starts as a mechanical vibration that creates repeating pressure waves moving through air. In music and recording, we visualize these pressure changes as waveforms plotted over time—horizontal position shows time, and vertical height shows amplitude.',
          'When a wave repeats regularly, the ear hears a musical pitch. Irregular, non-repeating vibrations sound like noise, percussion, breath, or room ambience.',
        ],
      },
      {
        heading: 'Pitch, Frequency, and Harmonics',
        paragraphs: [
          'Standard modern tuning places concert A4 at 440 Hz (440 cycles per second). Moving up one octave doubles the frequency to 880 Hz; moving down halves it to 220 Hz. Real instruments produce a fundamental frequency plus quieter overtones called harmonics, which give a violin, piano, and human voice distinct timbre even when playing the exact same note.',
        ],
        bullets: [
          'Low frequencies (20–250 Hz): bass guitar, kick drum, vocal warmth.',
          'Mid frequencies (250 Hz–4 kHz): vocals, guitars, keys, snare body, speech clarity.',
          'High frequencies (4–20 kHz): cymbals, breath, shimmer, acoustic brightness.',
        ],
      },
      {
        heading: 'Tempo, Rhythm, and Dynamics',
        paragraphs: [
          'Tempo is measured in beats per minute (BPM). A calm ballad often sits between 60 and 80 BPM, pop tracks cluster around 95–125 BPM, and energetic electronic genres frequently range from 125 to 175 BPM. Combining steady tempo knowledge with amplitude awareness helps you record, edit, and mix cleaner tracks.',
        ],
      },
    ],
    relatedToolSlugs: ['sound-wave-generator', 'frequency-to-note', 'bpm-finder', 'audio-waveform-visualizer'],
  },
  {
    slug: 'digital-audio-explained',
    title: 'Digital Audio Explained: Analog-to-Digital Sampling, Bit Depth & PCM',
    shortTitle: 'Digital Audio Explained',
    category: 'Audio Basics',
    variant: 'cyan',
    readTimeMinutes: 5,
    seoTitle: 'Digital Audio Explained: Sampling & Bit Depth | RajMusicBox',
    seoDescription:
      'Discover how microphones and computers convert continuous sound waves into digital PCM samples using sample rate and bit depth.',
    summary:
      'A clear walkthrough of how real-world sound turns into numbers inside WAV files, browsers, and digital audio workstations.',
    keyTakeaways: [
      'Sampling measures a sound wave thousands of times per second (e.g., 44,100 or 48,000 Hz).',
      'Bit depth (16-bit, 24-bit, 32-bit float) defines the precision and dynamic range of each sample.',
      'Uncompressed PCM audio stores raw samples accurately without discarding acoustic detail.',
    ],
    sections: [
      {
        heading: 'From Air Pressure to Numbers',
        paragraphs: [
          'A microphone converts vibrating air into a continuous electrical voltage. An analog-to-digital converter (ADC) takes rapid snapshots of that voltage and writes each measurement as a binary number. This raw sequence of measurements is called Pulse-Code Modulation (PCM).',
        ],
      },
      {
        heading: 'Why Sample Rate and Bit Depth Both Matter',
        paragraphs: [
          'Sample rate controls the horizontal time resolution and determines the highest frequency a system can accurately capture (up to half the sample rate, known as the Nyquist limit). Bit depth controls the vertical precision and sets the theoretical noise floor.',
        ],
        bullets: [
          '16-bit audio offers roughly 96 dB of theoretical dynamic range—plenty for finished CDs and streaming.',
          '24-bit audio offers roughly 144 dB of theoretical dynamic range—ideal headroom for recording and mixing.',
          '32-bit float prevents internal clipping while editing inside modern audio engines.',
        ],
      },
      {
        heading: 'Working with Digital Audio in the Browser',
        paragraphs: [
          'Modern browsers decode compressed files into floating-point PCM buffers inside the Web Audio API. That allows you to trim, reverse, normalize, inspect frequencies, and export clean uncompressed WAV files locally without sending audio to any remote server.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-sample-rate-calculator', 'sample-rate-converter', 'audio-bitrate-calculator', 'audio-waveform-visualizer'],
  },
  {
    slug: 'audio-formats-explained',
    title: 'Audio Formats Explained: Containers, Codecs & Browser Support',
    shortTitle: 'Audio Formats Explained',
    category: 'Formats & Compression',
    variant: 'orange',
    readTimeMinutes: 5,
    seoTitle: 'Audio Formats Explained: WAV, MP3, FLAC, AAC, OGG | RajMusicBox',
    seoDescription:
      'Learn the difference between audio containers and codecs across WAV, MP3, FLAC, AAC, M4A, OGG, and WebM files.',
    summary:
      'Understand what each file extension means, how codecs differ from containers, and which formats work best for editing vs. sharing.',
    keyTakeaways: [
      'A container (like M4A or WebM) wraps the data; a codec (like AAC, Opus, or PCM) encodes the sound.',
      'Uncompressed formats preserve every sample for editing; lossy formats shrink size for fast delivery.',
      'Always archive masters in WAV or FLAC before generating smaller MP3 or AAC copies.',
    ],
    sections: [
      {
        heading: 'Uncompressed, Lossless, and Lossy Families',
        paragraphs: [
          'Audio formats fall into three practical categories: uncompressed PCM (WAV, AIFF), lossless compressed (FLAC, ALAC), and lossy compressed (MP3, AAC, OGG Vorbis, Opus). Each category trades storage space against acoustic permanence and editing flexibility.',
        ],
      },
      {
        heading: 'Common Formats at a Glance',
        bullets: [
          'WAV: Uncompressed PCM standard for editing, mastering, sound effects, and broad device compatibility.',
          'FLAC: Lossless compression that shrinks WAV files by roughly 30–50% with zero audio loss.',
          'MP3: Widely compatible lossy format for quick demos, voice notes, and legacy playback devices.',
          'AAC / M4A: Efficient lossy format used by mobile platforms, streaming services, and video workflows.',
          'OGG / WebM: Open web-friendly containers commonly used for browser recordings and games.',
        ],
        paragraphs: [
          'When converting files, avoid converting repeatedly from one lossy format to another (for example, MP3 to AAC to MP3), because each re-encode discards additional audio information.',
        ],
      },
      {
        heading: 'Checking What a File Really Contains',
        paragraphs: [
          'Sometimes a file extension is renamed incorrectly. Inspecting the binary file header reveals the true codec signature before you attempt conversion or upload to a distribution platform.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-format-checker', 'audio-converter', 'audio-metadata-viewer'],
  },
  {
    slug: 'mp3-vs-wav-vs-flac',
    title: 'MP3 vs WAV vs FLAC: Which Audio Format Should You Choose?',
    shortTitle: 'MP3 vs WAV vs FLAC',
    category: 'Formats & Compression',
    variant: 'pink',
    readTimeMinutes: 5,
    seoTitle: 'MP3 vs WAV vs FLAC — Complete Audio Comparison | RajMusicBox',
    seoDescription:
      'Compare MP3, WAV, and FLAC side by side for sound quality, file size, compatibility, editing performance, and long-term archiving.',
    summary:
      'A practical decision guide so you pick the right format for studio editing, archival storage, podcasts, or casual listening.',
    keyTakeaways: [
      'Use WAV during active recording, cutting, merging, and mastering.',
      'Use FLAC to archive finished masters and lossless collections at smaller file sizes.',
      'Use MP3 (192–320 kbps) only for final sharing when small file size or legacy playback matters.',
    ],
    sections: [
      {
        heading: 'File Size Comparison (3-Minute Stereo Song, 44.1 kHz)',
        paragraphs: [
          'Uncompressed 16-bit/44.1 kHz stereo WAV uses approximately 10.1 MB per minute, so a 3-minute song takes about 30 MB. FLAC stores the identical audio mathematically using around 15–21 MB. A 320 kbps MP3 trims the same song down to about 7.2 MB, while a 128 kbps MP3 takes roughly 2.9 MB.',
        ],
      },
      {
        heading: 'Sound Quality and Editing Headroom',
        paragraphs: [
          'WAV and FLAC decode to bit-identical PCM waveforms. MP3 removes subtle frequencies masked by louder sounds using a psychoacoustic model. At high bitrates (256–320 kbps) MP3 often sounds transparent on casual playback, but repeated editing and re-exporting reveal artifacts such as pre-echo and dull highs.',
        ],
      },
      {
        heading: 'Best Choice by Workflow',
        bullets: [
          'Editing, slicing, or mixing in browser/DAW: WAV.',
          'Long-term backup of masters and stems: FLAC (or WAV).',
          'Emailing quick song demos or ringtone clips: MP3.',
          'Checking real embedded tags across formats: inspect file metadata before distribution.',
        ],
        paragraphs: [
          'If you already have an MP3 file, converting it back into WAV will not restore lost detail—it simply unpacks the existing audio so editors can work on it without adding another lossy generation.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-converter', 'audio-bitrate-calculator', 'audio-sample-rate-calculator', 'audio-format-checker'],
  },
  {
    slug: 'audio-bitrate-explained',
    title: 'Audio Bitrate Explained: kbps, CBR, VBR & File Size Math',
    shortTitle: 'Audio Bitrate Explained',
    category: 'Formats & Compression',
    variant: 'purple',
    readTimeMinutes: 4,
    seoTitle: 'Audio Bitrate Explained: kbps, CBR vs VBR | RajMusicBox',
    seoDescription:
      'Learn how audio bitrate (kbps) affects quality and file size, and compare CBR, VBR, and ABR encoding modes.',
    summary:
      'Understand why a 320 kbps track sounds fuller than a 96 kbps track and how to estimate exact storage usage.',
    keyTakeaways: [
      'Bitrate measures how many kilobits of data represent each second of audio (kbps).',
      'Stereo PCM at 16-bit / 44.1 kHz equals exactly 1,411.2 kbps uncompressed.',
      'VBR allocates extra bits to complex moments and saves space during silence or simple passages.',
    ],
    sections: [
      {
        heading: 'What kbps Means in Practice',
        paragraphs: [
          'Bitrate describes data flow per second. For speech-only podcasts, 64–96 kbps mono or 128 kbps stereo is usually clean and lightweight. For stereo music, 192 kbps is a solid baseline and 256–320 kbps gives strong fidelity across cymbals, reverb tails, and dense mixes.',
        ],
      },
      {
        heading: 'CBR vs VBR vs ABR',
        bullets: [
          'CBR (Constant Bitrate): Same kbps every second; predictable file sizes and maximum older-device compatibility.',
          'VBR (Variable Bitrate): Adapts kbps moment-by-moment; better average quality per megabyte.',
          'ABR (Average Bitrate): Aims near a target average while flexing slightly for busy sections.',
        ],
        paragraphs: [
          'To estimate file size quickly: multiply bitrate (kbps) by duration (seconds), then divide by 8,000 to get megabytes (decimal MB).',
        ],
      },
    ],
    relatedToolSlugs: ['audio-bitrate-calculator', 'audio-sample-rate-calculator', 'audio-converter'],
  },
  {
    slug: 'sample-rate-explained',
    title: 'Sample Rate Explained: 44.1 kHz vs 48 kHz vs 96 kHz',
    shortTitle: 'Sample Rate Explained',
    category: 'Formats & Compression',
    variant: 'cyan',
    readTimeMinutes: 4,
    seoTitle: 'Sample Rate Explained: 44.1 kHz vs 48 kHz vs 96 kHz | RajMusicBox',
    seoDescription:
      'Understand when to use 44.1 kHz, 48 kHz, or 96 kHz sample rates for music releases, video production, podcasts, and sound design.',
    summary:
      'Choose the right sample rate without wasting hard drive space or causing pitch/sync mismatches between projects.',
    keyTakeaways: [
      '44.1 kHz is the traditional standard for music streaming and CDs (covers up to 22.05 kHz).',
      '48 kHz is the standard for video, film, broadcast, YouTube, and podcasts.',
      '96 kHz is useful mainly for extreme pitch-shifting, sound design, and archival sessions.',
    ],
    sections: [
      {
        heading: 'The Nyquist Theorem in Plain English',
        paragraphs: [
          'To reconstruct a sound wave cleanly without false frequencies (aliasing), you must sample at more than twice the highest frequency present. Because human hearing tops out around 20 kHz, 44.1 kHz and 48 kHz both comfortably capture the entire audible spectrum.',
        ],
      },
      {
        heading: 'Matching Sample Rates Before Merging',
        paragraphs: [
          'Always match sample rates before joining clips or dropping audio into a video timeline. Mixing 44.1 kHz and 48 kHz files without resampling can create timing drift, subtle clicks, or unexpected playback speed changes.',
        ],
      },
    ],
    relatedToolSlugs: ['sample-rate-converter', 'audio-sample-rate-calculator', 'audio-merger'],
  },
  {
    slug: 'audio-compression-guide',
    title: 'Audio Compression Guide: Dynamic Range, Threshold, Ratio & Release',
    shortTitle: 'Audio Compression Guide',
    category: 'Editing & Mixing',
    variant: 'purple',
    readTimeMinutes: 5,
    seoTitle: 'Audio Compression Guide: Threshold, Ratio, Attack & Release | RajMusicBox',
    seoDescription:
      'Master dynamic range compression with clear explanations of threshold, ratio, attack, release, and makeup gain for vocals and mixes.',
    summary:
      'Learn how compressors tame sudden peaks, keep vocals consistent, and add controlled punch to drums and podcasts.',
    keyTakeaways: [
      'Data compression shrinks file size; dynamic range compression evens out loud and quiet parts.',
      'Threshold sets where compression begins; ratio sets how strongly peaks above it are reduced.',
      'Use makeup gain carefully to bring average volume back up after taming peaks.',
    ],
    sections: [
      {
        heading: 'The Five Core Controls',
        bullets: [
          'Threshold (dB): Level where the compressor starts acting.',
          'Ratio (e.g., 3:1): For every 3 dB above threshold, only 1 dB exits.',
          'Attack (ms): How quickly the compressor reacts once a peak crosses threshold.',
          'Release (ms): How fast gain returns to normal after the signal drops below threshold.',
          'Makeup Gain (dB): Boosts the balanced signal back toward target loudness.',
        ],
        paragraphs: [
          'Start with gentle settings (around 2:1 to 4:1 ratio, 3–6 dB of gain reduction) and listen for breathing or pumping artifacts before pushing further.',
        ],
      },
      {
        heading: 'Starting Points for Vocals & Podcasts',
        paragraphs: [
          'Spoken voice often benefits from a moderate 3:1 ratio, medium-fast attack (5–15 ms), and natural release (80–150 ms) followed by peak normalization so every word stays intelligible on small phone speakers.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-compressor', 'audio-normalizer', 'audio-volume-changer'],
  },
  {
    slug: 'audio-file-size-guide',
    title: 'Audio File Size Guide: Calculate Storage for WAV, FLAC & MP3',
    shortTitle: 'Audio File Size Guide',
    category: 'Formats & Compression',
    variant: 'orange',
    readTimeMinutes: 4,
    seoTitle: 'Audio File Size Guide & Storage Calculator Tips | RajMusicBox',
    seoDescription:
      'Estimate exact audio file sizes for recordings, albums, podcasts, and stems by duration, channels, sample rate, bit depth, and bitrate.',
    summary:
      'Avoid running out of disk space or hitting email upload limits by understanding exact PCM and compressed file size math.',
    keyTakeaways: [
      'Uncompressed size = Sample Rate × Bit Depth × Channels × Seconds ÷ 8 (bytes).',
      'Switching from stereo (2 ch) to mono (1 ch) cuts file size exactly in half.',
      'Doubling sample rate from 44.1 kHz to 88.2 kHz doubles uncompressed WAV storage.',
    ],
    sections: [
      {
        heading: 'Uncompressed PCM Storage Examples',
        bullets: [
          '16-bit / 44.1 kHz Mono WAV: ~5.0 MB per minute.',
          '16-bit / 44.1 kHz Stereo WAV: ~10.1 MB per minute.',
          '24-bit / 48 kHz Stereo WAV: ~17.3 MB per minute.',
          '24-bit / 96 kHz Stereo WAV: ~34.6 MB per minute.',
        ],
        paragraphs: [
          'Knowing these ratios makes it easy to plan multi-track recording drives, cloud backups, and browser editing buffers (large multi-hour WAVs use substantial browser memory).',
        ],
      },
      {
        heading: 'Smart Ways to Reduce File Size Cleanly',
        paragraphs: [
          'For solo voice recordings, export in mono rather than stereo to halve file size with zero quality penalty. Trim dead air and long silent tails before exporting, and keep masters in FLAC if archiving long projects.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-sample-rate-calculator', 'audio-bitrate-calculator', 'audio-channel-converter', 'audio-silence-remover'],
  },
  {
    slug: 'audio-conversion-guide',
    title: 'Audio Conversion Guide: Converting Cleanly Without Quality Loss',
    shortTitle: 'Audio Conversion Guide',
    category: 'Formats & Compression',
    variant: 'emerald',
    readTimeMinutes: 4,
    seoTitle: 'Audio Conversion Guide: Best Practices | RajMusicBox',
    seoDescription:
      'Follow safe conversion practices when changing audio formats, sample rates, and mono/stereo channels directly in your browser.',
    summary:
      'Keep your audio crisp during conversions by avoiding generation loss, clipping, and accidental channel collapse.',
    keyTakeaways: [
      'Always convert from the highest-quality original source file available.',
      'Exporting browser-decoded audio as WAV guarantees zero extra lossy compression.',
      'Check sample rate and mono/stereo requirements before converting for video or web.',
    ],
    sections: [
      {
        heading: 'Avoiding Generation Loss',
        paragraphs: [
          'Every time a file is re-encoded into a lossy format like MP3 or AAC, additional subtle detail is permanently discarded. If you need both an MP3 and a WAV version of a song, create both from the original master—never convert the MP3 back into another lossy format.',
        ],
      },
      {
        heading: 'Safe Step-by-Step Conversion Workflow',
        bullets: [
          'Verify the real format and codec metadata of your input file first.',
          'Choose matching sample rate (44.1 kHz music / 48 kHz video) and channel count.',
          'Listen to the exported file briefly to check start/end fades and peak levels.',
        ],
        paragraphs: [
          'Browser-based conversion runs privately on your device, which is especially helpful for unreleased tracks, voiceovers, and client audio.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-converter', 'sample-rate-converter', 'audio-channel-converter', 'audio-format-checker'],
  },
  {
    slug: 'audio-quality-optimization',
    title: 'Audio Quality Optimization: Practical Steps for Cleaner Sound',
    shortTitle: 'Audio Quality Optimization',
    category: 'Editing & Mixing',
    variant: 'emerald',
    readTimeMinutes: 5,
    seoTitle: 'Audio Quality Optimization Tips for Creators | RajMusicBox',
    seoDescription:
      'Improve clarity, headroom, balance, and loudness consistency of recordings, music tracks, and podcasts using simple editing steps.',
    summary:
      'High-impact cleanup steps that elevate everyday recordings without expensive plugins or studio gear.',
    keyTakeaways: [
      'Prevent digital clipping (exceeding 0 dBFS)—you cannot easily undo severe distortion later.',
      'Normalize cleanly with a small ceiling (like -0.1 to -1.0 dBFS) instead of blindly boosting gain.',
      'Trim distracting silence and add short edge fades to prevent start/end pops.',
    ],
    sections: [
      {
        heading: 'Start Clean at the Source',
        paragraphs: [
          'No software effect fully replaces a quiet room and proper microphone distance. Record slightly conservative levels peaking between -12 dBFS and -6 dBFS so loud laughs, choruses, or drum hits never clip.',
        ],
      },
      {
        heading: 'Essential Cleanup Order',
        bullets: [
          'Trim unwanted intros, coughs, and dead air.',
          'Apply subtle fade-in and fade-out handles to eliminate clicks.',
          'Use gentle compression to stabilize wide level swings.',
          'Finish with Peak or RMS normalization to hit a balanced playback level.',
        ],
        paragraphs: [
          'Inspecting your waveform and spectrum reveals low-frequency rumble, harsh peaks, or silent gaps that are easy to miss on laptop speakers alone.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-normalizer', 'audio-fade-tool', 'audio-silence-remover', 'audio-spectrum-analyzer'],
  },
  {
    slug: 'volume-and-loudness-explained',
    title: 'Volume and Loudness Explained: Peak, RMS, dBFS & Clipping',
    shortTitle: 'Volume & Loudness',
    category: 'Editing & Mixing',
    variant: 'orange',
    readTimeMinutes: 4,
    seoTitle: 'Volume and Loudness Explained: Peak, RMS & dBFS | RajMusicBox',
    seoDescription:
      'Understand the difference between digital peak levels, RMS average loudness, dBFS, and clipping so your audio sounds loud yet clean.',
    summary:
      'Why two songs with the exact same peak level can sound completely different in perceived loudness.',
    keyTakeaways: [
      'dBFS counts down from 0 dBFS, the maximum level digital audio can hold before clipping.',
      'Peak measures the single tallest spike; RMS measures sustained average energy.',
      'Leave at least -0.1 to -1.0 dBFS ceiling when normalizing to avoid inter-sample distortion.',
    ],
    sections: [
      {
        heading: 'Peak vs RMS Normalization',
        paragraphs: [
          'Peak normalization lifts the entire track uniformly until the single loudest spike hits your target ceiling (for example, -0.1 dBFS). If a recording has one brief clap or pop, the rest of the track may still feel quiet. RMS normalization balances the average energy, bringing quiet speech and dynamic music up smoothly while respecting a safety ceiling.',
        ],
      },
      {
        heading: 'Avoiding Digital Clipping',
        paragraphs: [
          'When gain pushes waveform tips past 0 dBFS, samples are sliced flat—creating harsh crackling distortion. Always listen after boosting volume and lower gain or add compression if you hear grit on loud moments.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-normalizer', 'audio-volume-changer', 'audio-compressor', 'audio-noise-level-analyzer'],
  },
  {
    slug: 'equalizer-basics',
    title: 'Equalizer (EQ) Basics: Frequency Bands, Cuts & Boosts',
    shortTitle: 'Equalizer Basics',
    category: 'Editing & Mixing',
    variant: 'cyan',
    readTimeMinutes: 4,
    seoTitle: 'Equalizer Basics: EQ Frequency Bands Explained | RajMusicBox',
    seoDescription:
      'Learn how EQ shapes tone across sub-bass, bass, mids, presence, and air—and why gentle subtractive cuts often sound best.',
    summary:
      'Use your ears alongside a live FFT spectrum analyzer to locate muddy low-mids, rumble, or harsh peaks.',
    keyTakeaways: [
      'Subtractive EQ (cutting problem frequencies) usually creates clearer results than heavy boosts.',
      'High-pass filtering removes inaudible room rumble and mic bumps below ~80 Hz on vocals.',
      'Small adjustments of 1.5–3 dB go a long way in a balanced mix.',
    ],
    sections: [
      {
        heading: 'Reading the Frequency Spectrum',
        bullets: [
          'Sub-bass (20–60 Hz): physical rumble, deep synths, sub kicks.',
          'Bass (60–250 Hz): warmth and fullness; too much causes boominess.',
          'Low-mids (250–500 Hz): body; excess creates muddiness or boxiness.',
          'Mids & Upper-mids (500 Hz–4 kHz): vocal clarity, instrument bite, ear fatigue if harsh.',
          'Presence & Air (4–20 kHz): detail, sparkle, sibilance around 5–8 kHz.',
        ],
        paragraphs: [
          'Checking a track inside a real-time spectrum analyzer lets you verify whether bass build-up or background hum is cluttering a recording.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-spectrum-analyzer', 'music-frequency-analyzer', 'tone-generator'],
  },
  {
    slug: 'bass-and-treble-explained',
    title: 'Bass and Treble Explained: Low-End Weight vs High-End Clarity',
    shortTitle: 'Bass & Treble Explained',
    category: 'Audio Basics',
    variant: 'pink',
    readTimeMinutes: 3,
    seoTitle: 'Bass and Treble Explained: Frequency Guide | RajMusicBox',
    seoDescription:
      'Understand what bass, midrange, and treble mean in speakers, headphones, and audio editing—and how to balance them comfortably.',
    summary:
      'Learn why cranking bass or treble hides musical detail and how to keep mixes sounding balanced on any device.',
    keyTakeaways: [
      'Bass covers low frequencies (~20–250 Hz) that create warmth, weight, and groove.',
      'Treble covers upper frequencies (~4–20 kHz) that provide crispness, detail, and air.',
      'Midrange (~250 Hz–4 kHz) carries the core of voices, melodies, and speech intelligibility.',
    ],
    sections: [
      {
        heading: 'Balancing Bass and Treble on Real Playback Systems',
        paragraphs: [
          'Phone speakers reproduce almost no sub-bass, while car stereos and consumer earbuds often exaggerate bass and treble in a “V-shape” curve. Checking your audio’s energy distribution across frequencies helps ensure vocals stay clear on small speakers without turning boomy on large subwoofers.',
        ],
      },
      {
        heading: 'Testing Your Ears Safely',
        paragraphs: [
          'Use a pure sine wave tone generator at modest volume to hear how 60 Hz bass, 1,000 Hz midrange, and 8,000 Hz treble sound on your own headphones or studio monitors.',
        ],
      },
    ],
    relatedToolSlugs: ['tone-generator', 'sound-wave-generator', 'music-frequency-analyzer'],
  },
  {
    slug: 'stereo-vs-mono-audio',
    title: 'Stereo vs Mono Audio: When to Use One Channel vs Two',
    shortTitle: 'Stereo vs Mono Audio',
    category: 'Audio Basics',
    variant: 'emerald',
    readTimeMinutes: 4,
    seoTitle: 'Stereo vs Mono Audio: Practical Guide | RajMusicBox',
    seoDescription:
      'Learn the difference between mono and stereo channels, when mono improves clarity and halves file size, and how to convert safely.',
    summary:
      'Avoid lopsided single-ear recordings and cut podcast file sizes in half by choosing the right channel layout.',
    keyTakeaways: [
      'Mono uses one channel played equally through both speakers; stereo uses independent Left and Right.',
      'Solo voiceovers, bass guitars, kick drums, and single-mic recordings belong in mono.',
      'Music masters, acoustic rooms, synths, and wide ambiences shine in stereo.',
    ],
    sections: [
      {
        heading: 'Why Mono Saves Time and Space',
        paragraphs: [
          'If a voice was recorded with one microphone into a stereo interface, it sometimes ends up playing only in the left ear. Converting stereo to true mono centers the voice evenly in both ears and cuts uncompressed file size by 50%.',
        ],
      },
      {
        heading: 'Checking Stereo Compatibility',
        paragraphs: [
          'Many smart speakers, café sound systems, and phone speakers play in mono. Summing your mix briefly to mono reveals whether wide stereo effects cancel out key instruments or vocals.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-channel-converter', 'audio-converter', 'audio-sample-rate-calculator'],
  },
  {
    slug: 'audio-editing-basics',
    title: 'Audio Editing Basics: Trim, Cut, Fade, Reverse & Speed Control',
    shortTitle: 'Audio Editing Basics',
    category: 'Editing & Mixing',
    variant: 'orange',
    readTimeMinutes: 5,
    seoTitle: 'Audio Editing Basics for Beginners | RajMusicBox',
    seoDescription:
      'Master essential audio editing techniques: trimming edges, cutting mistakes, adding fades, changing speed/pitch, and reversing clips.',
    summary:
      'A step-by-step introduction to clean, non-destructive editing habits for music clips, demos, and spoken audio.',
    keyTakeaways: [
      'Always keep a backup copy of your original recording before editing.',
      'Trim tightly at zero-crossings or apply short fades (10–50 ms) to stop clicks and pops.',
      'Preview speed and pitch shifts carefully—varispeed links tempo and pitch naturally.',
    ],
    sections: [
      {
        heading: 'Core Edits You Use Every Day',
        bullets: [
          'Trimming: Keeping only the clean section between Start and End markers.',
          'Cutting: Removing a middle mistake, cough, or unwanted verse cleanly.',
          'Fading: Ramping audio smoothly up from silence or gently down at the ending.',
          'Silence Removal: Stripping long pauses automatically from voice notes or podcasts.',
          'Speed & Pitch: Creating slowed/sped-up edits or matching rehearsal keys.',
          'Reversing: Flipping a cymbal swell, vocal riser, or chord backwards for creative transitions.',
        ],
        paragraphs: [
          'Working cleanly in short passes makes every final track sound tighter and more deliberate.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-trimmer', 'audio-cutter', 'audio-fade-tool', 'audio-reverse-tool'],
  },
  {
    slug: 'noise-reduction-guide',
    title: 'Noise Reduction Guide: Identifying Hiss, Hum & Room Ambience',
    shortTitle: 'Noise Reduction Guide',
    category: 'Recording & Noise',
    variant: 'cyan',
    readTimeMinutes: 4,
    seoTitle: 'Noise Reduction Guide: Cut Hiss, Hum & Silence | RajMusicBox',
    seoDescription:
      'Learn how to diagnose background noise floors, reduce room hiss and electrical hum, and tighten noisy pauses in voice and music recordings.',
    summary:
      'Fix common background noise problems at the source and clean remaining quiet gaps cleanly without robotic artifacts.',
    keyTakeaways: [
      'Measure your room noise floor first—quiet bedrooms typically sit well below -50 dBFS.',
      'Heavy digital noise reduction creates watery “underwater” artifacts; light cleanup wins.',
      'Removing or lowering silent pauses immediately makes spoken audio sound cleaner.',
    ],
    sections: [
      {
        heading: 'Spot the Type of Noise First',
        bullets: [
          'Low hum (50/60 Hz): Ground loops, laptop chargers, or fluorescent lighting.',
          'Air/broadband hiss: Fans, air conditioners, open windows, or turned-up mic preamps.',
          'Room echo (reverb): Bare walls, tile floors, and high ceilings.',
        ],
        paragraphs: [
          'Turning off AC units, moving away from laptop fans, and recording near curtains or soft furnishings removes more noise cleanly than any post-processing filter.',
        ],
      },
      {
        heading: 'Tightening Gaps Between Phrases',
        paragraphs: [
          'Once your signal is recorded, silence detection and automatic silence removal cut empty noisy spaces while keeping gentle padding around words so sentences still flow naturally.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-noise-level-analyzer', 'silence-detector', 'audio-silence-remover', 'white-noise-generator'],
  },
  {
    slug: 'audio-recording-guide',
    title: 'Audio Recording Guide: Mic Checks, Gain Staging & Quiet Spaces',
    shortTitle: 'Audio Recording Guide',
    category: 'Recording & Noise',
    variant: 'pink',
    readTimeMinutes: 5,
    seoTitle: 'Audio Recording Guide for Clean Browser & Home Recording | RajMusicBox',
    seoDescription:
      'Prepare your microphone, room acoustics, and recording levels cleanly before capturing vocals, instruments, or demos.',
    summary:
      'Five-minute pre-recording checks that prevent clipping, echo, muted takes, and unusable tracks.',
    keyTakeaways: [
      'Always test your microphone selection and live input meter before starting a real take.',
      'Aim for peaks around -12 dBFS to -6 dBFS so louder moments never distort.',
      'Wear closed-back headphones when monitoring to avoid backing-track bleed.',
    ],
    sections: [
      {
        heading: 'Quick Pre-Take Checklist',
        bullets: [
          'Close noisy browser tabs, phone notifications, and nearby fans.',
          'Position the mic 15–25 cm away at a slight angle to reduce plosives (“p” and “b” puffs).',
          'Record a 5-second test line, play it back, and inspect the waveform and noise floor.',
          'Leave 2–3 seconds of quiet “room tone” at the start to help with smooth fades.',
        ],
        paragraphs: [
          'Recording directly in your browser keeps voice memos and musical ideas private on your device with zero account friction.',
        ],
      },
    ],
    relatedToolSlugs: ['online-voice-recorder', 'microphone-test', 'audio-noise-level-analyzer'],
  },
  {
    slug: 'podcast-audio-guide',
    title: 'Podcast Audio Guide: Clean Editing, Loudness & Pacing',
    shortTitle: 'Podcast Audio Guide',
    category: 'Recording & Noise',
    variant: 'orange',
    readTimeMinutes: 5,
    seoTitle: 'Podcast Audio Guide: Recording, Editing & Loudness | RajMusicBox',
    seoDescription:
      'Practical audio checklist for podcasters: mono speech recording, silence trimming, gentle compression, merging segments, and balanced volume.',
    summary:
      'Produce clear, consistent episodes that stay easy to listen to in headphones, cars, and noisy commutes.',
    keyTakeaways: [
      'Record spoken hosts in mono and keep consistent mic distance throughout the episode.',
      'Trim awkward long pauses gently while preserving natural conversational rhythm.',
      'Combine compression and normalization so quieter guests match the host clearly.',
    ],
    sections: [
      {
        heading: 'Simple Podcast Post-Production Flow',
        bullets: [
          'Convert multi-channel mono voices to centered mono files.',
          'Trim intros/outros and strip dead air without rushing laughs or transitions.',
          'Join intro music, main interview, and outro clips cleanly using an audio merger.',
          'Apply light compression (3:1) followed by Peak/RMS normalization and short edge fades.',
        ],
        paragraphs: [
          'Always listen to 30 seconds of the final export on ordinary earbuds—if you can hear every word clearly at low volume, your mix is ready.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-merger', 'audio-silence-remover', 'audio-compressor', 'audio-normalizer'],
  },
  {
    slug: 'voice-recording-guide',
    title: 'Voice Recording Guide: Singers, Voiceovers & Clear Speech',
    shortTitle: 'Voice Recording Guide',
    category: 'Recording & Noise',
    variant: 'emerald',
    readTimeMinutes: 4,
    seoTitle: 'Voice Recording Guide for Singers & Voiceovers | RajMusicBox',
    seoDescription:
      'Get crisp vocal and voiceover takes with smart posture, mic distance, breath control, and browser-based recording tips.',
    summary:
      'Turn quiet everyday spaces into dependable vocal booths for demos, narration, tutorials, and song sketches.',
    keyTakeaways: [
      'Consistent distance from the microphone keeps vocal volume natural and avoids boominess.',
      'Speaking slightly off-axis softens sharp “s” sounds and popping “p/b” bursts.',
      'Always warm up and hydrate before tracking narration or singing sessions.',
    ],
    sections: [
      {
        heading: 'Controlling Proximity Effect and Plosives',
        paragraphs: [
          'Directional microphones boost bass when you move very close—known as the proximity effect. Staying about a hand-span away keeps speech natural. If you still hear low air thumps on “p” and “b”, angle the mic slightly toward the corner of your mouth instead of dead-center.',
        ],
      },
      {
        heading: 'Reviewing and Cleaning Vocal Takes',
        paragraphs: [
          'After capturing a take, trim empty lead-ins, apply gentle fade-in/out ramps, and normalize the track so harmonies or narrated lessons sit cleanly beside background music.',
        ],
      },
    ],
    relatedToolSlugs: ['online-voice-recorder', 'microphone-test', 'audio-trimmer', 'audio-fade-tool'],
  },
  {
    slug: 'music-metadata-and-id3-tags',
    title: 'Music Metadata and ID3 Tags: Title, Artist, Album, BPM & Artwork',
    shortTitle: 'Metadata & ID3 Tags',
    category: 'Metadata & Legal',
    variant: 'purple',
    readTimeMinutes: 4,
    seoTitle: 'Music Metadata and ID3 Tags Explained | RajMusicBox',
    seoDescription:
      'Understand ID3v1, ID3v2, and RIFF/WAV metadata tags—plus how to inspect audio file information locally without uploading.',
    summary:
      'Learn what hidden text fields live inside your MP3 and WAV files so libraries, DJ apps, and players organize tracks accurately.',
    keyTakeaways: [
      'ID3v2 sits at the start of MP3 files and stores title, artist, album, year, genre, BPM, and cover art.',
      'WAV files use RIFF LIST/INFO chunks for basic embedded metadata.',
      'Always verify embedded metadata alongside actual technical specs (sample rate, channels, duration).',
    ],
    sections: [
      {
        heading: 'Why Accurate Metadata Matters',
        paragraphs: [
          'Clean tags make tracks searchable across cars, DJ decks, music apps, and archive folders. Consistent capitalization, track numbers, composer credits, and BPM tags save hours when organizing releases or large sample libraries.',
        ],
      },
      {
        heading: 'Inspecting Tags Safely in Your Browser',
        paragraphs: [
          'Binary metadata parsers read ID3v2, ID3v1, and RIFF chunks straight from your local file bytes—no upload required—and let you export clean JSON reports for documentation.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-metadata-viewer', 'audio-format-checker', 'lyrics-formatter'],
  },
  {
    slug: 'audio-trimming-and-merging',
    title: 'Audio Trimming and Merging: Seamless Clips, Intros & Mashups',
    shortTitle: 'Trimming & Merging',
    category: 'Editing & Mixing',
    variant: 'pink',
    readTimeMinutes: 4,
    seoTitle: 'Audio Trimming and Merging Guide | RajMusicBox',
    seoDescription:
      'Learn how to trim song clips cleanly, remove dead air, match sample rates, and merge multiple audio files with zero audible pops.',
    summary:
      'Build clean podcasts, rehearsal loops, medleys, and ringtone clips by combining precision trims with smooth transitions.',
    keyTakeaways: [
      'Trim tightly at silent beats or zero-crossings to avoid clicks at edit boundaries.',
      'Add tiny 15–50 ms fade-ins and fade-outs at clip edges when joining spoken segments.',
      'Check total combined track runtime before exporting long mixes or setlists.',
    ],
    sections: [
      {
        heading: 'Preparing Clips Before Merging',
        paragraphs: [
          'When joining multiple files, matching loudness roughly across clips ensures listeners aren’t startled by a sudden volume jump between track one and track two. Normalize quiet voice clips first, order your segments cleanly, and calculate expected total length for planning.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-trimmer', 'audio-merger', 'audio-fade-tool', 'playlist-duration-calculator'],
  },
  {
    slug: 'audio-mixing-basics',
    title: 'Audio Mixing Basics: Balance, Panning, Dynamics & Headroom',
    shortTitle: 'Audio Mixing Basics',
    category: 'Editing & Mixing',
    variant: 'cyan',
    readTimeMinutes: 5,
    seoTitle: 'Audio Mixing Basics for Beginners | RajMusicBox',
    seoDescription:
      'Learn the fundamentals of audio mixing: volume balance, stereo panning, gentle EQ, dynamic compression, and leaving safe headroom.',
    summary:
      'Turn separate recorded tracks into one cohesive song by prioritizing simple balance over complicated effects.',
    keyTakeaways: [
      'Volume balance accounts for most of a great mix—set levels before reaching for heavy effects.',
      'Keep bass, kick, and lead vocal anchored center while panning supporting instruments gently.',
      'Aim for peak headroom around -6 dBFS during mixing to keep mastering clean.',
    ],
    sections: [
      {
        heading: 'The Four Pillars of a Clean Mix',
        bullets: [
          'Level Balance: Ensure the main vocal or melody leads naturally.',
          'Panning & Width: Give rhythm guitars, keys, and percussion breathing room left and right.',
          'Tone & Space: Clear muddiness in the low-mids using spectrum feedback.',
          'Dynamic Control: Smooth stray vocal/drum spikes with light compression.',
        ],
        paragraphs: [
          'Taking short ear breaks every 30 minutes prevents ear fatigue and helps you make smarter volume decisions.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-compressor', 'audio-spectrum-analyzer', 'audio-normalizer', 'audio-volume-changer'],
  },
  {
    slug: 'music-production-basics',
    title: 'Music Production Basics: Tempo, Key, Chords, Lyrics & Arrangement',
    shortTitle: 'Music Production Basics',
    category: 'Music Theory & Production',
    variant: 'orange',
    readTimeMinutes: 5,
    seoTitle: 'Music Production Basics: Key, BPM & Chords | RajMusicBox',
    seoDescription:
      'Plan a complete song from scratch using BPM selection, key/scale harmony, chord progressions, lyrics formatting, and bar-to-time math.',
    summary:
      'A practical roadmap linking songwriting ideas, rhythmic timing, and clean demo exports.',
    keyTakeaways: [
      'Pick a tempo (BPM) and musical key early so vocals, drums, and synths lock together easily.',
      'Use diatonic chord progressions (like I–V–vi–IV or ii–V–I) to establish emotional direction.',
      'Format verse/chorus lyrics cleanly and track bar counts to hit target song lengths.',
    ],
    sections: [
      {
        heading: 'Structuring a Song with Timing & Harmony',
        paragraphs: [
          'At 120 BPM in 4/4 time, every bar lasts exactly 2 seconds—meaning 16 bars take 32 seconds and a typical 96-bar pop song clocks around 3 minutes and 12 seconds. Pairing exact bar math with a clear key signature makes arrangement faster and more musical.',
        ],
      },
      {
        heading: 'Iterating Fast with Browser Tools',
        paragraphs: [
          'Draft chord progressions, transpose charts for your vocal range, organize lyric sections cleanly, and tap out groove tempos right inside your browser before opening a full DAW.',
        ],
      },
    ],
    relatedToolSlugs: ['chord-progression-generator', 'music-key-calculator', 'lyrics-formatter', 'song-duration-calculator'],
  },
  {
    slug: 'audio-export-settings',
    title: 'Audio Export Settings: Recommended Specs for Streaming, Video & Web',
    shortTitle: 'Audio Export Settings',
    category: 'Formats & Compression',
    variant: 'emerald',
    readTimeMinutes: 4,
    seoTitle: 'Best Audio Export Settings for Music, Video & Podcasts | RajMusicBox',
    seoDescription:
      'Choose reliable sample rates, bit depths, channels, and loudness ceilings when exporting music masters, YouTube audio, podcasts, and web clips.',
    summary:
      'Quick reference specs so your final bounce plays cleanly everywhere without clipping or sync drift.',
    keyTakeaways: [
      'Music Distribution / Masters: 24-bit or 16-bit WAV, 44.1 kHz (or 48 kHz), stereo, safe peak ceiling.',
      'Video & YouTube Audio: 48 kHz stereo WAV or high-bitrate AAC.',
      'Podcasts & Speech: Mono 44.1/48 kHz WAV master; export final feed MP3 around 96–128 kbps mono.',
    ],
    sections: [
      {
        heading: 'Final Export Sanity Check',
        bullets: [
          'Confirm start and end fades eliminate clicks and leave natural decay tails.',
          'Check sample rate matches the destination platform (44.1 kHz vs 48 kHz).',
          'Verify peaks stay below -0.1 to -1.0 dBFS to avoid clipping after streaming transcoding.',
          'Inspect embedded metadata tags and filename conventions before sharing.',
        ],
        paragraphs: [
          'Keeping an uncompressed WAV or FLAC master archived guarantees you can always re-export new versions cleanly later.',
        ],
      },
    ],
    relatedToolSlugs: ['audio-converter', 'sample-rate-converter', 'audio-normalizer', 'audio-metadata-viewer'],
  },
  {
    slug: 'safe-and-legal-music-usage',
    title: 'Safe and Legal Music Usage: Copyright, Licensing & Original Audio',
    shortTitle: 'Safe & Legal Music Usage',
    category: 'Metadata & Legal',
    variant: 'purple',
    readTimeMinutes: 5,
    seoTitle: 'Safe and Legal Music Usage: Copyright & Licensing | RajMusicBox',
    seoDescription:
      'Understand music copyright basics, royalty-free vs Creative Commons licenses, public domain works, and why RajMusicBox stays tools-only.',
    summary:
      'Protect your videos, podcasts, and releases by verifying rights before using any third-party song or sample.',
    keyTakeaways: [
      'Always own the rights or hold a written license before republishing someone else’s music.',
      '“Royalty-free” still has license terms (attribution, commercial vs personal limits).',
      'Edit and convert only audio files you created, own, or have permission to process.',
    ],
    sections: [
      {
        heading: 'Copyright Basics Every Creator Should Know',
        paragraphs: [
          'Most recorded songs have two distinct copyrights: the musical composition (melody and lyrics) and the sound recording (the specific recorded performance). Using even a short clip without permission can trigger automated takedowns or claims on streaming and video platforms.',
        ],
      },
      {
        heading: 'Safe Audio Sources',
        bullets: [
          'Original recordings, instruments, vocals, and synthesized tones you create yourself.',
          'Public domain compositions (note: modern recordings of old compositions may still be copyrighted).',
          'Licensed royalty-free or Creative Commons libraries when you follow exact attribution rules.',
        ],
        paragraphs: [
          'RajMusicBox is strictly an audio and music tools platform—we do not host copyrighted song downloads or pirated media, and all uploaded files stay strictly inside your local browser.',
        ],
      },
    ],
    relatedToolSlugs: ['sound-wave-generator', 'online-voice-recorder', 'audio-metadata-viewer'],
  },
];

export function getGuideBySlug(slug: string): AudioGuide | undefined {
  return AUDIO_GUIDES.find((g) => g.slug === slug);
}
