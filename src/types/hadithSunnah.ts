import type { LocalizedText } from './library';
import type { QuranVerificationStatus } from './quran';

export interface HadithCollectionSlot {
  id: string;
  slug: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  gradingAuthoritySlot: string | null;
  status: QuranVerificationStatus;
}

export interface HadithTopicSlot {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  status: QuranVerificationStatus;
}

/**
 * Reusable Hadith entry template prepared for verified records only.
 * Only items with status === 'verified' may be displayed as published narrations.
 */
export interface HadithEntry {
  id: string;
  collectionSlug: string;
  topicSlug: string;
  hadithNumber: string | null;
  bookChapter: string | null;
  arabicText: string | null;
  translations: {
    en: string | null;
    'ur-Latn': string | null;
    ur: string | null;
    hi: string | null;
  };
  narratorChainNote: string | null;
  gradingLabel: string | null;
  gradingAttribution: string | null;
  sourceReference: string | null;
  explanation: LocalizedText | null;
  status: QuranVerificationStatus;
}

export type SunnahDistinctionType =
  | 'established_sunnah'
  | 'cultural_custom'
  | 'scholarly_recommendation'
  | 'disputed_matter';

export interface SunnahCategory {
  id: string;
  slug: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  status: QuranVerificationStatus;
}

export interface SunnahEntry {
  id: string;
  categorySlug: string;
  title: LocalizedText;
  distinction: SunnahDistinctionType;
  summary: LocalizedText | null;
  arabicText: string | null;
  sourceReference: string | null;
  scholarlyNote: LocalizedText | null;
  status: QuranVerificationStatus;
}
