import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Globe2, LayoutGrid, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATALOG_TOOLS, searchTools, ToolDefinition } from '../data/tools';
import { CATEGORIES, getCategoryBySlug, MusicCategory } from '../data/categories';
import { COUNTRIES, CountryDefinition } from '../data/countries';
import { useRecentSearches } from '../hooks/useRecentSearches';
import { Circular3DIcon } from './Circular3DIcon';
import { getToolNeonVariant } from '../data/categoryTools';

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  onQueryChange?: (q: string) => void;
  showSuggestions?: boolean;
  size?: 'md' | 'lg';
  autoFocus?: boolean;
  onSelectResult?: () => void;
  onFilterClick?: () => void;
  filterActiveCount?: number;
  className?: string;
}

const POPULAR_TERMS = [
  'Audio Converter',
  'MP3 Cutter',
  'Audio Merger',
  'Volume Booster',
  'BPM Calculator',
  'Lyrics Formatter',
];

type DropdownItem =
  | { kind: 'tool'; tool: ToolDefinition }
  | { kind: 'category'; category: MusicCategory }
  | { kind: 'country'; country: CountryDefinition };

export function SearchBar({
  initialQuery = '',
  placeholder = 'Search music tools...',
  onQueryChange,
  showSuggestions = true,
  size = 'lg',
  autoFocus = false,
  onSelectResult,
  onFilterClick,
  filterActiveCount = 0,
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { recentSearches, addRecentSearch, clearRecentSearches } = useRecentSearches();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toolResults: ToolDefinition[] = useMemo(() => {
    if (!query.trim()) return CATALOG_TOOLS.filter((t) => t.popular).slice(0, 6);
    return searchTools(query, CATALOG_TOOLS).slice(0, 7);
  }, [query]);

  const categoryResults: MusicCategory[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.subcategories.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 3);
  }, [query]);

  const countryResults: CountryDefinition[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nativeLabel.toLowerCase().includes(q) ||
        c.code.toLowerCase() === q ||
        c.searchKeywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 3);
  }, [query]);

  const combinedItems: DropdownItem[] = useMemo(() => {
    const items: DropdownItem[] = toolResults.map((tool) => ({ kind: 'tool', tool }));
    categoryResults.forEach((category) => items.push({ kind: 'category', category }));
    countryResults.forEach((country) => items.push({ kind: 'country', country }));
    return items;
  }, [toolResults, categoryResults, countryResults]);

  const handleChange = (val: string) => {
    setQuery(val);
    setActiveIndex(0);
    setIsOpen(true);
    onQueryChange?.(val);
  };

  const goToPath = (path: string, recordTerm?: string) => {
    if (recordTerm) addRecentSearch(recordTerm);
    setIsOpen(false);
    onSelectResult?.();
    navigate(path);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) => (combinedItems.length > 0 ? (prev + 1) % combinedItems.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) =>
        combinedItems.length > 0 ? (prev - 1 + combinedItems.length) % combinedItems.length : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (combinedItems.length > 0 && isOpen) {
        const picked = combinedItems[activeIndex] ?? combinedItems[0];
        if (picked.kind === 'tool') goToPath(`/tools/${picked.tool.slug}`, query || picked.tool.name);
        else if (picked.kind === 'category') goToPath(`/categories/${picked.category.slug}`, query || picked.category.name);
        else goToPath(picked.country.path, query || picked.country.name);
      } else if (query.trim()) {
        addRecentSearch(query);
        setIsOpen(false);
        onSelectResult?.();
        navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const inputPadding =
    size === 'lg' ? 'h-12 sm:h-14 pl-12 pr-11 text-sm sm:text-base' : 'h-11 pl-10 pr-10 text-sm';

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="relative flex-1 flex items-center">
          <Search
            className={`pointer-events-none absolute left-4 text-[#007D58] dark:text-white/90 ${
              size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'
            }`}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={showSuggestions && isOpen}
            aria-autocomplete="list"
            aria-label={placeholder}
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            onFocus={() => showSuggestions && setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={`w-full rounded-full border-2 border-[#00C87A]/70 dark:border-[#00F5A0]/80 bg-white dark:bg-[#002B25]/85 text-[#002420] dark:text-white placeholder:text-[#4F7D74] dark:placeholder:text-[#B8DFD6]/75 shadow-[0_0_24px_rgba(0,245,160,0.22)] focus:shadow-[0_0_32px_rgba(0,245,160,0.4)] focus:border-[#00F5A0] focus:outline-none transition-all ${inputPadding}`}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                handleChange('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-3 p-1.5 rounded-full text-[#1B544B] hover:text-[#002420] dark:text-[#D8F5EE] dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {onFilterClick && (
          <button
            type="button"
            onClick={onFilterClick}
            aria-label="Open tool filters"
            className={`relative shrink-0 rounded-2xl border-2 border-[#F000B8] bg-gradient-to-br from-[#F000B8]/25 to-[#8B006C]/40 dark:from-[#4C003E] dark:to-[#240020] text-[#B8008C] dark:text-white shadow-[0_0_22px_rgba(240,0,184,0.48)] hover:brightness-110 flex items-center justify-center transition-all cursor-pointer ${
              size === 'lg' ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-11 h-11'
            }`}
          >
            <SlidersHorizontal className="w-5 h-5" />
            {filterActiveCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#00F5A0] text-[#00241A] text-[10px] font-extrabold flex items-center justify-center shadow">
                {filterActiveCount}
              </span>
            )}
          </button>
        )}
      </div>

      {showSuggestions && isOpen && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2.5 z-40 rounded-3xl border border-[#00C87A]/40 dark:border-[#00F5A0]/35 bg-white dark:bg-[#002521] shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden"
        >
          {/* Recent searches when input is empty */}
          {!query.trim() && recentSearches.length > 0 && (
            <div className="px-4 py-3 border-b border-[#DCEFE8] dark:border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#007D58] dark:text-[#00F5A0] inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Recent searches
                </span>
                <button
                  type="button"
                  onClick={clearRecentSearches}
                  className="text-[11px] text-[#4F7D74] dark:text-[#D8F5EE]/70 hover:text-[#F000B8] cursor-pointer"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleChange(term)}
                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#E9F8F2] dark:bg-[#003B35] text-[#002420] dark:text-[#D8F5EE] hover:bg-[#00F5A0] hover:text-[#00241A] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {combinedItems.length > 0 ? (
            <div>
              <div className="px-4 py-2 border-b border-[#DCEFE8] dark:border-white/10 flex items-center justify-between text-[11px] text-[#4F7D74] dark:text-[#D8F5EE]/75">
                <span>
                  {query.trim()
                    ? `${toolResults.length} tools${categoryResults.length ? ` · ${categoryResults.length} categories` : ''}${
                        countryResults.length ? ` · ${countryResults.length} regions` : ''
                      }`
                    : 'Popular music & audio tools'}
                </span>
                <span className="hidden sm:inline font-mono">↑↓ · Enter</span>
              </div>

              <ul className="max-h-96 overflow-y-auto divide-y divide-[#EAF6F1] dark:divide-white/5">
                {combinedItems.map((item, index) => {
                  const isHighlighted = index === activeIndex;
                  if (item.kind === 'tool') {
                    const tool = item.tool;
                    const cat = getCategoryBySlug(tool.category);
                    return (
                      <li key={`tool-${tool.slug}`} role="option" aria-selected={isHighlighted}>
                        <button
                          type="button"
                          onClick={() => goToPath(`/tools/${tool.slug}`, query || tool.name)}
                          onMouseEnter={() => setActiveIndex(index)}
                          className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isHighlighted
                              ? 'bg-[#00F5A0]/15 dark:bg-[#00F5A0]/18'
                              : 'hover:bg-[#EFFAF6] dark:hover:bg-[#00322B]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Circular3DIcon
                              toolIcon={tool.iconName}
                              variant={getToolNeonVariant(tool.slug, index)}
                              size="sm"
                            />
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-[#002420] dark:text-white truncate">
                                {tool.name}
                              </div>
                              <div className="text-xs text-[#4F7D74] dark:text-[#D8F5EE]/75 truncate">
                                {cat?.shortName} · {tool.shortDescription}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#009E6B] dark:text-[#00F5A0] shrink-0" />
                        </button>
                      </li>
                    );
                  }

                  if (item.kind === 'category') {
                    const cat = item.category;
                    return (
                      <li key={`cat-${cat.slug}`} role="option" aria-selected={isHighlighted}>
                        <button
                          type="button"
                          onClick={() => goToPath(`/categories/${cat.slug}`, query || cat.name)}
                          onMouseEnter={() => setActiveIndex(index)}
                          className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isHighlighted
                              ? 'bg-[#FF941F]/15 dark:bg-[#FF941F]/20'
                              : 'hover:bg-[#EFFAF6] dark:hover:bg-[#00322B]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Circular3DIcon categoryIcon={cat.iconName} variant={cat.accent} size="sm" />
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-[#002420] dark:text-white truncate flex items-center gap-1.5">
                                <span>{cat.name}</span>
                                <LayoutGrid className="w-3.5 h-3.5 text-[#FF941F]" aria-hidden="true" />
                              </div>
                              <div className="text-xs text-[#4F7D74] dark:text-[#D8F5EE]/75 truncate">
                                Category · {cat.shortDescription}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#FF941F] shrink-0" />
                        </button>
                      </li>
                    );
                  }

                  const country = item.country;
                  return (
                    <li key={`country-${country.code}`} role="option" aria-selected={isHighlighted}>
                      <button
                        type="button"
                        onClick={() => goToPath(country.path, query || country.name)}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isHighlighted
                            ? 'bg-[#16E6E0]/15 dark:bg-[#16E6E0]/20'
                            : 'hover:bg-[#EFFAF6] dark:hover:bg-[#00322B]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-12 h-12 rounded-full bg-[#E1FBF9] dark:bg-[#003B35] border-2 border-[#16E6E0] flex items-center justify-center shrink-0 text-xl">
                            {country.flag}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#002420] dark:text-white truncate flex items-center gap-1.5">
                              <span>{country.name}</span>
                              <Globe2 className="w-3.5 h-3.5 text-[#16E6E0]" aria-hidden="true" />
                            </div>
                            <div className="text-xs text-[#4F7D74] dark:text-[#D8F5EE]/75 truncate">
                              Country Music Tools Hub
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#16E6E0] shrink-0" />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {query.trim() && (
                <div className="px-4 py-2.5 border-t border-[#DCEFE8] dark:border-white/10 bg-[#EFFAF6] dark:bg-[#001E1B]">
                  <button
                    type="button"
                    onClick={() => goToPath(`/tools?q=${encodeURIComponent(query.trim())}`, query)}
                    className="text-xs font-bold text-[#007D58] dark:text-[#00F5A0] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>See all results for &ldquo;{query.trim()}&rdquo;</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-sm font-bold text-[#002420] dark:text-white">
                No tools found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#4F7D74] dark:text-[#D8F5EE]/75">
                Try a popular search below or browse all 15 categories.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {POPULAR_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleChange(term)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full border border-[#00C87A]/40 dark:border-[#00F5A0]/35 text-[#002420] dark:text-[#D8F5EE] hover:bg-[#00F5A0] hover:text-[#00241A] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
