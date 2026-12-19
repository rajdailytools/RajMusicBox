import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Info, ShieldCheck } from 'lucide-react';
import { getToolBySlug, ToolDefinition } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { SeoHead } from './SeoHead';
import { ToolIcon } from './ToolIcon';
import { AdSlot } from './AdSlot';
import { ToolCard } from './ToolCard';
import { FaqAccordion } from './FaqAccordion';
import { useRecentTools } from '../hooks/useRecentTools';

interface ToolPageLayoutProps {
  tool: ToolDefinition;
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const category = getCategoryBySlug(tool.category);
  const { recordToolVisit } = useRecentTools();

  useEffect(() => {
    recordToolVisit(tool.slug);
  }, [tool.slug, recordToolVisit]);

  const relatedTools = tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'All Tools', path: '/tools' },
    ...(category ? [{ name: category.name, path: `/categories/${category.slug}` }] : []),
    { name: tool.name, path: `/tools/${tool.slug}` },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={`/tools/${tool.slug}`}
        breadcrumbs={breadcrumbs}
        softwareApp={{
          name: `${tool.name} — RajMusicBox`,
          description: tool.seoDescription,
          category: 'MultimediaApplication',
        }}
        faqs={tool.faqs}
      />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#5B4B75] dark:text-[#B9ADD2] mb-6"
      >
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/tools" className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors">
          All Tools
        </Link>
        {category && (
          <>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              to={`/categories/${category.slug}`}
              className="hover:text-[#7C3AED] dark:hover:text-[#06B6D4] transition-colors"
            >
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#24133D] dark:text-[#F5F2FF]">{tool.name}</span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-11 h-11 rounded-xl bg-[#7C3AED]/10 dark:bg-[#A855F7]/20 text-[#7C3AED] dark:text-[#A855F7] flex items-center justify-center shrink-0">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </span>
          <div className="text-xs font-medium text-[#5B4B75] dark:text-[#B9ADD2]">
            {category?.name ?? 'Music Utility'} · Free Browser Tool
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
          {tool.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2] max-w-3xl">
          {tool.intro}
        </p>
      </header>

      {/* Interactive Tool Surface */}
      <section
        aria-label={`${tool.name} interactive utility`}
        className="rounded-3xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 sm:p-8 shadow-sm"
      >
        {children}
      </section>

      {/* Designated Adsterra Placement #3 */}
      <AdSlot placement="tool-below-interface" className="mt-12 mb-6" />

      <div className="mt-14 pt-10 border-t border-[#E6DEFA] dark:border-[#261C40] xl:flex xl:items-start xl:gap-8">
        <div className="min-w-0 flex-1 space-y-12">
          {/* How It Works */}
          <section className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-6 space-y-3">
            <h2 className="text-xl font-bold text-[#24133D] dark:text-[#F5F2FF]">
              How It Works
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
              {tool.howItWorks}
            </p>
          </section>

          {/* How to Use */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#24133D] dark:text-[#F5F2FF] mb-5">
              How to Use the {tool.name}
            </h2>
            <ol className="space-y-3.5">
              {tool.howToUse.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] px-5 py-4"
                >
                  <span className="font-mono text-sm font-bold text-[#7C3AED] dark:text-[#06B6D4] shrink-0 pt-0.5">
                    0{index + 1}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed text-[#24133D] dark:text-[#E5DCF8]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* Supported Formats, Limitations & Privacy */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF] flex items-center gap-2">
                <Info className="w-4 h-4 text-[#06B6D4]" />
                <span>Supported Formats &amp; Limitations</span>
              </h3>
              <p className="text-xs leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
                <strong className="text-[#24133D] dark:text-[#F5F2FF]">Formats:</strong> {tool.supportedFormatsText}
              </p>
              <p className="text-xs leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
                <strong className="text-[#24133D] dark:text-[#F5F2FF]">Limitations:</strong> {tool.limitationsText}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Privacy &amp; Local Processing</span>
              </h3>
              <p className="text-xs leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
                {tool.privacyNote}
              </p>
            </div>
          </section>

          {/* Formula & Practical Example */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#24133D] dark:text-[#F5F2FF]">
                Technical Reference &amp; Formula
              </h2>
              <p className="mt-1 text-xs font-medium text-[#5B4B75] dark:text-[#B9ADD2]">
                {tool.formulaTitle}
              </p>
              <div className="mt-4 rounded-xl bg-[#F8F5FF] dark:bg-[#120C21] border border-[#E6DEFA] dark:border-[#2D224A] px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-[#4C1D95] dark:text-[#06B6D4] overflow-x-auto">
                {tool.formulaExpression}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
                {tool.formulaExplanation}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#24133D] dark:text-[#F5F2FF]">
                  Practical Example
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
                  {tool.practicalExample.scenario}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs font-mono text-[#24133D] dark:text-[#E5DCF8]">
                  {tool.practicalExample.inputs.map((inp) => (
                    <li key={inp} className="bg-[#F8F5FF] dark:bg-[#120C21] rounded-lg px-3 py-2 border border-[#E6DEFA] dark:border-[#2D224A]">
                      {inp}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-4 border-t border-[#EDE6FC] dark:border-[#271D42]">
                <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#EC4899] mb-1">Result</p>
                <p className="text-sm leading-relaxed text-[#24133D] dark:text-[#F5F2FF]">
                  {tool.practicalExample.outcome}
                </p>
              </div>
            </div>
          </section>

          {/* Key Features */}
          <section className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-6 sm:p-7">
            <h2 className="text-lg sm:text-xl font-bold text-[#24133D] dark:text-[#F5F2FF] mb-4">
              Key Features
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {tool.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#24133D] dark:text-[#E5DCF8]">
                  <Check className="w-4 h-4 text-[#7C3AED] dark:text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <AdSlot placement="tool-sidebar-right" className="hidden xl:flex xl:mt-11" />
      </div>

      <AdSlot placement="tool-before-related" />

      {/* Related Tools */}
      <section className="mt-14 pt-10 border-t border-[#E6DEFA] dark:border-[#261C40]">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
            Related Music &amp; Audio Tools
          </h2>
          <Link
            to="/tools"
            className="text-sm font-semibold text-[#7C3AED] dark:text-[#A855F7] hover:underline whitespace-nowrap"
          >
            All 36 tools
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {relatedTools.map((rel) => (
            <ToolCard key={rel.slug} tool={rel} compact />
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="mt-14 pt-10 border-t border-[#E6DEFA] dark:border-[#261C40]">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#24133D] dark:text-[#F5F2FF] mb-5">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={tool.faqs} />
      </section>

      {/* Educational Content */}
      <section className="mt-14 pt-10 border-t border-[#E6DEFA] dark:border-[#261C40]">
        <article className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
            {tool.educationalHeading}
          </h2>
          <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
            {tool.educationalParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
