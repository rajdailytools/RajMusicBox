import React from 'react';
import { ToolIconName } from '../data/tools';
import { MusicCategory } from '../data/categories';
import { CategoryIcon, ToolIcon } from './ToolIcon';

export type NeonVariant = 'emerald' | 'orange' | 'pink' | 'cyan' | 'purple';

const VARIANT_STYLES: Record<
  NeonVariant,
  {
    outerGlow: string;
    ringBorder: string;
    innerBg: string;
    iconColor: string;
    topGlow: string;
  }
> = {
  emerald: {
    outerGlow: 'shadow-[0_0_24px_rgba(0,245,160,0.52),0_12px_24px_-8px_rgba(0,0,0,0.7)]',
    ringBorder: 'border-[#00F5A0] dark:border-[#00F5A0]',
    innerBg:
      'bg-[radial-gradient(circle_at_35%_22%,rgba(0,245,160,0.45)_0%,rgba(0,115,82,0.88)_42%,rgba(0,30,27,0.98)_100%)]',
    iconColor: 'text-white drop-shadow-[0_3px_8px_rgba(0,245,160,0.75)]',
    topGlow: 'from-white/55 via-white/15 to-transparent',
  },
  orange: {
    outerGlow: 'shadow-[0_0_24px_rgba(255,148,31,0.52),0_12px_24px_-8px_rgba(0,0,0,0.7)]',
    ringBorder: 'border-[#FF941F] dark:border-[#FF941F]',
    innerBg:
      'bg-[radial-gradient(circle_at_35%_22%,rgba(255,180,75,0.52)_0%,rgba(166,76,0,0.88)_45%,rgba(34,14,0,0.98)_100%)]',
    iconColor: 'text-white drop-shadow-[0_3px_8px_rgba(255,148,31,0.75)]',
    topGlow: 'from-white/55 via-white/15 to-transparent',
  },
  pink: {
    outerGlow: 'shadow-[0_0_24px_rgba(240,0,184,0.52),0_12px_24px_-8px_rgba(0,0,0,0.7)]',
    ringBorder: 'border-[#F000B8] dark:border-[#F000B8]',
    innerBg:
      'bg-[radial-gradient(circle_at_35%_22%,rgba(255,95,220,0.52)_0%,rgba(148,0,118,0.88)_45%,rgba(32,0,28,0.98)_100%)]',
    iconColor: 'text-white drop-shadow-[0_3px_8px_rgba(240,0,184,0.75)]',
    topGlow: 'from-white/55 via-white/15 to-transparent',
  },
  cyan: {
    outerGlow: 'shadow-[0_0_24px_rgba(22,230,224,0.52),0_12px_24px_-8px_rgba(0,0,0,0.7)]',
    ringBorder: 'border-[#16E6E0] dark:border-[#16E6E0]',
    innerBg:
      'bg-[radial-gradient(circle_at_35%_22%,rgba(94,250,245,0.48)_0%,rgba(0,114,122,0.88)_45%,rgba(0,26,30,0.98)_100%)]',
    iconColor: 'text-white drop-shadow-[0_3px_8px_rgba(22,230,224,0.75)]',
    topGlow: 'from-white/55 via-white/15 to-transparent',
  },
  purple: {
    outerGlow: 'shadow-[0_0_24px_rgba(161,43,255,0.52),0_12px_24px_-8px_rgba(0,0,0,0.7)]',
    ringBorder: 'border-[#A12BFF] dark:border-[#A12BFF]',
    innerBg:
      'bg-[radial-gradient(circle_at_35%_22%,rgba(195,120,255,0.50)_0%,rgba(92,16,158,0.88)_45%,rgba(22,4,40,0.98)_100%)]',
    iconColor: 'text-white drop-shadow-[0_3px_8px_rgba(161,43,255,0.75)]',
    topGlow: 'from-white/55 via-white/15 to-transparent',
  },
};

export function pickNeonVariant(index: number): NeonVariant {
  const order: NeonVariant[] = ['emerald', 'orange', 'pink', 'cyan', 'purple'];
  return order[Math.abs(index) % order.length];
}

export function pickCardBorderClass(variant: NeonVariant): string {
  switch (variant) {
    case 'orange':
      return 'rmb-card-orange';
    case 'pink':
      return 'rmb-card-pink';
    case 'cyan':
      return 'rmb-card-cyan';
    case 'purple':
      return 'rmb-card-purple';
    default:
      return 'rmb-card-emerald';
  }
}

export function pickButtonGradientClass(variant: NeonVariant): string {
  switch (variant) {
    case 'orange':
      return 'bg-gradient-to-r from-[#FF941F] to-[#FF6A00] text-[#1A0900] shadow-[0_6px_18px_-4px_rgba(255,148,31,0.65)] hover:brightness-110';
    case 'pink':
      return 'bg-gradient-to-r from-[#F000B8] to-[#C600E0] text-white shadow-[0_6px_18px_-4px_rgba(240,0,184,0.65)] hover:brightness-110';
    case 'cyan':
      return 'bg-gradient-to-r from-[#16E6E0] to-[#00B8D4] text-[#001F24] shadow-[0_6px_18px_-4px_rgba(22,230,224,0.62)] hover:brightness-110';
    case 'purple':
      return 'bg-gradient-to-r from-[#A12BFF] to-[#7422FF] text-white shadow-[0_6px_18px_-4px_rgba(161,43,255,0.62)] hover:brightness-110';
    default:
      return 'bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] shadow-[0_6px_18px_-4px_rgba(0,245,160,0.62)] hover:brightness-110';
  }
}

interface Circular3DIconProps {
  toolIcon?: ToolIconName;
  categoryIcon?: MusicCategory['iconName'];
  variant?: NeonVariant;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  active?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-12 h-12', icon: 'w-5 h-5', ring: 'border-2' },
  md: { box: 'w-16 h-16', icon: 'w-7 h-7', ring: 'border-[2.5px]' },
  lg: { box: 'w-20 h-20', icon: 'w-9 h-9', ring: 'border-[3px]' },
  xl: { box: 'w-24 h-24', icon: 'w-11 h-11', ring: 'border-[3px]' },
};

export function Circular3DIcon({
  toolIcon,
  categoryIcon,
  variant = 'emerald',
  size = 'lg',
  active = false,
  className = '',
}: Circular3DIconProps) {
  const s = SIZE_MAP[size];
  const v = VARIANT_STYLES[variant];

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 ${s.box} ${s.ring} ${v.ringBorder} ${v.innerBg} ${v.outerGlow} transition-transform duration-200 ${
        active ? 'scale-110' : ''
      } ${className}`}
    >
      {/* Top glossy glass reflection */}
      <span
        className={`pointer-events-none absolute top-1 inset-x-2 h-[44%] rounded-full bg-gradient-to-b ${v.topGlow} opacity-80`}
      />
      {/* Subtle inner rim */}
      <span className="pointer-events-none absolute inset-[3px] rounded-full border border-white/25" />
      <span className={`relative z-10 flex items-center justify-center ${v.iconColor}`}>
        {categoryIcon ? (
          <CategoryIcon name={categoryIcon} className={s.icon} />
        ) : (
          <ToolIcon name={toolIcon ?? 'Music4'} className={s.icon} />
        )}
      </span>
    </span>
  );
}
