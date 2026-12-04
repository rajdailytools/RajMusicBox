import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CategoryIcon } from '../components/ToolIcon';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';

export function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SeoHead
        title="Music Tool Categories — Theory, Tempo, Audio & Practice | RajMusicBox"
        description="Browse all 6 RajMusicBox tool categories: Music Theory, Tempo and Rhythm, Audio Engineering, Music Production, Music Practice, and Guitar and Piano."
        path="/categories"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
        ]}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#737373] dark:text-[#A1A1AA] mb-6">
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#171717] dark:text-[#F5F5F7]">Categories</span>
      </nav>

      <div className="max-w-3xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
          Music Tool Categories
        </h1>
        <p className="mt-3 text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
          Explore our six core areas covering music theory, rhythm &amp; timing, studio audio engineering, production workflows, practice tracking, and instrument references.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map((category) => {
          const tools = getToolsByCategory(category.slug);
          return (
            <section
              key={category.slug}
              className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F4F0FE] dark:bg-[#231D35] text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center">
                    <CategoryIcon name={category.iconName} className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs text-[#737373] dark:text-[#A1A1AA]">
                    {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                  <Link
                    to={`/categories/${category.slug}`}
                    className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                  >
                    {category.name}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                  {category.longDescription}
                </p>

                <div className="mt-5 pt-4 border-t border-[#F2EFE8] dark:border-[#24242E]">
                  <p className="text-xs font-semibold text-[#737373] dark:text-[#8E8E9A] mb-2">
                    Topics Covered
                  </p>
                  <p className="text-xs text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
                    {category.subcategories.join(' · ')}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold text-[#737373] dark:text-[#8E8E9A] mb-2">
                    Included Tools
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                    {tools.map((t) => (
                      <Link
                        key={t.slug}
                        to={`/tools/${t.slug}`}
                        className="font-medium text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
                      >
                        {t.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F2EFE8] dark:border-[#24242E]">
                <Link
                  to={`/categories/${category.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                >
                  <span>Explore {category.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
