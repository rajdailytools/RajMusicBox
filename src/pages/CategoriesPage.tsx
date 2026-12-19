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
        title="Music & Audio Tool Categories — RajMusicBox"
        description="Browse all 5 primary RajMusicBox categories: Audio Editing & Conversion, Music Analysis, Music Creation & Theory, Recording & Sound, and Music Productivity."
        path="/categories"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
        ]}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-[#6B5A86] dark:text-[#A99AC6] mb-6"
      >
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#C084FC] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#24133D] dark:text-[#F5F2FF]">Categories</span>
      </nav>

      <div className="max-w-3xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#24133D] dark:text-[#F5F2FF]">
          Music &amp; Audio Tool Categories
        </h1>
        <p className="mt-3 text-base text-[#52406E] dark:text-[#B9ADD2] leading-relaxed">
          Explore our five primary categories covering browser-local audio editing, music analysis,
          creation &amp; theory, recording &amp; sound synthesis, and music productivity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map((category) => {
          const tools = getToolsByCategory(category.slug).filter((t) => t.catalogPrimary);
          return (
            <section
              key={category.slug}
              className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F1EBFE] dark:bg-[#2B1E4E] text-[#7C3AED] dark:text-[#A855F7] flex items-center justify-center">
                    <CategoryIcon name={category.iconName} className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs text-[#6B5A86] dark:text-[#A99AC6]">
                    {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[#24133D] dark:text-[#F5F2FF]">
                  <Link
                    to={`/categories/${category.slug}`}
                    className="hover:text-[#7C3AED] dark:hover:text-[#C084FC] transition-colors"
                  >
                    {category.name}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52406E] dark:text-[#B9ADD2]">
                  {category.longDescription}
                </p>

                <div className="mt-5 pt-4 border-t border-[#EFE9FC] dark:border-[#2B1F4A]">
                  <p className="text-xs font-semibold text-[#6B5A86] dark:text-[#A99AC6] mb-2">
                    Topics Covered
                  </p>
                  <p className="text-xs text-[#52406E] dark:text-[#B9ADD2] leading-relaxed">
                    {category.subcategories.join(' · ')}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold text-[#6B5A86] dark:text-[#A99AC6] mb-2">
                    Included Tools
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                    {tools.map((t) => (
                      <Link
                        key={t.slug}
                        to={`/tools/${t.slug}`}
                        className="font-medium text-[#7C3AED] dark:text-[#C084FC] hover:underline"
                      >
                        {t.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EFE9FC] dark:border-[#2B1F4A]">
                <Link
                  to={`/categories/${category.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] hover:text-[#7C3AED] dark:hover:text-[#C084FC] transition-colors"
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
