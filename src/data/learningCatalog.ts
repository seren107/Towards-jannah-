import type {
  BeginnerCourse,
  LearningPathway,
  QuizQuestion,
  QuizTopic,
  TerminologyEntry,
  WorshipSectionItem,
} from '../types/learning';

/**
 * Salah sub-areas (6 structural sections).
 * No unverified step-by-step rulings, postures, or recitations are invented.
 */
export const SALAH_TOPICS: WorshipSectionItem[] = [
  {
    id: 'salah-five-daily',
    title: 'Five Daily Salah',
    description:
      'Structural overview placeholder for the five daily prayers awaiting confirmed methodology notes and verified references.',
    status: 'not_yet_added',
  },
  {
    id: 'salah-beginner-guide',
    title: "Beginner's Salah Guide",
    description:
      'Step-by-step layout slot prepared for verified guidance, clear terminology, and teacher-reviewed Arabic recitations.',
    status: 'not_yet_added',
  },
  {
    id: 'salah-preparation',
    title: 'Preparation for Salah',
    description:
      'Cross-links to Wudu, Ghusl, cleanliness, clothing, and orientation prerequisites once reviewed.',
    status: 'not_yet_added',
  },
  {
    id: 'salah-terminology',
    title: 'Essential Salah Terminology',
    description:
      'Glossary template for common Arabic prayer terms awaiting teacher-reviewed transliteration and concise definitions.',
    status: 'not_yet_added',
  },
  {
    id: 'salah-mistakes',
    title: 'Common Salah Mistakes',
    description:
      'Placeholder for balanced educational notes that distinguish confirmed errors from valid scholarly differences.',
    status: 'not_yet_added',
  },
  {
    id: 'salah-resources',
    title: 'Learning Resources',
    description:
      'Reserved directory for verified charts, audio guides, and downloadable study sheets once approved.',
    status: 'not_yet_added',
  },
];

export const WUDU_SLOTS: WorshipSectionItem[] = [
  {
    id: 'wudu-steps',
    title: 'Step-by-Step Wudu Guide',
    description:
      'Empty structured template. Obligatory and recommended acts are never listed until scholarly methodology is confirmed.',
    status: 'not_yet_added',
  },
  {
    id: 'wudu-duas',
    title: 'Wudu Duas & Transliterations',
    description:
      'Awaiting verified Arabic text with full harakat and teacher-reviewed transliteration linked from the Duas library.',
    status: 'not_yet_added',
  },
  {
    id: 'wudu-mistakes',
    title: 'Common Mistakes & Notes',
    description:
      'Placeholder prepared for reviewed corrections while noting recognised differences of opinion where they exist.',
    status: 'not_yet_added',
  },
  {
    id: 'wudu-references',
    title: 'Primary References & Review Log',
    description:
      'Every published instruction in this section must carry a traceable source and scholarly review status.',
    status: 'under_review',
  },
];

export const GHUSL_SLOTS: WorshipSectionItem[] = [
  {
    id: 'ghusl-intro',
    title: 'Beginner Explanation of Ghusl',
    description:
      'Calm, plain-language introduction slot awaiting verified educational text.',
    status: 'not_yet_added',
  },
  {
    id: 'ghusl-guidance',
    title: 'Verified Step Guidance',
    description:
      'No obligatory or recommended steps are published prior to confirmed methodology selection and review.',
    status: 'not_yet_added',
  },
  {
    id: 'ghusl-questions',
    title: 'Common Questions (Q&A)',
    description:
      'Reserved space for clear, respectful answers reviewed by qualified scholars.',
    status: 'not_yet_added',
  },
  {
    id: 'ghusl-disputed',
    title: 'Scholarly Differences Caution',
    description:
      'Disputed rulings will always be clearly marked rather than presented as a single universal requirement.',
    status: 'under_review',
  },
];

/**
 * Beginner courses with local-only completion tracking (no accounts required).
 * Lessons represent the platform onboarding & scholarly literacy tracks currently live;
 * religious curriculum lessons remain explicitly marked as Not Yet Added.
 */
export const BEGINNER_COURSES: BeginnerCourse[] = [
  {
    id: 'course-platform-literacy',
    index: '01',
    title: 'Reading & Verifying Authentic Content',
    summary:
      'Learn how Towards Jannah tracks verification states, Arabic proofreading, transliteration reviews, and source attributions.',
    level: 'Foundations · Live Checklist',
    lessons: [
      {
        id: 'pl-1',
        title: 'Understanding the 4-state review status labels',
        durationNote: 'Checklist step',
        status: 'verified',
      },
      {
        id: 'pl-2',
        title: 'Reading Surah:Ayah references and metadata notes',
        durationNote: 'Checklist step',
        status: 'verified',
      },
      {
        id: 'pl-3',
        title: 'Distinguishing established Sunnah from cultural customs',
        durationNote: 'Checklist step',
        status: 'verified',
      },
      {
        id: 'pl-4',
        title: 'Checking grading attribution on Hadith entries',
        durationNote: 'Checklist step',
        status: 'verified',
      },
    ],
  },
  {
    id: 'course-quran-foundations',
    index: '02',
    title: 'Quran Study Pathway (Curriculum Pending)',
    summary:
      'Structured syllabus prepared for Quran reading habits, verified translations, and beginner-friendly Tafseer.',
    level: 'Beginner · Awaiting Content',
    lessons: [
      {
        id: 'qf-1',
        title: 'Introduction to the 114 Surahs directory',
        durationNote: 'Module slot',
        status: 'not_yet_added',
      },
      {
        id: 'qf-2',
        title: 'Comparing verified translations responsibly',
        durationNote: 'Module slot',
        status: 'not_yet_added',
      },
      {
        id: 'qf-3',
        title: 'Studying verses with attributed Tafseer',
        durationNote: 'Module slot',
        status: 'not_yet_added',
      },
    ],
  },
  {
    id: 'course-worship-basics',
    index: '03',
    title: 'Daily Worship & Adhkar Foundations',
    summary:
      'Upcoming track uniting Salah, Wudu, Ghusl, and verified morning/evening supplications once reviewed.',
    level: 'Beginner · Awaiting Content',
    lessons: [
      {
        id: 'wb-1',
        title: 'Cleanliness, Wudu, and Ghusl orientation',
        durationNote: 'Module slot',
        status: 'not_yet_added',
      },
      {
        id: 'wb-2',
        title: 'Building consistency with reviewed Duas',
        durationNote: 'Module slot',
        status: 'not_yet_added',
      },
    ],
  },
];

export const LEARNING_PATHWAYS: LearningPathway[] = [
  {
    id: 'path-new-learner',
    index: '01',
    title: 'Start Here: Calm Foundations',
    audience: 'Beginners & returning learners',
    steps: [
      'Explore verification standards in the Learning Centre',
      'Browse the 114 Surahs directory in the Quran section',
      'Review how Sunnah practices and customs are separated',
      'Bookmark preferred sections locally on your device',
    ],
  },
  {
    id: 'path-family',
    index: '02',
    title: 'Family & Youth Reading Track',
    audience: 'Teenagers, young adults & families',
    steps: [
      'Switch language seamlessly between English, Roman Urdu, Urdu (RTL), and Hindi',
      'Use light or dark theme and typography scaling for comfortable reading',
      'Check back as verified Stories of the Prophets and Seerah entries are published',
    ],
  },
  {
    id: 'path-daily-practice',
    index: '03',
    title: 'Daily Worship Reference Track',
    audience: 'Structured daily learners',
    steps: [
      'Bookmark the 15 Duas & Adhkar categories',
      'Follow Salah, Wudu, and Ghusl placeholder guides as verified sources are approved',
      'Use the local platform literacy quiz to test source-checking habits',
    ],
  },
];

export const TERMINOLOGY_DIRECTORY: TerminologyEntry[] = [
  {
    term: 'Verification Status',
    category: 'Editorial',
    note: 'A 4-state label (Verified, Under Review, Not Yet Added, Rejected) applied to every religious record.',
    status: 'verified',
  },
  {
    term: 'RTL / LTR Direction',
    category: 'Typography',
    note: 'Arabic and Urdu render right-to-left (RTL); English, Roman Urdu, and Hindi render left-to-right (LTR).',
    status: 'verified',
  },
  {
    term: 'Transliteration Review',
    category: 'Arabic Study',
    note: 'Roman pronunciation guides are never auto-generated and must be checked against original Arabic by a qualified teacher.',
    status: 'verified',
  },
  {
    term: 'Islamic Jurisprudence Glossary',
    category: 'Religious Study',
    note: 'Definitions for classical worship and Hadith terms will be published only after scholarly confirmation.',
    status: 'not_yet_added',
  },
];

export const DOWNLOADABLE_RESOURCES = [
  {
    id: 'res-quran-tracker',
    title: 'Personal Quran Reading Log (Printable)',
    format: 'PDF slot · Not yet uploaded',
    status: 'not_yet_added' as const,
  },
  {
    id: 'res-dua-cards',
    title: 'Verified Morning & Evening Adhkar Booklet',
    format: 'PDF slot · Awaiting Arabic proofreading',
    status: 'not_yet_added' as const,
  },
  {
    id: 'res-salah-chart',
    title: 'Salah Reference Chart',
    format: 'PDF slot · Methodology pending',
    status: 'not_yet_added' as const,
  },
];

export const QA_PLACEHOLDERS = [
  {
    id: 'qa-1',
    question: 'Why are some Quran revelation classifications marked as "Classification pending"?',
    answer:
      'Towards Jannah leaves Meccan/Medinan classification blank whenever a Surah has notable scholarly disagreement or awaits final editorial confirmation, rather than guessing.',
    status: 'verified' as const,
  },
  {
    id: 'qa-2',
    question: 'When will religious rulings, Hadith texts, and Arabic duas appear?',
    answer:
      'Only after each item completes scholarly review, Arabic proofreading, teacher-checked transliteration, and traceable source attribution.',
    status: 'verified' as const,
  },
  {
    id: 'qa-3',
    question: 'Religious Q&A Archive',
    answer:
      'Scholar-answered questions on worship, family ethics, and daily life have not yet been published.',
    status: 'not_yet_added' as const,
  },
];

export const QUIZ_TOPICS: QuizTopic[] = [
  {
    id: 'all',
    title: 'All Platform Literacy Topics',
    description: 'Combined check covering verification rules, Quran structure, and safe study habits.',
  },
  {
    id: 'verification',
    title: 'Verification Standards',
    description: 'Statuses, source attribution, and separating Sunnah from custom.',
  },
  {
    id: 'quran-structure',
    title: 'Quran Directory Basics',
    description: 'Surah metadata, numbering, and local privacy features.',
  },
];

/**
 * Interactive Quiz Bank — strictly verified platform literacy and structural facts only.
 * Zero unreviewed religious rulings or fabricated trivia.
 */
export const PLATFORM_LITERACY_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    topicId: 'verification',
    prompt:
      'Which review status must a religious record hold before it can be published on Towards Jannah?',
    options: ['Not Yet Added', 'Under Review', 'Verified', 'Draft'],
    correctIndex: 2,
    explanation:
      'Only items marked "Verified" after completing scholarly review and source attribution may be displayed as published religious material.',
  },
  {
    id: 'q2',
    topicId: 'verification',
    prompt: 'How are Roman English transliterations handled on this platform?',
    options: [
      'Generated automatically from letter substitutions',
      'Checked against the original Arabic by a qualified Arabic teacher',
      'Copied from unattributed social media posts',
      'Always marked as verified by default',
    ],
    correctIndex: 1,
    explanation:
      'Automatic substitutions distort pronunciation. Every transliteration must be reviewed against the original Arabic before receiving verified status.',
  },
  {
    id: 'q3',
    topicId: 'quran-structure',
    prompt: 'What does a Surah reference such as "2:255" represent in the Quran reader search?',
    options: [
      'Page 2, line 255',
      'Surah 2, Verse 255',
      'Hadith collection 2, number 255',
      'Juz 2, word 255',
    ],
    correctIndex: 1,
    explanation:
      'The format Surah:Verse lets readers jump directly to a specific Surah slot and verse number inside the 114-Surah directory.',
  },
  {
    id: 'q4',
    topicId: 'quran-structure',
    prompt: 'Where are your bookmarks, reading progress, and course checklists stored?',
    options: [
      'In a public community profile',
      'On an external cloud database',
      'Locally in your own browser storage on this device',
      'Shared automatically with other visitors',
    ],
    correctIndex: 2,
    explanation:
      'Towards Jannah requires no account or login. Bookmarks, progress, and typography preferences stay privately on your own device via localStorage.',
  },
  {
    id: 'q5',
    topicId: 'verification',
    prompt:
      'In the Sunnah library, why are four separate labels used (Established Sunnah, Cultural Custom, Scholarly Recommendation, Disputed Matter)?',
    options: [
      'To hide differences between scholars',
      'To treat cultural traditions as obligatory rules',
      'To distinguish verified prophetic practice from customs and differing views',
      'To rank regions against each other',
    ],
    correctIndex: 2,
    explanation:
      'Transparent labelling prevents cultural customs or debated recommendations from being presented as binding, undisputed prophetic practice.',
  },
  {
    id: 'q6',
    topicId: 'quran-structure',
    prompt: 'Why are 15 Surahs marked "Classification pending" in the Quran directory?',
    options: [
      'Because those Surahs are missing from the directory',
      'Because Meccan/Medinan classification has scholarly differences or awaits confirmation',
      'Because they cannot be bookmarked',
      'Because they have no Arabic names',
    ],
    correctIndex: 1,
    explanation:
      'When revelation classification involves notable scholarly difference or awaits confirmation, the platform explicitly marks it pending instead of guessing.',
  },
];
