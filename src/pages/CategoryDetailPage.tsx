import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { CategoryIcon } from '../components/ToolIcon';
import { AdSlot } from '../components/AdSlot';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">Category not found</h1>
        <p className="mt-2 text-sm text-[#525252] dark:text-[#A1A1AA]">
          The category you requested does not exist. Browse all six RajMusicBox categories below.
        </p>
        <Link
          to="/categories"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7C3AED] text-white text-sm font-semibold hover:bg-[#6D28D9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Categories</span>
        </Link>
      </div>
    );
  }

  const tools = getToolsByCategory(category.slug);
  const splitIndex = Math.ceil(tools.length / 2);
  const firstHalf = tools.slice(0, splitIndex);
  const secondHalf = tools.slice(splitIndex);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        path={`/categories/${category.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category.name, path: `/categories/${category.slug}` },
        ]}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#737373] dark:text-[#A1A1AA] mb-6">
        <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/categories" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors">
          Categories
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#171717] dark:text-[#F5F5F7]">{category.name}</span>
      </nav>

      {/* Category Hero */}
      <div className="rounded-3xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-7 sm:p-9 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-[#F4F0FE] dark:bg-[#231D35] text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
            <CategoryIcon name={category.iconName} className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
              {category.name}
            </h1>
            <p className="mt-2 text-base text-[#525252] dark:text-[#A1A1AA] max-w-3xl leading-relaxed">
              {category.longDescription}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#F2EFE8] dark:border-[#24242E] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#737373] dark:text-[#A1A1AA]">
          <span className="font-semibold text-[#171717] dark:text-[#E4E4E7]">Subcategories:</span>
          {category.subcategories.map((sub, idx) => (
            <React.Fragment key={sub}>
              <span>{sub}</span>
              {idx < category.subcategories.length - 1 && <span aria-hidden="true">·</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Tool Listings (with designated Adsterra Placement #2 between listings) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {firstHalf.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      <AdSlot placement="category-between-tools" />

      {secondHalf.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          {secondHalf.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}

      <AdSlot placement="category-after-tools" />

      {/* Other Categories */}
      <section className="mt-16 pt-12 border-t border-[#E7E5E0] dark:border-[#24242E]">
        <h2 className="text-xl font-bold text-[#171717] dark:text-[#F5F5F7] mb-5">
          Explore Other Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {otherCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/categories/${cat.slug}`}
              className="rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] p-4 hover:border-[#7C3AED]/60 dark:hover:border-[#A78BFA]/60 transition-colors"
            >
              <p className="text-sm font-bold text-[#171717] dark:text-[#F5F5F7]">{cat.name}</p>
              <p className="mt-1 text-xs text-[#737373] dark:text-[#A1A1AA] line-clamp-2">
                {cat.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
