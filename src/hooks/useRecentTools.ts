import { useCallback, useEffect, useState } from 'react';
import { ToolSlug } from '../data/tools';

const RECENT_TOOLS_KEY = 'rajmusicbox-recent-tools';
const MAX_RECENT = 6;

export function useRecentTools() {
  const [recentSlugs, setRecentSlugs] = useState<ToolSlug[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(RECENT_TOOLS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ToolSlug[]) : [];
    } catch {
      return [];
    }
  });

  const recordToolVisit = useCallback((slug: ToolSlug) => {
    setRecentSlugs((prev) => {
      const updated = [slug, ...prev.filter((s) => s !== slug)].slice(0, MAX_RECENT);
      try {
        localStorage.setItem(RECENT_TOOLS_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage restrictions
      }
      return updated;
    });
  }, []);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === RECENT_TOOLS_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) setRecentSlugs(parsed as ToolSlug[]);
        } catch {
          // Ignore malformed data
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return { recentSlugs, recordToolVisit };
}
