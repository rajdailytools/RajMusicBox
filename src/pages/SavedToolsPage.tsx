import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Heart, Trash2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CircularToolCard } from '../components/CircularToolCard';
import { useFavorites } from '../hooks/useFavorites';
import { CATALOG_TOOLS, getToolBySlug, ToolDefinition } from '../data/tools';

export function SavedToolsPage() {
  const { favoriteSlugs, clearFavorites } = useFavorites();

  const savedTools = favoriteSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  const suggestedTools = CATALOG_TOOLS.filter(
    (t) => t.popular && !favoriteSlugs.includes(t.slug)
  ).slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="Saved Tools — RajMusicBox"
        description="Access your saved and favourite music and audio tools stored privately inside your browser."
        path="/saved"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Saved Tools', path: '/saved' },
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
        <span className="font-semibold text-[#002420] dark:text-white">Saved Tools</span>
      </nav>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#F000B8] inline-flex items-center gap-1.5 mb-1">
            <Heart className="w-3.5 h-3.5 fill-[#F000B8]" aria-hidden="true" />
            <span>Stored Locally in Your Browser</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white">
            Saved{' '}
            <span className="bg-gradient-to-r from-[#F000B8] to-[#FF941F] bg-clip-text text-transparent">
              Tools
            </span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#1B544B] dark:text-[#D8F5EE]/85">
            {savedTools.length > 0
              ? `You have ${savedTools.length} saved ${savedTools.length === 1 ? 'tool' : 'tools'} ready for instant access.`
              : 'Tap the heart icon on any tool card or tool page to pin it here for quick access.'}
          </p>
        </div>

        {savedTools.length > 0 && (
          <button
            type="button"
            onClick={clearFavorites}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F000B8]/50 text-xs font-bold text-[#F000B8] hover:bg-[#F000B8] hover:text-white transition-all cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {savedTools.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5">
          {savedTools.map((tool, idx) => (
            <CircularToolCard key={tool.slug} tool={tool} index={idx} layout="grid" />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl rmb-glass p-10 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F000B8]/15 border-2 border-[#F000B8] flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-[#F000B8]" />
          </div>
          <h2 className="text-lg font-extrabold text-[#002420] dark:text-white">
            No saved tools yet
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#1B544B] dark:text-[#D8F5EE]/80 max-w-md mx-auto">
            Click the heart icon on any tool you use often. Your list stays privately in this browser with zero login required.
          </p>
          <Link
            to="/tools"
            className="mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold"
          >
            <span>Explore All {CATALOG_TOOLS.length} Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {suggestedTools.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#002420] dark:text-white mb-5">
            Popular Tools to Save
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {suggestedTools.map((tool, idx) => (
              <CircularToolCard key={tool.slug} tool={tool} index={idx} layout="grid" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
