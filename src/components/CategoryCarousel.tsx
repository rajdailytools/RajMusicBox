import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, MusicCategory } from '../data/categories';
import { getCategoryToolCount } from '../data/categoryTools';
import { Circular3DIcon } from './Circular3DIcon';

export function CategoryCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ active: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const resumeTimerRef = useRef<number | null>(null);

  const items: MusicCategory[] = CATEGORIES;
  const loopedItems = [...items, ...items];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Gentle, slow continuous right-to-left scrolling with seamless wrap
  useEffect(() => {
    if (prefersReduced || isPaused) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const el = scrollRef.current;
      if (el && !dragState.current.active) {
        const dt = Math.min(64, now - lastTime);
        lastTime = now;
        const speedPxPerMs = 0.036; // slow, smooth, relaxing drift
        el.scrollLeft += dt * speedPxPerMs;

        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }

        const approxCard = el.scrollWidth / loopedItems.length;
        if (approxCard > 0) {
          const idx = Math.floor((el.scrollLeft + el.clientWidth / 2) / approxCard) % items.length;
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        }
      } else {
        lastTime = now;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, isPaused, items.length, loopedItems.length]);

  const scheduleResume = (delayMs = 2200) => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, delayMs);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const scrollByCards = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsPaused(true);
    const stepSize = Math.max(176, Math.round(el.clientWidth * 0.45));
    const halfWidth = el.scrollWidth / 2;
    let target = el.scrollLeft + dir * stepSize;
    if (target < 0) target += halfWidth;
    if (target >= halfWidth) target -= halfWidth;
    el.scrollTo({ left: target, behavior: 'smooth' });
    setActiveIndex((prev) => (prev + dir + items.length) % items.length);
    scheduleResume(2600);
  };

  const jumpToCategory = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsPaused(true);
    const cardWidth = el.scrollWidth / loopedItems.length;
    const target = Math.max(0, index * cardWidth - el.clientWidth / 2 + cardWidth / 2);
    el.scrollTo({ left: target, behavior: 'smooth' });
    setActiveIndex(index);
    scheduleResume(2800);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || e.pointerType === 'touch') return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || !dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    scheduleResume(1800);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (!dragState.current.active) scheduleResume(400);
      }}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => scheduleResume(2400)}
    >
      {/* Left/Right edge gradient masks */}
      <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-12 z-10 bg-gradient-to-r from-[#EDFAF5] dark:from-[#001E1B] to-transparent" />
      <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-12 z-10 bg-gradient-to-l from-[#EDFAF5] dark:from-[#001E1B] to-transparent" />

      {/* Prev / Next Navigation Buttons */}
      <button
        type="button"
        onClick={() => scrollByCards(-1)}
        aria-label="Previous music tool categories"
        className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full rmb-glass items-center justify-center text-[#002420] dark:text-white hover:border-[#00F5A0] hover:text-[#00F5A0] shadow-lg transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => scrollByCards(1)}
        aria-label="Next music tool categories"
        className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full rmb-glass items-center justify-center text-[#002420] dark:text-white hover:border-[#00F5A0] hover:text-[#00F5A0] shadow-lg transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Scrolling Track */}
      <div
        ref={scrollRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto no-scrollbar py-5 px-4 sm:px-10 cursor-grab active:cursor-grabbing select-none"
      >
        {loopedItems.map((cat, idx) => {
          const realIdx = idx % items.length;
          const isCenter = realIdx === activeIndex;
          const count = getCategoryToolCount(cat.slug);
          return (
            <Link
              key={`${cat.slug}-${idx}`}
              to={`/categories/${cat.slug}`}
              onClick={(e) => {
                if (dragState.current.moved) {
                  e.preventDefault();
                  dragState.current.moved = false;
                }
              }}
              aria-hidden={idx >= items.length}
              tabIndex={idx >= items.length ? -1 : 0}
              className={`group shrink-0 w-[148px] sm:w-[168px] flex flex-col items-center text-center px-3 pt-4 pb-4 rounded-3xl rmb-glass transition-all duration-300 ${
                isCenter
                  ? 'scale-[1.06] border-[#00C87A]/80 dark:border-[#00F5A0]/70 shadow-[0_0_28px_rgba(0,245,160,0.22)]'
                  : 'hover:scale-[1.04] hover:border-[#00F5A0]/60'
              }`}
            >
              <div className="mb-3 transition-transform duration-300 group-hover:-translate-y-1">
                <Circular3DIcon
                  categoryIcon={cat.iconName}
                  variant={cat.accent}
                  size="lg"
                  active={isCenter}
                />
              </div>
              <h3 className="text-xs sm:text-[13px] font-bold leading-snug text-[#002420] dark:text-white group-hover:text-[#007D58] dark:group-hover:text-[#00F5A0] transition-colors line-clamp-2 min-h-[2.2rem] flex items-center">
                {cat.shortName}
              </h3>
              <span className="mt-1.5 text-[11px] font-mono text-[#1B544B] dark:text-[#D8F5EE]/80">
                {count} tools
              </span>
            </Link>
          );
        })}
      </div>

      {/* Dot Indicators */}
      <div className="mt-2 flex items-center justify-center gap-1.5 flex-wrap px-4">
        {items.map((cat, idx) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => jumpToCategory(idx)}
            aria-label={`Show ${cat.name}`}
            aria-current={idx === activeIndex ? 'true' : undefined}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIndex
                ? 'w-6 bg-[#00C87A] dark:bg-[#00F5A0] shadow-[0_0_10px_rgba(0,245,160,0.75)]'
                : 'w-2 bg-[#A7D9C9] dark:bg-[#00F5A0]/25 hover:bg-[#00F5A0]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
