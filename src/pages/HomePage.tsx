import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Globe2,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { HeroWaveform } from '../components/HeroWaveform';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon } from '../components/ToolIcon';
import { AdSlot } from '../components/AdSlot';
import { FaqAccordion } from '../components/FaqAccordion';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import {
  CATALOG_TOOLS,
  getToolBySlug,
  getToolsByCategory,
  ToolDefinition,
} from '../data/tools';
import { useRecentTools } from '../hooks/useRecentTools';

const HOME_FAQS = [
  {
    question: 'Are all 36 music and audio tools on RajMusicBox free to use?',
    answer:
      'Yes. Every audio editor, BPM and key analyzer, chord generator, voice recorder, and music calculator on RajMusicBox is free to use in your browser with no account sign-up or software download required.',
  },
  {
    question: 'Are my uploaded audio files sent to a server?',
    answer:
      'No. Audio editing, conversion, waveform visualization, spectrum analysis, BPM estimation, and key detection run locally in your browser using the Web Audio API. Your audio files stay on your device.',
  },
  {
    question: 'How accurate are the BPM Finder and Key Finder tools?',
    answer:
      'Both tools perform genuine browser-side audio signal analysis (onset autocorrelation for BPM and chromagram correlation for musical key). Complex mixes, rubato performances, or ambient tracks may produce half/double tempo or relative-key estimates, so results include confidence guidance alongside manual verification tools like our Tap Tempo BPM Counter and Music Key Calculator.',
  },
  {
    question: 'Does RajMusicBox support microphone recording and tests safely?',
    answer:
      'Yes. Microphone access is strictly opt-in and only requested when you explicitly click Start in the Online Voice Recorder, Microphone Test, or Audio Noise Level Analyzer. No audio leaves your browser.',
  },
  {
    question: 'Which audio formats can I load and export?',
    answer:
      'Input decoding supports WAV, MP3, OGG, FLAC, AAC, and M4A depending on your browser’s built-in codecs. Edited audio exports directly as uncompressed lossless WAV in every modern browser, while recordings save in WebM/OGG/MP4 formats supported by your browser.',
  },
];

const LEARNING_GUIDES = [
  {
    category: 'Audio Editing',
    title: 'Cutting, Trimming & Exporting Clean Lossless WAV Audio',
    summary:
      'Remove intros, silence, or mistakes with fade-in and fade-out handles, adjust speed or gain safely, and export uncompressed PCM audio straight from your browser.',
    toolSlug: 'audio-trimmer',
    actionLabel: 'Open Audio Trimmer',
  },
  {
    category: 'Music Analysis',
    title: 'Finding BPM & Key: Automated Analysis vs. Manual Verification',
    summary:
      'Combine real onset-based BPM detection and chromagram key estimates with our tap-tempo counter and diatonic scale reference for reliable prep before remixing or rehearsing.',
    toolSlug: 'bpm-finder',
    actionLabel: 'Open BPM Finder',
  },
  {
    category: 'Music Theory',
    title: 'Building Song Structures with Chord Progressions & Transposition',
    summary:
      'Generate I–V–vi–IV, jazz ii–V–I, or pop progressions in any key, identify chords by note name, and transpose charts instantaneously for singers or guitar capos.',
    toolSlug: 'chord-progression-generator',
    actionLabel: 'Open Chord Generator',
  },
  {
    category: 'Audio Engineering',
    title: 'Planning Sample Rate, Bitrate & File Sizes for Studio Exports',
    summary:
      'Compare uncompressed WAV against MP3, FLAC, and AAC storage budgets, resample buffers cleanly between 44.1 kHz and 48 kHz, and convert stereo tracks to mono.',
    toolSlug: 'audio-sample-rate-calculator',
    actionLabel: 'Calculate File Size',
  },
];

const POPULAR_SHORTCUTS = [
  { label: 'Audio Converter', to: '/tools/audio-converter' },
  { label: 'BPM Finder', to: '/tools/bpm-finder' },
  { label: 'Key Finder', to: '/tools/key-finder' },
  { label: 'Voice Recorder', to: '/tools/online-voice-recorder' },
  { label: 'Metronome', to: '/tools/metronome' },
];

export function HomePage() {
  const { recentSlugs } = useRecentTools();
  const popularTools = CATALOG_TOOLS.filter((t) => t.popular).slice(0, 6);
  const featuredTools = CATALOG_TOOLS.filter((t) => t.featured).slice(0, 6);
  const recentlyAddedTools = CATALOG_TOOLS.filter((t) => t.recentlyAdded).slice(0, 8);
  const recentlyUsedTools = recentSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <div>
      <SeoHead
        title="RajMusicBox — Free Online Music & Audio Tools"
        description="Create Music. Edit Audio. Sound Better. Explore 36 free browser-based music, audio editing, BPM/key analysis, chord theory, recording, and productivity tools on RajMusicBox."
        path="/"
        faqs={HOME_FAQS}
      />

      {/* SECTION 1: HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E5DCFA] dark:border-[#261B42]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-80 bg-gradient-to-b from-[#7C3AED]/[0.10] via-[#06B6D4]/[0.05] to-transparent dark:from-[#7C3AED]/[0.20] dark:via-[#EC4899]/[0.06]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] mb-3">
                RajMusicBox · Create Music. Edit Audio. Sound Better.
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-[#24133D] dark:text-[#F5F2FF]">
                Free Online{' '}
                <span className="bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#EC4899] dark:from-[#C084FC] dark:via-[#A855F7] dark:to-[#06B6D4] bg-clip-text text-transparent">
                  Music &amp; Audio Tools
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#52406E] dark:text-[#C4B8DE] max-w-2xl">
                Edit audio, analyze BPM and musical keys, generate chord progressions, record
                clean voice clips, and run precision studio calculations—all locally in your
                browser with zero uploads and no sign-ups.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#4C1D95] via-[#7C3AED] to-[#A855F7] text-white text-sm sm:text-base font-semibold shadow-sm hover:opacity-95 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore All {CATALOG_TOOLS.length} Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-sm sm:text-base font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED] dark:hover:border-[#A855F7] transition-colors whitespace-nowrap shrink-0"
                >
                  Browse Categories
                </Link>
              </div>

              {/* Popular tool shortcuts */}
              <div className="mt-8 pt-6 border-t border-[#E5DCFA] dark:border-[#261B42]">
                <p className="text-xs font-semibold text-[#6B5A86] dark:text-[#A99AC6] mb-3">
                  Popular tool shortcuts
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  {POPULAR_SHORTCUTS.map((shortcut, idx) => (
                    <React.Fragment key={shortcut.to}>
                      <Link
                        to={shortcut.to}
                        className="font-medium text-[#24133D] dark:text-[#EDE8FA] hover:text-[#7C3AED] dark:hover:text-[#C084FC] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                      >
                        {shortcut.label}
                      </Link>
                      {idx < POPULAR_SHORTCUTS.length - 1 && (
                        <span className="text-[#C7B8EE] dark:text-[#3D2E63]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroWaveform />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: GLOBAL TOOL SEARCH */}
      <section
        aria-label="Search music and audio tools"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-20"
      >
        <div className="rounded-3xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#171127] p-3 sm:p-4 shadow-lg shadow-[#4C1D95]/[0.08] dark:shadow-black/50">
          <SearchBar
            size="lg"
            placeholder="Search 36 tools by name, format, category, or country (BPM, WAV, chords, India, mic)..."
          />
        </div>
      </section>

      {/* SECTION 3: POPULAR MUSIC TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
              Most Used Utilities
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
              Popular Music Tools
            </h2>
          </div>
          <Link
            to="/tools?popular=1"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all {CATALOG_TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* SECTION 4: 10 VISIBLE COUNTRY CARDS WITH FLAGS */}
      <section
        id="countries"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20"
        aria-labelledby="countries-heading"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#0891B2] dark:text-[#22D3EE] inline-flex items-center gap-1.5">
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span>International Music Hubs</span>
            </p>
            <h2
              id="countries-heading"
              className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]"
            >
              Browse by Country &amp; Region
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#52406E] dark:text-[#B9ADD2] max-w-2xl">
              Explore curated music &amp; audio workflows with regional terminology and optional
              language toggles. Selection is manual—no auto-redirects or geolocation tracking.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0891B2] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Filter tools by country</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
          {COUNTRIES.map((country) => (
            <Link
              key={country.code}
              to={country.path}
              className="group rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-4 hover:border-[#06B6D4] dark:hover:border-[#22D3EE] hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#4C1D95]/[0.08] transition-all flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl leading-none" role="img" aria-label={`${country.name} flag`}>
                  {country.flag}
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#9B8BBA] group-hover:text-[#06B6D4] dark:group-hover:text-[#22D3EE] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF] group-hover:text-[#7C3AED] dark:group-hover:text-[#C084FC] transition-colors truncate">
                  {country.name}
                </h3>
                <p className="text-[11px] text-[#6B5A86] dark:text-[#A99AC6] truncate mt-0.5">
                  {country.nativeLabel}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5: BROWSE CATEGORIES (5 PRIMARY) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
              Organized by Workflow
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
              Browse Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline whitespace-nowrap shrink-0"
          >
            <span>All {CATEGORIES.length} categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((category) => {
            const count = getToolsByCategory(category.slug).filter((t) => t.catalogPrimary).length;
            return (
              <Link
                key={category.slug}
                to={`/categories/${category.slug}`}
                className="group rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 hover:border-[#7C3AED]/70 dark:hover:border-[#A855F7]/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#4C1D95]/[0.08] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F1EBFE] dark:bg-[#2B1E4E] text-[#7C3AED] dark:text-[#A855F7] flex items-center justify-center group-hover:bg-[#7C3AED] group-hover:text-white transition-colors">
                      <CategoryIcon name={category.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#6B5A86] dark:text-[#A99AC6]">
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#24133D] dark:text-[#F5F2FF] group-hover:text-[#7C3AED] dark:group-hover:text-[#C084FC] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                    {category.shortDescription}
                  </p>
                </div>

                <p className="mt-4 pt-3.5 border-t border-[#EFE9FC] dark:border-[#2B1F4A] text-xs text-[#6B5A86] dark:text-[#A99AC6] leading-relaxed">
                  {category.subcategories.join(' · ')}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: FEATURED TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
            Studio Essentials
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
            Featured Tools
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#52406E] dark:text-[#B9ADD2] max-w-2xl">
            Handpicked audio editing, analysis, songwriting, and engineering tools running locally
            in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {featuredTools.map((tool, idx) => {
            const isHeroSpan = idx === 0 || idx === 3;
            return (
              <div
                key={tool.slug}
                className={isHeroSpan ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <div className="h-full rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 sm:p-7 flex flex-col justify-between hover:border-[#7C3AED]/70 dark:hover:border-[#A855F7]/70 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#6B5A86] dark:text-[#A99AC6] mb-3">
                      <span className="font-mono font-semibold text-[#7C3AED] dark:text-[#C084FC]">
                        0{idx + 1}
                      </span>
                      <span className="truncate">{tool.formulaTitle}</span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
                      {tool.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                      {tool.intro}
                    </p>
                    <div className="mt-4 rounded-xl bg-[#F8F5FF] dark:bg-[#120C21] border border-[#E5DCFA] dark:border-[#2C204D] px-4 py-2.5 font-mono text-xs text-[#4C1D95] dark:text-[#C084FC] overflow-x-auto">
                      {tool.formulaExpression}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <Link
                      to={`/tools/${tool.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline"
                    >
                      <span>Launch {tool.shortTitle}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Designated Adsterra Placement #1: Homepage after Featured Tools */}
        <AdSlot placement="home-after-featured" />
      </section>

      {/* SECTION 7: RECENTLY ADDED TOOLS (+ Recently Used if available) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        {recentlyUsedTools.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-sm font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                  Continue Your Session
                </p>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
                  Recently Used Tools
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recentlyUsedTools.slice(0, 3).map((tool) => (
                <ToolCard key={tool.slug} tool={tool} compact />
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#EC4899] dark:text-[#F472B6]">
              Latest Releases
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
              Recently Added Tools
            </h2>
          </div>
          <Link
            to="/tools?recent=1"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Browse full directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recentlyAddedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* SECTION 8: WHY CHOOSE RAJMUSICBOX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-3xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-7 sm:p-10 lg:p-12">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
              Part of RajToolBox Network
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
              Why Choose RajMusicBox?
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
              Every audio utility, analyzer, and calculator is engineered for fast browser execution,
              transparent math, and honest local-first privacy—without installs or paywalls.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2.5">
              <Zap className="w-5 h-5 text-[#7C3AED] dark:text-[#A855F7]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#24133D] dark:text-[#F5F2FF]">
                Browser-Local Processing
              </h3>
              <p className="text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                Audio edits, conversions, waveforms, and FFT spectrum analysis execute directly on
                your device via the Web Audio API.
              </p>
            </div>

            <div className="space-y-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#06B6D4]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#24133D] dark:text-[#F5F2FF]">
                Honest Formulas &amp; Limits
              </h3>
              <p className="text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                Exact 12-TET pitch math, PCM storage formulas, and transparent disclosures on
                browser codec support and detection confidence.
              </p>
            </div>

            <div className="space-y-2.5">
              <SlidersHorizontal className="w-5 h-5 text-[#EC4899]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#24133D] dark:text-[#F5F2FF]">
                Global &amp; Mobile Ready
              </h3>
              <p className="text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                Responsive light and dark modes, keyboard tap shortcuts, and 10 regional hubs with
                optional terminology toggles.
              </p>
            </div>

            <div className="space-y-2.5">
              <ShieldCheck className="w-5 h-5 text-[#7C3AED] dark:text-[#C084FC]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#24133D] dark:text-[#F5F2FF]">
                No Accounts or Uploads
              </h3>
              <p className="text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                Your audio files never leave your computer, and opt-in microphone access is strictly
                controlled by you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
            Three Simple Steps
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Search or Pick a Workflow',
              body: 'Jump straight into any of the 36 tools across Audio Editing, Music Analysis, Creation & Theory, Recording & Sound, or Music Productivity.',
            },
            {
              step: '02',
              title: 'Load Audio, Record, or Calculate',
              body: 'Select a local audio file, opt in to your microphone for recording/testing, or type BPM, frequency, chord, and duration values.',
            },
            {
              step: '03',
              title: 'Preview & Export Privately',
              body: 'Listen instantly inside the tool, inspect measurements and formulas, and download clean lossless WAV files directly from your browser.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 sm:p-7"
            >
              <span className="font-mono text-sm font-bold text-[#7C3AED] dark:text-[#C084FC]">
                {item.step}.
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#24133D] dark:text-[#F5F2FF]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Adsterra Native Banner between How It Works and Music Learning & Guides */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <AdSlot placement="home-native-guides" />
      </div>

      {/* SECTION 10: MUSIC LEARNING AND GUIDES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
              Practical Music Reference
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
              Music Learning and Guides
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5A86] dark:text-[#A99AC6]">
            <BookOpen className="w-4 h-4 text-[#7C3AED] dark:text-[#A855F7]" aria-hidden="true" />
            Paired with live browser tools
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LEARNING_GUIDES.map((guide) => (
            <article
              key={guide.title}
              className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                  {guide.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#24133D] dark:text-[#F5F2FF]">
                  {guide.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                  {guide.summary}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EFE9FC] dark:border-[#2B1F4A]">
                <Link
                  to={`/tools/${guide.toolSlug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline"
                >
                  <span>{guide.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 11: FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center mb-9">
          <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#C084FC]">
            Common Questions
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#52406E] dark:text-[#B9ADD2]">
            Clear answers about browser-local audio processing, accuracy, privacy, and supported
            formats on RajMusicBox.
          </p>
        </div>

        <FaqAccordion items={HOME_FAQS} />

        <div className="mt-8 text-center flex items-center justify-center gap-2 text-sm text-[#52406E] dark:text-[#B9ADD2]">
          <Clock3 className="w-4 h-4 text-[#7C3AED] dark:text-[#A855F7]" aria-hidden="true" />
          <span>Have a tool suggestion or question?</span>
          <Link
            to="/contact"
            className="font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
