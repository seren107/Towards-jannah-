import type {
  HadithCollectionSlot,
  HadithEntry,
  HadithTopicSlot,
  SunnahCategory,
  SunnahDistinctionType,
  SunnahEntry,
} from '../types/hadithSunnah';

/**
 * Structural Hadith collection slots only.
 * No Hadith numbers, narrations, gradings, or scholar attributions are invented.
 */
export const HADITH_COLLECTION_SLOTS: HadithCollectionSlot[] = [
  {
    id: 'col-primary-slot',
    slug: 'primary-collections',
    index: '01',
    title: {
      en: 'Primary Collections (Pending Confirmation)',
      'ur-Latn': 'Buniyaadi Majmuay (Tasdeeq Baaqi)',
      ur: 'بنیادی مجموعے (تصدیق باقی)',
      hi: 'मुख्य संग्रह (पुष्टि शेष)',
    },
    description: {
      en: 'Configurable slots awaiting editorial confirmation of authorised editions, numbering systems, and grading attributions.',
      'ur-Latn': 'Tasdeeq shuda nuskhe, numbering nizam aur darja-bandi ke liye tayyar slots.',
      ur: 'تصدیق شدہ نسخوں، نمبرنگ کے نظام اور درجہ بندی کے لیے تیار کردہ خانے۔',
      hi: 'सत्यापित संस्करणों, क्रमांकन प्रणाली और श्रेणी निर्धारण के लिए तैयार स्थान।',
    },
    gradingAuthoritySlot: null,
    status: 'not_yet_added',
  },
  {
    id: 'col-forty-slot',
    slug: 'thematic-compilations',
    index: '02',
    title: {
      en: 'Thematic Compilations',
      'ur-Latn': 'Mauzoo-ati Majmuay',
      ur: 'موضوعاتی مجموعے',
      hi: 'विषयवार संकलन',
    },
    description: {
      en: 'Reserved for curated collections grouped by ethics, worship, and foundational learning once reviewed.',
      'ur-Latn': 'Akhlaq, ibadat aur buniyaadi taaleem par mabni majmuon ke liye makhsoos.',
      ur: 'اخلاق، عبادت اور بنیادی تعلیم پر مبنی مجموعوں کے لیے مخصوص۔',
      hi: 'नैतिकता, इबादत और बुनियादी शिक्षा पर आधारित संकलनों के लिए आरक्षित।',
    },
    gradingAuthoritySlot: null,
    status: 'not_yet_added',
  },
  {
    id: 'col-manners-slot',
    slug: 'ethics-and-manners',
    index: '03',
    title: {
      en: 'Ethics & Character Collections',
      'ur-Latn': 'Akhlaq o Aadab ke Majmuay',
      ur: 'اخلاق و آداب کے مجموعے',
      hi: 'नैतिकता एवं शिष्टाचार संग्रह',
    },
    description: {
      en: 'Structured container for verified reports addressing character, family conduct, and social responsibility.',
      'ur-Latn': 'Kirdar, khandani sulook aur muashrati zimmedari ke liye tayyar safha.',
      ur: 'کردار، خاندانی سلوک اور معاشرتی ذمہ داری کے لیے تیار صفحہ۔',
      hi: 'चरित्र, पारिवारिक आचरण और सामाजिक उत्तरदायित्व हेतु तैयार अनुभाग।',
    },
    gradingAuthoritySlot: null,
    status: 'not_yet_added',
  },
  {
    id: 'col-supplication-slot',
    slug: 'remembrance-compilations',
    index: '04',
    title: {
      en: 'Remembrance & Supplication Compilations',
      'ur-Latn': 'Azkar o Dua ke Majmuay',
      ur: 'اذکار و دعا کے مجموعے',
      hi: 'ज़िक्र और दुआ संकलन',
    },
    description: {
      en: 'Cross-linked slot for verified supplication reports reviewed alongside the Duas & Adhkar library.',
      'ur-Latn': 'Duaon aur Azkar ki library ke sath marboot tasdeeq shuda slots.',
      ur: 'دعاؤں اور اذکار کی لائبریری کے ساتھ مربوط تصدیق شدہ خانے۔',
      hi: 'दुआ और अज़कार पुस्तकालय से जुड़ा सत्यापित अनुभाग।',
    },
    gradingAuthoritySlot: null,
    status: 'not_yet_added',
  },
];

export const HADITH_TOPIC_SLOTS: HadithTopicSlot[] = [
  {
    id: 'topic-character',
    slug: 'character-and-manners',
    title: {
      en: 'Character & Manners',
      'ur-Latn': 'Akhlaq aur Aadab',
      ur: 'اخلاق اور آداب',
      hi: 'चरित्र और शिष्टाचार',
    },
    description: {
      en: 'Honesty, mercy, speech, humility, and everyday conduct.',
      'ur-Latn': 'Sachai, rehm, guftagu, aajizi aur rozmarra kirdar.',
      ur: 'سچائی، رحم، گفتگو، عاجزی اور روزمرہ کردار۔',
      hi: 'ईमानदारी, दया, वाणी, विनम्रता और दैनिक आचरण।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'topic-worship',
    slug: 'worship-and-devotion',
    title: {
      en: 'Worship & Devotion',
      'ur-Latn': 'Ibadat aur Bandagi',
      ur: 'عبادت اور بندگی',
      hi: 'इबादत और भक्ति',
    },
    description: {
      en: 'Placeholder for reviewed reports related to daily worship practices.',
      'ur-Latn': 'Rozmarra ibadaat se mutalliq tasdeeq shuda riwayaat ka khana.',
      ur: 'روزمرہ عبادات سے متعلق تصدیق شدہ روایات کا خانہ۔',
      hi: 'दैनिक इबादत से संबंधित समीक्षित रिवायतों के लिए स्थान।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'topic-family',
    slug: 'family-and-community',
    title: {
      en: 'Family & Community',
      'ur-Latn': 'Khandan aur Muashra',
      ur: 'خاندان اور معاشرہ',
      hi: 'परिवार और समाज',
    },
    description: {
      en: 'Parents, kindness to neighbours, kinship, and mutual care.',
      'ur-Latn': 'Walidain, padosiyon ke sath husn-e-sulook aur silaa-rehmi.',
      ur: 'والدین، پڑوسیوں کے ساتھ حسنِ سلوک اور صلہ رحمی۔',
      hi: 'माता-पिता, पड़ोसियों के साथ भलाई और आपसी देखभाल।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'topic-knowledge',
    slug: 'seeking-knowledge',
    title: {
      en: 'Seeking Knowledge',
      'ur-Latn': 'Ilm ka Husool',
      ur: 'علم کا حصول',
      hi: 'ज्ञान की खोज',
    },
    description: {
      en: 'Sincerity, patience, humility, and responsibility when learning.',
      'ur-Latn': 'Ikhlas, sabr, aajizi aur ilm seekhne ki zimmedari.',
      ur: 'اخلاص، صبر، عاجزی اور علم سیکھنے کی ذمہ داری۔',
      hi: 'निष्ठा, धैर्य, विनम्रता और सीखने की ज़िम्मेदारी।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'topic-sincerity',
    slug: 'intentions-and-sincerity',
    title: {
      en: 'Intentions & Sincerity',
      'ur-Latn': 'Niyyat aur Ikhlas',
      ur: 'نیت اور اخلاص',
      hi: 'नीयत और निष्ठा',
    },
    description: {
      en: 'Topic directory reserved for reviewed reports on inner sincerity and reflection.',
      'ur-Latn': 'Niyyat aur ikhlas se mutalliq tasdeeq shuda riwayaat ke liye.',
      ur: 'نیت اور اخلاص سے متعلق تصدیق شدہ روایات کے لیے۔',
      hi: 'नीयत और निष्ठा पर आधारित समीक्षित रिवायतों के लिए।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'topic-justice',
    slug: 'justice-and-responsibility',
    title: {
      en: 'Justice & Responsibility',
      'ur-Latn': 'Adl aur Zimmedari',
      ur: 'عدل اور ذمہ داری',
      hi: 'न्याय और उत्तरदायित्व',
    },
    description: {
      en: 'Trustworthiness, fairness, charity, and accountability.',
      'ur-Latn': 'Amanat-dari, insaf, khairat aur jawab-dehi.',
      ur: 'امانت داری، انصاف، خیرات اور جواب دہی۔',
      hi: 'विश्वसनीयता, निष्पक्षता, दानशीलता और जवाबदेही।',
    },
    status: 'not_yet_added',
  },
];

export const HADITH_LEARNING_MODULES = [
  {
    id: 'learn-what-is-hadith',
    title: 'Understanding Hadith Terminology',
    summary:
      'Framework introducing how narrations are documented with a chain of transmission (isnad) and a text (matn). Detailed educational text awaits scholarly review.',
  },
  {
    id: 'learn-why-references-matter',
    title: 'Why Source & Numbering Systems Differ',
    summary:
      'Explains why collection editions can use different Hadith numbering systems and why exact edition attribution is required on every entry.',
  },
  {
    id: 'learn-grading-attribution',
    title: 'Reading Authenticity Gradings Responsibly',
    summary:
      'Every grading displayed on Towards Jannah must cite its recognised scholar or grading source rather than presenting an unattributed label.',
  },
];

/** Intentionally empty until verified Hadith entries pass scholarly review. */
export const HADITH_ENTRIES: HadithEntry[] = [];

/** Intentionally null until an approved Daily Hadith is scheduled by reviewers. */
export const DAILY_HADITH_APPROVED: HadithEntry | null = null;

/**
 * All 9 required Phase 5 Sunnah categories.
 */
export const SUNNAH_CATEGORIES: SunnahCategory[] = [
  {
    id: 'sun-daily',
    slug: 'daily-sunnah',
    index: '01',
    title: {
      en: 'Daily Sunnah',
      'ur-Latn': 'Rozmarra Sunnatain',
      ur: 'روزمرہ سنتیں',
      hi: 'दैनिक सुन्नत',
    },
    description: {
      en: 'Structured guide for everyday practices once supported by verified sources.',
      'ur-Latn': 'Tasdeeq shuda hawalon ke sath rozmarra aamal ki rahnumai.',
      ur: 'تصدیق شدہ حوالوں کے ساتھ روزمرہ اعمال کی رہنمائی۔',
      hi: 'सत्यापित संदर्भों के साथ दैनिक अभ्यास के लिए मार्गदर्शिका।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sun-eating',
    slug: 'eating-and-drinking',
    index: '02',
    title: {
      en: 'Eating and Drinking',
      'ur-Latn': 'Khane aur Peene ke Aadab',
      ur: 'کھانے اور پینے کے آداب',
      hi: 'खाने और पीने के आदाब',
    },
    description: {
      en: 'Placeholder directory for documented etiquette around meals and hydration.',
      'ur-Latn': 'Khane peene se mutalliq tasdeeq shuda aadab ke liye khana.',
      ur: 'کھانے پینے سے متعلق تصدیق شدہ آداب کے لیے خانہ۔',
      hi: 'भोजन और पेय से संबंधित प्रमाणित आदाब के लिए अनुभाग।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sun-sleeping',
    slug: 'sleeping-and-waking',
    index: '03',
    title: {
      en: 'Sleeping and Waking',
      'ur-Latn': 'Sone aur Jaagne ke Aadab',
      ur: 'سونے اور جاگنے کے آداب',
      hi: 'सोने और जागने के आदाब',
    },
    description: {
      en: 'Reserved for verified guidance and cross-links to night and morning remembrances.',
      'ur-Latn': 'Subah o shaam ke azkar se marboot tasdeeq shuda rahnumai.',
      ur: 'صبح و شام کے اذکار سے مربوط تصدیق شدہ رہنمائی۔',
      hi: 'प्रातः एवं रात्रि अज़कार से जुड़ी सत्यापित मार्गदर्शिका।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sun-personal',
    slug: 'personal-manners',
    index: '04',
    title: {
      en: 'Personal Manners',
      'ur-Latn': 'Zaati Aadab',
      ur: 'ذاتی آداب',
      hi: 'व्यक्तिगत शिष्टाचार',
    },
    description: {
      en: 'Modesty, speech, composure, gratitude, and self-reflection.',
      'ur-Latn': 'Haya, guftagu, waqar, shukr aur muhasba.',
      ur: 'حیا، گفتگو، وقار، شکر اور محاسبہ۔',
      hi: 'शालीनता, वाणी, संयम, कृतज्ञता और आत्म-चिंतन।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sun-social',
    slug: 'social-behaviour',
    index: '05',
    title: {
      en: 'Social Behaviour',
      'ur-Latn': 'Muashrati Rawaiya',
      ur: 'معاشرتی رویہ',
      hi: 'सामाजिक व्यवहार',
    },
    description: {
      en: 'Greetings, hospitality, truthfulness, patience, and community ethics.',
      'ur-Latn': 'Salam, mehmaan-nawazi, sachai aur muashrati akhlaq.',
      ur: 'سلام، مہمان نوازی، سچائی اور معاشرتی اخلاق۔',
      hi: 'अभिवादन, आतिथ्य, सत्यनिष्ठा और सामाजिक नैतिकता।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sun-family',
    slug: 'family-and-relationships',
    index: '06',
    title: {
      en: 'Family and Relationships',
      'ur-Latn': 'Khandan aur Talluqaat',
      ur: 'خاندان اور تعلقات',
      hi: 'परिवार और रिश्ते',
    },
    description: {
      en: 'Kindness, responsibility, communication, and respect within the household.',
      'ur-Latn': 'Ghar ke andar husn-e-sulook, zimmedari aur ehtram.',
      ur: 'گھر کے اندر حسنِ سلوک، ذمہ داری اور احترام۔',
      hi: 'परिवार के भीतर दया, उत्तरदायित्व और सम्मान।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sun-cleanliness',
    slug: 'cleanliness',
    index: '07',
    title: {
      en: 'Cleanliness',
      'ur-Latn': 'Safai aur Taharat',
      ur: 'صفائی اور طہارت',
      hi: 'स्वच्छता और पवित्रता',
    },
    description: {
      en: 'Structured guide prepared for verified cleanliness practices with cross-links to Wudu & Ghusl.',
      'ur-Latn': 'Wudu aur Ghusl se marboot safai aur taharat ki rahnumai.',
      ur: 'وضو اور غسل سے مربوط صفائی اور طہارت کی رہنمائی۔',
      hi: 'वुज़ू और ग़ुस्ल से जुड़ी स्वच्छता एवं पवित्रता मार्गदर्शिका।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sun-worship',
    slug: 'worship-and-daily-life',
    index: '08',
    title: {
      en: 'Worship and Daily Life',
      'ur-Latn': 'Ibadat aur Rozmarra Zindagi',
      ur: 'عبادت اور روزمرہ زندگی',
      hi: 'इबादत और दैनिक जीवन',
    },
    description: {
      en: 'Placeholder connecting verified etiquette in worship with everyday routines.',
      'ur-Latn': 'Ibadat aur rozmarra maamulaat ke darmiyan rabt.',
      ur: 'عبادت اور روزمرہ معمولات کے درمیان ربط۔',
      hi: 'इबादत और दैनिक दिनचर्या को जोड़ने वाला अनुभाग।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sun-complete',
    slug: 'complete-sunnah-guide',
    index: '09',
    title: {
      en: 'Complete Sunnah Guide',
      'ur-Latn': 'Mukammal Sunnat Rahnuma',
      ur: 'مکمل سنت رہنما',
      hi: 'संपूर्ण सुन्नत मार्गदर्शिका',
    },
    description: {
      en: 'Master index designed to clearly separate established Sunnah from customs and scholarly recommendations.',
      'ur-Latn': 'Saabit Sunnat, riwaj aur ulama ki tajawiz mein wazeh farq rakhne wala directory.',
      ur: 'ثابت سنت، رواج اور علماء کی تجاویز میں واضح فرق رکھنے والی ڈائریکٹری۔',
      hi: 'स्थापित सुन्नत, रीति-रिवाज और विद्वानों की संस्तुतियों में स्पष्ट अंतर दर्शाने वाली निर्देशिका।',
    },
    status: 'not_yet_added',
  },
];

export const SUNNAH_DISTINCTION_META: Record<
  SunnahDistinctionType,
  { label: string; description: string }
> = {
  established_sunnah: {
    label: 'Established Sunnah',
    description:
      'Practices supported by verified primary evidence confirmed through scholarly review.',
  },
  cultural_custom: {
    label: 'Cultural Custom',
    description:
      'Regional or family traditions that should never be presented as binding religious requirements.',
  },
  scholarly_recommendation: {
    label: 'Scholarly Recommendation',
    description:
      'Guidance derived or recommended by scholars, clearly attributed to its source.',
  },
  disputed_matter: {
    label: 'Disputed Matter',
    description:
      'Areas where recognised scholars hold differing views — never reduced to a single unmarked rule.',
  },
};

/** Intentionally empty until verified Sunnah entries are reviewed and approved. */
export const SUNNAH_ENTRIES: SunnahEntry[] = [];

export function findSunnahCategory(slug: string): SunnahCategory | undefined {
  return SUNNAH_CATEGORIES.find((cat) => cat.slug === slug);
}
