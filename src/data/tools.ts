import { CategorySlug } from './categories';

export type ToolSlug =
  | 'bpm-counter'
  | 'metronome'
  | 'song-duration-calculator'
  | 'music-key-calculator'
  | 'frequency-to-note'
  | 'musical-interval-calculator'
  | 'tempo-converter'
  | 'note-duration-calculator'
  | 'practice-time-tracker'
  | 'audio-sample-rate-calculator';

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
  shortDescription: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  popular: boolean;
  featured: boolean;
  recentlyAdded: boolean;
  iconName:
    | 'Activity'
    | 'Gauge'
    | 'Clock'
    | 'KeyRound'
    | 'Waves'
    | 'GitCompareArrows'
    | 'RefreshCw'
    | 'Music4'
    | 'Hourglass'
    | 'HardDrive';
  howToUse: string[];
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

export const TOOLS: ToolDefinition[] = [
  {
    slug: 'bpm-counter',
    name: 'BPM Counter',
    shortTitle: 'BPM Counter',
    category: 'tempo-and-rhythm',
    secondaryCategories: ['music-production', 'music-practice'],
    shortDescription: 'Tap along to any song or groove with mouse or keyboard to measure exact beats per minute.',
    intro:
      'Find the tempo of any track, live rehearsal, or rhythmic idea in seconds. Tap the pad or press your Spacebar in time with the beat to measure both instant and rolling average BPM with millisecond precision.',
    seoTitle: 'Online BPM Counter & Tap Tempo Tool — RajMusicBox',
    seoDescription:
      'Measure song tempo accurately with the free RajMusicBox BPM Counter. Supports mouse tap, Spacebar keyboard tapping, average BPM, and instant reset.',
    keywords: ['bpm counter', 'tap tempo', 'beats per minute', 'song speed', 'dj tempo', 'rhythm'],
    popular: true,
    featured: true,
    recentlyAdded: false,
    iconName: 'Activity',
    howToUse: [
      'Listen to the steady pulse (quarter-note beat) of the song or audio track.',
      'Click the large Tap Beat button or press the Spacebar on every beat.',
      'Continue tapping for 6 to 12 beats so the rolling average stabilizes cleanly.',
      'Review the average BPM, instant BPM, and Italian tempo marking, then copy the result or reset for a new song.',
    ],
    formulaTitle: 'Beats Per Minute from Tap Intervals',
    formulaExpression: 'BPM = 60,000 / Average Interval (ms)',
    formulaExplanation:
      'Each tap records a high-resolution timestamp in milliseconds using the browser performance clock. The tool measures the time difference (Δt) between consecutive taps, averages recent intervals to smooth natural human timing jitter, and divides 60,000 milliseconds (one minute) by that average interval.',
    practicalExample: {
      scenario: 'A DJ wants to check the tempo of a house record before cueing the next track.',
      inputs: ['8 consecutive taps spaced roughly 483.9 ms apart'],
      outcome: '60,000 / 483.9 ms ≈ 124.0 BPM (Allegro), matching a classic house groove ready for beatmatching.',
    },
    keyFeatures: [
      'High-resolution performance.now() interval tracking for accurate tempo readings',
      'Full keyboard support via Spacebar or Enter for hands-free rhythm tapping',
      'Simultaneous display of rolling average BPM and latest instant tap BPM',
      'Automatic idle timeout reset after long pauses so stale taps never skew your count',
      'One-click Copy Result and instant Reset controls',
    ],
    relatedSlugs: ['metronome', 'tempo-converter', 'song-duration-calculator', 'note-duration-calculator'],
    faqs: [
      {
        question: 'How many taps are needed for an accurate BPM reading?',
        answer:
          'You get an initial reading after 2 taps, but tapping steadily for 8 to 16 beats dramatically reduces small human timing variations and yields a reliable average BPM.',
      },
      {
        question: 'Why did my BPM read half or double what I expected?',
        answer:
          'If you tap on half-notes instead of quarter-notes, the reading is half-time (e.g., 65 BPM instead of 130 BPM). Tapping eighth-notes gives double-time. Use the half/double reference shown alongside your result to verify.',
      },
      {
        question: 'Can I use the keyboard instead of clicking with a mouse?',
        answer:
          'Yes. Press the Spacebar or Enter key on desktop computers to tap smoothly without mouse-click travel delay, and press R to reset.',
      },
    ],
    educationalHeading: 'Understanding BPM and Tap Tempo Consistency',
    educationalParagraphs: [
      'Beats Per Minute (BPM) defines the pacing of music by counting how many pulse beats occur within sixty seconds. A calm acoustic ballad often sits between 65 and 80 BPM, modern pop frequently centers around 95 to 122 BPM, and drum-and-bass tracks commonly run near 170 to 175 BPM.',
      'Live acoustic performances naturally breathe and drift slightly by one or two BPM across choruses and verses, whereas electronic productions locked to a DAW clock stay mathematically fixed. Watching both the instant BPM and rolling average BPM helps you distinguish between a steady studio grid and an organic live tempo.',
    ],
  },
  {
    slug: 'metronome',
    name: 'Online Metronome',
    shortTitle: 'Metronome',
    category: 'tempo-and-rhythm',
    secondaryCategories: ['music-practice', 'guitar-and-piano'],
    shortDescription: 'Drift-free Web Audio API metronome with accents, time signatures, and selectable click tones.',
    intro:
      'Practice scales, drum rudiments, and tight studio takes with a precision Web Audio API metronome. Customize BPM, beats per measure, first-beat accents, click timbre, and output volume without timing drift.',
    seoTitle: 'Free Online Metronome with Web Audio Precision — RajMusicBox',
    seoDescription:
      'Stay locked in time with the RajMusicBox online metronome. Features Web Audio API scheduling, custom time signatures, accented downbeats, and volume control.',
    keywords: ['metronome', 'online metronome', 'click track', 'time signature', 'practice rhythm', 'web audio'],
    popular: true,
    featured: true,
    recentlyAdded: false,
    iconName: 'Gauge',
    howToUse: [
      'Set your target tempo using the BPM slider, quick tempo buttons, or numeric input (30 to 300 BPM).',
      'Select a time signature preset (such as 4/4, 3/4, or 6/8) or adjust beats per measure directly.',
      'Choose your preferred beat sound, toggle the accented downbeat on Beat 1, and set a comfortable volume.',
      'Click Start (or press Spacebar) to hear the pulse and watch the live beat indicators.',
    ],
    formulaTitle: 'Audio-Clock Beat Scheduling',
    formulaExpression: 'Beat Period (s) = 60 / BPM',
    formulaExplanation:
      'Unlike basic browser timers (setInterval) that jitter whenever the screen repaints, RajMusicBox schedules every click directly on the Web Audio API hardware clock (AudioContext.currentTime) using a lookahead queue. This keeps sub-millisecond timing stability even at fast tempos.',
    practicalExample: {
      scenario: 'A guitarist is building alternate-picking stamina on a 3/4 waltz passage.',
      inputs: ['Tempo: 96 BPM', 'Beats per measure: 3 (3/4)', 'Accent Beat 1: Enabled', 'Sound: Woodblock'],
      outcome: 'Each beat triggers every 0.625 seconds with a higher-pitched accented click on Beat 1 and lighter clicks on Beats 2 and 3.',
    },
    keyFeatures: [
      'Hardware-accurate Web Audio API lookahead scheduler with zero drift',
      'Wide 30–300 BPM range with fine +/-1 and +/-5 increment controls',
      'Common time signature presets plus custom 1–16 beats per measure',
      'Distinct first-beat downbeat accent toggle and three synthesized click sounds',
      'Real-time visual beat bar and master volume slider',
    ],
    relatedSlugs: ['bpm-counter', 'practice-time-tracker', 'tempo-converter', 'song-duration-calculator'],
    faqs: [
      {
        question: 'Why does this metronome use the Web Audio API instead of MP3 loops?',
        answer:
          'Synthesizing clicks directly via Web Audio oscillators scheduled on AudioContext.currentTime avoids audio file decoding lag, prevents looping seams, and allows instant BPM changes without stuttering.',
      },
      {
        question: 'Can I accent the first beat of each bar?',
        answer:
          'Yes. Keep the "Accent Beat 1" switch enabled to hear a distinct higher pitch and slightly stronger transient on the downbeat of every measure.',
      },
      {
        question: 'Does the metronome work on mobile phones and tablets?',
        answer:
          'Yes. Audio starts cleanly as soon as you tap the Start button (satisfying iOS and Android browser audio policies). Ensure your device mute switch is off.',
      },
    ],
    educationalHeading: 'Building Internal Time with a Precision Click',
    educationalParagraphs: [
      'Practicing with a metronome exposes subtle rushing during easy passages and dragging during technical leaps. Starting at 60–70% of performance tempo and nudging upward in 4–6 BPM increments builds clean muscle memory far faster than repeating mistakes at full speed.',
      'Experiment with turning off the downbeat accent occasionally, or treating the click as beats 2 and 4 in swing and funk grooves. Using the metronome as an interactive bandmate strengthens your internal subdivision rather than making you dependent on a rigid pulse.',
    ],
  },
  {
    slug: 'song-duration-calculator',
    name: 'Song Duration Calculator',
    shortTitle: 'Song Duration',
    category: 'music-production',
    secondaryCategories: ['tempo-and-rhythm', 'audio-engineering'],
    shortDescription: 'Calculate exact track length in minutes and seconds from bar count, BPM, and time signature.',
    intro:
      'Plan song arrangements, film cues, podcast beds, and live setlists with exact mathematical timing. Enter the total number of bars, tempo in BPM, and beats per bar to see total duration down to the millisecond.',
    seoTitle: 'Song Duration Calculator (Bars & BPM to Time) — RajMusicBox',
    seoDescription:
      'Convert musical bars, BPM, and time signatures into exact song duration in minutes and seconds with the RajMusicBox Song Duration Calculator.',
    keywords: ['song duration calculator', 'bars to seconds', 'track length', 'bpm to time', 'arrangement timing'],
    popular: true,
    featured: false,
    recentlyAdded: false,
    iconName: 'Clock',
    howToUse: [
      'Enter the total number of musical bars (measures) in your section or full track.',
      'Input your song tempo in BPM (e.g., 120 BPM).',
      'Choose a standard time signature or enter a custom beats-per-bar numerator and beat-unit denominator.',
      'Review the formatted MM:SS duration, total seconds, total beats, and seconds per bar.',
    ],
    formulaTitle: 'Song Length from Bars, Beats, and BPM',
    formulaExpression: 'Duration (s) = (Bars × Beats per Bar × 60) / BPM',
    formulaExplanation:
      'Multiply the number of bars by the beats per bar (adjusted by 4 / beat unit when using compound or eighth-note denominators relative to a quarter-note BPM clock) to get total quarter-note beats. Multiplying by 60 and dividing by BPM converts beats directly into total seconds.',
    practicalExample: {
      scenario: 'A producer is writing a 96-bar pop arrangement in 4/4 time at 128 BPM and wants to hit a 3-minute radio mark.',
      inputs: ['Bars: 96', 'BPM: 128', 'Time Signature: 4/4 (4 beats per bar)'],
      outcome: 'Total beats = 384. Duration = (384 × 60) / 128 = 180.00 seconds, or exactly 03:00 (3 minutes).',
    },
    keyFeatures: [
      'Supports standard meters (4/4, 3/4, 6/8, 5/4, 7/8) and fully custom time signatures',
      'Displays duration in MM:SS, HH:MM:SS, exact seconds, and total beats',
      'Shows per-bar length in seconds and bars-per-minute pacing for scoring cues',
      'Instant live updates with input validation and one-click copy',
    ],
    relatedSlugs: ['tempo-converter', 'note-duration-calculator', 'bpm-counter', 'audio-sample-rate-calculator'],
    faqs: [
      {
        question: 'How does the time signature denominator (bottom number) affect duration?',
        answer:
          'When BPM is expressed in quarter notes per minute (standard in most DAWs), a 6/8 bar contains six eighth notes, which equals 3 quarter-note beats. You can also toggle whether BPM represents the beat unit directly or quarter notes.',
      },
      {
        question: 'Can I calculate just a verse or chorus length instead of a full song?',
        answer:
          'Yes. Enter 8, 16, or 32 bars to measure individual song sections such as intros, builds, drops, or 30-second commercial cues.',
      },
      {
        question: 'What if my song has a tempo change halfway through?',
        answer:
          'Calculate each tempo section separately using its bar count and BPM, then add the resulting seconds together for the combined runtime.',
      },
    ],
    educationalHeading: 'Structuring Arrangements and Film Cues by Bar Count',
    educationalParagraphs: [
      'Knowing how musical measures translate to clock time is essential when writing music to strict deadlines—such as 15-second ad bumpers, 3-minute streaming singles, or timed scene transitions in film scoring. At 120 BPM in 4/4 time, every bar takes exactly two seconds, making 16 bars equal 32 seconds.',
      'When working in odd meters like 5/4 or 7/8, mental math quickly becomes error-prone. Calculating exact bar duration upfront prevents awkward fade-outs and lets you place climaxes precisely where visual cuts or vocal hooks land.',
    ],
  },
  {
    slug: 'music-key-calculator',
    name: 'Music Key Calculator',
    shortTitle: 'Music Key Calculator',
    category: 'music-theory',
    secondaryCategories: ['guitar-and-piano', 'music-production'],
    shortDescription: 'Select a tonic note and scale type to reveal scale notes, diatonic triads, relative key, and key signature.',
    intro:
      'Explore any major or minor musical key with proper theoretical note spelling. Pick a root note and scale mode manually to view every scale degree, diatonic triad, relative key, and sharp or flat key signature.',
    seoTitle: 'Music Key & Scale Calculator — Notes, Chords & Key Signatures | RajMusicBox',
    seoDescription:
      'Look up major and minor scale notes, key signatures, diatonic triads, and relative keys manually with the RajMusicBox Music Key Calculator.',
    keywords: ['music key calculator', 'scale notes', 'key signature', 'relative minor', 'diatonic chords', 'music theory'],
    popular: true,
    featured: true,
    recentlyAdded: false,
    iconName: 'KeyRound',
    howToUse: [
      'Select the root (tonic) pitch from the 12-note selector, choosing sharp or flat enharmonic spelling as needed.',
      'Choose Major, Natural Minor, Harmonic Minor, or Melodic Minor.',
      'Inspect the 7 scale notes, Roman numeral diatonic chords, relative major/minor key, and sharp/flat key signature.',
      'Optionally click Play Scale to audition the ascending notes directly through Web Audio synthesis.',
    ],
    formulaTitle: 'Scale Step Interval Formulas',
    formulaExpression: 'Major: W-W-H-W-W-W-H | Natural Minor: W-H-W-W-H-W-W',
    formulaExplanation:
      'Each diatonic key is constructed from whole steps (W = 2 semitones) and half steps (H = 1 semitone) starting on the chosen tonic note. Every letter name A through G appears once in a seven-note scale, determining whether notes are spelled with sharps or flats.',
    practicalExample: {
      scenario: 'A songwriter composing in E♭ Major wants to know which chords belong naturally to the key and what its relative minor is.',
      inputs: ['Root Note: E♭', 'Scale Mode: Major'],
      outcome: 'Scale notes: E♭, F, G, A♭, B♭, C, D. Key signature: 3 flats (B♭, E♭, A♭). Relative minor: C Minor. Diatonic triads: E♭, Fm, Gm, A♭, B♭, Cm, D°.',
    },
    keyFeatures: [
      'Proper enharmonic key spelling (e.g., F♯ Major uses E♯ rather than F)',
      'Supports Major, Natural Minor, Harmonic Minor, and Melodic Minor scales',
      'Instant diatonic triad chart with Roman numeral harmonic functions',
      'Relative major/minor, parallel key, and sharp/flat key signature breakdown',
      'Optional Web Audio API scale audition and copyable text summary',
    ],
    relatedSlugs: ['musical-interval-calculator', 'frequency-to-note', 'metronome', 'practice-time-tracker'],
    faqs: [
      {
        question: 'Does this tool detect the musical key of an uploaded MP3 or WAV file?',
        answer:
          'No. This is a manual music theory key and scale reference calculator. You choose the root note and scale type to examine its exact notes, key signature, and chords without automated audio file analysis.',
      },
      {
        question: 'What is the difference between a relative key and a parallel key?',
        answer:
          'A relative key shares the exact same key signature and set of pitches (such as C Major and A Minor). A parallel key starts on the same tonic note but changes mode and key signature (such as C Major and C Minor).',
      },
      {
        question: 'Why do Harmonic and Melodic Minor change the 6th or 7th note?',
        answer:
          'Raising the 7th degree in Harmonic Minor creates a half-step leading tone into the tonic, yielding a strong major dominant (V) chord. Melodic Minor also raises the 6th degree when ascending to eliminate the 3-semitone leap.',
      },
    ],
    educationalHeading: 'Navigating Key Signatures and Relative Scales',
    educationalParagraphs: [
      'A musical key establishes a tonal center (the tonic) and a curated family of seven pitches that create predictable tension and resolution. Moving clockwise around the Circle of Fifths adds one sharp per key (F♯, C♯, G♯, D♯, A♯, E♯, B♯), while moving counter-clockwise adds one flat per key (B♭, E♭, A♭, D♭, G♭, C♭, F♭).',
      'Understanding diatonic triads unlocks fast songwriting and ear training. In any major key, the I, IV, and V chords are major, the ii, iii, and vi chords are minor, and the vii° chord is diminished. Knowing the relative minor lets you pivot smoothly between bright major choruses and reflective minor bridges without leaving the key signature.',
    ],
  },
  {
    slug: 'frequency-to-note',
    name: 'Frequency to Note Converter',
    shortTitle: 'Frequency to Note',
    category: 'audio-engineering',
    secondaryCategories: ['guitar-and-piano', 'music-theory'],
    shortDescription: 'Convert any frequency in Hz into its nearest musical note, octave, cents deviation, and MIDI number.',
    intro:
      'Translate acoustic or electronic frequencies in Hertz (Hz) into exact musical pitches using 12-tone equal temperament. Adjust the A4 concert pitch reference, inspect cents sharpness or flatness, and audition the pitch.',
    seoTitle: 'Frequency to Note Converter (Hz to Musical Pitch & Cents) — RajMusicBox',
    seoDescription:
      'Convert frequency in Hz to the nearest musical note, octave, cents offset, and MIDI number with customizable A4 tuning on RajMusicBox.',
    keywords: ['frequency to note', 'hz to note', 'pitch converter', 'cents deviation', 'a440 tuning', 'audio frequency'],
    popular: true,
    featured: true,
    recentlyAdded: false,
    iconName: 'Waves',
    howToUse: [
      'Enter any audible frequency in Hertz (for example, 440 Hz, 82.41 Hz, or 261.63 Hz), or tap one of the instrument presets.',
      'Adjust the A4 reference tuning if you work outside standard 440 Hz (such as 432 Hz, 442 Hz, or Baroque 415 Hz).',
      'View the nearest musical note, octave number, cents deviation meter, exact target frequency, MIDI note number, and acoustic wavelength.',
      'Click Play Tone to hear the frequency directly through your speakers or headphones.',
    ],
    formulaTitle: '12-Tone Equal Temperament MIDI & Cents Formula',
    formulaExpression: 'MIDI = 69 + 12 × log₂(f / f_A4)  |  Cents = 1200 × log₂(f / f_note)',
    formulaExplanation:
      'In 12-tone equal temperament, every octave doubles in frequency and divides logarithmically into 12 equal semitones (100 cents each). Taking log₂ of the frequency ratio against A4 (MIDI note 69) gives the continuous semitone index; rounding gives the nearest note, and the fractional remainder multiplied by 100 yields the exact cents offset.',
    practicalExample: {
      scenario: 'An audio engineer spots a resonant room mode ringing at 112 Hz on a spectrum analyzer and wants to know which bass note triggers it.',
      inputs: ['Frequency: 112 Hz', 'A4 Reference: 440 Hz'],
      outcome: 'Nearest note: A2 (110.00 Hz), MIDI 45, sharp by +31.19 cents. Cutting slightly around 112 Hz tames the resonance around the open A guitar/bass string.',
    },
    keyFeatures: [
      'Accurate 12-TET logarithmic conversion across 20 Hz to 20,000 Hz',
      'Visual cents deviation gauge (-50 to +50 cents) with explicit Flat / In Tune / Sharp labels',
      'Customizable A4 concert pitch reference (415 Hz to 466 Hz)',
      'Instant presets for standard guitar strings, Middle C4, and concert A4',
      'Displays MIDI note number, exact target pitch Hz, and air wavelength',
    ],
    relatedSlugs: ['musical-interval-calculator', 'music-key-calculator', 'audio-sample-rate-calculator', 'metronome'],
    faqs: [
      {
        question: 'What is a "cent" in musical pitch measurement?',
        answer:
          'One cent is 1/100th of a semitone (1/1200th of an octave). Most trained musicians begin noticing pitch discrepancies around 5 to 10 cents; 0 cents means dead-on equal-tempered pitch.',
      },
      {
        question: 'Why do some orchestras tune A4 to 442 Hz instead of 440 Hz?',
        answer:
          'While ISO 16 specifies A4 = 440 Hz as the international standard, many European symphony orchestras tune slightly brighter at 442 Hz or 443 Hz, and early-music ensembles often use Baroque pitch at 415 Hz.',
      },
      {
        question: 'How is this useful for mixing and EQ?',
        answer:
          'Knowing the exact musical note of a sub-bass fundamental, snare resonance, or vocal sibilance lets you notch problem frequencies precisely or tune kick drums to match the song key.',
      },
    ],
    educationalHeading: 'Connecting Acoustics (Hz) with Musical Pitch',
    educationalParagraphs: [
      'Sound pitch is perceived logarithmically rather than linearly. Moving up one octave from A2 (110 Hz) to A3 (220 Hz) adds 110 Hz, whereas moving up one octave from A4 (440 Hz) to A5 (880 Hz) adds 440 Hz. That is why every semitone multiplies frequency by the twelfth root of two (approximately 1.059463).',
      'For guitarists, pianists, and mix engineers, bridging Hertz and note names speeds up both tuning and surgical EQ. Identifying that the low E string on a guitar vibrates at 82.41 Hz (E2) immediately explains why high-passing guitars gently below 80 Hz cleans up mud without thinning out the instrument fundamental.',
    ],
  },
  {
    slug: 'musical-interval-calculator',
    name: 'Musical Interval Calculator',
    shortTitle: 'Interval Calculator',
    category: 'music-theory',
    secondaryCategories: ['guitar-and-piano'],
    shortDescription: 'Measure semitone distance, interval name, inversion, and frequency ratio between any two notes.',
    intro:
      'Compare any two musical notes across octaves—including sharp and flat enharmonic spellings—to find the exact semitone span, simple and compound interval name, consonance quality, and frequency ratio.',
    seoTitle: 'Musical Interval Calculator (Semitones & Ratios) — RajMusicBox',
    seoDescription:
      'Calculate the exact semitone distance, interval name, inversion, and frequency ratio between any two musical notes online at RajMusicBox.',
    keywords: ['musical interval calculator', 'semitone distance', 'note interval', 'chord intervals', 'pitch distance'],
    popular: false,
    featured: true,
    recentlyAdded: false,
    iconName: 'GitCompareArrows',
    howToUse: [
      'Choose the first note pitch class (e.g., C, F♯, B♭) and its octave (C1 to B7).',
      'Choose the second note pitch class and octave.',
      'Read the calculated semitone count, direction (Ascending, Descending, or Unison), interval name, inversion, and frequency ratio.',
      'Click Play Interval to hear both notes sequentially and check the harmonic sound.',
    ],
    formulaTitle: 'Semitone Distance & Frequency Ratio',
    formulaExpression: 'Semitones = |MIDI₂ − MIDI₁|  |  Ratio = 2^(Semitones / 12)',
    formulaExplanation:
      'Each note and octave maps uniquely to a standard MIDI pitch index (where C4 = 60 and A4 = 69). Subtracting the first MIDI number from the second gives both direction and exact chromatic semitone distance. Modulo-12 mapping identifies the interval class and inversion.',
    practicalExample: {
      scenario: 'A vocalist wants to check the leap from G4 up to E5 in a chorus melody.',
      inputs: ['First Note: G4 (MIDI 67)', 'Second Note: E5 (MIDI 76)'],
      outcome: '9 ascending semitones — Major 6th (M6), Imperfect Consonance, equal-tempered frequency ratio 1.6818:1 (close to 5:3 just ratio).',
    },
    keyFeatures: [
      'Full 17-option enharmonic pitch selector covering natural, sharp, and flat spellings',
      'Supports simple intervals (unison to major 7th) and compound intervals (9ths, 11ths, 13ths, multi-octaves)',
      'Shows harmonic quality, interval inversion, equal-temperament ratio, and just-intonation reference',
      'One-click Swap Notes, Reset, Copy Result, and Web Audio playback',
    ],
    relatedSlugs: ['music-key-calculator', 'frequency-to-note', 'metronome', 'practice-time-tracker'],
    faqs: [
      {
        question: 'What is a compound interval?',
        answer:
          'Any interval wider than one octave (12 semitones) is called a compound interval—such as a Major 9th (14 semitones, an octave plus a Major 2nd) or a Major 13th (21 semitones).',
      },
      {
        question: 'How does interval inversion work?',
        answer:
          'Inverting an interval flips which note is on top by moving the lower note up an octave. The semitones of an interval and its inversion always sum to 12 (for example, a Perfect 5th of 7 semitones inverts to a Perfect 4th of 5 semitones).',
      },
      {
        question: 'Why does C♯ to F♭ sound like a Major 3rd?',
        answer:
          'In 12-tone equal temperament, enharmonically equivalent notes share the same semitone spacing (4 semitones). Depending on key context, a 4-semitone span is usually written as a Major 3rd.',
      },
    ],
    educationalHeading: 'Intervals: The Building Blocks of Chords and Melodies',
    educationalParagraphs: [
      'Every chord, scale, and melody is defined by the intervals between its notes rather than absolute pitch alone. Stacking a Major 3rd (4 semitones) and a Minor 3rd (3 semitones) builds a major triad; reversing them builds a minor triad. Recognizing these distances instantly improves sight-reading, improvisation, and vocal harmony arranging.',
      'Intervals also govern acoustic consonance. Ratios built from small whole numbers—like the octave (2:1), Perfect 5th (3:2), and Perfect 4th (4:3)—align cleanly in their overtone series, sounding open and stable, while tighter ratios like the Minor 2nd (16:15) create vibrant harmonic friction that wants to resolve.',
    ],
  },
  {
    slug: 'tempo-converter',
    name: 'Tempo Converter',
    shortTitle: 'Tempo Converter',
    category: 'tempo-and-rhythm',
    secondaryCategories: ['music-production', 'audio-engineering'],
    shortDescription: 'Convert BPM to milliseconds per beat, Hz LFO rates, and quarter, eighth, and sixteenth timings.',
    intro:
      'Turn any project BPM into exact millisecond timing values and Hertz modulation rates. Essential for dialing in tempo-synced vocal delays, reverb pre-delays, compressor release times, and LFO speeds.',
    seoTitle: 'Tempo Converter — BPM to Milliseconds & Hz Calculator | RajMusicBox',
    seoDescription:
      'Convert BPM to milliseconds per beat, Hertz (Hz), and quarter, eighth, and sixteenth note delay timings with RajMusicBox Tempo Converter.',
    keywords: ['tempo converter', 'bpm to ms', 'delay time calculator', 'bpm to hz', 'reverb pre-delay', 'milliseconds per beat'],
    popular: true,
    featured: false,
    recentlyAdded: true,
    iconName: 'RefreshCw',
    howToUse: [
      'Enter your track tempo in BPM (between 20 and 400) or use the quick preset chips for common tempos.',
      'View the primary beat duration (1/4 note in ms), beat frequency in Hz, and classical tempo description.',
      'Scan the full quarter, eighth, sixteenth, half, and whole note matrix across Standard, Dotted, and Triplet subdivisions.',
      'Copy the full timing summary or individual values directly into your DAW delay or reverb plugin.',
    ],
    formulaTitle: 'BPM to Milliseconds & Modulation Frequency',
    formulaExpression: 'Quarter Note (ms) = 60,000 / BPM  |  Beat Rate (Hz) = BPM / 60',
    formulaExplanation:
      'Because one minute contains 60,000 milliseconds, dividing 60,000 by BPM gives the duration of one quarter-note beat. Dividing by 2 gives an eighth note (30,000 / BPM), dividing by 4 gives a sixteenth note (15,000 / BPM), multiplying by 1.5 yields dotted values, and multiplying by 2/3 yields triplets.',
    practicalExample: {
      scenario: 'A mix engineer wants a lush dotted-eighth stereo delay and a tight 1/32nd reverb pre-delay on a lead vocal at 100 BPM.',
      inputs: ['Tempo: 100 BPM'],
      outcome: 'Quarter note = 600.00 ms. Dotted eighth note = 450.00 ms. Thirty-second note pre-delay = 75.00 ms. Beat LFO rate = 1.667 Hz.',
    },
    keyFeatures: [
      'Instant BPM-to-ms and BPM-to-Hz conversion for all core rhythmic divisions',
      'Complete matrix covering Whole, Half, Quarter, Eighth, Sixteenth, and Thirty-second notes',
      'Simultaneous Standard, Dotted (+50%), and Triplet (2/3) timing columns',
      'Displays Italian tempo marking and samples-per-beat at 44.1 kHz and 48 kHz',
      'One-click Copy Result and Reset buttons',
    ],
    relatedSlugs: ['note-duration-calculator', 'bpm-counter', 'song-duration-calculator', 'metronome'],
    faqs: [
      {
        question: 'Why would I set reverb pre-delay using BPM milliseconds?',
        answer:
          'Syncing pre-delay to a 1/32 or 1/64 note lets the initial dry vocal consonant stay crisp and upfront while the reverb bloom enters rhythmically in pocket with the groove.',
      },
      {
        question: 'How do I use the Hz column in a synthesizer or tremolo plugin?',
        answer:
          'Many vintage plugins, guitar pedals, and analog synths label LFO speed in Hertz (cycles per second) instead of musical divisions. Entering the exact Hz value locks wobble, tremolo, or autopan sweeps to your track tempo.',
      },
      {
        question: 'Does a compressor release time benefit from BPM math?',
        answer:
          'Yes. Setting bus compressor release near an eighth or sixteenth note allows gain reduction to recover cleanly before the next snare or kick hit, creating musical pumping instead of sluggish squashing.',
      },
    ],
    educationalHeading: 'Using Millisecond Tempo Math in Modern Mixing',
    educationalParagraphs: [
      'Even when a DAW offers built-in sync buttons, countless analog-modeled delays, hall reverbs, sidechain duckers, and hardware guitar pedals still operate strictly in milliseconds or Hertz. Translating BPM directly into exact timing numbers lets every spatial effect breathe in lockstep with the rhythm section.',
      'A classic vocal trick is pairing a short 1/16 slapback delay with a longer dotted-eighth throw, while setting reverb decay time close to two or four beats so tails clear out cleanly before the next chord change.',
    ],
  },
  {
    slug: 'note-duration-calculator',
    name: 'Note Duration Calculator',
    shortTitle: 'Note Duration',
    category: 'music-production',
    secondaryCategories: ['tempo-and-rhythm', 'music-theory'],
    shortDescription: 'Select any BPM, note value, and dotted or triplet modifier to compute exact millisecond length.',
    intro:
      'Calculate the precise time length of any musical note value—from whole notes down to thirty-second notes, including dotted and triplet variations—at any tempo.',
    seoTitle: 'Note Duration Calculator (BPM, Dotted & Triplet Notes to ms) — RajMusicBox',
    seoDescription:
      'Calculate exact millisecond and second durations for whole, half, quarter, eighth, and sixteenth notes—including dotted and triplet rhythms.',
    keywords: ['note duration calculator', 'dotted note ms', 'triplet note duration', 'quarter note length', 'music timing'],
    popular: false,
    featured: false,
    recentlyAdded: true,
    iconName: 'Music4',
    howToUse: [
      'Enter your tempo in BPM (20 to 400 BPM).',
      'Pick the target note value: Whole, Half, Quarter, Eighth, Sixteenth, or Thirty-second.',
      'Choose Standard, Dotted (1.5× duration), or Triplet (2/3 duration) rhythm modifier.',
      'Read the exact length in milliseconds, seconds, and cycles per second (Hz), or copy the result.',
    ],
    formulaTitle: 'Subdivision Duration with Dotted & Triplet Modifiers',
    formulaExpression: 'Duration (ms) = (60,000 / BPM) × Beat Multiplier × Modifier',
    formulaExplanation:
      'A quarter note equals 1 beat (60,000 / BPM ms). Whole notes multiply by 4, half notes by 2, eighth notes by 0.5, sixteenth notes by 0.25, and thirty-second notes by 0.125. Dotted notes multiply by 1.5 (adding half the note value), while triplets multiply by 2/3 (fitting three equal notes into the space of two).',
    practicalExample: {
      scenario: 'A sound designer wants a gated synth pad pulse lasting one eighth-note triplet at 120 BPM.',
      inputs: ['BPM: 120', 'Note Type: Eighth Note (1/8)', 'Modifier: Triplet'],
      outcome: 'Quarter note = 500 ms → Eighth note = 250 ms → Eighth-note triplet = 250 × (2/3) = 166.67 ms (0.1667 seconds).',
    },
    keyFeatures: [
      'Dedicated focus on single-note precision with instant Standard, Dotted, and Triplet switching',
      'Covers Whole (1/1), Half (1/2), Quarter (1/4), Eighth (1/8), Sixteenth (1/16), and Thirty-second (1/32)',
      'Shows side-by-side comparison across all three modifiers for the selected note',
      'Displays frequency in Hz and beat fraction in 4/4 time',
    ],
    relatedSlugs: ['tempo-converter', 'song-duration-calculator', 'metronome', 'bpm-counter'],
    faqs: [
      {
        question: 'How does a dot after a note change its duration?',
        answer:
          'A single dot adds half of the original note length to itself, multiplying the duration by 1.5. For example, a dotted quarter note equals a quarter note plus an eighth note (1.5 beats).',
      },
      {
        question: 'Why is a triplet multiplied by 2/3 instead of 1/3?',
        answer:
          'Three eighth-note triplets occupy the time of two regular eighth notes (one quarter note). Therefore each individual triplet eighth note lasts 2/3 of a normal eighth note—or 1/3 of a quarter note.',
      },
      {
        question: 'How is this different from the Tempo Converter?',
        answer:
          'The Note Duration Calculator zooms in on a chosen note type and modifier with direct side-by-side Standard vs. Dotted vs. Triplet comparisons and exact second/Hz outputs, whereas the Tempo Converter gives a broad BPM overview matrix.',
      },
    ],
    educationalHeading: 'Mastering Dotted Rhythms and Triplet Subdivisions',
    educationalParagraphs: [
      'Dotted notes and triplets create the rhythmic contrast that makes arrangements feel alive. Dotted eighth-note delays have powered iconic guitar riffs for decades because they create a syncopated 3-against-4 polyrhythmic bounce against a straight quarter-note kick drum.',
      'Triplet subdivisions inject swing, shuffle, and rolling momentum into genres ranging from blues and jazz to trap hi-hat rolls and orchestral fanfares. Calculating their exact millisecond durations helps programmers shape MIDI note lengths, envelope decays, and arpeggiator gates cleanly.',
    ],
  },
  {
    slug: 'practice-time-tracker',
    name: 'Music Practice Time Tracker',
    shortTitle: 'Practice Tracker',
    category: 'music-practice',
    secondaryCategories: ['guitar-and-piano', 'tempo-and-rhythm'],
    shortDescription: 'Time practice sessions, set daily and weekly goals, and save history locally in your browser.',
    intro:
      'Build lasting musical habits with a distraction-free practice timer and goal tracker. Log focused instrument, vocal, or ear-training sessions with automatic daily and weekly summaries stored privately in your browser.',
    seoTitle: 'Music Practice Time Tracker & Local Session Log — RajMusicBox',
    seoDescription:
      'Track daily and weekly music practice goals with a live timer and local browser session history on RajMusicBox. Free, private, and no login required.',
    keywords: ['music practice tracker', 'practice timer', 'rehearsal log', 'daily practice goal', 'instrument practice'],
    popular: false,
    featured: false,
    recentlyAdded: true,
    iconName: 'Hourglass',
    howToUse: [
      'Enter what you are practicing (such as "Acoustic Fingerpicking" or "Major Scales") and set your daily and weekly minute goals.',
      'Press Start to run the practice timer; pause anytime for breaks without losing elapsed time.',
      'Click Stop & Save Session when finished to log the session into your local history.',
      'Monitor your daily progress bar, weekly totals, and individual session records below.',
    ],
    formulaTitle: 'Daily & Weekly Goal Progress',
    formulaExpression: 'Progress (%) = min(100, (Logged Minutes / Goal Minutes) × 100)',
    formulaExplanation:
      'Each saved session stores its start timestamp, elapsed seconds, and topic locally in browser localStorage. Daily totals sum all sessions logged on the current calendar day, and weekly totals sum sessions logged within the rolling 7-day window.',
    practicalExample: {
      scenario: 'A piano student targets 45 minutes of daily practice and 270 minutes per week.',
      inputs: ['Morning warm-up: 15 min', 'Evening repertoire session: 32 min', 'Daily Goal: 45 min'],
      outcome: 'Daily total reaches 47 minutes (100% daily goal met) and updates the weekly summary automatically.',
    },
    keyFeatures: [
      'Precision Start, Pause, Resume, Stop & Save, and Reset practice timer',
      'Customizable daily and weekly practice targets in minutes',
      'Automatic daily and 7-day weekly progress bars and session counts',
      '100% browser-local storage via localStorage—no account or cloud upload required',
      'Clear individual sessions or export/copy your practice summary anytime',
    ],
    relatedSlugs: ['metronome', 'bpm-counter', 'music-key-calculator', 'musical-interval-calculator'],
    faqs: [
      {
        question: 'Where is my practice session history stored?',
        answer:
          'All practice sessions and goal settings are saved strictly in your own browser using localStorage. Nothing is uploaded to RajMusicBox servers. Clearing your browser site data or switching devices will reset the local log.',
      },
      {
        question: 'Can I save a short warm-up session under one minute?',
        answer:
          'Yes. Any session of at least 5 seconds can be saved to your log so quick technical drills still count accurately toward your total.',
      },
      {
        question: 'Does the timer stay accurate if I switch browser tabs?',
        answer:
          'Yes. Elapsed time is calculated from wall-clock timestamps (Date.now()) rather than relying solely on tick counts, preventing drift when tabs run in the background.',
      },
    ],
    educationalHeading: 'Consistent Deliberate Practice Beats Marathon Cramming',
    educationalParagraphs: [
      'Research in motor-skill acquisition consistently shows that focused 30-to-45-minute daily sessions outperform occasional multi-hour cramming sessions. Overnight sleep consolidates neural pathways built during clean, attentive repetition.',
      'Naming each session before starting—such as "Sight-Reading Etude #4" or "120 BPM Alternate Picking"—transforms aimless noodling into deliberate practice. Reviewing your weekly log reveals which skills get the most attention and keeps motivation steady through plateaus.',
    ],
  },
  {
    slug: 'audio-sample-rate-calculator',
    name: 'Audio Sample Rate Calculator',
    shortTitle: 'Sample Rate & Size',
    category: 'audio-engineering',
    secondaryCategories: ['music-production'],
    shortDescription: 'Calculate uncompressed PCM audio file size (KB, MB, GB) and bitrate from sample rate, bit depth, channels, and length.',
    intro:
      'Estimate exact uncompressed WAV/AIFF storage requirements and data rates before recording multitrack sessions or exporting masters. Choose standard studio sample rate presets or enter custom values.',
    seoTitle: 'Audio Sample Rate & File Size Calculator (WAV / PCM) — RajMusicBox',
    seoDescription:
      'Calculate uncompressed audio file sizes in KB, MB, and GB plus bitrate from sample rate, bit depth, channel count, and duration at RajMusicBox.',
    keywords: ['audio sample rate calculator', 'wav file size', 'pcm bitrate', 'audio storage calculator', 'bit depth', 'recording size'],
    popular: false,
    featured: true,
    recentlyAdded: true,
    iconName: 'HardDrive',
    howToUse: [
      'Select a standard sample rate preset (44.1 kHz, 48 kHz, 88.2 kHz, 96 kHz, 192 kHz) or enter a custom Hz value.',
      'Choose the bit depth (16-bit CD standard, 24-bit studio standard, or 32-bit float).',
      'Set the number of audio channels (1 for Mono, 2 for Stereo, 6 for 5.1, or custom multitrack channel count).',
      'Enter the recording duration in hours, minutes, and seconds to inspect exact KB, MB, GB, and bitrate figures.',
    ],
    formulaTitle: 'Uncompressed PCM Audio Storage Formula',
    formulaExpression: 'File Size (Bytes) = (Sample Rate × Bit Depth × Channels × Duration in Seconds) / 8',
    formulaExplanation:
      'Every second of uncompressed linear PCM audio captures Sample Rate snapshots per channel, with each sample occupying Bit Depth bits. Multiplying Sample Rate × Bit Depth × Channels gives the uncompressed bitrate in bits per second (bps). Dividing by 8 converts bits to bytes, and multiplying by duration in seconds yields total raw audio data size.',
    practicalExample: {
      scenario: 'A studio engineer is recording a 45-minute live stereo concert master at 48 kHz / 24-bit.',
      inputs: ['Sample Rate: 48,000 Hz', 'Bit Depth: 24-bit', 'Channels: 2 (Stereo)', 'Duration: 45 min (2,700 s)'],
      outcome: 'Bitrate = 2,304 kbps (2.304 Mbps). Raw audio size = 777.60 MB (741.58 MiB), or about 17.28 MB per minute.',
    },
    keyFeatures: [
      'Quick presets for 44.1 kHz, 48 kHz, 88.2 kHz, 96 kHz, and 192 kHz plus custom sample rates',
      'Supports 8-bit, 16-bit, 24-bit, and 32-bit float formats across 1 to 64 multitrack channels',
      'Displays exact KB, MB, GB (decimal SI) alongside binary MiB/GiB for OS file manager matching',
      'Reports uncompressed bitrate (kbps & Mbps) and storage consumption per minute',
    ],
    relatedSlugs: ['song-duration-calculator', 'frequency-to-note', 'tempo-converter', 'note-duration-calculator'],
    faqs: [
      {
        question: 'Why does the calculator show both MB (decimal) and MiB (binary)?',
        answer:
          'Storage manufacturers measure 1 MB as 1,000,000 bytes (SI decimal), whereas Windows and some audio utilities display binary mebibytes (1 MiB = 1,048,576 bytes). Showing both prevents disk-space surprises.',
      },
      {
        question: 'Does this apply to MP3 or FLAC files?',
        answer:
          'This formula computes uncompressed linear PCM formats like WAV, AIFF, and BWF. Lossless FLAC typically compresses PCM to roughly 40–65% of this size depending on audio complexity, while lossy MP3/AAC uses much lower target bitrates.',
      },
      {
        question: 'Why does WAV have a tiny bit of extra header overhead?',
        answer:
          'A standard RIFF/WAV container adds a 44-byte header (or a few kilobytes when BWF timecode metadata is embedded), which is negligible compared to megabytes of PCM audio payload.',
      },
    ],
    educationalHeading: 'Choosing Sample Rates and Bit Depths for Recording',
    educationalParagraphs: [
      'Sample rate determines the highest audio frequency a digital system can capture cleanly—known as the Nyquist frequency, equal to half the sample rate. Both 44.1 kHz (CD audio) and 48 kHz (film, broadcast, and streaming video) capture the full 20 Hz–20 kHz range of human hearing comfortably, while 88.2 kHz and 96 kHz offer extra ultrasonic headroom for steep pitch-shifting or heavy nonlinear processing.',
      'Bit depth governs dynamic range—roughly 6 dB per bit. Recording at 24-bit provides up to 144 dB of theoretical dynamic range, giving engineers generous headroom so peaks never clip while quiet room tails remain far above the noise floor. Calculating multitrack disk consumption beforehand ensures your SSD or SD card never runs out mid-take.',
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(categorySlug: CategorySlug): ToolDefinition[] {
  return TOOLS.filter(
    (t) => t.category === categorySlug || t.secondaryCategories.includes(categorySlug)
  );
}

export function getPrimaryToolsByCategory(categorySlug: CategorySlug): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === categorySlug);
}

export function searchTools(query: string): ToolDefinition[] {
  const q = query.trim().toLowerCase();
  if (!q) return TOOLS;
  return TOOLS.filter((tool) => {
    const haystack = [
      tool.name,
      tool.shortTitle,
      tool.shortDescription,
      tool.category.replace(/-/g, ' '),
      ...tool.secondaryCategories.map((c) => c.replace(/-/g, ' ')),
      ...tool.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
