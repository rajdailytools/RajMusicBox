import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Globe2, Search, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { COUNTRIES } from '../data/countries';
import { pickButtonGradientClass, pickCardBorderClass, pickNeonVariant } from '../components/Circular3DIcon';

export function CountriesPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nativeLabel.toLowerCase().includes(q) ||
        c.searchKeywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="Music & Audio Tools by Country & Region — RajMusicBox"
        description="Explore RajMusicBox regional hubs for India, USA, United Kingdom, Canada, Australia, Germany, France, UAE, Singapore, and Japan."
        path="/countries"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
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
        <span className="font-semibold text-[#002420] dark:text-white">Countries</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#008A8F] dark:text-[#16E6E0] inline-flex items-center gap-1.5 mb-1">
            <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>10 International Hubs</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
            Browse by Country &amp;{' '}
            <span className="bg-gradient-to-r from-[#16E6E0] to-[#00F5A0] bg-clip-text text-transparent">
              Region
            </span>
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85 leading-relaxed">
            Pick your region manually for localized terminology, pitch conventions, and curated music tool workflows. No auto-redirects or tracking.
          </p>
        </div>

        <div className="relative w-full md:max-w-xs shrink-0">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008A8F] dark:text-[#16E6E0]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search country..."
            aria-label="Search country or region"
            className="w-full h-11 pl-10 pr-9 rounded-full border-2 border-[#16E6E0]/60 bg-white dark:bg-[#002B25]/90 text-sm text-[#002420] dark:text-white placeholder:text-[#4F7D74] dark:placeholder:text-[#B8DFD6]/70 focus:outline-none focus:border-[#16E6E0]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear country search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4F7D74] dark:text-[#D8F5EE] hover:text-[#F000B8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {filtered.map((country, idx) => {
            const variant = pickNeonVariant(idx);
            const borderClass = pickCardBorderClass(variant);
            const btnClass = pickButtonGradientClass(variant);
            return (
              <Link
                key={country.code}
                to={country.path}
                className={`group flex flex-col justify-between rounded-3xl p-5 rmb-card-tilt ${borderClass}`}
              >
                <div>
                  <div className="w-14 h-14 rounded-full bg-white/85 dark:bg-[#001E1B]/80 border-2 border-white/40 flex items-center justify-center text-3xl shadow-md mb-4">
                    <span role="img" aria-label={`${country.name} flag`}>
                      {country.flag}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#002420] dark:text-white">
                    {country.name}
                  </h2>
                  <p className="text-xs text-[#007D58] dark:text-[#00F5A0] font-medium mt-0.5">
                    {country.nativeLabel}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80 line-clamp-3">
                    {country.summary}
                  </p>
                </div>

                <span
                  className={`mt-5 w-full py-2 px-3 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1 transition-all ${btnClass}`}
                >
                  <span>Open Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl rmb-glass p-10 text-center">
          <p className="text-base font-bold text-[#002420] dark:text-white">
            No regions matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#16E6E0] to-[#00B8D4] text-[#001F24] text-xs font-bold cursor-pointer"
          >
            Show All 10 Countries
          </button>
        </div>
      )}
    </div>
  );
}
