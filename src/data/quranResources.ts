import type { LocalizedText } from '../types/library';
import type {
  QuranAudioSource,
  QuranTranslationConfig,
  QuranVerse,
  TafseerReference,
} from '../types/quran';
import { getSurahByNumber } from './quranSurahs';

/**
 * Configurable translation registry.
 * Translator names, editions, and publication details are deliberately null
 * until authoritative, verified editions are sourced and approved.
 */
export const QURAN_TRANSLATION_CONFIGS: QuranTranslationConfig[] = [
  {
    id: 'en-primary',
    language: 'en',
    displayLabel: {
      en: 'English Translation (Slot 1)',
      'ur-Latn': 'English Tarjuma (Slot 1)',
      ur: 'انگریزی ترجمہ (خانہ ۱)',
      hi: 'अंग्रेज़ी अनुवाद (स्थान 1)',
    },
    translatorName: null,
    editionDetails: null,
    isWordForWord: false,
    sourceAttribution: null,
    status: 'not_yet_added',
  },
  {
    id: 'ur-latn-primary',
    language: 'ur-Latn',
    displayLabel: {
      en: 'Roman Urdu Translation (Slot 1)',
      'ur-Latn': 'Roman Urdu Tarjuma (Slot 1)',
      ur: 'رومن اردو ترجمہ (خانہ ۱)',
      hi: 'रोमन उर्दू अनुवाद (स्थान 1)',
    },
    translatorName: null,
    editionDetails: null,
    isWordForWord: false,
    sourceAttribution: null,
    status: 'not_yet_added',
  },
  {
    id: 'ur-primary',
    language: 'ur',
    displayLabel: {
      en: 'Urdu Translation (Slot 1)',
      'ur-Latn': 'Urdu Tarjuma (Slot 1)',
      ur: 'اردو ترجمہ (خانہ ۱)',
      hi: 'उर्दू अनुवाद (स्थान 1)',
    },
    translatorName: null,
    editionDetails: null,
    isWordForWord: false,
    sourceAttribution: null,
    status: 'not_yet_added',
  },
  {
    id: 'hi-primary',
    language: 'hi',
    displayLabel: {
      en: 'Hindi Translation (Slot 1)',
      'ur-Latn': 'Hindi Tarjuma (Slot 1)',
      ur: 'ہندی ترجمہ (خانہ ۱)',
      hi: 'हिंदी अनुवाद (स्थान 1)',
    },
    translatorName: null,
    editionDetails: null,
    isWordForWord: false,
    sourceAttribution: null,
    status: 'not_yet_added',
  },
];

/**
 * Verified verse database — intentionally empty in Phase 3 foundation.
 * No AI-generated Arabic Quran text or unverified translations are inserted.
 */
export const QURAN_VERIFIED_VERSES: Record<string, QuranVerse> = {};

/**
 * Builds structured verse slots for a Surah range so the reading interface
 * stays fast and lightweight while cleanly reserving spaces for future verified text.
 */
export function getVerseRangeForSurah(
  surahNumber: number,
  startVerse: number,
  endVerse: number,
): QuranVerse[] {
  const surah = getSurahByNumber(surahNumber);
  if (!surah) return [];
  const safeStart = Math.max(1, startVerse);
  const safeEnd = Math.min(surah.verseCount, endVerse);
  const result: QuranVerse[] = [];

  for (let v = safeStart; v <= safeEnd; v += 1) {
    const key = `${surahNumber}:${v}`;
    const verified = QURAN_VERIFIED_VERSES[key];
    if (verified && verified.verificationStatus === 'verified') {
      result.push(verified);
    } else {
      result.push({
        surahNumber,
        verseNumber: v,
        arabicText: null,
        translations: [],
        tafseerRefs: [],
        verificationStatus: 'not_yet_added',
        sourceAttribution: null,
      });
    }
  }
  return result;
}

/**
 * Traceable Tafseer catalog — intentionally empty until qualified scholars
 * supply and approve authoritative source works.
 */
export const TAFSEER_ENTRIES: TafseerReference[] = [];

/**
 * Verified audio sources — intentionally empty until authentic, licensed
 * recitations with clear source attribution are integrated.
 */
export const QURAN_AUDIO_SOURCES: QuranAudioSource[] = [];

export function getAudioForSurah(surahNumber: number): QuranAudioSource | null {
  return (
    QURAN_AUDIO_SOURCES.find(
      (a) => a.surahNumber === surahNumber && a.status === 'verified' && Boolean(a.audioUrl),
    ) ?? null
  );
}

/**
 * Structured 6-step scholarly review workflow required before publishing any Quran material.
 */
export const QURAN_REVIEW_WORKFLOW: Array<{
  step: string;
  label: LocalizedText;
}> = [
  {
    step: '01',
    label: {
      en: 'Source acquired from an authoritative edition',
      'ur-Latn': 'Mustanad edition se asal source hasil karna',
      ur: 'مستند نسخے سے اصل ماخذ کا حصول',
      hi: 'प्रामाणिक संस्करण से मूल स्रोत प्राप्त करना',
    },
  },
  {
    step: '02',
    label: {
      en: 'Arabic text checked carefully against approved Mushaf',
      'ur-Latn': 'Asal Arabi matn ki manzoor shuda Mushaf se jaanch',
      ur: 'منظور شدہ مصحف سے عربی متن کی باریک بینی سے جانچ',
      hi: 'स्वीकृत मुसहफ़ से अरबी पाठ की सावधानीपूर्वक जाँच',
    },
  },
  {
    step: '03',
    label: {
      en: 'Translation checked with clear translator attribution',
      'ur-Latn': 'Mutarjim ki wazeh nisbat ke saath tarjume ki tasdeeq',
      ur: 'مترجم کی واضح نسبت کے ساتھ ترجمے کی تصدیق',
      hi: 'अनुवादक के स्पष्ट श्रेय सहित अनुवाद की जाँच',
    },
  },
  {
    step: '04',
    label: {
      en: 'Tafseer reviewed by a qualified Islamic scholar',
      'ur-Latn': 'Maahir aalim-e-deen se Tafseer ki tasdeeq',
      ur: 'ماہر عالمِ دین کے ذریعے تفسیر کا جائزہ',
      hi: 'योग्य इस्लामी विद्वान द्वारा तफ़्सीर की समीक्षा',
    },
  },
  {
    step: '05',
    label: {
      en: 'Arabic & recitation guidance reviewed by a qualified Quran/Arabic teacher',
      'ur-Latn': 'Qari ya Arabi ustad se talaffuz aur tajweed rehnumai ki jaanch',
      ur: 'قاری یا عربی استاد سے تلفظ و تلاوت کی رہنمائی کا جائزہ',
      hi: 'योग्य क़ुरआन/अरबी शिक्षक द्वारा उच्चारण व पाठ मार्गदर्शन की समीक्षा',
    },
  },
  {
    step: '06',
    label: {
      en: 'Approved for publication with traceable edition record',
      'ur-Latn': 'Mukammal hawala record ke saath ishaat ki manzoori',
      ur: 'قابلِ تصدیق حوالہ ریکارڈ کے ساتھ اشاعت کی منظوری',
      hi: 'सत्यापन योग्य संस्करण रिकॉर्ड सहित प्रकाशन की स्वीकृति',
    },
  },
];

/**
 * Neutral structural topics for the Quran Learning Centre.
 * Contains zero unsupported Tajweed rules or unreviewed pronunciation guidance.
 */
export const QURAN_LEARNING_TOPICS: Array<{
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  requiresTeacherReview: boolean;
}> = [
  {
    id: 'how-to-begin',
    index: '01',
    title: {
      en: 'How to Begin Reading the Quran',
      'ur-Latn': 'Quran Parhne ki Ibtida Kaise Karein',
      ur: 'قرآن پڑھنے کا آغاز کیسے کریں',
      hi: 'क़ुरआन पढ़ने की शुरुआत कैसे करें',
    },
    description: {
      en: 'Orientation module reserved for calm, step-by-step beginner guidance once approved.',
      'ur-Latn': 'Naye seekhne walon ke liye qadam ba qadam rehnumai (tasdeeq ka muntazir).',
      ur: 'نئے سیکھنے والوں کے لیے مرحلہ وار رہنمائی کا منتظر حصہ۔',
      hi: 'नए शिक्षार्थियों हेतु चरणबद्ध परिचय (समीक्षा की प्रतीक्षा में)।',
    },
    requiresTeacherReview: true,
  },
  {
    id: 'surah-structure',
    index: '02',
    title: {
      en: 'Understanding Surah Structure',
      'ur-Latn': 'Surah ki Saakht ko Samajhna',
      ur: 'سورت کی ساخت کو سمجھنا',
      hi: 'सूरह की संरचना समझना',
    },
    description: {
      en: 'How Surahs are named, ordered, and grouped for steady study.',
      'ur-Latn': 'Surahon ke naam, tarteeb aur mutale ki bunyadi samajh.',
      ur: 'سورتوں کے نام، ترتیب اور مطالعے کی بنیادی تفہیم۔',
      hi: 'सूरह के नाम, क्रम और नियमित अध्ययन की बुनियादी समझ।',
    },
    requiresTeacherReview: false,
  },
  {
    id: 'ayah-and-juz',
    index: '03',
    title: {
      en: 'Understanding Ayah and Juz',
      'ur-Latn': 'Aayat aur Juz (Para) ka Taaruf',
      ur: 'آیت اور پارہ (جزء) کا تعارف',
      hi: 'आयत और जुज़ का परिचय',
    },
    description: {
      en: 'Overview of verse numbering, Juz divisions, and locating references calmly.',
      'ur-Latn': 'Aayat number, Juz taqseem aur hawala dhoondhne ka aasan tariqa.',
      ur: 'آیات کے نمبرز، پاروں کی تقسیم اور حوالے تلاش کرنے کا تعارف۔',
      hi: 'आयत संख्या, जुज़ विभाजन और संदर्भ खोजने का सरल परिचय।',
    },
    requiresTeacherReview: false,
  },
  {
    id: 'quran-terminology',
    index: '04',
    title: {
      en: 'Basic Quran Terminology',
      'ur-Latn': 'Bunyadi Qurani Istilahaat',
      ur: 'بنیادی قرآنی اصطلاحات',
      hi: 'मूल क़ुरआनी शब्दावली',
    },
    description: {
      en: 'Glossary slot reserved for key terms reviewed under the approved scholarly methodology.',
      'ur-Latn': 'Aham Qurani istilahaat ki lughat (ilmi tasdeeq ke baad shamil hogi).',
      ur: 'اہم قرآنی اصطلاحات کی لغت جو علمی تصدیق کے بعد شامل ہوگی۔',
      hi: 'समीक्षा के बाद जोड़ी जाने वाली प्रमुख क़ुरआनी शब्दावली।',
    },
    requiresTeacherReview: true,
  },
  {
    id: 'quran-vocabulary',
    index: '05',
    title: {
      en: 'Quran Vocabulary Learning',
      'ur-Latn': 'Qurani Alfaaz aur Maani',
      ur: 'قرآنی الفاظ کا مطالعہ',
      hi: 'क़ुरआनी शब्द-भंडार अध्ययन',
    },
    description: {
      en: 'Reserved for teacher-verified Arabic root and vocabulary flashcards.',
      'ur-Latn': 'Arabi ustad se tasdeeq shuda alfaaz aur maani ke flashcards ke liye jagah.',
      ur: 'عربی استاد سے تصدیق شدہ الفاظ کے مطالعے کے لیے مختص جگہ۔',
      hi: 'योग्य अरबी शिक्षक द्वारा जाँचे गए शब्द-अर्थ अभ्यास हेतु आरक्षित स्थान।',
    },
    requiresTeacherReview: true,
  },
  {
    id: 'beginner-reading-guidance',
    index: '06',
    title: {
      en: 'Beginner-Friendly Reading Guidance',
      'ur-Latn': 'Ibtidai Qiraat ki Rehnumai',
      ur: 'ابتدائی مطالعہ و قراءت رہنمائی',
      hi: 'प्रारंभिक पठन मार्गदर्शन',
    },
    description: {
      en: 'Placeholder for technical recitation guidance — zero Tajweed rules published prior to teacher review.',
      'ur-Latn': 'Tajweed aur talaffuz rehnumai ustad ki tasdeeq se pehle shamil nahi ki gayi.',
      ur: 'تجوید و تلفظ کی رہنمائی مستند استاد کی تصدیق سے قبل شامل نہیں کی گئی۔',
      hi: 'शिक्षक समीक्षा से पूर्व कोई तजवीद या उच्चारण नियम प्रकाशित नहीं किया गया है।',
    },
    requiresTeacherReview: true,
  },
  {
    id: 'structured-pathway',
    index: '07',
    title: {
      en: 'Structured Learning Pathway',
      'ur-Latn': 'Munazzam Taleemi Rasta',
      ur: 'منظم تعلیمی راستہ',
      hi: 'व्यवस्थित अध्ययन मार्ग',
    },
    description: {
      en: 'Proposed progression from introductory orientation toward steady Surah reading and Tafseer study.',
      'ur-Latn': 'Ibtidai taaruf se Surahon ke mutale aur Tafseer tak ka mansooba-band safar.',
      ur: 'ابتدائی تعارف سے سورتوں کے مطالعے اور تفسیر تک کا منصوبہ بند سفر۔',
      hi: 'परिचय से लेकर नियमित सूरह अध्ययन और तफ़्सीर तक का प्रस्तावित क्रम।',
    },
    requiresTeacherReview: true,
  },
];
