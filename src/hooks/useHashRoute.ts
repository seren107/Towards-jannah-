import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | { view: 'home' }
  | { view: 'library' }
  | { view: 'category'; categorySlug: string }
  | { view: 'subcategory'; categorySlug: string; subcategorySlug: string }
  | { view: 'quran' }
  | { view: 'surah'; surahNumber: number; initialVerse?: number }
  | { view: 'tafseer' }
  | { view: 'quran-learn' }
  | { view: 'quran-bookmarks' }
  | { view: 'duas'; categorySlug?: string }
  | { view: 'hadith' }
  | { view: 'sunnah' }
  | { view: 'worship' }
  | { view: 'learning' }
  | { view: 'appearance' }
  | { view: 'ramadan' }
  | { view: 'prophets' }
  | { view: 'prophet-story'; slug: string };

const HOME_ANCHORS = new Set([
  'home',
  'reminders',
  'quran',
  'library',
  'learning',
  'collections',
  'about',
  'contact',
  'main-content',
]);

function parseHash(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#/, '');
  if (!cleaned || cleaned === '/') {
    return { view: 'home' };
  }
  if (!cleaned.startsWith('/')) {
    if (HOME_ANCHORS.has(cleaned)) {
      return { view: 'home' };
    }
    return { view: 'home' };
  }

  const [pathPart, queryPart] = cleaned.split('?');
  const segments = pathPart
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments[0] === 'library') {
    if (segments.length === 1) {
      return { view: 'library' };
    }
    if (segments.length === 2) {
      return { view: 'category', categorySlug: decodeURIComponent(segments[1]) };
    }
    if (segments.length >= 3) {
      return {
        view: 'subcategory',
        categorySlug: decodeURIComponent(segments[1]),
        subcategorySlug: decodeURIComponent(segments[2]),
      };
    }
  }

  if (segments[0] === 'quran') {
    if (segments.length === 1) {
      return { view: 'quran' };
    }
    if (segments[1] === 'tafseer') {
      return { view: 'tafseer' };
    }
    if (segments[1] === 'learn') {
      return { view: 'quran-learn' };
    }
    if (segments[1] === 'bookmarks') {
      return { view: 'quran-bookmarks' };
    }
    if (segments[1] === 'surah' && segments[2]) {
      const num = Number(segments[2]);
      if (Number.isInteger(num) && num >= 1 && num <= 114) {
        let initialVerse: number | undefined;
        if (queryPart) {
          const params = new URLSearchParams(queryPart);
          const v = Number(params.get('v'));
          if (Number.isInteger(v) && v >= 1) {
            initialVerse = v;
          }
        }
        return { view: 'surah', surahNumber: num, initialVerse };
      }
      return { view: 'quran' };
    }
    return { view: 'quran' };
  }

  if (segments[0] === 'duas') {
    if (segments.length >= 2) {
      return { view: 'duas', categorySlug: decodeURIComponent(segments[1]) };
    }
    return { view: 'duas' };
  }

  if (segments[0] === 'hadith') {
    return { view: 'hadith' };
  }

  if (segments[0] === 'sunnah') {
    return { view: 'sunnah' };
  }

  if (segments[0] === 'worship') {
    return { view: 'worship' };
  }

  if (segments[0] === 'learning') {
    return { view: 'learning' };
  }

  if (segments[0] === 'appearance') {
    return { view: 'appearance' };
  }

  if (segments[0] === 'ramadan') {
    return { view: 'ramadan' };
  }

  if (segments[0] === 'prophets') {
    if (segments.length >= 2) {
      return { view: 'prophet-story', slug: decodeURIComponent(segments[1]) };
    }
    return { view: 'prophets' };
  }

  return { view: 'home' };
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window === 'undefined' ? { view: 'home' } : parseHash(window.location.hash),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('#') ? path : `#${path}`;
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    } else {
      setRoute(parseHash(normalized));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHomeSection = useCallback((sectionId: string) => {
    const current = parseHash(window.location.hash);
    if (current.view !== 'home') {
      window.location.hash = '#/';
      setRoute({ view: 'home' });
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  return { route, navigate, navigateToHomeSection };
}
