import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Filter,
  Heart,
  RotateCcw,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { CircularToolCard } from '../components/CircularToolCard';
import { AdSlot } from '../components/AdSlot';
import { CATEGORIES, CategorySlug } from '../data/categories';
import { CATEGORY_TOOL_SLUGS } from '../data/categoryTools';
import { COUNTRIES, CountryCode, isValidCountryCode } from '../data/countries';
import {
  CATALOG_TOOLS,
  getToolBySlug,
  searchTools,
  ToolDefinition,
  ToolType,
} from '../data/tools';
import { useRecentTools } from '../hooks/useRecentTools';
import { useFavorites } from '../hooks/useFavorites';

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
  const { isFavorite } = useFavorites();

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
  const savedOnly = searchParams.get('saved') === '1';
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
    if (next.get('sort') === 'relevance') next.delete('sort');
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => setSearchParams({}, { replace: true });

  const filteredTools = useMemo(() => {
    let pool = searchTools(query, CATALOG_TOOLS);

    if (selectedCountry !== 'all') {
      pool = pool.filter((t) => t.countries.includes(selectedCountry));
    }
    if (selectedCategory !== 'all') {
      const mapped = CATEGORY_TOOL_SLUGS[selectedCategory] ?? [];
      pool = pool.filter(
        (t) =>
          mapped.includes(t.slug) ||
          t.category === selectedCategory ||
          t.secondaryCategories.includes(selectedCategory)
      );
    }
    if (selectedType !== 'all') {
      pool = pool.filter((t) => t.toolType === selectedType);
    }
    if (popularOnly) pool = pool.filter((t) => t.popular);
    if (recentOnly) pool = pool.filter((t) => t.recentlyAdded);
    if (savedOnly) pool = pool.filter((t) => isFavorite(t.slug));

    const sorted = [...pool];
    if (sortBy === 'alphabetical') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'recent') {
      sorted.sort((a, b) => {
        if (a.recentlyAdded !== b.recentlyAdded) return a.recentlyAdded ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
    }
    return sorted;
  }, [query, selectedCountry, selectedCategory, selectedType, popularOnly, recentOnly, savedOnly, sortBy, isFavorite]);

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    if (query.trim()) chips.push({ key: 'q', label: `"${query.trim()}"`, onRemove: () => updateParams({ q: null }) });
    if (selectedCountry !== 'all') {
      const c = COUNTRIES.find((item) => item.code === selectedCountry);
      chips.push({ key: 'country', label: c ? `${c.flag} ${c.name}` : selectedCountry, onRemove: () => updateParams({ country: null }) });
    }
    if (selectedCategory !== 'all') {
      const cat = CATEGORIES.find((item) => item.slug === selectedCategory);
      chips.push({ key: 'category', label: cat?.shortName ?? selectedCategory, onRemove: () => updateParams({ category: null }) });
    }
    if (selectedType !== 'all') {
      const tp = TOOL_TYPE_OPTIONS.find((item) => item.value === selectedType);
      chips.push({ key: 'type', label: tp?.label ?? selectedType, onRemove: () => updateParams({ type: null }) });
    }
    if (popularOnly) chips.push({ key: 'popular', label: 'Popular', onRemove: () => updateParams({ popular: null }) });
    if (recentOnly) chips.push({ key: 'recent', label: 'Recently Added', onRemove: () => updateParams({ recent: null }) });
    if (savedOnly) chips.push({ key: 'saved', label: 'Saved', onRemove: () => updateParams({ saved: null }) });
    return chips;
  }, [query, selectedCountry, selectedCategory, selectedType, popularOnly, recentOnly, savedOnly]);

  const recentTools = recentSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={`All ${CATALOG_TOOLS.length} Music & Audio Tools — RajMusicBox`}
        description={`Browse and filter all ${CATALOG_TOOLS.length} free browser-based music & audio tools across ${CATEGORIES.length} categories: audio converter, cutter, merger, fade, silence remover, pitch changer, BPM finder, key finder, lyrics formatter, and more.`}
        path="/tools"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
        ]}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6"
      >
        <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">All Tools</span>
      </nav>

      <div className="max-w-3xl mb-7">
        <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0] mb-1">
          {CATALOG_TOOLS.length} Free Browser Tools · {CATEGORIES.length} Categories
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
          All Music &amp; Audio{' '}
          <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
            Tools
          </span>
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85 leading-relaxed">
          Combine search, category, country, tool type, popularity, saved status, and sorting to find the right utility instantly.
        </p>
      </div>

      {/* Search & Filter Panel */}
      <div className="space-y-4 mb-8">
        <SearchBar
          initialQuery={query}
          onQueryChange={(val) => updateParams({ q: val.trim() ? val : null })}
          showSuggestions={false}
          size="lg"
          placeholder={`Search ${CATALOG_TOOLS.length} tools (BPM, WAV, cut, merge, lyrics, pitch)...`}
          onFilterClick={() => setMobileFiltersOpen((prev) => !prev)}
          filterActiveCount={activeChips.length}
        />

        <div className="flex items-center justify-between gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full rmb-glass text-xs font-bold text-[#002420] dark:text-white cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5 text-[#00F5A0]" />
            <span>Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
            {mobileFiltersOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          <span className="text-xs font-mono text-[#1B544B] dark:text-[#D8F5EE]/80">
            {filteredTools.length} / {CATALOG_TOOLS.length}
          </span>
        </div>

        <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} md:block rounded-3xl rmb-glass p-4 sm:p-5 space-y-4`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <label className="block space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#007D58] dark:text-[#16E6E0]">
                Country / Region
              </span>
              <select
                value={selectedCountry}
                onChange={(e) => updateParams({ country: e.target.value })}
                className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/30 bg-white dark:bg-[#001E1B] px-3 py-2.5 text-sm text-[#002420] dark:text-white focus:outline-none focus:border-[#00F5A0]"
              >
                <option value="all">All Countries (10)</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
                Category
              </span>
              <select
                value={selectedCategory}
                onChange={(e) => updateParams({ category: e.target.value })}
                className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/30 bg-white dark:bg-[#001E1B] px-3 py-2.5 text-sm text-[#002420] dark:text-white focus:outline-none focus:border-[#00F5A0]"
              >
                <option value="all">All Categories ({CATEGORIES.length})</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF7A00] dark:text-[#FF941F]">
                Tool Type
              </span>
              <select
                value={selectedType}
                onChange={(e) => updateParams({ type: e.target.value })}
                className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/30 bg-white dark:bg-[#001E1B] px-3 py-2.5 text-sm text-[#002420] dark:text-white focus:outline-none focus:border-[#00F5A0]"
              >
                <option value="all">All Types</option>
                {TOOL_TYPE_OPTIONS.map((tp) => (
                  <option key={tp.value} value={tp.value}>
                    {tp.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#F000B8]">
                Sort By
              </span>
              <select
                value={sortBy}
                onChange={(e) => updateParams({ sort: e.target.value })}
                className="w-full rounded-xl border border-[#B8E6D7] dark:border-[#00F5A0]/30 bg-white dark:bg-[#001E1B] px-3 py-2.5 text-sm text-[#002420] dark:text-white focus:outline-none focus:border-[#00F5A0]"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="pt-3 border-t border-[#CBECE0] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={popularOnly}
                onClick={() => updateParams({ popular: popularOnly ? null : '1' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  popularOnly
                    ? 'bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] border-[#00F5A0]'
                    : 'bg-white/80 dark:bg-[#001E1B] border-[#B8E6D7] dark:border-[#00F5A0]/25 text-[#002420] dark:text-[#D8F5EE] hover:border-[#00F5A0]'
                }`}
              >
                <Star className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Popular</span>
              </button>

              <button
                type="button"
                aria-pressed={recentOnly}
                onClick={() => updateParams({ recent: recentOnly ? null : '1' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  recentOnly
                    ? 'bg-gradient-to-r from-[#FF941F] to-[#FF6A00] text-[#1A0900] border-[#FF941F]'
                    : 'bg-white/80 dark:bg-[#001E1B] border-[#B8E6D7] dark:border-[#00F5A0]/25 text-[#002420] dark:text-[#D8F5EE] hover:border-[#FF941F]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Recently Added</span>
              </button>

              <button
                type="button"
                aria-pressed={savedOnly}
                onClick={() => updateParams({ saved: savedOnly ? null : '1' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  savedOnly
                    ? 'bg-[#F000B8] text-white border-[#F000B8]'
                    : 'bg-white/80 dark:bg-[#001E1B] border-[#B8E6D7] dark:border-[#00F5A0]/25 text-[#002420] dark:text-[#D8F5EE] hover:border-[#F000B8]'
                }`}
              >
                <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Saved Only</span>
              </button>
            </div>

            {activeChips.length > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear All Filters
              </button>
            )}
          </div>
        </div>

        {/* Horizontal scrollable category quick chips */}
        <div
          role="tablist"
          aria-label="Quick category filter"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => updateParams({ category: null })}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] shadow-[0_0_16px_rgba(0,245,160,0.4)]'
                : 'rmb-glass text-[#1B544B] dark:text-[#D8F5EE] hover:border-[#00F5A0]'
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
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] shadow-[0_0_16px_rgba(0,245,160,0.4)]'
                  : 'rmb-glass text-[#1B544B] dark:text-[#D8F5EE] hover:border-[#00F5A0]'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Result count & active chips */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-[#1B544B] dark:text-[#D8F5EE]/85">
            Showing <strong className="font-mono text-[#002420] dark:text-white">{filteredTools.length}</strong> of{' '}
            {CATALOG_TOOLS.length} tools
          </p>
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#00F5A0]/20 text-[#005940] dark:text-[#00F5A0] text-xs font-bold cursor-pointer hover:bg-[#00F5A0]/30"
                >
                  <span>{chip.label}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Results Grid (Circular 3D Tool Icons) */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5">
          {filteredTools.map((tool, idx) => (
            <CircularToolCard key={tool.slug} tool={tool} index={idx} layout="grid" />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl rmb-glass p-10 text-center">
          <h2 className="text-lg font-bold text-[#002420] dark:text-white">No matching tools found</h2>
          <p className="mt-2 text-xs sm:text-sm text-[#1B544B] dark:text-[#D8F5EE]/80 max-w-md mx-auto">
            Your current filters didn&apos;t match any tools. Clear them to browse all {CATALOG_TOOLS.length} tools.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Preserved Adsterra Native Banner */}
      <AdSlot placement="tools-below-list" />

      {/* Recently Used Tools */}
      {recentTools.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
          <h2 className="text-xl font-extrabold text-[#002420] dark:text-white mb-5">
            Recently Used in This Browser
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {recentTools.slice(0, 6).map((tool, idx) => (
              <CircularToolCard key={tool.slug} tool={tool} index={idx} layout="grid" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
