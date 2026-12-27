import type { LocaleCode } from '../i18n/types';

export type ContentStatus = 'verified' | 'under_review' | 'not_yet_added';

export type ReviewStatus = 'approved' | 'pending_confirmation' | 'not_started';

export type LibraryIconKey =
  | 'book-open'
  | 'layers'
  | 'scroll-text'
  | 'sun'
  | 'heart-handshake'
  | 'compass'
  | 'landmark'
  | 'feather'
  | 'users'
  | 'clock'
  | 'moon-star'
  | 'graduation-cap';

export type LibraryDomainGroup =
  | 'scripture'
  | 'practice'
  | 'history'
  | 'collections_study';

export type LocalizedText = Partial<Record<LocaleCode, string>> & { en: string };

export interface LibrarySubcategory {
  id: string;
  slug: string;
  categorySlug: string;
  title: LocalizedText;
  description: LocalizedText;
  requiresArabic: boolean;
  requiresTransliteration: boolean;
  status: ContentStatus;
}

export interface LibraryCategory {
  id: string;
  slug: string;
  index: string;
  group: LibraryDomainGroup;
  icon: LibraryIconKey;
  title: LocalizedText;
  description: LocalizedText;
  overview: LocalizedText;
  requiresArabic: boolean;
  requiresTransliteration: boolean;
  status: ContentStatus;
  subcategories: LibrarySubcategory[];
}

/**
 * Reusable schema for future phases (Phase 3+).
 * Only items with status === 'verified' may be displayed as published religious guidance.
 */
export interface LibraryContentItem {
  id: string;
  slug: string;
  categorySlug: string;
  subcategorySlug?: string;
  title: LocalizedText;
  summary: LocalizedText;
  arabicText: string | null;
  sourceReference: string | null;
  translationAttribution: string | null;
  transliterationReviewStatus: ReviewStatus;
  scholarlyReviewStatus: ReviewStatus;
  status: ContentStatus;
}

export interface RecentlyViewedItem {
  kind: 'category' | 'subcategory';
  categorySlug: string;
  subcategorySlug?: string;
  visitedAt: number;
}
