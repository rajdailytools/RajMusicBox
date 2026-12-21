import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Heart, Info, ShieldCheck } from 'lucide-react';
import { CATALOG_TOOLS, getToolBySlug, ToolDefinition } from '../data/tools';
import { findPrimaryCategoryForTool, getToolNeonVariant } from '../data/categoryTools';
import { SeoHead } from './SeoHead';
import { Circular3DIcon } from './Circular3DIcon';
import { AdSlot } from './AdSlot';
import { CircularToolCard } from './CircularToolCard';
import { FaqAccordion } from './FaqAccordion';
import { useRecentTools } from '../hooks/useRecentTools';
import { useFavorites } from '../hooks/useFavorites';

interface ToolPageLayoutProps {
  tool: ToolDefinition;
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, children }: ToolPageLayoutProps) {
  const category = findPrimaryCategoryForTool(tool);
  const { recordToolVisit } = useRecentTools();
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);
  const variant = getToolNeonVariant(tool.slug);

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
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
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#1B544B] dark:text-[#D8F5EE]/75 mb-6"
      >
        <Link to="/" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/tools" className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors">
          All Tools
        </Link>
        {category && (
          <>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              to={`/categories/${category.slug}`}
              className="hover:text-[#007D58] dark:hover:text-[#00F5A0] transition-colors"
            >
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#002420] dark:text-white">{tool.name}</span>
      </nav>

      {/* Tool Header with Circular 3D Icon & Favorite Toggle */}
      <header className="mb-7 rounded-3xl rmb-glass p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 min-w-0">
          <Circular3DIcon toolIcon={tool.iconName} variant={variant} size="lg" />
          <div className="min-w-0">
            <div className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0] mb-1">
              {category?.name ?? 'Music Utility'}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#002420] dark:text-white leading-tight">
              {tool.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/90 max-w-2xl">
              {tool.intro}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(tool.slug)}
          aria-pressed={saved}
          className={`shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer self-start sm:self-center ${
            saved
              ? 'border-[#F000B8] bg-[#F000B8] text-white shadow-[0_0_20px_rgba(240,0,184,0.45)]'
              : 'border-[#B8E6D7] dark:border-[#00F5A0]/35 bg-white/80 dark:bg-[#002B25] text-[#002420] dark:text-white hover:border-[#F000B8]'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-white' : 'text-[#F000B8]'}`} aria-hidden="true" />
          <span>{saved ? 'Saved' : 'Save Tool'}</span>
        </button>
      </header>

      {/* Interactive Tool Surface */}
      <section
        aria-label={`${tool.name} interactive utility`}
        className="rounded-3xl rmb-glass p-5 sm:p-8 shadow-[0_16px_48px_rgba(0,0,0,0.18)] dark:shadow-[0_20px_56px_rgba(0,0,0,0.5)]"
      >
        {children}
      </section>

      {/* Designated Adsterra Placement #3 */}
      <AdSlot placement="tool-below-interface" className="mt-12 mb-6" />

      <div className="mt-12 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15 xl:flex xl:items-start xl:gap-8">
        <div className="min-w-0 flex-1 space-y-10">
          {/* How It Works */}
          <section className="rounded-3xl rmb-glass p-6 space-y-3">
            <h2 className="text-xl font-bold text-[#002420] dark:text-white">How It Works</h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
              {tool.howItWorks}
            </p>
          </section>

          {/* How to Use */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#002420] dark:text-white mb-5">
              How to Use the {tool.name}
            </h2>
            <ol className="space-y-3">
              {tool.howToUse.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3.5 rounded-2xl rmb-glass px-5 py-4"
                >
                  <span className="font-mono text-sm font-bold text-[#007D58] dark:text-[#00F5A0] shrink-0 pt-0.5">
                    0{index + 1}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed text-[#002420] dark:text-[#D8F5EE]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* Supported Formats, Limitations & Privacy */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl rmb-glass p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-[#002420] dark:text-white flex items-center gap-2">
                <Info className="w-4 h-4 text-[#16E6E0]" />
                <span>Supported Formats &amp; Limitations</span>
              </h3>
              <p className="text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
                <strong className="text-[#002420] dark:text-white">Formats:</strong>{' '}
                {tool.supportedFormatsText}
              </p>
              <p className="text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
                <strong className="text-[#002420] dark:text-white">Limitations:</strong>{' '}
                {tool.limitationsText}
              </p>
            </div>

            <div className="rounded-2xl rmb-glass p-5 space-y-2.5">
              <h3 className="text-sm font-bold text-[#002420] dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00C87A] dark:text-[#00F5A0]" />
                <span>Privacy &amp; Local Processing</span>
              </h3>
              <p className="text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
                {tool.privacyNote}
              </p>
            </div>
          </section>

          {/* Formula & Practical Example */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl rmb-glass p-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#002420] dark:text-white">
                Technical Reference &amp; Formula
              </h2>
              <p className="mt-1 text-xs font-medium text-[#1B544B] dark:text-[#D8F5EE]/75">
                {tool.formulaTitle}
              </p>
              <div className="mt-4 rounded-xl bg-[#E8F8F2] dark:bg-[#001816] border border-[#B8E6D7] dark:border-[#00F5A0]/25 px-4 py-3 font-mono text-xs sm:text-sm font-semibold text-[#005940] dark:text-[#16E6E0] overflow-x-auto">
                {tool.formulaExpression}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
                {tool.formulaExplanation}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-3xl rmb-glass p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#002420] dark:text-white">
                  Practical Example
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
                  {tool.practicalExample.scenario}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs font-mono text-[#002420] dark:text-[#D8F5EE]">
                  {tool.practicalExample.inputs.map((inp) => (
                    <li
                      key={inp}
                      className="bg-[#E8F8F2] dark:bg-[#001816] rounded-lg px-3 py-2 border border-[#B8E6D7] dark:border-[#00F5A0]/20"
                    >
                      {inp}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-4 border-t border-[#CBECE0] dark:border-white/10">
                <p className="text-xs font-bold text-[#FF7A00] dark:text-[#FF941F] mb-1">Result</p>
                <p className="text-sm leading-relaxed text-[#002420] dark:text-white">
                  {tool.practicalExample.outcome}
                </p>
              </div>
            </div>
          </section>

          {/* Key Features */}
          <section className="rounded-3xl rmb-glass p-6 sm:p-7">
            <h2 className="text-lg sm:text-xl font-bold text-[#002420] dark:text-white mb-4">
              Key Features
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {tool.keyFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-[#002420] dark:text-[#D8F5EE]"
                >
                  <Check
                    className="w-4 h-4 text-[#009E6B] dark:text-[#00F5A0] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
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
      <section className="mt-14 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#002420] dark:text-white">
            Related Music &amp; Audio Tools
          </h2>
          <Link
            to="/tools"
            className="text-sm font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline whitespace-nowrap"
          >
            All {CATALOG_TOOLS.length} tools
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedTools.map((rel, idx) => (
            <CircularToolCard key={rel.slug} tool={rel} index={idx} layout="grid" />
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="mt-14 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#002420] dark:text-white mb-5">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={tool.faqs} />
      </section>

      {/* Technical Background */}
      <section className="mt-14 pt-10 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
        <article className="rounded-3xl rmb-glass p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#002420] dark:text-white">
            {tool.educationalHeading}
          </h2>
          <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
            {tool.educationalParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
