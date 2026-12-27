import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROPHET_BADGES, PROPHET_STORIES } from '../data/prophetStories';
import type { EducationalBadge } from '../types/prophets';

const STORAGE_KEY = 'tj-prophets-progress-v1';

export interface ProphetProgressState {
  chaptersRead: string[]; // e.g. "adam-ch1"
  storiesCompleted: string[]; // story slugs
  activitiesCompleted: string[]; // e.g. "adam:sequence", "adam:match", "adam:ref", "adam:word", "adam:source", "adam:reflection"
  favourites: string[]; // story slugs
}

const DEFAULT_STATE: ProphetProgressState = {
  chaptersRead: [],
  storiesCompleted: [],
  activitiesCompleted: [],
  favourites: [],
};

function loadState(): ProphetProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProphetProgressState>;
    return {
      chaptersRead: Array.isArray(parsed.chaptersRead) ? parsed.chaptersRead : [],
      storiesCompleted: Array.isArray(parsed.storiesCompleted) ? parsed.storiesCompleted : [],
      activitiesCompleted: Array.isArray(parsed.activitiesCompleted) ? parsed.activitiesCompleted : [],
      favourites: Array.isArray(parsed.favourites) ? parsed.favourites : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useProphetStories() {
  const [state, setState] = useState<ProphetProgressState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const toggleChapterRead = useCallback((chapterId: string) => {
    setState((prev) => ({
      ...prev,
      chaptersRead: prev.chaptersRead.includes(chapterId)
        ? prev.chaptersRead.filter((id) => id !== chapterId)
        : [...prev.chaptersRead, chapterId],
    }));
  }, []);

  const markActivityComplete = useCallback((activityKey: string) => {
    setState((prev) =>
      prev.activitiesCompleted.includes(activityKey)
        ? prev
        : { ...prev, activitiesCompleted: [...prev.activitiesCompleted, activityKey] },
    );
  }, []);

  const toggleStoryComplete = useCallback((slug: string) => {
    setState((prev) => ({
      ...prev,
      storiesCompleted: prev.storiesCompleted.includes(slug)
        ? prev.storiesCompleted.filter((s) => s !== slug)
        : [...prev.storiesCompleted, slug],
    }));
  }, []);

  const toggleFavourite = useCallback((slug: string) => {
    setState((prev) => ({
      ...prev,
      favourites: prev.favourites.includes(slug)
        ? prev.favourites.filter((s) => s !== slug)
        : [...prev.favourites, slug],
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const unlockedBadges = useMemo<EducationalBadge[]>(() => {
    const badges: EducationalBadge[] = [];
    const hasChapter = state.chaptersRead.length > 0;
    const hasRefOrSource = state.activitiesCompleted.some(
      (k) => k.endsWith(':ref') || k.endsWith(':source'),
    );
    const hasLessonMatch = state.activitiesCompleted.some((k) => k.endsWith(':match'));
    const hasThreeActivities = state.activitiesCompleted.length >= 3;
    const allComplete =
      PROPHET_STORIES.every((story) => state.storiesCompleted.includes(story.slug));

    for (const badge of PROPHET_BADGES) {
      if (
        (badge.id === 'story-explorer' && hasChapter) ||
        (badge.id === 'quran-ref-finder' && hasRefOrSource) ||
        (badge.id === 'lesson-discoverer' && hasLessonMatch) ||
        (badge.id === 'knowledge-seeker' && hasThreeActivities) ||
        (badge.id === 'collection-complete' && allComplete)
      ) {
        badges.push(badge);
      }
    }
    return badges;
  }, [state]);

  return {
    state,
    unlockedBadges,
    allBadges: PROPHET_BADGES,
    toggleChapterRead,
    markActivityComplete,
    toggleStoryComplete,
    toggleFavourite,
    resetProgress,
  };
}
