import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, Globe2, MapPin, Music2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { CircularToolCard } from '../components/CircularToolCard';
import { COUNTRIES, getCountryByCode } from '../data/countries';
import { CATALOG_TOOLS, getToolBySlug, ToolDefinition } from '../data/tools';
import { useCountry } from '../context/CountryContext';

export function CountryPage() {
  const { code } = useParams<{ code: string }>();
  const country = code ? getCountryByCode(code) : undefined;
  const { selectedCountry, setSelectedCountry } = useCountry();
  const [langIdx, setLangIdx] = useState(0);

  useEffect(() => {
    setLangIdx(0);
  }, [code]);

  if (!country) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#002420] dark:text-white">Country page not found</h1>
        <p className="mt-2 text-sm text-[#1B544B] dark:text-[#D8F5EE]/80">
          Choose one of our 10 supported regions on RajMusicBox below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {COUNTRIES.map((c) => (
            <Link
              key={c.code}
              to={c.path}
              className="px-3.5 py-2 rounded-full rmb-glass text-xs font-bold text-[#002420] dark:text-white hover:border-[#00F5A0]"
            >
              {c.flag} {c.name}
            </Link>
          ))}
        </div>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  const activeLang = country.languageOptions[langIdx] ?? country.languageOptions[0];
  const isSaved = selectedCountry === country.code;

  const curatedTools = country.featuredToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  const otherCountries = COUNTRIES.filter((c) => c.code !== country.code);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        path={country.path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
          { name: country.name, path: country.path },
        ]}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6">
        <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/countries" className="hover:text-[#007D58] dark:hover:text-[#00F5A0]">Countries</Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">
          {country.flag} {country.name}
        </span>
      </nav>

      {/* Regional Hero */}
      <section className="rounded-3xl rmb-glass p-6 sm:p-9 mb-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#008A8F] dark:text-[#16E6E0]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{country.nativeLabel}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
              <span className="mr-2.5" aria-hidden="true">{country.flag}</span>
              Music &amp; Audio Tools for {country.name}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
              {activeLang.greeting}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedCountry(isSaved ? null : country.code)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border-2 transition-all cursor-pointer whitespace-nowrap ${
                isSaved
                  ? 'border-[#00F5A0] bg-[#00F5A0]/20 text-[#005940] dark:text-[#00F5A0]'
                  : 'border-[#00F5A0] bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A]'
              }`}
            >
              {isSaved ? <Check className="w-3.5 h-3.5" /> : <Globe2 className="w-3.5 h-3.5" />}
              <span>{isSaved ? 'Saved as My Region' : `Save ${country.name} Preference`}</span>
            </button>

            {country.languageOptions.length > 1 && (
              <div className="inline-flex rounded-full border border-[#B8E6D7] dark:border-[#00F5A0]/30 bg-white/75 dark:bg-[#001E1B] p-1">
                {country.languageOptions.map((opt, idx) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLangIdx(idx)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer whitespace-nowrap transition-colors ${
                      langIdx === idx
                        ? 'bg-[#FF941F] text-[#1A0900]'
                        : 'text-[#1B544B] dark:text-[#D8F5EE]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <SearchBar size="md" placeholder={activeLang.searchHint} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#CBECE0] dark:border-white/10">
          <div>
            <p className="text-xs font-bold text-[#002420] dark:text-white mb-2">
              Regional Workflow Focus
            </p>
            <div className="flex flex-wrap gap-2">
              {country.regionalTerms.map((term) => (
                <span
                  key={term}
                  className="px-3 py-1 rounded-full bg-[#E8F8F2] dark:bg-[#001E1B] border border-[#B8E6D7] dark:border-[#00F5A0]/25 text-[11px] font-semibold text-[#005940] dark:text-[#D8F5EE]"
                >
                  {term}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-[#002420] dark:text-white mb-1.5 flex items-center gap-1.5">
              <Music2 className="w-3.5 h-3.5 text-[#16E6E0]" />
              <span>Concert Pitch &amp; Tuning Note</span>
            </p>
            <p className="text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80">
              {country.concertPitchNote}
            </p>
          </div>
        </div>
      </section>

      {/* Curated circular 3D tools */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF7A00] dark:text-[#FF941F]">
              Handpicked Browser Utilities
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#002420] dark:text-white">
              {activeLang.toolsHeading}
            </h2>
          </div>
          <Link
            to={`/tools?country=${country.code}`}
            className="text-sm font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline"
          >
            Browse all {CATALOG_TOOLS.length} tools →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {curatedTools.map((tool, idx) => (
            <CircularToolCard key={tool.slug} tool={tool} index={idx} layout="grid" />
          ))}
        </div>
      </section>

      {/* Region details */}
      <section className="mt-12 rounded-3xl rmb-glass p-6 sm:p-8 space-y-3">
        <h2 className="text-lg font-bold text-[#002420] dark:text-white">
          Why Use RajMusicBox in {country.name}?
        </h2>
        <p className="text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
          {country.summary}
        </p>
        <p className="text-xs text-[#4F7D74] dark:text-[#D8F5EE]/70">
          Country selection is strictly manual and optional—RajMusicBox never redirects users based on IP geolocation. Your optional region preference is stored solely in your browser&apos;s localStorage.
        </p>
      </section>

      {/* Other countries */}
      <section className="mt-12 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
        <h2 className="text-lg font-extrabold text-[#002420] dark:text-white mb-4">
          Explore Other Regions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2.5">
          {otherCountries.map((c) => (
            <Link
              key={c.code}
              to={c.path}
              className="rounded-2xl rmb-glass px-3 py-2.5 text-center text-xs font-bold text-[#002420] dark:text-white hover:border-[#00F5A0] transition-colors"
            >
              <span className="block text-lg mb-0.5" aria-hidden="true">{c.flag}</span>
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
