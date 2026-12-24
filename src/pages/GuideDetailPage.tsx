import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronRight, Clock } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CircularToolCard } from '../components/CircularToolCard';
import { AUDIO_GUIDES, getGuideBySlug } from '../data/guides';
import { getToolBySlug, ToolDefinition } from '../data/tools';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  if (!guide) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#002420] dark:text-white">Guide not found</h1>
        <p className="mt-2 text-sm text-[#1B544B] dark:text-[#D8F5EE]/85">
          Explore all {AUDIO_GUIDES.length} educational music and audio guides below.
        </p>
        <Link
          to="/guides"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Guides</span>
        </Link>
      </div>
    );
  }

  const currentIdx = AUDIO_GUIDES.findIndex((g) => g.slug === guide.slug);
  const prevGuide = currentIdx > 0 ? AUDIO_GUIDES[currentIdx - 1] : null;
  const nextGuide = currentIdx < AUDIO_GUIDES.length - 1 ? AUDIO_GUIDES[currentIdx + 1] : null;

  const relatedTools = guide.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={guide.seoTitle}
        description={guide.seoDescription}
        path={`/guides/${guide.slug}/`}
        ogType="article"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides/' },
          { name: guide.shortTitle, path: `/guides/${guide.slug}/` },
        ]}
        article={{
          headline: guide.title,
          description: guide.seoDescription,
          section: guide.category,
        }}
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
        <Link to="/guides" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
          Guides
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">{guide.shortTitle}</span>
      </nav>

      {/* Header */}
      <header className="rounded-3xl rmb-glass p-6 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs mb-3">
          <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            {guide.category}
          </span>
          <span className="text-[#4F7D74] dark:text-[#D8F5EE]/50">·</span>
          <span className="inline-flex items-center gap-1 font-mono text-[#1B544B] dark:text-[#D8F5EE]/80">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {guide.readTimeMinutes} min read
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white leading-tight">
          {guide.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/90">
          {guide.summary}
        </p>

        {/* Key Takeaways */}
        <div className="mt-6 pt-5 border-t border-[#CBECE0] dark:border-white/10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF7A00] dark:text-[#FF941F] mb-3">
            Key Takeaways
          </h2>
          <ul className="space-y-2">
            {guide.keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#002420] dark:text-[#D8F5EE]"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#009E6B] dark:text-[#00F5A0] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Main Content */}
      <div className="space-y-6">
        {guide.sections.map((section) => (
          <section key={section.heading} className="rounded-3xl rmb-glass p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#002420] dark:text-white">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/88"
              >
                {p}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2 pt-1 pl-5 list-disc text-sm sm:text-base leading-relaxed text-[#002420] dark:text-[#D8F5EE]">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-12 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-xl font-extrabold text-[#002420] dark:text-white">
              Try Related Music &amp; Audio Tools
            </h2>
            <Link to="/tools" className="text-xs sm:text-sm font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline">
              All Tools →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {relatedTools.map((tool, idx) => (
              <CircularToolCard key={tool.slug} tool={tool} index={idx} layout="grid" />
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Guide navigation"
        className="mt-12 pt-8 border-t border-[#CBECE0] dark:border-[#00F5A0]/15 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {prevGuide ? (
          <Link
            to={`/guides/${prevGuide.slug}`}
            className="rounded-2xl rmb-glass p-4 hover:border-[#00F5A0] transition-colors flex items-center gap-3"
          >
            <ArrowLeft className="w-4 h-4 text-[#00F5A0] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-[#4F7D74] dark:text-[#D8F5EE]/70">
                Previous Guide
              </p>
              <p className="text-sm font-bold text-[#002420] dark:text-white truncate">
                {prevGuide.shortTitle}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextGuide ? (
          <Link
            to={`/guides/${nextGuide.slug}`}
            className="rounded-2xl rmb-glass p-4 hover:border-[#00F5A0] transition-colors flex items-center justify-end text-right gap-3"
          >
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-[#4F7D74] dark:text-[#D8F5EE]/70">
                Next Guide
              </p>
              <p className="text-sm font-bold text-[#002420] dark:text-white truncate">
                {nextGuide.shortTitle}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#00F5A0] shrink-0" />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
