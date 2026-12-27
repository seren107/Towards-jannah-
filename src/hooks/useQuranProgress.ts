import { useCallback, useEffect, useState } from 'react';
import type {
  QuranTypographyPrefs,
  ReadingProgressState,
  VerseBookmark,
} from '../types/quran';

const BOOKMARKS_KEY = 'tj-quran-bookmarks';
const PROGRESS_KEY = 'tj-quran-progress';
const TYPOGRAPHY_KEY = 'tj-quran-typography';

const EMPTY_PROGRESS: ReadingProgressState = {
  lastReadSurah: null,
  lastReadVerse: null,
  lastReadAt: null,
  surahProgress: {},
};

const DEFAULT_TYPOGRAPHY: QuranTypographyPrefs = {
  arabicScale: 'md',
  translationScale: 'md',
};

function loadBookmarks(): VerseBookmark[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (b): b is VerseBookmark =>
        b &&
        typeof b === 'object' &&
        typeof b.surahNumber === 'number' &&
        typeof b.verseNumber === 'number',
    );
  } catch {
    return [];
  }
}

function loadProgress(): ReadingProgressState {
  if (typeof window === 'undefined') return EMPTY_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return EMPTY_PROGRESS;
    return {
      lastReadSurah:
        typeof parsed.lastReadSurah === 'number' ? parsed.lastReadSurah : null,
      lastReadVerse:
        typeof parsed.lastReadVerse === 'number' ? parsed.lastReadVerse : null,
      lastReadAt:
        typeof parsed.lastReadAt === 'number' ? parsed.lastReadAt : null,
      surahProgress:
        parsed.surahProgress && typeof parsed.surahProgress === 'object'
          ? parsed.surahProgress
          : {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function loadTypography(): QuranTypographyPrefs {
  if (typeof window === 'undefined') return DEFAULT_TYPOGRAPHY;
  try {
    const raw = window.localStorage.getItem(TYPOGRAPHY_KEY);
    if (!raw) return DEFAULT_TYPOGRAPHY;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_TYPOGRAPHY;
    const validArabic = ['sm', 'md', 'lg', 'xl'].includes(parsed.arabicScale)
      ? parsed.arabicScale
      : 'md';
    const validTrans = ['sm', 'md', 'lg'].includes(parsed.translationScale)
      ? parsed.translationScale
      : 'md';
    return { arabicScale: validArabic, translationScale: validTrans };
  } catch {
    return DEFAULT_TYPOGRAPHY;
  }
}

export function useQuranProgress() {
  const [bookmarks, setBookmarks] = useState<VerseBookmark[]>(loadBookmarks);
  const [progress, setProgress] = useState<ReadingProgressState>(loadProgress);
  const [typography, setTypography] = useState<QuranTypographyPrefs>(loadTypography);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TYPOGRAPHY_KEY, JSON.stringify(typography));
    } catch {
      // Ignore storage errors
    }
  }, [typography]);

  const isBookmarked = useCallback(
    (surahNumber: number, verseNumber: number) =>
      bookmarks.some(
        (b) => b.surahNumber === surahNumber && b.verseNumber === verseNumber,
      ),
    [bookmarks],
  );

  const toggleBookmark = useCallback((surahNumber: number, verseNumber: number) => {
    setBookmarks((prev) => {
      const exists = prev.some(
        (b) => b.surahNumber === surahNumber && b.verseNumber === verseNumber,
      );
      if (exists) {
        return prev.filter(
          (b) => !(b.surahNumber === surahNumber && b.verseNumber === verseNumber),
        );
      }
      return [{ surahNumber, verseNumber, savedAt: Date.now() }, ...prev];
    });
  }, []);

  const removeBookmark = useCallback((surahNumber: number, verseNumber: number) => {
    setBookmarks((prev) =>
      prev.filter(
        (b) => !(b.surahNumber === surahNumber && b.verseNumber === verseNumber),
      ),
    );
  }, []);

  const markVerseRead = useCallback((surahNumber: number, verseNumber: number) => {
    setProgress((prev) => {
      const currentHighest = prev.surahProgress[surahNumber] ?? 0;
      return {
        lastReadSurah: surahNumber,
        lastReadVerse: verseNumber,
        lastReadAt: Date.now(),
        surahProgress: {
          ...prev.surahProgress,
          [surahNumber]: Math.max(currentHighest, verseNumber),
        },
      };
    });
  }, []);

  const setArabicScale = useCallback((scale: QuranTypographyPrefs['arabicScale']) => {
    setTypography((prev) => ({ ...prev, arabicScale: scale }));
  }, []);

  const setTranslationScale = useCallback(
    (scale: QuranTypographyPrefs['translationScale']) => {
      setTypography((prev) => ({ ...prev, translationScale: scale }));
    },
    [],
  );

  const clearBookmarksAndProgress = useCallback(() => {
    setBookmarks([]);
    setProgress(EMPTY_PROGRESS);
  }, []);

  return {
    bookmarks,
    progress,
    typography,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
    markVerseRead,
    setArabicScale,
    setTranslationScale,
    clearBookmarksAndProgress,
  };
}
