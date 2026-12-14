import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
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

      {/* 1. Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#737373] dark:text-[#A1A1AA] mb-6"
      >
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/tools" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
          All Tools
        </Link>
        {category && (
          <>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              to={`/categories/${category.slug}`}
              className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
            >
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#171717] dark:text-[#F5F5F7]">{tool.name}</span>
      </nav>

      {/* 2. Tool Name & 3. Short Introduction */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-11 h-11 rounded-xl bg-[#F4F0FE] dark:bg-[#231D35] text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </span>
          <div className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
            {category?.name ?? 'Music Utility'} · Free Browser Tool
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
          {tool.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA] max-w-3xl">
          {tool.intro}
        </p>
      </header>

      {/* 4. Working Tool Interface, 5. Result Section, 6. Reset Button, 7. Copy Result Button */}
      <section
        aria-label={`${tool.name} interactive calculator`}
        className="rounded-3xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-5 sm:p-8 shadow-sm"
      >
        {children}
      </section>

      {/* Designated Adsterra Placement #3: Below Tool Interface (generous spacing away from interactive audio/calculator controls) */}
      <AdSlot placement="tool-below-interface" className="mt-12 mb-6" />

      {/* Documentation & Optional Wide-Desktop 160x300 Sidebar (only shown >= 1280px, well away from music controls) */}
      <div className="mt-14 pt-10 border-t border-[#EFECE5] dark:border-[#22222B] xl:flex xl:items-start xl:gap-8">
        <div className="min-w-0 flex-1">
          {/* 8. How to Use Section */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F7] mb-5">
              How to Use the {tool.name}
            </h2>
            <ol className="space-y-3.5">
              {tool.howToUse.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#EFECE5] dark:border-[#24242E] bg-white dark:bg-[#18181D] px-5 py-4"
                >
                  <span className="font-mono text-sm font-bold text-[#7C3AED] dark:text-[#A78BFA] shrink-0 pt-0.5">
                    0{index + 1}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed text-[#404040] dark:text-[#D4D4D8]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* 9. Formula and Calculation Explanation & 10. Practical Example */}
          <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                Formula &amp; Calculation Explanation
              </h2>
              <p className="mt-1 text-xs font-medium text-[#737373] dark:text-[#A1A1AA]">
                {tool.formulaTitle}
              </p>
              <div className="mt-4 rounded-xl bg-[#FAF8F2] dark:bg-[#111116] border border-[#EFECE5] dark:border-[#252530] px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-[#4F46E5] dark:text-[#C4B5FD] overflow-x-auto">
                {tool.formulaExpression}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                {tool.formulaExplanation}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                  Practical Example
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                  {tool.practicalExample.scenario}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs font-mono text-[#404040] dark:text-[#D4D4D8]">
                  {tool.practicalExample.inputs.map((inp) => (
                    <li key={inp} className="bg-[#FAF8F2] dark:bg-[#111116] rounded-lg px-3 py-2 border border-[#EFECE5] dark:border-[#252530]">
                      {inp}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-4 border-t border-[#F2EFE8] dark:border-[#24242E]">
                <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] mb-1">Result</p>
                <p className="text-sm leading-relaxed text-[#171717] dark:text-[#F5F5F7]">
                  {tool.practicalExample.outcome}
                </p>
              </div>
            </div>
          </section>

          {/* 11. Key Features */}
          <section className="mt-12 rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 sm:p-7">
            <h2 className="text-lg sm:text-xl font-bold text-[#171717] dark:text-[#F5F5F7] mb-4">
              Key Features
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {tool.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#404040] dark:text-[#D4D4D8]">
                  <Check className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Optional Desktop Sidebar 160x300 (strictly >= 1280px, hidden on mobile/tablet) */}
        <AdSlot placement="tool-sidebar-right" className="hidden xl:flex xl:mt-11" />
      </div>

      {/* Designated Adsterra Placement #4: Before Related Tools */}
      <AdSlot placement="tool-before-related" />

      {/* 12. Related Tools */}
      <section className="mt-14 pt-10 border-t border-[#EFECE5] dark:border-[#22222B]">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
            Related Music Tools
          </h2>
          <Link
            to="/tools"
            className="text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
          >
            All tools
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {relatedTools.map((rel) => (
            <ToolCard key={rel.slug} tool={rel} compact />
          ))}
        </div>
      </section>

      {/* 13. Frequently Asked Questions */}
      <section className="mt-14 pt-10 border-t border-[#EFECE5] dark:border-[#22222B]">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F7] mb-5">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={tool.faqs} />
      </section>

      {/* 14. SEO-Friendly Educational Content */}
      <section className="mt-14 pt-10 border-t border-[#EFECE5] dark:border-[#22222B]">
        <article className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
            {tool.educationalHeading}
          </h2>
          <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
            {tool.educationalParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
