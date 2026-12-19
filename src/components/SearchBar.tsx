import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe2, Search, X } from 'lucide-react';
import { CATALOG_TOOLS, searchTools, ToolDefinition } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { COUNTRIES, CountryDefinition } from '../data/countries';
import { ToolIcon } from './ToolIcon';

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  onQueryChange?: (q: string) => void;
  showSuggestions?: boolean;
  size?: 'md' | 'lg';
  autoFocus?: boolean;
  onSelectResult?: () => void;
  className?: string;
}

const SUGGESTION_TERMS = [
  'BPM Finder',
  'Audio Converter',
  'Key Finder',
  'Chord Finder',
  'Voice Recorder',
  'Metronome',
];

type DropdownItem =
  | { kind: 'tool'; tool: ToolDefinition }
  | { kind: 'country'; country: CountryDefinition };

export function SearchBar({
  initialQuery = '',
  placeholder = 'Search 36 music & audio tools (BPM, converter, key, chord, recorder, Hz)...',
  onQueryChange,
  showSuggestions = true,
  size = 'lg',
  autoFocus = false,
  onSelectResult,
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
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
    if (!query.trim()) {
      return CATALOG_TOOLS.filter((t) => t.popular).slice(0, 6);
    }
    return searchTools(query, CATALOG_TOOLS).slice(0, 8);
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
    countryResults.forEach((country) => items.push({ kind: 'country', country }));
    return items;
  }, [toolResults, countryResults]);

  const handleChange = (val: string) => {
    setQuery(val);
    setActiveIndex(0);
    setIsOpen(true);
    onQueryChange?.(val);
  };

  const goToPath = (path: string) => {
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
        if (picked.kind === 'tool') {
          goToPath(`/tools/${picked.tool.slug}`);
        } else {
          goToPath(picked.country.path);
        }
      } else if (query.trim()) {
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
    size === 'lg' ? 'py-3.5 pl-12 pr-11 text-base' : 'py-2.5 pl-10 pr-10 text-sm';

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center">
        <Search
          className={`pointer-events-none absolute left-4 text-[#6B5A86] dark:text-[#A99AC6] ${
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
          aria-label="Search music and audio tools"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => showSuggestions && setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] text-[#24133D] dark:text-[#F5F2FF] placeholder:text-[#786894] dark:placeholder:text-[#9687B5] shadow-sm transition-colors focus:border-[#7C3AED] dark:focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 ${inputPadding}`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              handleChange('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-3 p-1.5 rounded-lg text-[#6B5A86] hover:text-[#24133D] dark:text-[#A99AC6] dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showSuggestions && isOpen && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-white dark:bg-[#1A132D] shadow-xl overflow-hidden"
        >
          {combinedItems.length > 0 ? (
            <div>
              <div className="px-4 py-2.5 border-b border-[#EFE9FC] dark:border-[#2B1F4A] flex items-center justify-between text-xs text-[#6B5A86] dark:text-[#A99AC6]">
                <span>
                  {query.trim()
                    ? `Matches (${toolResults.length} ${toolResults.length === 1 ? 'tool' : 'tools'}${
                        countryResults.length > 0 ? ` · ${countryResults.length} regions` : ''
                      })`
                    : 'Popular music & audio tools'}
                </span>
                <span className="hidden sm:inline font-mono">↑↓ Navigate · Enter</span>
              </div>
              <ul className="max-h-96 overflow-y-auto divide-y divide-[#F4EFFD] dark:divide-[#261B42]">
                {combinedItems.map((item, index) => {
                  const isHighlighted = index === activeIndex;
                  if (item.kind === 'tool') {
                    const tool = item.tool;
                    const cat = getCategoryBySlug(tool.category);
                    return (
                      <li key={`tool-${tool.slug}`} role="option" aria-selected={isHighlighted}>
                        <button
                          type="button"
                          onClick={() => goToPath(`/tools/${tool.slug}`)}
                          onMouseEnter={() => setActiveIndex(index)}
                          className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                            isHighlighted
                              ? 'bg-[#7C3AED]/[0.09] dark:bg-[#7C3AED]/25'
                              : 'hover:bg-[#F8F5FF] dark:hover:bg-[#23193C]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-xl bg-[#F1EBFE] dark:bg-[#2B1E4E] text-[#7C3AED] dark:text-[#A855F7] flex items-center justify-center shrink-0">
                              <ToolIcon name={tool.iconName} className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] truncate">
                                {tool.name}
                              </div>
                              <div className="text-xs text-[#6B5A86] dark:text-[#A99AC6] truncate">
                                {cat?.name} · {tool.shortDescription}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#7C3AED] dark:text-[#A855F7] shrink-0" />
                        </button>
                      </li>
                    );
                  }

                  const country = item.country;
                  return (
                    <li key={`country-${country.code}`} role="option" aria-selected={isHighlighted}>
                      <button
                        type="button"
                        onClick={() => goToPath(country.path)}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                          isHighlighted
                            ? 'bg-[#06B6D4]/[0.10] dark:bg-[#06B6D4]/20'
                            : 'hover:bg-[#F8F5FF] dark:hover:bg-[#23193C]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-xl bg-[#E6FAFE] dark:bg-[#163442] text-[#0891B2] dark:text-[#22D3EE] flex items-center justify-center shrink-0 text-base">
                            {country.flag}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF] truncate flex items-center gap-1.5">
                              <span>{country.name}</span>
                              <Globe2 className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
                            </div>
                            <div className="text-xs text-[#6B5A86] dark:text-[#A99AC6] truncate">
                              Regional Hub · Localized music &amp; audio terminology
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#06B6D4] shrink-0" />
                      </button>
                    </li>
                  );
                })}
              </ul>
              {query.trim() && (
                <div className="px-4 py-2.5 border-t border-[#EFE9FC] dark:border-[#2B1F4A] bg-[#F8F5FF] dark:bg-[#140E24] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => goToPath(`/tools?q=${encodeURIComponent(query.trim())}`)}
                    className="text-xs font-semibold text-[#7C3AED] dark:text-[#C084FC] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View all search results for &ldquo;{query.trim()}&rdquo;</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-sm font-semibold text-[#24133D] dark:text-[#F5F2FF]">
                No music tools found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#6B5A86] dark:text-[#A99AC6]">
                Try searching for BPM, converter, key finder, chords, voice recorder, WAV, or a country name.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {SUGGESTION_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleChange(term)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#DDD2FA] dark:border-[#342657] text-[#24133D] dark:text-[#EAE3FA] hover:border-[#7C3AED] hover:text-[#7C3AED] dark:hover:border-[#A855F7] dark:hover:text-[#C084FC] transition-colors whitespace-nowrap"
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
