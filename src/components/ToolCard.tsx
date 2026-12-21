import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { getToolNeonVariant } from '../data/categoryTools';
import {
  Circular3DIcon,
  pickButtonGradientClass,
  pickCardBorderClass,
} from './Circular3DIcon';
import { useFavorites } from '../hooks/useFavorites';

interface ToolCardProps {
  tool: ToolDefinition;
  compact?: boolean;
}

export function ToolCard({ tool, compact = false }: ToolCardProps) {
  const category = getCategoryBySlug(tool.category);
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);
  const variant = getToolNeonVariant(tool.slug);
  const borderClass = pickCardBorderClass(variant);
  const btnClass = pickButtonGradientClass(variant);

  const handleToggleFav = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(tool.slug);
  };

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className={`group relative flex flex-col justify-between rounded-3xl rmb-card-tilt ${borderClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F5A0] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <Circular3DIcon toolIcon={tool.iconName} variant={variant} size={compact ? 'sm' : 'md'} />
          <button
            type="button"
            onClick={handleToggleFav}
            aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
            aria-pressed={saved}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/75 dark:bg-[#001E1B]/70 border border-[#CBECE0] dark:border-white/15 hover:border-[#F000B8] transition-colors cursor-pointer shrink-0"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                saved ? 'text-[#F000B8] fill-[#F000B8]' : 'text-[#1B544B] dark:text-[#D8F5EE]/80'
              }`}
            />
          </button>
        </div>

        <p className="text-[11px] font-semibold text-[#007D58] dark:text-[#00F5A0]/90 mb-1 truncate">
          {category?.shortName ?? 'Music Utility'}
        </p>
        <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#002420] dark:text-white group-hover:text-[#007D58] dark:group-hover:text-[#00F5A0] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-[#D3EFE5] dark:border-white/10 flex items-center justify-between gap-2">
        <span
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 transition-all ${btnClass}`}
        >
          <span>Open Tool</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
        <span className="font-mono text-[10px] text-[#1B544B] dark:text-[#D8F5EE]/70">
          {tool.usesMicrophone ? 'Opt-in Mic' : tool.requiresAudioUpload ? 'Local File' : 'Instant'}
        </span>
      </div>
    </Link>
  );
}
