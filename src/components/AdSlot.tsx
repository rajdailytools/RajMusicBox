import React from 'react';

export type AdPlacementId =
  | 'home-after-featured'
  | 'category-between-tools'
  | 'tool-below-interface'
  | 'tool-before-related';

/**
 * Adsterra banner placement configuration.
 * Keep ADSTERRA_ENABLED = false until real Adsterra banner codes are provided.
 * Policy: Banner placements only — never popunders, forced redirects, or misleading download buttons.
 */
export const ADSTERRA_ENABLED = false;

interface AdSlotProps {
  placement: AdPlacementId;
  className?: string;
}

export function AdSlot({ placement, className = '' }: AdSlotProps) {
  // All ad slots remain cleanly disabled until actual verified Adsterra banner codes are configured.
  if (!ADSTERRA_ENABLED) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      className={`w-full my-8 flex flex-col items-center justify-center overflow-hidden ${className}`}
    >
      <div className="w-full max-w-[728px] min-h-[90px] rounded-xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] flex flex-col items-center justify-center p-4 text-center">
        <span className="text-[11px] font-medium text-[#737373] dark:text-[#A1A1AA] mb-1">
          Advertisement
        </span>
        {/* Insert verified Adsterra responsive banner container here when enabled */}
      </div>
    </aside>
  );
}
