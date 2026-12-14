import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { ToolCard } from '../components/ToolCard';
import { AdSlot } from '../components/AdSlot';
import { CATEGORIES, CategorySlug } from '../data/categories';
import { getToolBySlug, searchTools, TOOLS, ToolDefinition } from '../data/tools';
import { useRecentTools } from '../hooks/useRecentTools';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>('all');
  const { recentSlugs } = useRecentTools();

  const filteredTools = useMemo(() => {
    const bySearch = searchTools(query);
    if (selectedCategory === 'all') return bySearch;
    return bySearch.filter(
      (t) => t.category === selectedCategory || t.secondaryCategories.includes(selectedCategory)
    );
  }, [query, selectedCategory]);

  const recentTools = recentSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SeoHead
        title="All Music Tools & Audio Calculators — RajMusicBox"
        description="Browse all 10 free online music calculators, BPM counter, Web Audio metronome, key finder, frequency converter, and studio utilities on RajMusicBox."
        path="/tools"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
        ]}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#737373] dark:text-[#A1A1AA] mb-6">
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#171717] dark:text-[#F5F5F7]">All Tools</span>
      </nav>

      <div className="max-w-3xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
          All Music Tools
        </h1>
        <p className="mt-3 text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
          Explore every calculator, rhythm instrument, and audio engineering utility on RajMusicBox. Filter by workflow category or search instantly by keyword.
        </p>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="space-y-4 mb-10">
        <SearchBar
          initialQuery={query}
          onQueryChange={handleQueryChange}
          showSuggestions={false}
          size="lg"
          placeholder="Filter tools by name, category, or unit (e.g., BPM, Hz, key, WAV, timer)..."
        />

        <div
          role="tablist"
          aria-label="Filter tools by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#7C3AED] text-white shadow-xs'
                : 'bg-white dark:bg-[#18181D] border border-[#E7E5E0] dark:border-[#27272F] text-[#525252] dark:text-[#A1A1AA] hover:border-[#7C3AED]/60 hover:text-[#171717] dark:hover:text-white'
            }`}
          >
            All ({TOOLS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.slug
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'bg-white dark:bg-[#18181D] border border-[#E7E5E0] dark:border-[#27272F] text-[#525252] dark:text-[#A1A1AA] hover:border-[#7C3AED]/60 hover:text-[#171717] dark:hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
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
        <div className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-10 text-center">
          <h2 className="text-lg font-bold text-[#171717] dark:text-[#F5F5F7]">
            No matching tools found
          </h2>
          <p className="mt-2 text-sm text-[#525252] dark:text-[#A1A1AA]">
            We couldn&apos;t find any tool matching &ldquo;{query}&rdquo; in this category. Try clearing your filter or searching a broader term.
          </p>
          <button
            type="button"
            onClick={() => {
              handleQueryChange('');
              setSelectedCategory('all');
            }}
            className="mt-5 px-5 py-2.5 rounded-xl bg-[#7C3AED] text-white text-sm font-semibold hover:bg-[#6D28D9] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Adsterra Native Banner below tool listings */}
      <AdSlot placement="tools-below-list" />

      {/* Recently Used Tools */}
      {recentTools.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E7E5E0] dark:border-[#24242E]">
          <h2 className="text-xl font-bold text-[#171717] dark:text-[#F5F5F7] mb-5">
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
