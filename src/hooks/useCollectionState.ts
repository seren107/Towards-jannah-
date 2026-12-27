import { useCallback, useEffect, useState } from 'react';

const DUA_BOOKMARKS_KEY = 'tj-dua-bookmarks';
const DUA_RECENT_KEY = 'tj-dua-recent';
const COURSE_PROGRESS_KEY = 'tj-course-progress';

function loadStringArray(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadNumberMap(key: string): Record<string, string[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function useCollectionState() {
  const [duaBookmarks, setDuaBookmarks] = useState<string[]>(() =>
    loadStringArray(DUA_BOOKMARKS_KEY),
  );
  const [duaRecent, setDuaRecent] = useState<string[]>(() =>
    loadStringArray(DUA_RECENT_KEY),
  );
  const [completedLessons, setCompletedLessons] = useState<Record<string, string[]>>(() =>
    loadNumberMap(COURSE_PROGRESS_KEY),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(DUA_BOOKMARKS_KEY, JSON.stringify(duaBookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [duaBookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DUA_RECENT_KEY, JSON.stringify(duaRecent));
    } catch {
      // Ignore storage errors
    }
  }, [duaRecent]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COURSE_PROGRESS_KEY, JSON.stringify(completedLessons));
    } catch {
      // Ignore storage errors
    }
  }, [completedLessons]);

  const toggleDuaBookmark = useCallback((slug: string) => {
    setDuaBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [slug, ...prev],
    );
  }, []);

  const recordDuaView = useCallback((slug: string) => {
    setDuaRecent((prev) =>
      prev[0] === slug ? prev : [slug, ...prev.filter((s) => s !== slug)].slice(0, 4),
    );
  }, []);

  const toggleLessonComplete = useCallback((courseId: string, lessonId: string) => {
    setCompletedLessons((prev) => {
      const current = prev[courseId] ?? [];
      const updated = current.includes(lessonId)
        ? current.filter((id) => id !== lessonId)
        : [...current, lessonId];
      return { ...prev, [courseId]: updated };
    });
  }, []);

  const clearCourseProgress = useCallback(() => {
    setCompletedLessons({});
  }, []);

  return {
    duaBookmarks,
    duaRecent,
    completedLessons,
    toggleDuaBookmark,
    recordDuaView,
    toggleLessonComplete,
    clearCourseProgress,
  };
}
