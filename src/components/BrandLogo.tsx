import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({ size = 'md', showWordmark = true, className = '' }: BrandLogoProps) {
  const iconDim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg sm:text-xl';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rmb-inline-grad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#rmb-inline-grad)" />
        <rect x="15" y="29" width="4.5" height="15" rx="2.25" fill="#EDE9FE" opacity="0.88" />
        <rect x="22.5" y="21" width="4.5" height="23" rx="2.25" fill="#FFFFFF" />
        <path
          d="M33.5 41V19.5L47.5 16V37.5"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="30.5" cy="42.5" rx="4.6" ry="3.6" transform="rotate(-14 30.5 42.5)" fill="#FFFFFF" />
        <ellipse cx="44.5" cy="39" rx="4.6" ry="3.6" transform="rotate(-14 44.5 39)" fill="#DDD6FE" />
      </svg>
      {showWordmark && (
        <span className={`font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7] ${textSize}`}>
          Raj<span className="text-[#7C3AED] dark:text-[#A78BFA]">Music</span>Box
        </span>
      )}
    </span>
  );
}
