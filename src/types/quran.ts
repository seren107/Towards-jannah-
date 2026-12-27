import type { LocaleCode } from '../i18n/types';
import type { LocalizedText } from './library';

/**
 * Phase 3 Quran verification statuses matching the required 4-state workflow.
 * Only items with status === 'verified' may appear as published religious material.
 */
export type QuranVerificationStatus =
  | 'verified'
  | 'under_review'
  | 'not_yet_added'
  | 'rejected';

export type RevelationClassification = 'meccan' | 'medinan' | null;

export interface SurahMetadata {
  number: number; // 1..114
  arabicName: string;
  englishName: string;
  transliteration: string | null;
  transliterationVerified: boolean;
  verseCount: number;
  /** Null when revelation place has notable scholarly difference or awaits confirmation. */
  revelationType: RevelationClassification;
  metadataStatus: QuranVerificationStatus;
  sourceEditionNote: string;
}

export interface QuranTranslationConfig {
  id: string;
  language: LocaleCode;
  displayLabel: LocalizedText;
  translatorName: string | null;
  editionDetails: string | null;
  isWordForWord: boolean;
  sourceAttribution: string | null;
  status: QuranVerificationStatus;
}

export interface QuranTranslationEntry {
  translationId: string;
  text: string;
  translatorName: string;
  sourceAttribution: string;
  status: QuranVerificationStatus;
}

export interface TafseerReference {
  id: string;
  level: 'beginner' | 'detailed';
  surahNumber: number;
  verseNumber: number | null;
  title: LocalizedText;
  summary: LocalizedText;
  workTitle: string | null;
  scholarAttribution: string | null;
  sourceReference: string | null;
  status: QuranVerificationStatus;
}

export interface QuranAudioSource {
  id: string;
  reciterName: string | null;
  surahNumber: number;
  verseNumber: number | null;
  audioUrl: string | null;
  sourceAttribution: string | null;
  status: QuranVerificationStatus;
}

export interface QuranVerse {
  surahNumber: number;
  verseNumber: number;
  arabicText: string | null;
  translations: QuranTranslationEntry[];
  tafseerRefs: TafseerReference[];
  verificationStatus: QuranVerificationStatus;
  sourceAttribution: string | null;
}

export interface VerseBookmark {
  surahNumber: number;
  verseNumber: number;
  savedAt: number;
  note?: string;
}

export interface ReadingProgressState {
  lastReadSurah: number | null;
  lastReadVerse: number | null;
  lastReadAt: number | null;
  /** Map of surahNumber -> highest verse number marked as read locally */
  surahProgress: Record<number, number>;
}

export interface QuranTypographyPrefs {
  arabicScale: 'sm' | 'md' | 'lg' | 'xl';
  translationScale: 'sm' | 'md' | 'lg';
}
