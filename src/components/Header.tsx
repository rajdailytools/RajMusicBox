import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BookOpen, ChevronRight, Heart, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../hooks/useFavorites';
import { SearchBar } from './SearchBar';
import { CATEGORIES } from '../data/categories';
import { AUDIO_GUIDES } from '../data/guides';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Tools', to: '/tools' },
  { label: 'Categories', to: '/categories' },
  { label: 'Guides', to: '/guides' },
  { label: 'About', to: '/about' },
  { label: 'Saved Tools', to: '/saved' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { favoriteSlugs } = useFavorites();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full px-3 pt-2.5 pb-1 sm:px-6 lg:px-8 pointer-events-none">
        <div className="pointer-events-auto max-w-7xl mx-auto h-14 sm:h-16 px-3 sm:px-5 rounded-full rmb-header-pill flex items-center justify-between gap-2 sm:gap-4 transition-all">
          {/* Left: Hamburger + Desktop Logo */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={drawerOpen}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#002420] dark:text-white hover:bg-[#00C87A]/15 dark:hover:bg-[#00F5A0]/15 transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              aria-label="RajMusicBox Home"
              className="hidden md:inline-flex shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F5A0] rounded-lg"
            >
              <BrandLogo size="md" />
            </Link>
          </div>

          {/* Center: Mobile Brand Logo / Desktop Navigation */}
          <div className="md:hidden flex-1 flex justify-center min-w-0">
            <Link
              to="/"
              aria-label="RajMusicBox Home"
              className="inline-flex shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F5A0] rounded-lg"
            >
              <BrandLogo size="sm" />
            </Link>
          </div>

          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 lg:gap-1.5 text-sm font-semibold"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 lg:px-3.5 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] shadow-[0_0_16px_rgba(0,245,160,0.45)]'
                      : 'text-[#1B544B] dark:text-[#D8F5EE] hover:text-[#002420] dark:hover:text-white hover:bg-[#00C87A]/10 dark:hover:bg-[#00F5A0]/12'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Search, Saved Heart, Glowing Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search music tools"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#002420] dark:text-white hover:bg-[#00C87A]/15 dark:hover:bg-[#00F5A0]/15 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
            </button>

            <Link
              to="/saved"
              aria-label={`Saved tools (${favoriteSlugs.length})`}
              title="Saved tools"
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#002420] dark:text-white hover:bg-[#F000B8]/15 dark:hover:bg-[#F000B8]/20 transition-colors"
            >
              <Heart
                className={`w-[18px] h-[18px] sm:w-5 sm:h-5 transition-colors ${
                  favoriteSlugs.length > 0 ? 'text-[#F000B8] fill-[#F000B8]' : ''
                }`}
              />
              {favoriteSlugs.length > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F000B8] text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-[0_0_8px_rgba(240,0,184,0.8)]">
                  {favoriteSlugs.length > 99 ? '99+' : favoriteSlugs.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#00C87A]/70 dark:border-[#00F5A0]/80 bg-[#E6FAF2] dark:bg-[#00322B] text-[#005940] dark:text-[#FFE14D] shadow-[0_0_16px_rgba(0,245,160,0.42)] hover:scale-105 flex items-center justify-center transition-all cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#001210]/70 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-[86vw] max-w-sm h-full overflow-y-auto bg-[#F4FCF9] dark:bg-[#001E1B] border-r border-[#B8E6D7] dark:border-[#00F5A0]/25 p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#CBECE0] dark:border-[#00F5A0]/15">
              <Link to="/" onClick={() => setDrawerOpen(false)}>
                <BrandLogo size="sm" />
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full border border-[#B8E6D7] dark:border-[#00F5A0]/30 text-[#002420] dark:text-white flex items-center justify-center hover:bg-[#00F5A0]/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav aria-label="Drawer navigation" className="mt-4 space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] shadow-[0_0_16px_rgba(0,245,160,0.35)]'
                        : 'text-[#002420] dark:text-[#D8F5EE] hover:bg-[#DDF5EC] dark:hover:bg-[#00322B]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {item.to === '/saved' && favoriteSlugs.length > 0 && (
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#F000B8] text-white">
                      {favoriteSlugs.length}
                    </span>
                  )}
                </NavLink>
              ))}
              <div className="pt-2 flex gap-2">
                <Link
                  to="/about-founder"
                  className="flex-1 text-center px-3 py-2 rounded-xl text-xs font-semibold border border-[#B8E6D7] dark:border-[#00F5A0]/20 text-[#1B544B] dark:text-[#D8F5EE] hover:border-[#00F5A0]"
                >
                  About Founder
                </Link>
                <Link
                  to="/contact"
                  className="flex-1 text-center px-3 py-2 rounded-xl text-xs font-semibold border border-[#B8E6D7] dark:border-[#00F5A0]/20 text-[#1B544B] dark:text-[#D8F5EE] hover:border-[#00F5A0]"
                >
                  Contact
                </Link>
              </div>
            </nav>

            {/* All 15 Categories */}
            <div className="mt-6 pt-5 border-t border-[#CBECE0] dark:border-[#00F5A0]/15">
              <div className="flex items-center justify-between mb-3 px-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0]">
                  15 Tool Categories
                </h2>
                <Link
                  to="/categories"
                  className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE] hover:text-[#00F5A0]"
                >
                  View all
                </Link>
              </div>
              <ul className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/categories/${cat.slug}`}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#1B544B] dark:text-[#D8F5EE] hover:bg-[#DDF5EC] dark:hover:bg-[#00322B] hover:text-[#002420] dark:hover:text-white transition-colors"
                    >
                      <span className="truncate">{cat.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Audio Guides */}
            <div className="mt-6 pt-5 border-t border-[#CBECE0] dark:border-[#00F5A0]/15 pb-8">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#007D58] dark:text-[#16E6E0]">
                  <BookOpen className="w-3.5 h-3.5" />
                  Audio Guides
                </span>
                <Link
                  to="/guides"
                  className="text-xs font-semibold text-[#1B544B] dark:text-[#D8F5EE] hover:text-[#16E6E0]"
                >
                  All {AUDIO_GUIDES.length}
                </Link>
              </div>
              <div className="space-y-1">
                {AUDIO_GUIDES.slice(0, 6).map((guide) => (
                  <Link
                    key={guide.slug}
                    to={`/guides/${guide.slug}`}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium bg-white/75 dark:bg-[#002B25] border border-[#CBECE0] dark:border-[#00F5A0]/15 text-[#002420] dark:text-[#D8F5EE] hover:border-[#16E6E0] transition-colors truncate"
                  >
                    <span className="truncate">{guide.shortTitle}</span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Search Dialog */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search RajMusicBox tools and guides"
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-[#001210]/75 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-[#00C87A]/40 dark:border-[#00F5A0]/40 bg-[#F4FCF9] dark:bg-[#002521] p-4 sm:p-5 shadow-[0_0_50px_rgba(0,245,160,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-sm font-bold text-[#002420] dark:text-white">
                Search music tools &amp; guides
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-mono text-[#1B544B] dark:text-[#D8F5EE] hover:text-[#00F5A0] px-2 py-1 rounded-lg border border-[#B8E6D7] dark:border-[#00F5A0]/30 cursor-pointer"
              >
                ESC
              </button>
            </div>
            <SearchBar
              autoFocus
              size="lg"
              placeholder="Search tools, categories, formats, guides..."
              onSelectResult={() => setSearchOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
