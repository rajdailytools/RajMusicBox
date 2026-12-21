import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({ size = 'md', showWordmark = true, className = '' }: BrandLogoProps) {
  const iconDim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg sm:text-[22px]';

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={`${iconDim} shrink-0 drop-shadow-[0_4px_12px_rgba(240,0,184,0.45)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rmb-3d-body" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F000B8" />
            <stop offset="48%" stopColor="#A12BFF" />
            <stop offset="100%" stopColor="#00F5A0" />
          </linearGradient>
          <linearGradient id="rmb-3d-note" x1="18" y1="14" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF941F" />
            <stop offset="55%" stopColor="#FFE066" />
            <stop offset="100%" stopColor="#00F5A0" />
          </linearGradient>
        </defs>
        {/* 3D Play-Triangle Music Box backing */}
        <path
          d="M12 14C12 9.5 16.9 6.8 20.8 9L52.5 27C56.4 29.2 56.4 34.8 52.5 37L20.8 55C16.9 57.2 12 54.5 12 50V14Z"
          fill="url(#rmb-3d-body)"
        />
        <path
          d="M15 15.5C15 12.6 18.2 10.8 20.8 12.3L48.5 28C51 29.5 51 33 48.5 34.5L20.8 50.2C18.2 51.7 15 49.9 15 47V15.5Z"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
        />
        {/* 3D Musical Note */}
        <path
          d="M27 42.5V22.5L43 18.5V38.5"
          stroke="url(#rmb-3d-note)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="22.8" cy="43.5" rx="6" ry="4.6" transform="rotate(-14 22.8 43.5)" fill="#FF941F" />
        <ellipse cx="38.8" cy="39.5" rx="6" ry="4.6" transform="rotate(-14 38.8 39.5)" fill="#00F5A0" />
        <ellipse cx="21.5" cy="42.2" rx="2.4" ry="1.3" transform="rotate(-14 21.5 42.2)" fill="#FFFFFF" opacity="0.6" />
        <ellipse cx="37.5" cy="38.2" rx="2.4" ry="1.3" transform="rotate(-14 37.5 38.2)" fill="#FFFFFF" opacity="0.6" />
      </svg>
      {showWordmark && (
        <span className={`font-extrabold tracking-tight text-[#002420] dark:text-white ${textSize}`}>
          RajMusic<span className="text-[#C90098] dark:text-[#F000B8]">Box</span>
        </span>
      )}
    </span>
  );
}
