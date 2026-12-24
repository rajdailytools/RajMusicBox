import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Clock, Search, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AUDIO_GUIDES, GUIDE_CATEGORIES, GuideTopicCategory } from '../data/guides';
import { pickButtonGradientClass, pickCardBorderClass } from '../components/Circular3DIcon';

export function GuidesPage() {
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<GuideTopicCategory | 'all'>('all');

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUDIO_GUIDES.filter((g) => {
      if (selectedTopic !== 'all' && g.category !== selectedTopic) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.shortTitle.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.keyTakeaways.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, selectedTopic]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="Music & Audio Guides — Learn Sound, Formats & Editing | RajMusicBox"
        description="Read 25 original educational guides on digital audio, MP3 vs WAV vs FLAC, bitrate, sample rate, compression, EQ, recording, podcasts, metadata, and safe music usage."
        path="/guides/"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides/' },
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
        <span className="font-semibold text-[#002420] dark:text-white">Guides</span>
      </nav>

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#008A8F] dark:text-[#16E6E0] inline-flex items-center gap-1.5 mb-1.5">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{AUDIO_GUIDES.length} Original Audio &amp; Music Guides</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
            Music &amp; Audio{' '}
            <span className="bg-gradient-to-r from-[#FF941F] to-[#FF6A00] bg-clip-text text-transparent">
              Guides
            </span>
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85 leading-relaxed">
            Clear, practical explanations of digital audio, formats, bitrates, editing, mixing, recording, metadata, and music copyright—linked directly to live RajMusicBox tools.
          </p>
        </div>

        {/* Search guides */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#008A8F] dark:text-[#16E6E0]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search audio guides..."
            aria-label="Search audio and music guides"
            className="w-full h-11 pl-10 pr-9 rounded-full border-2 border-[#16E6E0]/65 bg-white dark:bg-[#002B25]/90 text-sm text-[#002420] dark:text-white placeholder:text-[#4F7D74] dark:placeholder:text-[#B8DFD6]/70 focus:outline-none focus:border-[#16E6E0]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear guide search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4F7D74] dark:text-[#D8F5EE] hover:text-[#F000B8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Topic Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter guides by topic"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-7"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedTopic === 'all'}
          onClick={() => setSelectedTopic('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
            selectedTopic === 'all'
              ? 'bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] shadow-[0_0_16px_rgba(0,245,160,0.4)]'
              : 'rmb-glass text-[#1B544B] dark:text-[#D8F5EE] hover:border-[#00F5A0]'
          }`}
        >
          All Topics ({AUDIO_GUIDES.length})
        </button>
        {GUIDE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedTopic === cat}
            onClick={() => setSelectedTopic(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              selectedTopic === cat
                ? 'bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] shadow-[0_0_16px_rgba(0,245,160,0.4)]'
                : 'rmb-glass text-[#1B544B] dark:text-[#D8F5EE] hover:border-[#00F5A0]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGuides.map((guide) => {
            const borderClass = pickCardBorderClass(guide.variant);
            const btnClass = pickButtonGradientClass(guide.variant);
            return (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className={`group flex flex-col justify-between rounded-3xl p-5 sm:p-6 rmb-card-tilt ${borderClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F5A0]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-3">
                    <span className="font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[#4F7D74] dark:text-[#D8F5EE]/75 shrink-0">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {guide.readTimeMinutes} min
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-[#002420] dark:text-white leading-snug group-hover:text-[#007D58] dark:group-hover:text-[#00F5A0] transition-colors">
                    {guide.shortTitle}
                  </h2>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 line-clamp-3">
                    {guide.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#CBECE0] dark:border-white/10 flex items-center justify-between gap-2">
                  <span
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 transition-all ${btnClass}`}
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] text-[#4F7D74] dark:text-[#D8F5EE]/70">
                    {guide.relatedToolSlugs.length} tools linked
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl rmb-glass p-10 text-center">
          <h2 className="text-lg font-bold text-[#002420] dark:text-white">
            No guides matched &ldquo;{query}&rdquo;
          </h2>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedTopic('all');
            }}
            className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-xs font-bold cursor-pointer"
          >
            Show All {AUDIO_GUIDES.length} Guides
          </button>
        </div>
      )}
    </div>
  );
}
