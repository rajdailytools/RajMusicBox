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
      className={`group flex flex-col justify-between rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] hover:border-[#7C3AED]/70 dark:hover:border-[#A855F7]/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-black/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#7C3AED]/10 dark:bg-[#A855F7]/20 text-[#7C3AED] dark:text-[#A855F7] flex items-center justify-center shrink-0 transition-colors group-hover:bg-gradient-to-br group-hover:from-[#7C3AED] group-hover:to-[#EC4899] group-hover:text-white">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <ArrowUpRight
            className="w-4 h-4 text-[#8E7FB0] group-hover:text-[#7C3AED] dark:group-hover:text-[#06B6D4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
            aria-hidden="true"
          />
        </div>

        <p className="text-xs font-medium text-[#5B4B75] dark:text-[#B9ADD2] mb-1.5">
          {category?.name ?? 'Music Utility'}
        </p>
        <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#24133D] dark:text-[#F5F2FF] group-hover:text-[#7C3AED] dark:group-hover:text-[#06B6D4] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5B4B75] dark:text-[#B9ADD2]">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#EDE6FC] dark:border-[#271D42] flex items-center justify-between text-xs font-semibold text-[#7C3AED] dark:text-[#A855F7]">
        <span>Open Tool</span>
        <span className="font-mono text-[11px] font-normal text-[#5B4B75] dark:text-[#9D8FC2]">
          {tool.usesMicrophone ? 'Opt-in Mic' : tool.requiresAudioUpload ? 'Local File' : 'Instant'}
        </span>
      </div>
    </Link>
  );
}
