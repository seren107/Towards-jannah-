import type { LocalizedText } from './library';

export type ProphetEmblemKey =
  | 'leaf'
  | 'waves'
  | 'arch'
  | 'spring'
  | 'stars'
  | 'mountain'
  | 'moon'
  | 'scroll'
  | 'geometry'
  | 'olive'
  | 'light';

export type StoryReviewStatus = 'under_review' | 'pending_scholarly_review' | 'verified';

export interface QuranRefLink {
  id: string;
  surahNumber: number;
  ayahStart: number;
  ayahEnd?: number;
  label: string;
  arabicSurahName: string;
  topicNote: LocalizedText;
}

export interface StoryChapter {
  id: string;
  number: number;
  title: LocalizedText;
  summary: LocalizedText;
  quranicFactNote: LocalizedText;
  historicalDistinctionNote?: LocalizedText;
  quranRefs: QuranRefLink[];
  hadithSlotStatus: 'pending_scholarly_review' | 'not_applicable';
  hadithSlotNote: LocalizedText;
}

export interface StoryLesson {
  id: string;
  title: LocalizedText;
  explanation: LocalizedText;
}

export interface SequenceActivityItem {
  id: string;
  label: LocalizedText;
  order: number;
}

export interface ReferenceQuizItem {
  id: string;
  prompt: LocalizedText;
  options: Array<{ id: string; label: string }>;
  correctOptionId: string;
  surahNumber: number;
  ayahNumber: number;
}

export interface WordPuzzleItem {
  term: string;
  scrambled: string;
  clue: LocalizedText;
}

export interface SourceMatchItem {
  id: string;
  sectionLabel: LocalizedText;
  sourceLabel: string;
}

export interface ProphetStory {
  id: string;
  slug: string;
  index: string;
  nameEn: string;
  honorific: 'عليه السلام' | 'ﷺ';
  arabicName: string;
  collection: 'Early Messengers' | 'Prophets of Faith & Patience' | 'Kingdoms & Scripture' | 'Final Messenger';
  emblem: ProphetEmblemKey;
  reviewStatus: StoryReviewStatus;
  publicationApproved: boolean;
  editorialNote: LocalizedText;
  intro: LocalizedText;
  disputedDetailsNote: LocalizedText;
  reflectionPrompt: LocalizedText;
  chapters: StoryChapter[];
  lessons: StoryLesson[];
  primaryQuranRefs: QuranRefLink[];
  activities: {
    sequence: SequenceActivityItem[];
    referenceMatch: ReferenceQuizItem[];
    wordPuzzle: WordPuzzleItem;
    sourceMatches: SourceMatchItem[];
  };
  sourcesMeta: {
    quranEdition: string;
    translationAttribution: string;
    hadithVerification: string;
    historicalSources: string;
    reviewerRequired: string;
  };
}

export interface EducationalBadge {
  id: 'story-explorer' | 'quran-ref-finder' | 'lesson-discoverer' | 'knowledge-seeker' | 'collection-complete';
  title: string;
  description: string;
}
