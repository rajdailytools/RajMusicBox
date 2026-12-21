import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bookmark, Globe2, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';

const ITEMS = [
  { label: 'Home', to: '/', icon: Home, end: true },
  { label: 'Tools', to: '/tools', icon: Wrench, end: false },
  { label: 'Categories', to: '/categories', icon: LayoutGrid, end: false },
  { label: 'Countries', to: '/countries', icon: Globe2, end: false },
  { label: 'Saved', to: '/saved', icon: Bookmark, end: false },
];

export function BottomNav() {
  const { favoriteSlugs } = useFavorites();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-2.5 inset-x-2.5 z-40 max-w-lg mx-auto"
    >
      <div className="rmb-header-pill rounded-full px-1.5 py-1.5 grid grid-cols-5 gap-1 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isSaved = item.to === '/saved';
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-full text-[11px] font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-b from-[#00F5A0] to-[#00B870] text-[#002218] shadow-[0_0_20px_rgba(0,245,160,0.68),inset_0_1px_1px_rgba(255,255,255,0.55)]'
                    : 'text-[#1B544B] dark:text-[#D8F5EE] hover:text-[#002420] dark:hover:text-white'
                }`
              }
            >
              <span className="relative flex items-center justify-center">
                <Icon className="w-[18px] h-[18px]" strokeWidth={2.2} aria-hidden="true" />
                {isSaved && favoriteSlugs.length > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#F000B8] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                    {favoriteSlugs.length > 9 ? '9+' : favoriteSlugs.length}
                  </span>
                )}
              </span>
              <span className="leading-none truncate max-w-full">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
