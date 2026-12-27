import { useCallback, useEffect, useState } from 'react';
import type { RecentlyViewedItem } from '../types/library';

const STORAGE_KEY = 'tj-recently-viewed';
const MAX_ITEMS = 4;

function loadItems(): RecentlyViewedItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_ITEMS).filter(
      (item): item is RecentlyViewedItem =>
        item &&
        typeof item === 'object' &&
        (item.kind === 'category' || item.kind === 'subcategory') &&
        typeof item.categorySlug === 'string',
    );
  } catch {
    return [];
  }
}

export function useRecentlyViewed() {
  const [items, setItems] = useState<RecentlyViewedItem[]>(loadItems);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [items]);

  const recordView = useCallback(
    (entry: { kind: 'category' | 'subcategory'; categorySlug: string; subcategorySlug?: string }) => {
      setItems((prev) => {
        const top = prev[0];
        if (
          top &&
          top.kind === entry.kind &&
          top.categorySlug === entry.categorySlug &&
          top.subcategorySlug === entry.subcategorySlug
        ) {
          return prev;
        }
        const filtered = prev.filter(
          (item) =>
            !(
              item.kind === entry.kind &&
              item.categorySlug === entry.categorySlug &&
              item.subcategorySlug === entry.subcategorySlug
            ),
        );
        return [{ ...entry, visitedAt: Date.now() }, ...filtered].slice(0, MAX_ITEMS);
      });
    },
    [],
  );

  const clearRecent = useCallback(() => {
    setItems([]);
  }, []);

  return { items, recordView, clearRecent };
}
