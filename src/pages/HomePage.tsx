import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Globe2,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { HeroAudioScene } from '../components/HeroAudioScene';
import { CircularToolCard } from '../components/CircularToolCard';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { AdSlot } from '../components/AdSlot';
import { FaqAccordion } from '../components/FaqAccordion';
import { NeonVariant } from '../components/Circular3DIcon';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { CATALOG_TOOLS, getToolBySlug, ToolDefinition, ToolSlug } from '../data/tools';
import { useRecentTools } from '../hooks/useRecentTools';

/** Exact 6 Quick Access cards matching the approved screenshot */
const QUICK_ACCESS_CONFIG: {
  slug: ToolSlug;
  displayName: string;
  variant: NeonVariant;
}[] = [
  { slug: 'audio-converter', displayName: 'Audio Converter', variant: 'emerald' },
  { slug: 'audio-cutter', displayName: 'MP3 Cutter', variant: 'orange' },
  { slug: 'audio-merger', displayName: 'Audio Merger', variant: 'pink' },
  { slug: 'audio-volume-changer', displayName: 'Volume Booster', variant: 'emerald' },
  { slug: 'bpm-finder', displayName: 'BPM Calculator', variant: 'orange' },
  { slug: 'lyrics-formatter', displayName: 'Lyrics Formatter', variant: 'pink' },
];

const HOME_FAQS = [
  {
    question: `Are all ${CATALOG_TOOLS.length} music and audio tools on RajMusicBox free?`,
    answer:
      'Yes. Every audio editor, converter, cutter, merger, BPM/key analyzer, chord utility, voice recorder, and lyrics formatter runs free in your browser with no sign-up or software download required.',
  },
  {
    question: 'Are my uploaded audio files sent to a server?',
    answer:
      'No. All audio editing, conversion, silence removal, normalization, pitch shifting, FFT spectrum visualization, and BPM/key analysis run locally inside your browser using the Web Audio API.',
  },
  {
    question: 'Can I save my favourite tools for quick access?',
    answer:
      'Yes. Tap the heart icon on any tool card or tool page to save it to your browser’s local Saved Tools list—accessible anytime from the header heart icon or bottom navigation bar.',
  },
  {
    question: 'Which audio formats are supported?',
    answer:
      'Inputs support WAV, MP3, OGG, FLAC, AAC, and M4A depending on your browser’s built-in codecs. Edited audio exports directly as clean uncompressed WAV in every modern browser.',
  },
  {
    question: 'Does RajMusicBox work smoothly on mobile devices?',
    answer:
      'Yes. RajMusicBox is built mobile-first with touch-friendly circular 3D tool cards, a swipeable category carousel, a pill bottom navigation bar, and responsive Dark Emerald Neon and Soft Mint Light themes.',
  },
];

const COUNTRY_ACCENT_BORDERS = [
  'hover:border-[#00F5A0]',
  'hover:border-[#FF941F]',
  'hover:border-[#F000B8]',
  'hover:border-[#16E6E0]',
  'hover:border-[#A12BFF]',
];

export function HomePage() {
  const { recentSlugs } = useRecentTools();
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [quickCountry, setQuickCountry] = useState('');
  const [quickCategory, setQuickCategory] = useState('');
  const navigate = useNavigate();

  const quickAccessTools = QUICK_ACCESS_CONFIG.map((cfg) => ({
    ...cfg,
    tool: getToolBySlug(cfg.slug),
  })).filter((x): x is { slug: ToolSlug; displayName: string; variant: NeonVariant; tool: ToolDefinition } =>
    Boolean(x.tool)
  );

  const recentlyUsedTools = recentSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  const featuredTools = CATALOG_TOOLS.filter(
    (t) => t.featured && !QUICK_ACCESS_CONFIG.some((q) => q.slug === t.slug)
  ).slice(0, 6);

  const applyQuickFilter = () => {
    const params = new URLSearchParams();
    if (quickCategory) params.set('category', quickCategory);
    if (quickCountry) params.set('country', quickCountry);
    navigate(`/tools${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="relative overflow-x-clip">
      <SeoHead
        title="RajMusicBox — Free Online Music & Audio Tools"
        description={`Create Music. Edit Audio. Sound Better. Convert, edit, cut, merge, enhance and analyze audio with ${CATALOG_TOOLS.length} free browser-local tools across ${CATEGORIES.length} categories on RajMusicBox.`}
        path="/"
        faqs={HOME_FAQS}
      />

      {/* Ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[920px] h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,245,160,0.14)_0%,rgba(22,230,224,0.06)_38%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(0,245,160,0.22)_0%,rgba(0,180,120,0.08)_40%,transparent_72%)] blur-2xl"
      />

      {/* SECTION 1: 3D HERO AUDIO SCENE + HEADLINE + SEARCH BAR */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-5 pb-6">
        <HeroAudioScene />

        {/* Audio & Editing Tools Heading with Left/Right Mini Waveform Accents */}
        <div className="text-center mt-2 sm:mt-4">
          <div className="inline-flex items-center justify-center gap-2.5 sm:gap-4 max-w-full">
            <span
              aria-hidden="true"
              className="hidden xs:inline-flex items-center gap-[3px] h-7 shrink-0"
            >
              {[35, 65, 95, 70, 45, 80, 50].map((h, i) => (
                <span
                  key={i}
                  className="w-[3px] rounded-full bg-gradient-to-t from-[#00C86B] to-[#00F5A0]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-[#002420] dark:text-white">
              Audio &amp; Editing{' '}
              <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
                Tools
              </span>
            </h1>

            <span
              aria-hidden="true"
              className="hidden xs:inline-flex items-center gap-[3px] h-7 shrink-0"
            >
              {[50, 80, 45, 70, 95, 65, 35].map((h, i) => (
                <span
                  key={i}
                  className="w-[3px] rounded-full bg-gradient-to-t from-[#00C86B] to-[#00F5A0]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </span>
          </div>

          <p className="mt-2.5 text-sm sm:text-base lg:text-lg text-[#1B544B] dark:text-[#D8F5EE] max-w-2xl mx-auto">
            Convert, Edit, Cut, Merge, Enhance and Manage Your Audio Files.
          </p>
        </div>

        {/* Glowing Search Bar + Pink Filter Button */}
        <div className="mt-5 sm:mt-6 max-w-3xl mx-auto">
          <SearchBar
            size="lg"
            placeholder="Search music tools..."
            onFilterClick={() => setFilterPanelOpen((prev) => !prev)}
            filterActiveCount={(quickCategory ? 1 : 0) + (quickCountry ? 1 : 0)}
          />

          {filterPanelOpen && (
            <div className="mt-3 rounded-3xl rmb-glass border border-[#F000B8]/40 p-4 sm:p-5 shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <label className="block space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
                    Category ({CATEGORIES.length})
                  </span>
                  <select
                    value={quickCategory}
                    onChange={(e) => setQuickCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/30 bg-white dark:bg-[#001E1B] px-3 py-2.5 text-xs sm:text-sm text-[#002420] dark:text-white focus:outline-none focus:border-[#00F5A0]"
                  >
                    <option value="">All Categories</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#007D58] dark:text-[#16E6E0]">
                    Country / Region
                  </span>
                  <select
                    value={quickCountry}
                    onChange={(e) => setQuickCountry(e.target.value)}
                    className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/30 bg-white dark:bg-[#001E1B] px-3 py-2.5 text-xs sm:text-sm text-[#002420] dark:text-white focus:outline-none focus:border-[#16E6E0]"
                  >
                    <option value="">All Countries (10)</option>
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={applyQuickFilter}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-xs sm:text-sm font-extrabold hover:brightness-110 transition-all cursor-pointer"
                  >
                    Apply Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickCategory('');
                      setQuickCountry('');
                    }}
                    className="px-3 py-2.5 rounded-xl border border-[#B8E6D7] dark:border-white/20 text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE] hover:border-[#F000B8] cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: QUICK ACCESS TOOLS (6 Exact Reference Cards) */}
      <section
        aria-labelledby="quick-access-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10"
      >
        <div className="flex items-end justify-between gap-4 mb-2">
          <div>
            <h2
              id="quick-access-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#002420] dark:text-white"
            >
              Quick Access{' '}
              <span className="text-[#007D58] dark:text-[#00F5A0]">Tools</span>
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline whitespace-nowrap"
          >
            <span>All {CATALOG_TOOLS.length} Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-5 sm:gap-x-6 sm:gap-y-7 pt-2">
          {quickAccessTools.map((item, idx) => (
            <CircularToolCard
              key={item.slug}
              tool={item.tool}
              index={idx}
              variantOverride={item.variant}
              displayName={item.displayName}
              layout="featured"
            />
          ))}
        </div>
      </section>

      {/* SECTION 3: AUTOMATIC CONTINUOUS 15-CATEGORY CIRCULAR 3D CAROUSEL */}
      <section
        aria-labelledby="carousel-heading"
        className="max-w-7xl mx-auto pt-14 sm:pt-20"
      >
        <div className="px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF7A00] dark:text-[#FF941F]">
              15 Specialized Workflows
            </p>
            <h2
              id="carousel-heading"
              className="mt-1 text-xl sm:text-3xl font-extrabold tracking-tight text-[#002420] dark:text-white"
            >
              Popular Music Tool Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline whitespace-nowrap"
          >
            <span>Explore all {CATEGORIES.length} categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <CategoryCarousel />
      </section>

      {/* Designated Adsterra Placement #1 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <AdSlot placement="home-after-featured" />
      </div>

      {/* SECTION 4: BROWSE BY COUNTRY & REGION (10 VISIBLE CARDS) */}
      <section
        id="countries"
        aria-labelledby="countries-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#008A8F] dark:text-[#16E6E0] inline-flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>International Hubs</span>
            </p>
            <h2
              id="countries-heading"
              className="mt-1 text-xl sm:text-3xl font-extrabold tracking-tight text-[#002420] dark:text-white"
            >
              Browse by Country &amp; Region
            </h2>
          </div>
          <Link
            to="/countries"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#008A8F] dark:text-[#16E6E0] hover:underline whitespace-nowrap"
          >
            <span>View all 10 regions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {COUNTRIES.map((country, idx) => (
            <Link
              key={country.code}
              to={country.path}
              className={`group rounded-2xl rmb-glass p-3.5 sm:p-4 ${COUNTRY_ACCENT_BORDERS[idx % COUNTRY_ACCENT_BORDERS.length]} hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-2.5`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl leading-none" role="img" aria-label={`${country.name} flag`}>
                  {country.flag}
                </span>
                <ArrowRight className="w-4 h-4 text-[#4F7D74] dark:text-[#D8F5EE]/60 group-hover:text-[#00F5A0] transition-colors shrink-0" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold text-[#002420] dark:text-white truncate">
                  {country.name}
                </h3>
                <p className="text-[11px] text-[#4F7D74] dark:text-[#D8F5EE]/70 truncate mt-0.5">
                  {country.nativeLabel}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5: RECENTLY USED (if any) + MORE FEATURED TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        {recentlyUsedTools.length > 0 && (
          <div className="mb-14">
            <div className="flex items-end justify-between gap-4 mb-2">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#002420] dark:text-white">
                Recently Used Tools
              </h2>
              <Link
                to="/saved"
                className="text-xs sm:text-sm font-bold text-[#F000B8] hover:underline whitespace-nowrap"
              >
                Saved Tools →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 pt-2">
              {recentlyUsedTools.slice(0, 6).map((tool, idx) => (
                <CircularToolCard key={tool.slug} tool={tool} index={idx} layout="grid" />
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F000B8]">
              Studio Highlights
            </p>
            <h2 className="mt-1 text-xl sm:text-3xl font-extrabold tracking-tight text-[#002420] dark:text-white">
              Featured Audio &amp; Music Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline whitespace-nowrap"
          >
            <span>Open Full Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-5 sm:gap-x-6 sm:gap-y-7 pt-2">
          {featuredTools.map((tool, idx) => (
            <CircularToolCard key={tool.slug} tool={tool} index={idx + 1} layout="featured" />
          ))}
        </div>
      </section>

      {/* Preserved Adsterra Native Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <AdSlot placement="home-native-guides" />
      </div>

      {/* SECTION 6: WHY CHOOSE RAJMUSICBOX (Tools-only concise value props) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18">
        <div className="rounded-3xl rmb-glass p-6 sm:p-10">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
              Part of RajToolBox Network
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#002420] dark:text-white">
              Built for Fast, Private Audio Work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Zap className="w-5 h-5 text-[#00C87A] dark:text-[#00F5A0]" aria-hidden="true" />
              <h3 className="text-sm sm:text-base font-bold text-[#002420] dark:text-white">
                Instant Browser Processing
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80">
                Web Audio API processing means zero queue waiting and fast local exports.
              </p>
            </div>
            <div className="space-y-2">
              <ShieldCheck className="w-5 h-5 text-[#16E6E0]" aria-hidden="true" />
              <h3 className="text-sm sm:text-base font-bold text-[#002420] dark:text-white">
                Files Stay on Your Device
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80">
                Your music, voice clips, and audio tracks are never uploaded to external servers.
              </p>
            </div>
            <div className="space-y-2">
              <CheckCircle2 className="w-5 h-5 text-[#FF941F]" aria-hidden="true" />
              <h3 className="text-sm sm:text-base font-bold text-[#002420] dark:text-white">
                Transparent Math &amp; Limits
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80">
                Honest codec disclosures, exact formulas, and clean lossless WAV output.
              </p>
            </div>
            <div className="space-y-2">
              <SlidersHorizontal className="w-5 h-5 text-[#F000B8]" aria-hidden="true" />
              <h3 className="text-sm sm:text-base font-bold text-[#002420] dark:text-white">
                Desktop &amp; Mobile Ready
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80">
                Dark Emerald Neon &amp; Soft Mint modes, saved favorites, and 10 global region hubs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CONCISE FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="text-center mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
            Quick Answers
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#002420] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <FaqAccordion items={HOME_FAQS} />

        <div className="mt-7 text-center flex items-center justify-center gap-2 text-xs sm:text-sm text-[#1B544B] dark:text-[#D8F5EE]/80">
          <Clock3 className="w-4 h-4 text-[#00F5A0]" aria-hidden="true" />
          <span>Need a new music tool?</span>
          <Link to="/contact" className="font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
