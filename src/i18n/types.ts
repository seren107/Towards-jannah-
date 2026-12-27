export type LocaleCode =
  | 'en'
  | 'ur'
  | 'ar'
  | 'hi'
  | 'ur-Latn'
  | 'bn'
  | 'tr'
  | 'fr'
  | 'es'
  | 'id'
  | 'ms'
  | 'fa';

export type TextDirection = 'ltr' | 'rtl';

export type LanguageContentStatus = 'complete' | 'partial' | 'not_yet_available';

export interface LocaleMeta {
  code: LocaleCode;
  nativeLabel: string;
  englishLabel: string;
  dir: TextDirection;
  htmlLang: string;
  shortCode: string;
  contentStatus: LanguageContentStatus;
  hasQuranTranslation: boolean;
  previewTitle: string;
  previewSubtitle: string;
}

export interface LibraryCategoryCopy {
  title: string;
  description: string;
}

export interface DailyReminderCopy {
  title: string;
  label: string;
  arabicSlotHeading: string;
  arabicSlotNote: string;
  translationSlotNote: string;
  referenceSlotNote: string;
}

export interface TranslationDictionary {
  meta: {
    siteTitle: string;
    skipToContent: string;
  };
  nav: {
    home: string;
    library: string;
    about: string;
    contact: string;
    search: string;
    searchPlaceholder: string;
    language: string;
    switchToLight: string;
    switchToDark: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    title: string;
    taglineDraft: string;
    mission: string;
    primaryCta: string;
    secondaryCta: string;
    principles: [string, string, string];
    imageAlt: string;
  };
  reminders: {
    sectionLabel: string;
    sectionTitle: string;
    sectionIntro: string;
    emptyStatusLabel: string;
    reviewNote: string;
    viewWorkflowAction: string;
    arabicLabel: string;
    items: {
      quranVerse: DailyReminderCopy;
      hadith: DailyReminderCopy;
      dua: DailyReminderCopy;
      sunnah: DailyReminderCopy;
    };
  };
  quran: {
    sectionLabel: string;
    sectionTitle: string;
    intro: string;
    arabicNote: string;
    imageAlt: string;
    entries: {
      surahCollection: {
        title: string;
        description: string;
        status: string;
      };
      translation: {
        title: string;
        description: string;
        status: string;
      };
      tafseer: {
        title: string;
        description: string;
        status: string;
      };
    };
  };
  library: {
    sectionLabel: string;
    sectionTitle: string;
    intro: string;
    filters: {
      all: string;
      scriptureWorship: string;
      historyStories: string;
      guidanceStudy: string;
    };
    plannedLabel: string;
    categories: {
      quran: LibraryCategoryCopy;
      hadith: LibraryCategoryCopy;
      sunnah: LibraryCategoryCopy;
      duasAdhkar: LibraryCategoryCopy;
      salahWorship: LibraryCategoryCopy;
      seerah: LibraryCategoryCopy;
      islamicHistory: LibraryCategoryCopy;
      storiesProphets: LibraryCategoryCopy;
      storiesSahaba: LibraryCategoryCopy;
      ramadan: LibraryCategoryCopy;
      jummah: LibraryCategoryCopy;
      akhirah: LibraryCategoryCopy;
      learningCentre: LibraryCategoryCopy;
    };
  };
  learning: {
    sectionLabel: string;
    sectionTitle: string;
    intro: string;
    imageAlt: string;
    plannedLabel: string;
    items: {
      beginnerCourses: {
        title: string;
        description: string;
      };
      islamicQa: {
        title: string;
        description: string;
      };
      quizzes: {
        title: string;
        description: string;
      };
      resources: {
        title: string;
        description: string;
      };
    };
  };
  collections: {
    sectionLabel: string;
    sectionTitle: string;
    intro: string;
    plannedLabel: string;
    geometricImageAlt: string;
    natureImageAlt: string;
    items: {
      foundations: {
        kicker: string;
        title: string;
        description: string;
      };
      seasonal: {
        kicker: string;
        title: string;
        description: string;
      };
      family: {
        kicker: string;
        title: string;
        description: string;
      };
    };
  };
  about: {
    sectionLabel: string;
    sectionTitle: string;
    lead: string;
    body: string;
    audienceHeading: string;
    audiences: [string, string, string, string];
    governanceHeading: string;
    governanceBody: string;
    governanceStatus: string;
  };
  contact: {
    sectionLabel: string;
    sectionTitle: string;
    intro: string;
    statusNote: string;
    channels: {
      general: { title: string; detail: string };
      scholarly: { title: string; detail: string };
      arabic: { title: string; detail: string };
    };
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    informationHeading: string;
    privacyPolicy: string;
    scholarlyStandards: string;
    copyright: string;
    phaseNotice: string;
  };
  searchModal: {
    title: string;
    description: string;
    noResults: string;
    clearQuery: string;
    resultsCount: string;
    groups: {
      quran: string;
      library: string;
      learning: string;
      collections: string;
      reminders: string;
    };
  };
  drawer: {
    close: string;
    phaseLabel: string;
    placeholderHeading: string;
    scholarlyRequirementTitle: string;
    scholarlyRequirementBody: string;
    arabicRequirementTitle: string;
    arabicRequirementBody: string;
    privacyTitle: string;
    privacyBody: string[];
    standardsTitle: string;
    standardsBody: string[];
    plannedScopeLabel: string;
  };
  libraryPage: {
    kicker: string;
    title: string;
    intro: string;
    openFullLibrary: string;
    searchLabel: string;
    searchPlaceholder: string;
    searchScopeNote: string;
    suggestionsLabel: string;
    clearSearch: string;
    resultsHeading: string;
    noResultsTitle: string;
    noResultsBody: string;
    categoryGroupLabel: string;
    subcategoryGroupLabel: string;
    contentGroupLabel: string;
    resultsCountLabel: string;
    subcategoriesCountSuffix: string;
    singleSubcategorySuffix: string;
    overviewOnlyLabel: string;
    filterTabs: {
      all: string;
      scripture: string;
      practice: string;
      history: string;
      collectionsStudy: string;
    };
    featuredHeading: string;
    featuredIntro: string;
    recentHeading: string;
    recentClear: string;
    breadcrumbHome: string;
    breadcrumbLibrary: string;
    subcategoriesHeading: string;
    contentListHeading: string;
    contentEmptyTitle: string;
    contentEmptyBody: string;
    contentEmptyNote: string;
    schemaHeading: string;
    schemaFields: {
      arabic: string;
      source: string;
      translation: string;
      transliteration: string;
      scholarly: string;
    };
    schemaValues: {
      reservedRtl: string;
      awaitingCitation: string;
      awaitingAttribution: string;
      pendingTeacher: string;
      pendingScholar: string;
      notApplicable: string;
    };
    statusLabels: {
      verified: string;
      under_review: string;
      not_yet_added: string;
    };
    methodologyNotice: string;
    otherCategoriesHeading: string;
    backToLibrary: string;
    notFoundTitle: string;
    notFoundBody: string;
    translationPendingNote: string;
    openCategoryAction: string;
    openSubcategoryAction: string;
    publishedBadgeNote: string;
  };
  quranSection: {
    kicker: string;
    title: string;
    intro: string;
    openQuranHub: string;
    openTafseerHub: string;
    openLearningHub: string;
    openBookmarksHub: string;
    subNav: {
      surahs: string;
      tafseer: string;
      learning: string;
      bookmarks: string;
    };
    searchPlaceholder: string;
    searchScopeNote: string;
    clearSearch: string;
    filterAll: string;
    filterMeccan: string;
    filterMedinan: string;
    filterPending: string;
    sortLabel: string;
    sortByNumber: string;
    sortByName: string;
    sortByVerses: string;
    versesLabel: string;
    revelationPendingLabel: string;
    revelationMeccanLabel: string;
    revelationMedinanLabel: string;
    transliterationPendingLabel: string;
    metadataReviewNote: string;
    totalSurahsLabel: string;
    totalVersesLabel: string;
    verifiedTextCountLabel: string;
    continueReadingTitle: string;
    continueReadingAction: string;
    noSurahResults: string;
    surahNotFound: string;
    backToSurahs: string;
    prevSurah: string;
    nextSurah: string;
    arabicTextSizeLabel: string;
    translationTextSizeLabel: string;
    translationSelectorLabel: string;
    translationAttributionHeading: string;
    translatorPendingLabel: string;
    wordForWordNotice: string;
    arabicSlotHeading: string;
    arabicSlotNote: string;
    translationSlotNote: string;
    tafseerSlotLabel: string;
    bookmarkVerse: string;
    bookmarkedVerse: string;
    markLastRead: string;
    markedLastRead: string;
    copyRef: string;
    copiedRef: string;
    shareRef: string;
    jumpToVerseLabel: string;
    showingVersesRange: string;
    prevRange: string;
    nextRange: string;
    audioHeading: string;
    audioUnavailableTitle: string;
    audioUnavailableBody: string;
    audioReciterLabel: string;
    audioSourceLabel: string;
    audioNotConnected: string;
    tafseerTitle: string;
    tafseerIntro: string;
    tafseerBeginnerTab: string;
    tafseerDetailedTab: string;
    tafseerBeginnerPoints: string[];
    tafseerDetailedPoints: string[];
    tafseerEmptyTitle: string;
    tafseerEmptyBody: string;
    workflowHeading: string;
    learningTitle: string;
    learningIntro: string;
    teacherReviewNote: string;
    noTajweedNote: string;
    bookmarksTitle: string;
    bookmarksIntro: string;
    localStorageNotice: string;
    savedBookmarksHeading: string;
    noBookmarksTitle: string;
    noBookmarksBody: string;
    progressHeading: string;
    noProgressBody: string;
    removeBookmark: string;
    clearAllLocal: string;
    statusLabels: {
      verified: string;
      under_review: string;
      not_yet_added: string;
      rejected: string;
    };
    methodologyNotice: string;
  };
}
