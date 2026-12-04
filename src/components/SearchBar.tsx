import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchTools, TOOLS, ToolDefinition } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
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

const SUGGESTION_TERMS = ['BPM Counter', 'Metronome', 'Frequency to Note', 'Music Key', 'Sample Rate', 'Delay ms'];

export function SearchBar({
  initialQuery = '',
  placeholder = 'Search music tools by name, category, or task (e.g., BPM, Metronome, Hz)...',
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

  const results: ToolDefinition[] = query.trim() ? searchTools(query) : TOOLS.slice(0, 6);

  const handleChange = (val: string) => {
    setQuery(val);
    setActiveIndex(0);
    setIsOpen(true);
    onQueryChange?.(val);
  };

  const goToTool = (slug: string) => {
    setIsOpen(false);
    onSelectResult?.();
    navigate(`/tools/${slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results.length > 0 && isOpen) {
        goToTool(results[activeIndex]?.slug ?? results[0].slug);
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

  const inputPadding = size === 'lg' ? 'py-3.5 pl-12 pr-11 text-base' : 'py-2.5 pl-10 pr-10 text-sm';

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center">
        <Search
          className={`pointer-events-none absolute left-4 text-[#737373] dark:text-[#A1A1AA] ${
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
          aria-label="Search music tools"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => showSuggestions && setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full rounded-2xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] placeholder:text-[#737373] dark:placeholder:text-[#8E8E9A] shadow-sm transition-colors focus:border-[#7C3AED] dark:focus:border-[#A78BFA] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 ${inputPadding}`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              handleChange('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-3 p-1.5 rounded-lg text-[#737373] hover:text-[#171717] dark:text-[#A1A1AA] dark:hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showSuggestions && isOpen && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl border border-[#E7E5E0] dark:border-[#2A2A34] bg-white dark:bg-[#18181D] shadow-xl overflow-hidden"
        >
          {results.length > 0 ? (
            <div>
              <div className="px-4 py-2.5 border-b border-[#F0EDE6] dark:border-[#24242D] flex items-center justify-between text-xs text-[#737373] dark:text-[#A1A1AA]">
                <span>{query.trim() ? `Matching tools (${results.length})` : 'Popular tools'}</span>
                <span className="hidden sm:inline font-mono">↑↓ Navigate · Enter to open</span>
              </div>
              <ul className="max-h-80 overflow-y-auto divide-y divide-[#F5F2EB] dark:divide-[#23232C]">
                {results.map((tool, index) => {
                  const cat = getCategoryBySlug(tool.category);
                  const isHighlighted = index === activeIndex;
                  return (
                    <li key={tool.slug} role="option" aria-selected={isHighlighted}>
                      <button
                        type="button"
                        onClick={() => goToTool(tool.slug)}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                          isHighlighted
                            ? 'bg-[#7C3AED]/[0.07] dark:bg-[#7C3AED]/20'
                            : 'hover:bg-[#FAF8F2] dark:hover:bg-[#202028]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-xl bg-[#F4F0FE] dark:bg-[#261E3B] text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                            <ToolIcon name={tool.iconName} className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] truncate">
                              {tool.name}
                            </div>
                            <div className="text-xs text-[#737373] dark:text-[#A1A1AA] truncate">
                              {cat?.name} · {tool.shortDescription}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F7]">
                No music tools found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#737373] dark:text-[#A1A1AA]">
                Try searching for BPM, metronome, song duration, key, frequency, interval, or sample rate.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {SUGGESTION_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleChange(term)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E7E5E0] dark:border-[#2C2C36] text-[#171717] dark:text-[#E4E4E7] hover:border-[#7C3AED] hover:text-[#7C3AED] dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA] transition-colors whitespace-nowrap"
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
