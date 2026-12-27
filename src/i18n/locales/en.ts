import type { TranslationDictionary } from '../types';

export const en: TranslationDictionary = {
  meta: {
    siteTitle: 'Towards Jannah — Islamic Educational Platform',
    skipToContent: 'Skip to main content',
  },
  nav: {
    home: 'Home',
    library: 'Islamic Library',
    about: 'About',
    contact: 'Contact',
    search: 'Search',
    searchPlaceholder: 'Search library categories, Quran entries, or learning sections…',
    language: 'Language',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    kicker: 'Towards Jannah',
    title: 'A journey towards peace.',
    taglineDraft: 'A journey of knowledge, faith and understanding.',
    mission:
      'Learn Islam. Explore the Quran. Strengthen your connection with Allah.',
    primaryCta: 'Explore Quran',
    secondaryCta: 'Explore Islamic Library',
    principles: [
      'Scholar-reviewed sources',
      'Multilingual with original Arabic',
      'Open access, no registration required',
    ],
    imageAlt: '',
  },
  reminders: {
    sectionLabel: 'Daily Reminders',
    sectionTitle: 'Spaces reserved for verified daily reflections',
    sectionIntro:
      'To uphold strict Islamic accuracy, no religious verses, narrations, supplications, or transliterations are generated automatically. Each slot remains intentionally empty until reviewed and approved by qualified specialists.',
    emptyStatusLabel: 'Awaiting verified content',
    reviewNote: 'Pending approval by a qualified Islamic scholar and Arabic teacher.',
    viewWorkflowAction: 'View review criteria',
    arabicLabel: 'Original Arabic slot (RTL)',
    items: {
      quranVerse: {
        title: 'Daily Quran Verse',
        label: 'Quran',
        arabicSlotHeading: 'Original Arabic text reserved here',
        arabicSlotNote: 'Verified Quranic Arabic script will appear here in right-to-left format.',
        translationSlotNote: 'Approved translation and commentary pending scholarly verification.',
        referenceSlotNote: 'Surah and ayah reference awaiting confirmation.',
      },
      hadith: {
        title: 'Daily Authentic Hadith',
        label: 'Hadith',
        arabicSlotHeading: 'Original Arabic text reserved here',
        arabicSlotNote: 'Verified Arabic narration text will appear here in right-to-left format.',
        translationSlotNote: 'Approved translation awaiting scholarly verification.',
        referenceSlotNote: 'Collection, grading, and citation awaiting confirmation.',
      },
      dua: {
        title: 'Daily Dua',
        label: 'Supplication',
        arabicSlotHeading: 'Original Arabic text reserved here',
        arabicSlotNote: 'Verified Arabic wording will appear here with vocalisation reviewed.',
        translationSlotNote: 'Verified transliteration and translation pending review.',
        referenceSlotNote: 'Authentic source citation awaiting confirmation.',
      },
      sunnah: {
        title: 'Daily Sunnah',
        label: 'Prophetic Practice',
        arabicSlotHeading: 'Original Arabic text reserved here',
        arabicSlotNote: 'Supporting Arabic text slot reserved where applicable.',
        translationSlotNote: 'Practical guidance and context awaiting scholarly review.',
        referenceSlotNote: 'Primary source reference awaiting confirmation.',
      },
    },
  },
  quran: {
    sectionLabel: 'Explore Quran',
    sectionTitle: 'A thoughtful sanctuary for Quran study',
    intro:
      'Designed around clarity, unhurried reading, and original Arabic script. Every translation and explanatory note added in future phases will retain access to the original Arabic text across all languages.',
    arabicNote:
      'Original Arabic text remains displayed alongside every supported language once verified editions are integrated.',
    imageAlt:
      'Quiet sunlit reading sanctuary with a walnut wooden stand holding an open blank linen book beside an arched window overlooking olive trees',
    entries: {
      surahCollection: {
        title: 'Surah Collection',
        description:
          'Structured index for navigating Surahs with clear Arabic display and calm typography.',
        status: 'Planned for a future phase',
      },
      translation: {
        title: 'Translation',
        description:
          'Reliable, credited translations across English, Roman Urdu, Urdu, and Hindi.',
        status: 'Awaiting approved sources',
      },
      tafseer: {
        title: 'Tafseer',
        description:
          'Accessible contextual explanations curated under scholarly methodology once approved.',
        status: 'Pending scholarly review',
      },
    },
  },
  library: {
    sectionLabel: 'Islamic Library',
    sectionTitle: 'Thirteen foundational areas of study',
    intro:
      'Browse the planned structure of the Towards Jannah library. Each category card is an architectural placeholder for Phase 2 and beyond, opening a brief overview of its intended scope.',
    filters: {
      all: 'All Categories',
      scriptureWorship: 'Scripture & Worship',
      historyStories: 'History & Stories',
      guidanceStudy: 'Guidance & Study',
    },
    plannedLabel: 'Coming soon',
    categories: {
      quran: {
        title: 'Quran',
        description: 'Recitation, verified translations, and introductory study guides.',
      },
      hadith: {
        title: 'Hadith',
        description: 'Authenticated narrations presented with clear grading and references.',
      },
      sunnah: {
        title: 'Sunnah',
        description: 'Everyday prophetic practices explained with reliable citations.',
      },
      duasAdhkar: {
        title: 'Duas and Adhkar',
        description: 'Verified supplications with Arabic text and teacher-reviewed pronunciation.',
      },
      salahWorship: {
        title: 'Salah and Worship',
        description: 'Step-by-step guidance for daily prayer and core acts of worship.',
      },
      seerah: {
        title: 'Seerah',
        description: 'Structured study of prophetic biography from authoritative sources.',
      },
      islamicHistory: {
        title: 'Islamic History',
        description: 'Timelines and balanced historical overviews across eras and regions.',
      },
      storiesProphets: {
        title: 'Stories of Prophets',
        description: 'Carefully sourced narratives presented thoughtfully for families and youth.',
      },
      storiesSahaba: {
        title: 'Stories of Sahaba',
        description: 'Verified biographical sketches highlighting character and service.',
      },
      ramadan: {
        title: 'Ramadan',
        description: 'Seasonal preparation guides, reflections, and practical family checklists.',
      },
      jummah: {
        title: 'Jummah',
        description: 'Clear Friday guidance and verified etiquette references.',
      },
      akhirah: {
        title: 'Akhirah',
        description: 'Reflective study on the Hereafter rooted strictly in authentic texts.',
      },
      learningCentre: {
        title: 'Learning Centre',
        description: 'Courses, Q&A, quizzes, and printable study resources in one hub.',
      },
    },
  },
  learning: {
    sectionLabel: 'Learning Centre',
    sectionTitle: 'Structured pathways for growing learners',
    intro:
      'Whether starting from the basics or guiding a household study routine, future phases will introduce gentle, self-paced learning modules built without clutter or compulsory accounts.',
    imageAlt:
      'Minimalist wooden study desk with blank ivory notebooks beside a sunlit garden window overlooking olive and cypress leaves',
    plannedLabel: 'Planned module',
    items: {
      beginnerCourses: {
        title: 'Beginner Courses',
        description:
          'Calm, step-by-step foundations written for new learners, teenagers, and families.',
      },
      islamicQa: {
        title: 'Islamic Q&A',
        description:
          'Clear answers to everyday questions with transparent citations and scholar review.',
      },
      quizzes: {
        title: 'Educational Quizzes',
        description:
          'Low-pressure reflection checks to reinforce understanding at your own pace.',
      },
      resources: {
        title: 'Downloadable Learning Resources',
        description:
          'Clean printable sheets, timelines, and study guides designed for home and classroom use.',
      },
    },
  },
  collections: {
    sectionLabel: 'Featured Collections',
    sectionTitle: 'Curated themes prepared for future publication',
    intro:
      'Dedicated editorial shelves that will bring together connected readings, seasonal companions, and family study guides once source verification is complete.',
    plannedLabel: 'Curation placeholder',
    geometricImageAlt:
      'Sunlight streaming through a carved stone geometric lattice window onto a warm ivory wall beside subtle emerald tilework',
    natureImageAlt:
      'Tranquil terraced olive grove overlooking misty hills at peaceful dawn light',
    items: {
      foundations: {
        kicker: 'Collection 01',
        title: 'Foundational Readings',
        description:
          'An entry shelf reserved for essential introductory topics verified for beginners.',
      },
      seasonal: {
        kicker: 'Collection 02',
        title: 'Seasonal Worship Companions',
        description:
          'Structured reference guides designed around key moments in the Islamic calendar.',
      },
      family: {
        kicker: 'Collection 03',
        title: 'Family Learning Series',
        description:
          'Thoughtfully paced reading guides suited for shared study between parents and young adults.',
      },
    },
  },
  about: {
    sectionLabel: 'About Towards Jannah',
    sectionTitle: 'Built for quiet study and trustworthy knowledge',
    lead:
      'Towards Jannah is an independent multilingual Islamic educational initiative created to offer a calm, uncluttered space for learning without noise, ads, or compulsory accounts.',
    body:
      'Every architectural decision in Phase 1 prepares for careful future expansion: adding verified content gradually, preserving original Arabic text across every language, and supporting additional languages cleanly over time.',
    audienceHeading: 'Designed for',
    audiences: ['Beginners', 'Teenagers', 'Young adults', 'Families'],
    governanceHeading: 'Scholarly Methodology Status',
    governanceBody:
      'The final scholarly review methodology remains pending approval and configurable. Before any religious content is published, it must be approved by a qualified Islamic scholar, and Arabic pronunciation or transliteration must be reviewed by a qualified Arabic teacher.',
    governanceStatus: 'Methodology: Pending approval (configurable)',
  },
  contact: {
    sectionLabel: 'Contact',
    sectionTitle: 'Correspondence and review enquiries',
    intro:
      'Direct message submission will be activated in a future phase alongside moderation safeguards. No personal data is collected on this homepage.',
    statusNote: 'Placeholder — live submission not yet active in Phase 1.',
    channels: {
      general: {
        title: 'General Enquiries',
        detail: 'Platform feedback, accessibility reports, and language suggestions.',
      },
      scholarly: {
        title: 'Scholarly Review',
        detail: 'Enquiries regarding source verification, methodology, and content review.',
      },
      arabic: {
        title: 'Arabic Language Review',
        detail: 'Correspondence concerning Arabic script accuracy and transliteration standards.',
      },
    },
  },
  footer: {
    tagline: 'A journey of knowledge, faith and understanding.',
    navigationHeading: 'Navigation',
    informationHeading: 'Information',
    privacyPolicy: 'Privacy Policy',
    scholarlyStandards: 'Scholarly Review Standards',
    copyright: '© 2026 Towards Jannah. Phase 1 Foundation.',
    phaseNotice: 'Educational content slots are intentionally empty pending scholarly verification.',
  },
  searchModal: {
    title: 'Search Phase 1 Directory',
    description: 'Find sections, planned library categories, Quran entries, and learning modules.',
    noResults: 'No matching entries found for your search.',
    clearQuery: 'Clear search',
    resultsCount: 'results',
    groups: {
      quran: 'Explore Quran',
      library: 'Islamic Library',
      learning: 'Learning Centre',
      collections: 'Featured Collections',
      reminders: 'Daily Reminders',
    },
  },
  drawer: {
    close: 'Close panel',
    phaseLabel: 'Phase 1 Placeholder',
    placeholderHeading: 'Content intentionally not yet published',
    scholarlyRequirementTitle: 'Scholarly Verification Required',
    scholarlyRequirementBody:
      'No religious text, ruling, reference, or quotation is generated as mock content. A qualified Islamic scholar must approve all material before publication.',
    arabicRequirementTitle: 'Arabic & Transliteration Review',
    arabicRequirementBody:
      'All original Arabic passages, vocalisation, and transliterations must be reviewed by a qualified Arabic teacher.',
    privacyTitle: 'Privacy Policy (Phase 1 Placeholder)',
    privacyBody: [
      'Towards Jannah requires no user registration and does not create user profiles in Phase 1.',
      'No advertising networks, third-party analytics trackers, or behavioral telemetry are loaded on this website.',
      'Your selected theme (light or dark) and preferred display language are stored solely in your browser local storage so your reading preferences remain comfortable.',
      'A complete legal privacy policy will be reviewed and published before any contact form or optional account feature is introduced in future phases.',
    ],
    standardsTitle: 'Scholarly Review Standards (Configurable)',
    standardsBody: [
      'Methodology status: Pending formal approval.',
      'No fabricated Quran verses, Arabic supplications, Roman transliterations, Hadith, Hadith references, or Islamic rulings are permitted.',
      'Original Arabic text will remain available alongside translations in every supported language.',
      'Missing translations are never silently substituted with invented religious wording.',
    ],
    plannedScopeLabel: 'Planned Scope',
  },
  libraryPage: {
    kicker: 'Phase 2 · Islamic Library',
    title: 'Explore the Islamic Library',
    intro:
      'A calm, structured directory of twelve foundational categories and their subcategories. Every section is prepared for future verified readings without invented religious texts or unreviewed rulings.',
    openFullLibrary: 'Open full Islamic Library',
    searchLabel: 'Search the library directory',
    searchPlaceholder: 'Search category names, subcategories, or added titles…',
    searchScopeNote:
      'Search currently indexes the 12 main categories and their subcategories. Religious texts and articles have not yet been added.',
    suggestionsLabel: 'Quick searches',
    clearSearch: 'Clear search',
    resultsHeading: 'Search results',
    noResultsTitle: 'No matching categories or subcategories',
    noResultsBody:
      'No directory entry matched your search term. Remember that verified Quran, Hadith, Tafseer, and Dua entries have not yet been added.',
    categoryGroupLabel: 'Main Categories',
    subcategoryGroupLabel: 'Subcategories',
    contentGroupLabel: 'Verified Content',
    resultsCountLabel: 'results found',
    subcategoriesCountSuffix: 'subcategories',
    singleSubcategorySuffix: 'subcategory',
    overviewOnlyLabel: 'Direct section',
    filterTabs: {
      all: 'All (12)',
      scripture: 'Quran, Tafseer & Hadith',
      practice: 'Sunnah, Duas & Worship',
      history: 'Seerah, Prophets & History',
      collectionsStudy: 'Collections & Learning',
    },
    featuredHeading: 'Featured Collections',
    featuredIntro:
      'Quick access to key seasonal and foundational shelves prepared for upcoming verified editions.',
    recentHeading: 'Recently viewed',
    recentClear: 'Clear history',
    breadcrumbHome: 'Home',
    breadcrumbLibrary: 'Islamic Library',
    subcategoriesHeading: 'Subcategories in this section',
    contentListHeading: 'Published & planned entries',
    contentEmptyTitle: 'No verified entries added yet',
    contentEmptyBody:
      'This section is intentionally empty during Phase 2. Verified religious content will be published in future phases only after formal review.',
    contentEmptyNote:
      'Only items marked Verified may appear as published religious guidance.',
    schemaHeading: 'Planned entry requirements',
    schemaFields: {
      arabic: 'Original Arabic text',
      source: 'Verified source & reference',
      translation: 'Translation attribution',
      transliteration: 'Transliteration review',
      scholarly: 'Scholarly review status',
    },
    schemaValues: {
      reservedRtl: 'Reserved RTL Arabic slot (not yet added)',
      awaitingCitation: 'Awaiting verified primary reference',
      awaitingAttribution: 'Translator / edition attribution pending',
      pendingTeacher: 'Qualified Arabic teacher review pending',
      pendingScholar: 'Pending approval (methodology not yet confirmed)',
      notApplicable: 'Not required for this section',
    },
    statusLabels: {
      verified: 'Verified',
      under_review: 'Under Review',
      not_yet_added: 'Not Yet Added',
    },
    methodologyNotice:
      'The scholarly methodology is awaiting confirmation. No madhhab or interpretive framework is declared independently.',
    otherCategoriesHeading: 'Browse other categories',
    backToLibrary: 'Back to Islamic Library',
    notFoundTitle: 'Library section not found',
    notFoundBody:
      'The requested category or subcategory link does not match any entry in the Phase 2 library directory.',
    translationPendingNote: 'Translation not yet available — showing English fallback.',
    openCategoryAction: 'Open category',
    openSubcategoryAction: 'View section',
    publishedBadgeNote: '0 published religious items',
  },
  quranSection: {
    kicker: 'Phase 3 · Quran, Translations & Tafseer',
    title: 'The Noble Quran',
    intro:
      'Browse all 114 Surahs in a calm, respectful reading environment prepared for verified Arabic text, attributed translations, and traceable Tafseer. No unverified Quranic text is displayed prior to scholarly review.',
    openQuranHub: 'Open Quran Directory',
    openTafseerHub: 'Tafseer Section',
    openLearningHub: 'Quran Learning Centre',
    openBookmarksHub: 'Bookmarks & Progress',
    subNav: {
      surahs: 'All 114 Surahs',
      tafseer: 'Tafseer',
      learning: 'Learning Centre',
      bookmarks: 'Bookmarks & Progress',
    },
    searchPlaceholder: 'Search Surah number, Arabic or English name, or verse reference (e.g. 2:255)…',
    searchScopeNote:
      'Search currently covers all 114 Surah names, numbers, and verse references. Full-text search of verses, translations, and Tafseer activates once verified content is connected.',
    clearSearch: 'Clear',
    filterAll: 'All (114)',
    filterMeccan: 'Meccan',
    filterMedinan: 'Medinan',
    filterPending: 'Classification pending',
    sortLabel: 'Sort by',
    sortByNumber: 'Surah number',
    sortByName: 'Surah name',
    sortByVerses: 'Verse count',
    versesLabel: 'verses',
    revelationPendingLabel: 'Classification pending',
    revelationMeccanLabel: 'Meccan',
    revelationMedinanLabel: 'Medinan',
    transliterationPendingLabel: 'Transliteration pending teacher review',
    metadataReviewNote:
      'Surah revelation classifications with notable scholarly differences are left pending confirmation. Metadata status: Under Review.',
    totalSurahsLabel: 'Surahs indexed',
    totalVersesLabel: 'Verses indexed (Hafs)',
    verifiedTextCountLabel: 'Verified verses published',
    continueReadingTitle: 'Continue reading (local progress)',
    continueReadingAction: 'Resume Surah',
    noSurahResults: 'No Surah matches your search or filter.',
    surahNotFound: 'Requested Surah was not found.',
    backToSurahs: 'Back to all 114 Surahs',
    prevSurah: 'Previous Surah',
    nextSurah: 'Next Surah',
    arabicTextSizeLabel: 'Arabic size',
    translationTextSizeLabel: 'Translation size',
    translationSelectorLabel: 'Translation edition',
    translationAttributionHeading: 'Source & Attribution',
    translatorPendingLabel: 'Translator, edition, and source attribution awaiting verification',
    wordForWordNotice: 'No translation is labelled word-for-word unless confirmed by its source.',
    arabicSlotHeading: 'Verified Arabic Quran text slot (RTL)',
    arabicSlotNote:
      'Arabic text with complete harakat will be displayed here only after verification against an approved Mushaf source. No AI-generated Quran text is used.',
    translationSlotNote:
      'Translation text slot — awaiting sourced and verified edition for the selected language.',
    tafseerSlotLabel: 'Tafseer reference awaiting traceable scholarly source',
    bookmarkVerse: 'Bookmark',
    bookmarkedVerse: 'Bookmarked',
    markLastRead: 'Mark as read',
    markedLastRead: 'Last read',
    copyRef: 'Copy reference',
    copiedRef: 'Copied',
    shareRef: 'Share',
    jumpToVerseLabel: 'Jump to verse',
    showingVersesRange: 'Showing verses',
    prevRange: 'Previous verses',
    nextRange: 'Next verses',
    audioHeading: 'Recitation Audio',
    audioUnavailableTitle: 'Verified audio not yet connected',
    audioUnavailableBody:
      'No imitation or unverified recitation is provided. Authentic recitation playback will activate once verified reciter sources with attribution are added.',
    audioReciterLabel: 'Reciter',
    audioSourceLabel: 'Audio source',
    audioNotConnected: 'Awaiting verified audio source',
    tafseerTitle: 'Quran Tafseer',
    tafseerIntro:
      'Two clearly structured levels designed for calm study while preserving strict distinction between original Quran text and scholarly explanation.',
    tafseerBeginnerTab: 'Beginner-Friendly Tafseer',
    tafseerDetailedTab: 'Detailed Tafseer',
    tafseerBeginnerPoints: [
      'Simple, clear explanations written for beginners and young adults',
      'Core themes and context where supported by reliable sources',
      'Key reflective lessons clearly separated from Quranic text',
    ],
    tafseerDetailedPoints: [
      'Surah-wise and verse-wise scholarly explanations',
      'Relevant historical context and scholarly discussion',
      'Traceable references to the original Tafseer work and scholar',
    ],
    tafseerEmptyTitle: 'No verified Tafseer entries added yet',
    tafseerEmptyBody:
      'Independent AI-written interpretations are strictly prohibited. Entries will appear here only after formal review against traceable classical or contemporary sources.',
    workflowHeading: 'Six-Step Scholarly Review Workflow',
    learningTitle: 'Quran Learning Centre',
    learningIntro:
      'A structured foundation for approaching the Quran respectfully. All technical recitation and Tajweed guidance awaits review by a qualified Quran teacher.',
    teacherReviewNote: 'Qualified Quran / Arabic teacher review required',
    noTajweedNote:
      'No unsupported Tajweed rules or pronunciation instructions are published prior to teacher verification.',
    bookmarksTitle: 'Bookmarks & Reading Progress',
    bookmarksIntro:
      'Your saved verses, last-read Surah, and reading progress stored privately in this browser without creating an account.',
    localStorageNotice:
      'Progress and bookmarks are stored only in your browser local storage and may not transfer automatically between devices.',
    savedBookmarksHeading: 'Bookmarked Verses',
    noBookmarksTitle: 'No bookmarked verses yet',
    noBookmarksBody:
      'Open any Surah and select Bookmark on a verse reference to save it here for quick return.',
    progressHeading: 'Reading Progress by Surah',
    noProgressBody: 'No reading progress recorded yet. Select “Mark as read” inside any Surah.',
    removeBookmark: 'Remove',
    clearAllLocal: 'Clear local bookmarks & progress',
    statusLabels: {
      verified: 'Verified',
      under_review: 'Under Review',
      not_yet_added: 'Not Yet Added',
      rejected: 'Rejected',
    },
    methodologyNotice:
      'The scholarly methodology remains pending confirmation. No madhhab or interpretive methodology is declared independently.',
  },
};
