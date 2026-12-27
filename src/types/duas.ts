import type { LocalizedText } from './library';
import type { QuranVerificationStatus } from './quran';

export interface DuaCategory {
  id: string;
  slug: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  status: QuranVerificationStatus;
}

/**
 * Reusable Dua entry schema prepared for future verified content.
 * Only records with status === 'verified' may be displayed as published supplications.
 */
export interface DuaEntry {
  id: string;
  categorySlug: string;
  title: LocalizedText;
  arabicText: string | null;
  transliterationEasy: string | null;
  pronunciationDetailed: string | null;
  transliterationVerified: boolean;
  meanings: {
    en: string | null;
    'ur-Latn': string | null;
    ur: string | null;
    hi: string | null;
  };
  contextExplanation: LocalizedText | null;
  sourceReference: string | null;
  audioUrl: string | null;
  audioReciter: string | null;
  audioSource: string | null;
  status: QuranVerificationStatus;
}
