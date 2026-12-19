import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Filter,
  RotateCcw,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { ToolCard } from '../components/ToolCard';
import { AdSlot } from '../components/AdSlot';
import { CATEGORIES, CategorySlug } from '../data/categories';
import { COUNTRIES, CountryCode, isValidCountryCode } from '../data/countries';
import {
  CATALOG_TOOLS,
  getToolBySlug,
  searchTools,
  ToolDefinition,
  ToolType,
} from '../data/tools';
import { useRecentTools } from '../hooks/useRecentTools';

const TOOL_TYPE_OPTIONS: { value: ToolType; label: string }[] = [
  { value: 'audio-editing', label: 'Audio Editing & Conversion' },
  { value: 'music-analysis', label: 'Music Analysis' },
  { value: 'music-theory', label: 'Music Creation & Theory' },
  { value: 'recording', label: 'Recording & Sound' },
  { value: 'productivity', label: 'Music Productivity' },
];

type SortOption = 'relevance' | 'alphabetical' | 'recent';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'alphabetical', label: 'Alphabetical (A–Z)' },
  { value: 'recent', label: 'Recently Added' },
];

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { recentSlugs } = useRecentTools();

  const query = searchParams.get('q') ?? '';
  const rawCountry = searchParams.get('country') ?? 'all';
  const selectedCountry: CountryCode | 'all' = isValidCountryCode(rawCountry) ? rawCountry : 'all';
  const rawCategory = searchParams.get('category') ?? 'all';
  const selectedCategory: CategorySlug | 'all' = CATEGORIES.some((c) => c.slug === rawCategory)
    ? (rawCategory as CategorySlug)
    : 'all';
  const rawType = searchParams.get('type') ?? 'all';
  const selectedType: ToolType | 'all' = TOOL_TYPE_OPTIONS.some((t) => t.value === rawType)
    ? (rawType as ToolType)
    : 'all';
  const popularOnly = searchParams.get('popular') === '1';
  const recentOnly = searchParams.get('recent') === '1';
  const rawSort = searchParams.get('sort') ?? 'relevance';
  const sortBy: SortOption = SORT_OPTIONS.some((s) => s.value === rawSort)
    ? (rawSort as SortOption)
    : 'relevance';

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === '' || value === 'all' || value === '0') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    if (next.get('sort') === 'relevance') {
      next.delete('sort');
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredTools = useMemo(() => {
    let pool = searchTools(query, CATALOG_TOOLS);

    if (selectedCountry !== 'all') {
      pool = pool.filter((t) => t.countries.includes(selectedCountry));
    }
    if (selectedCategory !== 'all') {
      pool = pool.filter(
        (t) => t.category === selectedCategory || t.secondaryCategories.includes(selectedCategory)
      );
    }
    if (selectedType !== 'all') {
      pool = pool.filter((t) => t.toolType === selectedType);
    }
    if (popularOnly) {
      pool = pool.filter((t) => t.popular);
    }
    if (recentOnly) {
      pool = pool.filter((t) => t.recentlyAdded);
    }

    const sorted = [...pool];
    if (sortBy === 'alphabetical') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recent') {
      sorted.sort((a, b) => {
        if (a.recentlyAdded !== b.recentlyAdded) return a.recentlyAdded ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
    }
    return sorted;
  }, [query, selectedCountry, selectedCategory, selectedType, popularOnly, recentOnly, sortBy]);

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    if (query.trim()) {
      chips.push({
        key: 'q',
        label: `Search: "${query.trim()}"`,
        onRemove: () => updateParams({ q: null }),
      });
    }
    if (selectedCountry !== 'all') {
      const c = COUNTRIES.find((item) => item.code === selectedCountry);
      chips.push({
        key: 'country',
        label: `Country: ${c ? `${c.flag} ${c.name}` : selectedCountry}`,
        onRemove: () => updateParams({ country: null }),
      });
    }
    if (selectedCategory !== 'all') {
      const cat = CATEGORIES.find((item) => item.slug === selectedCategory);
      chips.push({
        key: 'category',
        label: `Category: ${cat?.name ?? selectedCategory}`,
        onRemove: () => updateParams({ category: null }),
      });
    }
    if (selectedType !== 'all') {
      const tp = TOOL_TYPE_OPTIONS.find((item) => item.value === selectedType);
      chips.push({
        key: 'type',
        label: `Type: ${tp?.label ?? selectedType}`,
        onRemove: () => updateParams({ type: null }),
      });
    }
    if (popularOnly) {
      chips.push({
        key: 'popular',
        label: 'Popular Only',
        onRemove: () => updateParams({ popular: null }),
      });
    }
    if (recentOnly) {
      chips.push({
        key: 'recent',
        label: 'Recently Added',
        onRemove: () => updateParams({ recent: null }),
      });
    }
    return chips;
  }, [query, selectedCountry, selectedCategory, selectedType, popularOnly, recentOnly]);

  const recentTools = recentSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SeoHead
        title="All 36 Music & Audio Tools — RajMusicBox"
        description="Browse and filter all 36 free browser-based music & audio tools: audio editor, converter, BPM & key finder, chord tools, voice recorder, and studio calculators."
        path="/tools"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
        ]}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-[#6B5A86] dark:text-[#A99AC6] mb-6"
      >
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#C084FC] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#24133D] dark:text-[#F5F2FF]">All Tools</span>
      </nav>

      <div className="max-w-3xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
          All Music &amp; Audio Tools
        </h1>
        <p className="mt-3 text-base text-[#52406E] dark:text-[#B9ADD2] leading-relaxed">
          Combine search, country, category, tool type, popularity, and sorting to find the exact
          browser-local utility for your session.
        </p>
      </div>

      {/* Search & Combined Filter Panel */}
      <div className="space-y-4 mb-8">
        <SearchBar
          initialQuery={query}
          onQueryChange={(val) => updateParams({ q: val.trim() ? val : null })}
          showSuggestions={false}
          size="lg"
          placeholder="Search tools by name, keyword, format (WAV/MP3), or task (BPM, chord, cut, record)..."
        />

        {/* Mobile Filter Toggle */}
        <div className="flex items-center justify-between gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]"
          >
            <Filter className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
            <span>Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
            {mobileFiltersOpen ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <span className="text-xs font-mono text-[#6B5A86] dark:text-[#A99AC6]">
            {filteredTools.length} / {CATALOG_TOOLS.length}
          </span>
        </div>

        {/* Combined Filter Controls */}
        <div
          className={`${
            mobileFiltersOpen ? 'block' : 'hidden'
          } md:block rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-4 sm:p-5 space-y-4`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* Country */}
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#52406E] dark:text-[#C4B8DE]">
                Country / Region
              </span>
              <select
                value={selectedCountry}
                onChange={(e) => updateParams({ country: e.target.value })}
                className="w-full rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-[#F8F5FF] dark:bg-[#120C21] px-3 py-2.5 text-sm text-[#24133D] dark:text-[#F5F2FF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30"
              >
                <option value="all">All Countries (10)</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Category */}
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#52406E] dark:text-[#C4B8DE]">
                Category
              </span>
              <select
                value={selectedCategory}
                onChange={(e) => updateParams({ category: e.target.value })}
                className="w-full rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-[#F8F5FF] dark:bg-[#120C21] px-3 py-2.5 text-sm text-[#24133D] dark:text-[#F5F2FF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30"
              >
                <option value="all">All Categories ({CATEGORIES.length})</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Tool Type */}
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#52406E] dark:text-[#C4B8DE]">
                Tool Type
              </span>
              <select
                value={selectedType}
                onChange={(e) => updateParams({ type: e.target.value })}
                className="w-full rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-[#F8F5FF] dark:bg-[#120C21] px-3 py-2.5 text-sm text-[#24133D] dark:text-[#F5F2FF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30"
              >
                <option value="all">All Types</option>
                {TOOL_TYPE_OPTIONS.map((tp) => (
                  <option key={tp.value} value={tp.value}>
                    {tp.label}
                  </option>
                ))}
              </select>
            </label>

            {/* Sort */}
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#52406E] dark:text-[#C4B8DE]">
                Sort By
              </span>
              <select
                value={sortBy}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="w-full rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-[#F8F5FF] dark:bg-[#120C21] px-3 py-2.5 text-sm text-[#24133D] dark:text-[#F5F2FF] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Toggle Flags + Category Quick Tabs */}
          <div className="pt-3 border-t border-[#EFE9FC] dark:border-[#2B1F4A] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={popularOnly}
                onClick={() => updateParams({ popular: popularOnly ? null : '1' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  popularOnly
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'bg-[#F8F5FF] dark:bg-[#120C21] border-[#DDD2FA] dark:border-[#342657] text-[#24133D] dark:text-[#EDE8FA] hover:border-[#7C3AED]'
                }`}
              >
                <Star className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Popular</span>
              </button>

              <button
                type="button"
                aria-pressed={recentOnly}
                onClick={() => updateParams({ recent: recentOnly ? null : '1' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  recentOnly
                    ? 'bg-[#EC4899] text-white border-[#EC4899]'
                    : 'bg-[#F8F5FF] dark:bg-[#120C21] border-[#DDD2FA] dark:border-[#342657] text-[#24133D] dark:text-[#EDE8FA] hover:border-[#EC4899]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Recently Added</span>
              </button>
            </div>

            {activeChips.length > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear All Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Quick Pills */}
        <div
          role="tablist"
          aria-label="Quick category filter"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => updateParams({ category: null })}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#4C1D95] dark:bg-[#7C3AED] text-white shadow-xs'
                : 'bg-white dark:bg-[#1A132D] border border-[#DDD2FA] dark:border-[#342657] text-[#52406E] dark:text-[#C4B8DE] hover:border-[#7C3AED]/70 hover:text-[#24133D] dark:hover:text-white'
            }`}
          >
            All ({CATALOG_TOOLS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              onClick={() => updateParams({ category: cat.slug })}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.slug
                  ? 'bg-[#4C1D95] dark:bg-[#7C3AED] text-white shadow-xs'
                  : 'bg-white dark:bg-[#1A132D] border border-[#DDD2FA] dark:border-[#342657] text-[#52406E] dark:text-[#C4B8DE] hover:border-[#7C3AED]/70 hover:text-[#24133D] dark:hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Result Count & Active Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-sm font-medium text-[#52406E] dark:text-[#B9ADD2]">
            Showing{' '}
            <span className="font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
              {filteredTools.length}
            </span>{' '}
            of {CATALOG_TOOLS.length} tools
          </p>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F1EBFE] dark:bg-[#2B1E4E] text-[#4C1D95] dark:text-[#E9D5FF] text-xs font-medium hover:bg-[#E5D7FD] dark:hover:bg-[#3A2869] transition-colors"
                >
                  <span>{chip.label}</span>
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-10 text-center">
          <h2 className="text-lg font-bold text-[#24133D] dark:text-[#F5F2FF]">
            No matching tools found
          </h2>
          <p className="mt-2 text-sm text-[#52406E] dark:text-[#B9ADD2] max-w-md mx-auto">
            Your current combination of search text and filters didn&apos;t match any tools. Clear
            one or more filters to view the full 36-tool catalog.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-5 px-5 py-2.5 rounded-xl bg-[#7C3AED] text-white text-sm font-semibold hover:bg-[#6D28D9] transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Adsterra Native Banner below tool listings */}
      <AdSlot placement="tools-below-list" />

      {/* Recently Used Tools */}
      {recentTools.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E5DCFA] dark:border-[#261B42]">
          <h2 className="text-xl font-bold text-[#24133D] dark:text-[#F5F2FF] mb-5">
            Recently Used in This Browser
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
