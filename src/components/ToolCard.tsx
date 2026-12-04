import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
  compact?: boolean;
}

export function ToolCard({ tool, compact = false }: ToolCardProps) {
  const category = getCategoryBySlug(tool.category);

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className={`group flex flex-col justify-between rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] hover:border-[#7C3AED]/60 dark:hover:border-[#A78BFA]/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#F4F0FE] dark:bg-[#231D35] text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#7C3AED] group-hover:text-white">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <ArrowUpRight
            className="w-4 h-4 text-[#A3A3A3] dark:text-[#71717A] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
            aria-hidden="true"
          />
        </div>

        <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1AA] mb-1.5">
          {category?.name ?? 'Music Utility'}
        </p>
        <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#171717] dark:text-[#F5F5F7] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#F2EFE8] dark:border-[#24242E] flex items-center justify-between text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
        <span>Open Tool</span>
        <span className="font-mono text-[11px] font-normal text-[#737373] dark:text-[#8E8E9A]">
          Free · Instant
        </span>
      </div>
    </Link>
  );
}
