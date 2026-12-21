import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Heart, RotateCcw, Search, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Circular3DIcon } from '../components/Circular3DIcon';
import { CircularToolCard } from '../components/CircularToolCard';
import { AdSlot } from '../components/AdSlot';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getResolvedCategoryTools } from '../data/categoryTools';
import { useFavorites } from '../hooks/useFavorites';

type CategoryFilterMode = 'all' | 'upload' | 'instant' | 'mic' | 'saved';
type CategorySortMode = 'featured' | 'name' | 'recent';

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;
  const { isFavorite } = useFavorites();

  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<CategoryFilterMode>('all');
  const [sortMode, setSortMode] = useState<CategorySortMode>('featured');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Reset category search & filters when switching categories
  useEffect(() => {
    setQuery('');
    setFilterMode('all');
    setSortMode('featured');
    setShowSuggestions(false);
  }, [slug]);

  const allTools = useMemo(() => {
    if (!category) return [];
    return getResolvedCategoryTools(category.slug);
  }, [category]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    let pool = allTools;

    if (q) {
      pool = pool.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.keywords.some((k) => k.toLowerCase().includes(q)) ||
          t.shortTitle.toLowerCase().includes(q)
      );
    }

    if (filterMode === 'upload') pool = pool.filter((t) => t.requiresAudioUpload);
    else if (filterMode === 'instant') pool = pool.filter((t) => !t.requiresAudioUpload && !t.usesMicrophone);
    else if (filterMode === 'mic') pool = pool.filter((t) => t.usesMicrophone);
    else if (filterMode === 'saved') pool = pool.filter((t) => isFavorite(t.slug));

    const sorted = [...pool];
    if (sortMode === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortMode === 'recent') {
      sorted.sort((a, b) => {
        if (a.recentlyAdded !== b.recentlyAdded) return a.recentlyAdded ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
    }
    return sorted;
  }, [allTools, query, filterMode, sortMode, isFavorite]);

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#002420] dark:text-white">Category not found</h1>
        <p className="mt-2 text-sm text-[#1B544B] dark:text-[#D8F5EE]/85">
          The category you requested does not exist. Explore all {CATEGORIES.length} RajMusicBox categories below.
        </p>
        <Link
          to="/categories"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Categories</span>
        </Link>
      </div>
    );
  }

  const splitIndex = Math.ceil(filteredTools.length / 2);
  const firstHalf = filteredTools.slice(0, splitIndex);
  const secondHalf = filteredTools.slice(splitIndex);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 8);
  const suggestionNames = allTools.slice(0, 6);

  const resetControls = () => {
    setQuery('');
    setFilterMode('all');
    setSortMode('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        path={`/categories/${category.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category.name, path: `/categories/${category.slug}` },
        ]}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6"
      >
        <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/categories" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
          Categories
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">{category.name}</span>
      </nav>

      {/* Category Header Card */}
      <header className="rounded-3xl rmb-glass p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <Circular3DIcon categoryIcon={category.iconName} variant={category.accent} size="xl" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0] mb-1">
              {allTools.length} Circular 3D Tools in Category
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
              {category.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85 max-w-3xl leading-relaxed">
              {category.longDescription}
            </p>
          </div>
        </div>
      </header>

      {/* Category-Specific Search Bar + Filters + Sort */}
      <section aria-label="Search and filter tools in this category" className="mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
          {/* Category Search */}
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#007D58] dark:text-[#00F5A0]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
              placeholder="Search tools in this category..."
              aria-label={`Search tools in ${category.name}`}
              className="w-full h-12 pl-11 pr-10 rounded-full border-2 border-[#00C87A]/70 dark:border-[#00F5A0]/75 bg-white dark:bg-[#002B25]/90 text-sm text-[#002420] dark:text-white placeholder:text-[#4F7D74] dark:placeholder:text-[#B8DFD6]/75 shadow-[0_0_20px_rgba(0,245,160,0.16)] focus:outline-none focus:border-[#00F5A0]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear category search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4F7D74] dark:text-[#D8F5EE] hover:text-[#F000B8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Instant Search Suggestions */}
            {showSuggestions && !query && suggestionNames.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl border border-[#00C87A]/40 dark:border-[#00F5A0]/35 bg-white dark:bg-[#002521] p-3 shadow-xl">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0] mb-2 px-1">
                  Quick Suggestions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestionNames.map((t) => (
                    <button
                      key={t.slug}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setQuery(t.shortTitle);
                        setShowSuggestions(false);
                      }}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#E8F8F2] dark:bg-[#003B35] text-[#002420] dark:text-[#D8F5EE] hover:bg-[#00F5A0] hover:text-[#00241A] transition-colors cursor-pointer"
                    >
                      {t.shortTitle}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="category-sort" className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE]/80 whitespace-nowrap">
              Sort:
            </label>
            <select
              id="category-sort"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as CategorySortMode)}
              className="h-12 rounded-full border border-[#B8E6D7] dark:border-[#00F5A0]/35 bg-white dark:bg-[#002B25] px-4 text-xs sm:text-sm font-semibold text-[#002420] dark:text-white focus:outline-none focus:border-[#00F5A0]"
            >
              <option value="featured">Featured Order</option>
              <option value="name">Name (A–Z)</option>
              <option value="recent">Recently Added</option>
            </select>
          </div>
        </div>

        {/* Filter Chips + Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'upload', label: 'Audio Upload' },
                { id: 'instant', label: 'Instant Calc' },
                { id: 'mic', label: 'Opt-in Mic' },
                { id: 'saved', label: 'Saved' },
              ] as { id: CategoryFilterMode; label: string }[]
            ).map((f) => {
              const active = filterMode === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilterMode(f.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    active
                      ? 'border-[#00F5A0] bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] shadow-[0_0_16px_rgba(0,245,160,0.4)]'
                      : 'border-[#B8E6D7] dark:border-[#00F5A0]/25 bg-white/80 dark:bg-[#002B25]/80 text-[#1B544B] dark:text-[#D8F5EE] hover:border-[#00F5A0]'
                  }`}
                >
                  {f.id === 'saved' && <Heart className="w-3 h-3 text-[#F000B8]" aria-hidden="true" />}
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[#1B544B] dark:text-[#D8F5EE]/80">
            <span>
              Showing <strong className="text-[#002420] dark:text-white">{filteredTools.length}</strong> of{' '}
              {allTools.length} tools
            </span>
            {(query || filterMode !== 'all' || sortMode !== 'featured') && (
              <button
                type="button"
                onClick={resetControls}
                className="inline-flex items-center gap-1 text-[#007D58] dark:text-[#00F5A0] font-sans font-bold hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Responsive Circular 3D Tool Icons Grid (2 cols mobile, 3 tablet, 4-5 desktop) */}
      {filteredTools.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5">
            {firstHalf.map((tool, idx) => (
              <CircularToolCard key={tool.slug} tool={tool} index={idx} layout="grid" />
            ))}
          </div>

          <AdSlot placement="category-between-tools" />

          {secondHalf.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5 mt-5">
              {secondHalf.map((tool, idx) => (
                <CircularToolCard
                  key={tool.slug}
                  tool={tool}
                  index={splitIndex + idx}
                  layout="grid"
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="rounded-3xl rmb-glass p-10 text-center">
          <h2 className="text-lg font-bold text-[#002420] dark:text-white">
            No tools matched {query ? `"${query}"` : 'this filter'}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#1B544B] dark:text-[#D8F5EE]/80">
            Clear your search or filter to see all {allTools.length} tools in {category.name}.
          </p>
          <button
            type="button"
            onClick={resetControls}
            className="mt-5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-xs sm:text-sm font-bold cursor-pointer"
          >
            Show All Tools in Category
          </button>
        </div>
      )}

      <AdSlot placement="category-after-tools" />

      {/* Explore Other Categories */}
      <section className="mt-14 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#002420] dark:text-white">
            Explore Other Categories
          </h2>
          <Link to="/categories" className="text-xs font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline">
            All {CATEGORIES.length} →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {otherCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/categories/${cat.slug}`}
              className="group rounded-2xl rmb-glass p-4 flex flex-col items-center text-center hover:border-[#00F5A0] transition-all"
            >
              <Circular3DIcon categoryIcon={cat.iconName} variant={cat.accent} size="sm" />
              <p className="mt-2.5 text-xs font-bold text-[#002420] dark:text-white group-hover:text-[#007D58] dark:group-hover:text-[#00F5A0] line-clamp-2">
                {cat.shortName}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
