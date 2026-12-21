import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { getToolNeonVariant } from '../data/categoryTools';
import {
  Circular3DIcon,
  NeonVariant,
  pickButtonGradientClass,
  pickCardBorderClass,
} from './Circular3DIcon';
import { useFavorites } from '../hooks/useFavorites';

interface CircularToolCardProps {
  tool: ToolDefinition;
  index?: number;
  variantOverride?: NeonVariant;
  displayName?: string;
  layout?: 'featured' | 'grid';
}

export function CircularToolCard({
  tool,
  index = 0,
  variantOverride,
  displayName,
  layout = 'featured',
}: CircularToolCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(tool.slug);
  const variant = variantOverride ?? getToolNeonVariant(tool.slug, index);
  const borderClass = pickCardBorderClass(variant);
  const btnClass = pickButtonGradientClass(variant);

  const handleToggleFav = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(tool.slug);
  };

  if (layout === 'grid') {
    return (
      <Link
        to={`/tools/${tool.slug}`}
        className={`group relative flex flex-col items-center text-center pt-6 pb-4 px-3 rounded-3xl rmb-card-tilt ${borderClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F5A0]`}
      >
        <button
          type="button"
          onClick={handleToggleFav}
          aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
          aria-pressed={saved}
          className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full flex items-center justify-center bg-white/75 dark:bg-[#001E1B]/70 border border-[#CBECE0] dark:border-white/15 hover:border-[#F000B8] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              saved ? 'text-[#F000B8] fill-[#F000B8]' : 'text-[#1B544B] dark:text-[#D8F5EE]/80'
            }`}
          />
        </button>

        <div className="mb-3.5 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1">
          <Circular3DIcon toolIcon={tool.iconName} variant={variant} size="lg" />
        </div>

        <h3 className="text-xs sm:text-sm font-bold leading-snug text-[#002420] dark:text-white group-hover:text-[#007D58] dark:group-hover:text-[#00F5A0] transition-colors line-clamp-2 min-h-[2.3rem] flex items-center">
          {displayName ?? tool.name}
        </h3>

        <p className="mt-1 text-[11px] leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/80 line-clamp-2 hidden sm:block">
          {tool.shortDescription}
        </p>

        <span
          className={`mt-3 w-full max-w-[140px] py-1.5 px-3 rounded-full text-[11px] font-bold inline-flex items-center justify-center gap-1 transition-all ${btnClass}`}
        >
          <span>Open</span>
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </span>
      </Link>
    );
  }

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className={`group relative flex flex-col items-center text-center mt-10 pt-12 pb-5 px-4 sm:px-5 rounded-3xl rmb-card-tilt ${borderClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F5A0]`}
    >
      {/* Overlapping Glowing Circular 3D Icon */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1">
        <Circular3DIcon toolIcon={tool.iconName} variant={variant} size="lg" />
      </div>

      {/* Favorite Heart */}
      <button
        type="button"
        onClick={handleToggleFav}
        aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
        aria-pressed={saved}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center bg-white/80 dark:bg-[#001E1B]/75 border border-[#CBECE0] dark:border-white/15 hover:border-[#F000B8] transition-colors cursor-pointer"
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            saved ? 'text-[#F000B8] fill-[#F000B8]' : 'text-[#1B544B] dark:text-[#D8F5EE]/80'
          }`}
        />
      </button>

      <h3 className="text-sm sm:text-base font-extrabold tracking-tight text-[#002420] dark:text-white leading-snug">
        {displayName ?? tool.name}
      </h3>

      <p className="mt-1.5 text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85 line-clamp-2 flex-1">
        {tool.shortDescription}
      </p>

      <span
        className={`mt-4 w-full py-2 px-4 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${btnClass}`}
      >
        <span>Open Tool</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
