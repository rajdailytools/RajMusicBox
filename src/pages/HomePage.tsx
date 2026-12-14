import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock3, ShieldCheck, SlidersHorizontal, Zap } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { HeroWaveform } from '../components/HeroWaveform';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon } from '../components/ToolIcon';
import { AdSlot } from '../components/AdSlot';
import { FaqAccordion } from '../components/FaqAccordion';
import { CATEGORIES } from '../data/categories';
import { getToolBySlug, getToolsByCategory, TOOLS, ToolDefinition } from '../data/tools';
import { useRecentTools } from '../hooks/useRecentTools';

const HOME_FAQS = [
  {
    question: 'Are all music tools on RajMusicBox completely free to use?',
    answer:
      'Yes. Every calculator, metronome, frequency converter, and practice tracker on RajMusicBox is free to use in your browser with no account sign-up or software download required.',
  },
  {
    question: 'Do the calculators and metronome work on mobile phones and tablets?',
    answer:
      'Yes. All tools are designed mobile-first for Android phones, iPhones, tablets, laptops, and desktop studio displays. The metronome uses the native Web Audio API for low-latency timing across modern browsers.',
  },
  {
    question: 'Is my music practice history uploaded to an external server?',
    answer:
      'No. Your Practice Time Tracker sessions, goals, theme choice, and recently visited tools stay strictly inside your browser localStorage. RajMusicBox does not collect or store your personal practice records on remote servers.',
  },
  {
    question: 'How accurate are the tempo, pitch, and audio file size calculations?',
    answer:
      'All calculations use standard mathematical formulas: 12-tone equal temperament (A4 customizable around 440 Hz) for pitch and intervals, hardware Web Audio scheduling for metronome clicks, and exact uncompressed linear PCM bit math for audio storage.',
  },
  {
    question: 'Does the Music Key Calculator analyze uploaded MP3 or WAV audio files?',
    answer:
      'No. Our Music Key Calculator is a manual music theory tool—you choose the root note and major or minor scale to inspect accurate scale notes, diatonic triads, relative keys, and key signatures without automated audio file analysis.',
  },
];

const LEARNING_GUIDES = [
  {
    category: 'Tempo & Mixing',
    title: 'How to Dial In Tempo-Synced Delay & Reverb Pre-Delay',
    summary:
      'Convert your project BPM into exact quarter, dotted-eighth, and thirty-second note milliseconds so vocal throws and room tails breathe cleanly in pocket.',
    toolSlug: 'tempo-converter',
    actionLabel: 'Open Tempo Converter',
  },
  {
    category: 'Music Theory',
    title: 'Using Relative Major & Minor Keys for Songwriting',
    summary:
      'Every major key shares its exact seven notes with a relative minor three semitones below. Learn how to pivot between bright choruses and moody bridges.',
    toolSlug: 'music-key-calculator',
    actionLabel: 'Explore Music Keys',
  },
  {
    category: 'Audio Engineering',
    title: '44.1 kHz vs. 48 kHz vs. 96 kHz: Planning Recording Storage',
    summary:
      'Understand Nyquist headroom, 24-bit dynamic range, and how sample rate and channel count scale your multitrack WAV disk footprint.',
    toolSlug: 'audio-sample-rate-calculator',
    actionLabel: 'Calculate File Size',
  },
  {
    category: 'Guitar & Piano',
    title: 'Translating Acoustic Frequencies (Hz) to Musical Notes & Cents',
    summary:
      'Bridge studio spectrum analyzers and fretboard pitch. Spot room resonances by note name and verify concert pitch tuning beyond A440.',
    toolSlug: 'frequency-to-note',
    actionLabel: 'Convert Hz to Notes',
  },
];

const POPULAR_SHORTCUTS = [
  { label: 'BPM Counter', to: '/tools/bpm-counter' },
  { label: 'Online Metronome', to: '/tools/metronome' },
  { label: 'Music Key Calculator', to: '/tools/music-key-calculator' },
  { label: 'Frequency to Note', to: '/tools/frequency-to-note' },
  { label: 'Sample Rate Calculator', to: '/tools/audio-sample-rate-calculator' },
];

export function HomePage() {
  const { recentSlugs } = useRecentTools();
  const popularTools = TOOLS.filter((t) => t.popular);
  const featuredTools = TOOLS.filter((t) => t.featured);
  const recentlyAddedTools = TOOLS.filter((t) => t.recentlyAdded);
  const recentlyUsedTools = recentSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <div>
      <SeoHead
        title="RajMusicBox — Smart Music Tools for Everyone"
        description="Explore free online music calculators, audio utilities, BPM counter, metronome, frequency converter, and music production tools on RajMusicBox."
        path="/"
        faqs={HOME_FAQS}
      />

      {/* SECTION 2: HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#EFECE5] dark:border-[#202029]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-80 bg-gradient-to-b from-[#7C3AED]/[0.07] via-[#4F46E5]/[0.03] to-transparent dark:from-[#7C3AED]/[0.16] dark:via-[#4F46E5]/[0.06]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                RajMusicBox · Smart Music Tools for Everyone
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-[#171717] dark:text-[#F5F5F7]">
                Powerful Music Tools.{' '}
                <span className="bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] dark:from-[#A78BFA] dark:to-[#818CF8] bg-clip-text text-transparent">
                  Made Simple.
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
                Explore free online music calculators, audio utilities and music production tools.
                Everything you need to work smarter with music.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white text-sm sm:text-base font-semibold shadow-sm hover:opacity-95 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-sm sm:text-base font-semibold text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] dark:hover:border-[#A78BFA] transition-colors whitespace-nowrap shrink-0"
                >
                  Browse Categories
                </Link>
              </div>

              {/* Popular tool shortcuts */}
              <div className="mt-8 pt-6 border-t border-[#EFECE5] dark:border-[#22222B]">
                <p className="text-xs font-semibold text-[#737373] dark:text-[#8E8E9A] mb-3">
                  Popular tool shortcuts
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  {POPULAR_SHORTCUTS.map((shortcut, idx) => (
                    <React.Fragment key={shortcut.to}>
                      <Link
                        to={shortcut.to}
                        className="font-medium text-[#171717] dark:text-[#E4E4E7] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                      >
                        {shortcut.label}
                      </Link>
                      {idx < POPULAR_SHORTCUTS.length - 1 && (
                        <span className="text-[#D4D1C8] dark:text-[#3A3A47]" aria-hidden="true">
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

      {/* SECTION 3: MAIN SEARCH BAR */}
      <section aria-label="Search music tools" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-20">
        <div className="rounded-3xl border border-[#E7E5E0] dark:border-[#27272F] bg-[#FFFDF7] dark:bg-[#14141A] p-3 sm:p-4 shadow-lg dark:shadow-black/40">
          <SearchBar
            size="lg"
            placeholder="Search tools by name, category, or calculation (BPM, Metronome, Key, Hz, WAV size)..."
          />
        </div>
      </section>

      {/* SECTION 4: POPULAR MUSIC TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              Most Used Utilities
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
              Popular Music Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all {TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* SECTION 5: BROWSE CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              Organized by Workflow
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
              Browse Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>All 6 categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((category) => {
            const count = getToolsByCategory(category.slug).length;
            return (
              <Link
                key={category.slug}
                to={`/categories/${category.slug}`}
                className="group rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 hover:border-[#7C3AED]/60 dark:hover:border-[#A78BFA]/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-black/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F4F0FE] dark:bg-[#231D35] text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center group-hover:bg-[#7C3AED] group-hover:text-white transition-colors">
                      <CategoryIcon name={category.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#737373] dark:text-[#A1A1AA]">
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#171717] dark:text-[#F5F5F7] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                    {category.shortDescription}
                  </p>
                </div>

                <p className="mt-4 pt-3.5 border-t border-[#F2EFE8] dark:border-[#24242E] text-xs text-[#737373] dark:text-[#8E8E9A] leading-relaxed">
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
          <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
            Studio Essentials
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
            Featured Tools
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] max-w-2xl">
            Handpicked utilities for live rehearsals, songwriting sessions, pitch diagnostics, and studio engineering.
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
                <div className="h-full rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 sm:p-7 flex flex-col justify-between hover:border-[#7C3AED]/60 dark:hover:border-[#A78BFA]/60 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#737373] dark:text-[#A1A1AA] mb-3">
                      <span className="font-mono font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                        0{idx + 1}
                      </span>
                      <span>{tool.formulaTitle}</span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
                      {tool.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                      {tool.intro}
                    </p>
                    <div className="mt-4 rounded-xl bg-[#FAF8F2] dark:bg-[#121217] border border-[#EFECE5] dark:border-[#252530] px-4 py-2.5 font-mono text-xs text-[#4F46E5] dark:text-[#C4B5FD] overflow-x-auto">
                      {tool.formulaExpression}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <Link
                      to={`/tools/${tool.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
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
                <p className="text-sm font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                  Continue Your Session
                </p>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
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
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              Latest Releases
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
              Recently Added Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline whitespace-nowrap shrink-0"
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

      {/* SECTION 8: WHY USE RAJMUSICBOX? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-3xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-7 sm:p-10 lg:p-12">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              Built for Musicians &amp; Engineers
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
              Why Use RajMusicBox?
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
              Every utility is engineered for speed, clear musical math, and dependable browser performance—without bloated downloads or intrusive clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2.5">
              <Zap className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#171717] dark:text-[#F5F5F7]">
                Instant Browser Execution
              </h3>
              <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                All calculations and Web Audio clicks run locally in your browser with zero server round-trips or plugin installs.
              </p>
            </div>

            <div className="space-y-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#171717] dark:text-[#F5F5F7]">
                Verified Music Math
              </h3>
              <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                Proper enharmonic key spelling, exact 12-TET pitch formulas, and transparent PCM audio bit-rate math you can inspect.
              </p>
            </div>

            <div className="space-y-2.5">
              <SlidersHorizontal className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#171717] dark:text-[#F5F5F7]">
                Studio &amp; Stage Ready
              </h3>
              <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                Comfortable light and dark themes, keyboard tap shortcuts, and responsive touch targets for phones, tablets, and studio desks.
              </p>
            </div>

            <div className="space-y-2.5">
              <ShieldCheck className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#171717] dark:text-[#F5F5F7]">
                Private Local Storage
              </h3>
              <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                No sign-ups required. Your practice logs and preferences remain privately inside your own browser storage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
            Three Simple Steps
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Choose or Search a Music Tool',
              body: 'Use the instant search bar or browse by workflow—Music Theory, Tempo and Rhythm, Audio Engineering, Production, Practice, or Guitar and Piano.',
            },
            {
              step: '02',
              title: 'Enter Values, Tap, or Listen',
              body: 'Input your BPM, bar count, Hz frequency, musical notes, or sample rate—or tap along and launch our Web Audio metronome directly in your browser.',
            },
            {
              step: '03',
              title: 'Copy Exact Results Into Your Session',
              body: 'Read clear tabular outputs, check the formula breakdown, copy formatted results to your DAW or rehearsal sheet, and jump straight to related tools.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 sm:p-7"
            >
              <span className="font-mono text-sm font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                {item.step}.
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#171717] dark:text-[#F5F5F7]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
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
            <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              Practical Music Reference
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
              Music Learning and Guides
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
            <BookOpen className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
            Paired with live interactive calculators
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LEARNING_GUIDES.map((guide) => (
            <article
              key={guide.title}
              className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#4F46E5] dark:text-[#A78BFA]">
                  {guide.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#171717] dark:text-[#F5F5F7]">
                  {guide.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                  {guide.summary}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#F2EFE8] dark:border-[#24242E]">
                <Link
                  to={`/tools/${guide.toolSlug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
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
          <p className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
            Common Questions
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA]">
            Quick answers about accuracy, privacy, mobile support, and how RajMusicBox works.
          </p>
        </div>

        <FaqAccordion items={HOME_FAQS} />

        <div className="mt-8 text-center flex items-center justify-center gap-2 text-sm text-[#525252] dark:text-[#A1A1AA]">
          <Clock3 className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
          <span>Have a tool suggestion or question?</span>
          <Link to="/contact" className="font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
