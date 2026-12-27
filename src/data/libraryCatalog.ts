import type { TranslationDictionary } from '../i18n/types';

export type LibraryFilterGroup = 'all' | 'scriptureWorship' | 'historyStories' | 'guidanceStudy';

export type LibraryCategoryId = keyof TranslationDictionary['library']['categories'];
export type ReminderSlotId = keyof TranslationDictionary['reminders']['items'];
export type QuranEntryId = keyof TranslationDictionary['quran']['entries'];
export type LearningItemId = keyof TranslationDictionary['learning']['items'];
export type CollectionItemId = keyof TranslationDictionary['collections']['items'];

export interface LibraryCategoryMeta {
  id: LibraryCategoryId;
  index: string;
  group: Exclude<LibraryFilterGroup, 'all'>;
  requiresArabicReview: boolean;
  plannedPhase: string;
}

export interface PlaceholderDetailPayload {
  kind: 'module' | 'privacy' | 'standards';
  kicker?: string;
  title: string;
  description?: string;
  plannedPhase?: string;
  requiresArabicReview?: boolean;
}

/**
 * Daily reminder slots strictly hold no fabricated religious text.
 * Every record remains empty awaiting qualified scholarly verification.
 */
export const DAILY_REMINDER_SLOTS: Array<{
  id: ReminderSlotId;
  index: string;
  contentStatus: 'awaiting_verification';
  arabicText: null;
  transliteration: null;
  translation: null;
  reference: null;
}> = [
  {
    id: 'quranVerse',
    index: '01',
    contentStatus: 'awaiting_verification',
    arabicText: null,
    transliteration: null,
    translation: null,
    reference: null,
  },
  {
    id: 'hadith',
    index: '02',
    contentStatus: 'awaiting_verification',
    arabicText: null,
    transliteration: null,
    translation: null,
    reference: null,
  },
  {
    id: 'dua',
    index: '03',
    contentStatus: 'awaiting_verification',
    arabicText: null,
    transliteration: null,
    translation: null,
    reference: null,
  },
  {
    id: 'sunnah',
    index: '04',
    contentStatus: 'awaiting_verification',
    arabicText: null,
    transliteration: null,
    translation: null,
    reference: null,
  },
];

export const QURAN_ENTRIES: Array<{
  id: QuranEntryId;
  index: string;
  plannedPhase: string;
}> = [
  { id: 'surahCollection', index: '01', plannedPhase: 'Phase 2' },
  { id: 'translation', index: '02', plannedPhase: 'Phase 2' },
  { id: 'tafseer', index: '03', plannedPhase: 'Phase 3' },
];

export const LIBRARY_CATEGORIES: LibraryCategoryMeta[] = [
  { id: 'quran', index: '01', group: 'scriptureWorship', requiresArabicReview: true, plannedPhase: 'Phase 2' },
  { id: 'hadith', index: '02', group: 'scriptureWorship', requiresArabicReview: true, plannedPhase: 'Phase 2' },
  { id: 'sunnah', index: '03', group: 'scriptureWorship', requiresArabicReview: true, plannedPhase: 'Phase 2' },
  { id: 'duasAdhkar', index: '04', group: 'scriptureWorship', requiresArabicReview: true, plannedPhase: 'Phase 2' },
  { id: 'salahWorship', index: '05', group: 'scriptureWorship', requiresArabicReview: true, plannedPhase: 'Phase 2' },
  { id: 'seerah', index: '06', group: 'historyStories', requiresArabicReview: false, plannedPhase: 'Phase 3' },
  { id: 'islamicHistory', index: '07', group: 'historyStories', requiresArabicReview: false, plannedPhase: 'Phase 3' },
  { id: 'storiesProphets', index: '08', group: 'historyStories', requiresArabicReview: false, plannedPhase: 'Phase 3' },
  { id: 'storiesSahaba', index: '09', group: 'historyStories', requiresArabicReview: false, plannedPhase: 'Phase 3' },
  { id: 'ramadan', index: '10', group: 'scriptureWorship', requiresArabicReview: true, plannedPhase: 'Phase 3' },
  { id: 'jummah', index: '11', group: 'scriptureWorship', requiresArabicReview: true, plannedPhase: 'Phase 3' },
  { id: 'akhirah', index: '12', group: 'guidanceStudy', requiresArabicReview: true, plannedPhase: 'Phase 4' },
  { id: 'learningCentre', index: '13', group: 'guidanceStudy', requiresArabicReview: true, plannedPhase: 'Phase 3' },
];

export const LEARNING_ITEMS: Array<{
  id: LearningItemId;
  index: string;
  plannedPhase: string;
}> = [
  { id: 'beginnerCourses', index: '01', plannedPhase: 'Phase 3' },
  { id: 'islamicQa', index: '02', plannedPhase: 'Phase 3' },
  { id: 'quizzes', index: '03', plannedPhase: 'Phase 4' },
  { id: 'resources', index: '04', plannedPhase: 'Phase 4' },
];

export const FEATURED_COLLECTIONS: Array<{
  id: CollectionItemId;
  plannedPhase: string;
}> = [
  { id: 'foundations', plannedPhase: 'Phase 2' },
  { id: 'seasonal', plannedPhase: 'Phase 3' },
  { id: 'family', plannedPhase: 'Phase 3' },
];
