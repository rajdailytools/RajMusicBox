import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Search, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Circular3DIcon, pickButtonGradientClass, pickCardBorderClass } from '../components/Circular3DIcon';
import { CATEGORIES } from '../data/categories';
import { getCategoryToolCount } from '../data/categoryTools';
import { CATALOG_TOOLS } from '../data/tools';

export function CategoriesPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.shortDescription.toLowerCase().includes(q) ||
        cat.subcategories.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="15 Music & Audio Tool Categories — RajMusicBox"
        description={`Browse all ${CATEGORIES.length} RajMusicBox categories covering ${CATALOG_TOOLS.length} free browser-based audio editing, conversion, cutting, merging, recording, tempo, frequency, and composition tools.`}
        path="/categories"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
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
        <span className="font-semibold text-[#002420] dark:text-white">Categories</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0] mb-1.5">
            {CATEGORIES.length} Exact Categories · {CATALOG_TOOLS.length} Live Tools
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
            Music &amp; Audio Tool{' '}
            <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
              Categories
            </span>
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85 leading-relaxed">
            Tap any glowing category icon below to explore its circular 3D tool grid, instant search bar, and local browser utilities.
          </p>
        </div>

        {/* Category filter search */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#007D58] dark:text-[#00F5A0]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories..."
            aria-label="Filter categories"
            className="w-full h-11 pl-10 pr-9 rounded-full border-2 border-[#00C87A]/60 dark:border-[#00F5A0]/70 bg-white dark:bg-[#002B25]/90 text-sm text-[#002420] dark:text-white placeholder:text-[#4F7D74] dark:placeholder:text-[#B8DFD6]/70 focus:outline-none focus:border-[#00F5A0]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear category search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4F7D74] dark:text-[#D8F5EE] hover:text-[#F000B8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7 pt-2">
          {filtered.map((cat) => {
            const count = getCategoryToolCount(cat.slug);
            const borderClass = pickCardBorderClass(cat.accent);
            const btnClass = pickButtonGradientClass(cat.accent);
            return (
              <Link
                key={cat.slug}
                to={`/categories/${cat.slug}`}
                className={`group relative flex flex-col items-center text-center mt-8 pt-12 pb-5 px-5 rounded-3xl rmb-card-tilt ${borderClass}`}
              >
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1">
                  <Circular3DIcon categoryIcon={cat.iconName} variant={cat.accent} size="lg" />
                </div>

                <span className="text-[11px] font-mono font-bold text-[#007D58] dark:text-[#00F5A0] mb-1">
                  {count} {count === 1 ? 'tool' : 'tools'}
                </span>

                <h2 className="text-base sm:text-lg font-extrabold text-[#002420] dark:text-white leading-snug">
                  {cat.name}
                </h2>

                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 flex-1">
                  {cat.shortDescription}
                </p>

                <span
                  className={`mt-4 w-full py-2 px-4 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${btnClass}`}
                >
                  <span>Browse Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl rmb-glass p-10 text-center">
          <p className="text-base font-bold text-[#002420] dark:text-white">
            No categories matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-xs font-bold cursor-pointer"
          >
            Show All {CATEGORIES.length} Categories
          </button>
        </div>
      )}
    </div>
  );
}
