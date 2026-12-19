import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, Globe2, MapPin, Music2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SearchBar } from '../components/SearchBar';
import { ToolCard } from '../components/ToolCard';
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
        <h1 className="text-2xl font-bold text-[#24133D] dark:text-[#F5F2FF]">Country page not found</h1>
        <p className="mt-2 text-sm text-[#5B4B75] dark:text-[#B9ADD2]">
          Choose one of our 10 supported regions on RajMusicBox below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {COUNTRIES.map((c) => (
            <Link
              key={c.code}
              to={c.path}
              className="px-3.5 py-2 rounded-xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED]"
            >
              {c.flag} {c.name}
            </Link>
          ))}
        </div>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7C3AED] text-white text-sm font-semibold"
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        path={country.path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: country.name, path: country.path },
        ]}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#5B4B75] dark:text-[#B9ADD2] mb-6">
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A855F7]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#24133D] dark:text-[#F5F2FF]">
          {country.flag} {country.name}
        </span>
      </nav>

      {/* Regional Hero */}
      <section className="rounded-3xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-6 sm:p-10 mb-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7C3AED] dark:text-[#06B6D4]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{country.nativeLabel}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
              <span className="mr-2.5" aria-hidden="true">{country.flag}</span>
              Music &amp; Audio Tools for {country.name}
            </h1>
            <p className="text-base leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
              {activeLang.greeting}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedCountry(isSaved ? null : country.code)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                isSaved
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                  : 'border-[#7C3AED] bg-[#7C3AED] text-white hover:bg-[#6D28D9]'
              }`}
            >
              {isSaved ? <Check className="w-3.5 h-3.5" /> : <Globe2 className="w-3.5 h-3.5" />}
              <span>{isSaved ? 'Saved as My Region' : `Save ${country.name} Preference`}</span>
            </button>

            {country.languageOptions.length > 1 && (
              <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] p-1">
                {country.languageOptions.map((opt, idx) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLangIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                      langIdx === idx ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <SearchBar
          size="md"
          placeholder={activeLang.searchHint}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#EDE6FC] dark:border-[#271D42]">
          <div>
            <p className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] mb-2">
              Regional Workflow Focus
            </p>
            <div className="flex flex-wrap gap-2">
              {country.regionalTerms.map((term) => (
                <span
                  key={term}
                  className="px-2.5 py-1 rounded-lg bg-[#F8F5FF] dark:bg-[#140E24] border border-[#E6DEFA] dark:border-[#2D224A] text-[11px] font-semibold text-[#4C1D95] dark:text-[#D5C9EE]"
                >
                  {term}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-[#24133D] dark:text-[#F5F2FF] mb-1.5 flex items-center gap-1.5">
              <Music2 className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>Concert Pitch &amp; Tuning Note</span>
            </p>
            <p className="text-xs leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
              {country.concertPitchNote}
            </p>
          </div>
        </div>
      </section>

      {/* Curated tools */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#06B6D4]">
              Handpicked Browser Utilities
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
              {activeLang.toolsHeading}
            </h2>
          </div>
          <Link
            to={`/tools?country=${country.code}`}
            className="text-sm font-semibold text-[#7C3AED] dark:text-[#A855F7] hover:underline"
          >
            Browse all {CATALOG_TOOLS.length} tools →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {curatedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Region details */}
      <section className="mt-14 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-6 sm:p-8 space-y-3">
        <h2 className="text-lg font-bold text-[#24133D] dark:text-[#F5F2FF]">
          Why Use RajMusicBox in {country.name}?
        </h2>
        <p className="text-sm leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
          {country.summary}
        </p>
        <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
          Country selection is strictly manual and optional—RajMusicBox never redirects users based on IP geolocation. Your optional region preference is stored solely in your browser&apos;s localStorage.
        </p>
      </section>

      {/* Other countries */}
      <section className="mt-14 pt-10 border-t border-[#E6DEFA] dark:border-[#2D224A]">
        <h2 className="text-lg font-bold text-[#24133D] dark:text-[#F5F2FF] mb-4">
          Explore Other Regions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2.5">
          {otherCountries.map((c) => (
            <Link
              key={c.code}
              to={c.path}
              className="rounded-xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] px-3 py-2.5 text-center text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:border-[#7C3AED] transition-colors"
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
