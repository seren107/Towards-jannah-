import type { RevelationClassification, SurahMetadata } from '../types/quran';

type CompactSurahRow = [
  number: number,
  arabicName: string,
  englishName: string,
  verseCount: number,
  revelationType: RevelationClassification,
];

/**
 * All 114 Surah index entries (Hafs verse counts, total = 6,236).
 * Surahs with notable scholarly differences regarding Meccan vs Medinan
 * classification are deliberately set to null (awaiting confirmation) so
 * unverified classifications are never asserted.
 *
 * Metadata status remains 'under_review' until verified against the
 * project's approved Mushaf edition in a future scholarly review cycle.
 */
const RAW_SURAH_INDEX: CompactSurahRow[] = [
  [1, 'الفاتحة', 'The Opening', 7, null],
  [2, 'البقرة', 'The Cow', 286, 'medinan'],
  [3, 'آل عمران', 'The Family of Imran', 200, 'medinan'],
  [4, 'النساء', 'The Women', 176, 'medinan'],
  [5, 'المائدة', 'The Table Spread', 120, 'medinan'],
  [6, 'الأنعام', 'The Cattle', 165, 'meccan'],
  [7, 'الأعراف', 'The Heights', 206, 'meccan'],
  [8, 'الأنفال', 'The Spoils of War', 75, 'medinan'],
  [9, 'التوبة', 'The Repentance', 129, 'medinan'],
  [10, 'يونس', 'Jonah', 109, 'meccan'],
  [11, 'هود', 'Hud', 123, 'meccan'],
  [12, 'يوسف', 'Joseph', 111, 'meccan'],
  [13, 'الرعد', 'The Thunder', 43, null],
  [14, 'إبراهيم', 'Abraham', 52, 'meccan'],
  [15, 'الحجر', 'The Rocky Tract', 99, 'meccan'],
  [16, 'النحل', 'The Bee', 128, 'meccan'],
  [17, 'الإسراء', 'The Night Journey', 111, 'meccan'],
  [18, 'الكهف', 'The Cave', 110, 'meccan'],
  [19, 'مريم', 'Mary', 98, 'meccan'],
  [20, 'طه', 'Ta-Ha', 135, 'meccan'],
  [21, 'الأنبياء', 'The Prophets', 112, 'meccan'],
  [22, 'الحج', 'The Pilgrimage', 78, null],
  [23, 'المؤمنون', 'The Believers', 118, 'meccan'],
  [24, 'النور', 'The Light', 64, 'medinan'],
  [25, 'الفرقان', 'The Criterion', 77, 'meccan'],
  [26, 'الشعراء', 'The Poets', 227, 'meccan'],
  [27, 'النمل', 'The Ant', 93, 'meccan'],
  [28, 'القصص', 'The Stories', 88, 'meccan'],
  [29, 'العنكبوت', 'The Spider', 69, 'meccan'],
  [30, 'الروم', 'The Romans', 60, 'meccan'],
  [31, 'لقمان', 'Luqman', 34, 'meccan'],
  [32, 'السجدة', 'The Prostration', 30, 'meccan'],
  [33, 'الأحزاب', 'The Combined Forces', 73, 'medinan'],
  [34, 'سبأ', 'Sheba', 54, 'meccan'],
  [35, 'فاطر', 'Originator', 45, 'meccan'],
  [36, 'يس', 'Ya-Sin', 83, 'meccan'],
  [37, 'الصافات', 'Those Ranged in Ranks', 182, 'meccan'],
  [38, 'ص', 'Sad', 88, 'meccan'],
  [39, 'الزمر', 'The Troops', 75, 'meccan'],
  [40, 'غافر', 'The Forgiver', 85, 'meccan'],
  [41, 'فصلت', 'Explained in Detail', 54, 'meccan'],
  [42, 'الشورى', 'The Consultation', 53, 'meccan'],
  [43, 'الزخرف', 'The Gold Adornments', 89, 'meccan'],
  [44, 'الدخان', 'The Smoke', 59, 'meccan'],
  [45, 'الجاثية', 'The Kneeling', 37, 'meccan'],
  [46, 'الأحقاف', 'The Wind-Curved Sandhills', 35, 'meccan'],
  [47, 'محمد', 'Muhammad', 38, 'medinan'],
  [48, 'الفتح', 'The Victory', 29, 'medinan'],
  [49, 'الحجرات', 'The Rooms', 18, 'medinan'],
  [50, 'ق', 'Qaf', 45, 'meccan'],
  [51, 'الذاريات', 'The Winnowing Winds', 60, 'meccan'],
  [52, 'الطور', 'The Mount', 49, 'meccan'],
  [53, 'النجم', 'The Star', 62, 'meccan'],
  [54, 'القمر', 'The Moon', 55, 'meccan'],
  [55, 'الرحمن', 'The Most Merciful', 78, null],
  [56, 'الواقعة', 'The Inevitable', 96, 'meccan'],
  [57, 'الحديد', 'The Iron', 29, 'medinan'],
  [58, 'المجادلة', 'The Pleading Woman', 22, 'medinan'],
  [59, 'الحشر', 'The Exile', 24, 'medinan'],
  [60, 'الممتحنة', 'She That Is Examined', 13, 'medinan'],
  [61, 'الصف', 'The Ranks', 14, null],
  [62, 'الجمعة', 'Friday', 11, 'medinan'],
  [63, 'المنافقون', 'The Hypocrites', 11, 'medinan'],
  [64, 'التغابن', 'The Mutual Disillusion', 18, null],
  [65, 'الطلاق', 'The Divorce', 12, 'medinan'],
  [66, 'التحريم', 'The Prohibition', 12, 'medinan'],
  [67, 'الملك', 'The Sovereignty', 30, 'meccan'],
  [68, 'القلم', 'The Pen', 52, 'meccan'],
  [69, 'الحاقة', 'The Reality', 52, 'meccan'],
  [70, 'المعارج', 'The Ascending Stairways', 44, 'meccan'],
  [71, 'نوح', 'Noah', 28, 'meccan'],
  [72, 'الجن', 'The Jinn', 28, 'meccan'],
  [73, 'المزمل', 'The Enshrouded One', 20, 'meccan'],
  [74, 'المدثر', 'The Cloaked One', 56, 'meccan'],
  [75, 'القيامة', 'The Resurrection', 40, 'meccan'],
  [76, 'الإنسان', 'Man', 31, null],
  [77, 'المرسلات', 'The Emissaries', 50, 'meccan'],
  [78, 'النبأ', 'The Tidings', 40, 'meccan'],
  [79, 'النازعات', 'Those Who Pull Out', 46, 'meccan'],
  [80, 'عبس', 'He Frowned', 42, 'meccan'],
  [81, 'التكوير', 'The Overthrowing', 29, 'meccan'],
  [82, 'الإنفطار', 'The Cleaving', 19, 'meccan'],
  [83, 'المطففين', 'The Defrauding', 36, null],
  [84, 'الإنشقاق', 'The Sundering', 25, 'meccan'],
  [85, 'البروج', 'The Constellations', 22, 'meccan'],
  [86, 'الطارق', 'The Nightcomer', 17, 'meccan'],
  [87, 'الأعلى', 'The Most High', 19, 'meccan'],
  [88, 'الغاشية', 'The Overwhelming', 26, 'meccan'],
  [89, 'الفجر', 'The Dawn', 30, 'meccan'],
  [90, 'البلد', 'The City', 20, 'meccan'],
  [91, 'الشمس', 'The Sun', 15, 'meccan'],
  [92, 'الليل', 'The Night', 21, 'meccan'],
  [93, 'الضحى', 'The Morning Hours', 11, 'meccan'],
  [94, 'الشرح', 'The Relief', 8, 'meccan'],
  [95, 'التين', 'The Fig', 8, 'meccan'],
  [96, 'العلق', 'The Clot', 19, 'meccan'],
  [97, 'القدر', 'The Power', 5, null],
  [98, 'البينة', 'The Clear Proof', 8, null],
  [99, 'الزلزلة', 'The Earthquake', 8, null],
  [100, 'العاديات', 'The Coursers', 11, 'meccan'],
  [101, 'القارعة', 'The Calamity', 11, 'meccan'],
  [102, 'التكاثر', 'The Rivalry in World Increase', 8, 'meccan'],
  [103, 'العصر', 'The Declining Day', 3, 'meccan'],
  [104, 'الهمزة', 'The Traducer', 9, 'meccan'],
  [105, 'الفيل', 'The Elephant', 5, 'meccan'],
  [106, 'قريش', 'Quraysh', 4, 'meccan'],
  [107, 'الماعون', 'The Small Kindnesses', 7, null],
  [108, 'الكوثر', 'The Abundance', 3, 'meccan'],
  [109, 'الكافرون', 'The Disbelievers', 6, 'meccan'],
  [110, 'النصر', 'The Divine Support', 3, 'medinan'],
  [111, 'المسد', 'The Palm Fiber', 5, 'meccan'],
  [112, 'الإخلاص', 'The Sincerity', 4, null],
  [113, 'الفلق', 'The Daybreak', 5, null],
  [114, 'الناس', 'Mankind', 6, null],
];

export const QURAN_SURAHS: SurahMetadata[] = RAW_SURAH_INDEX.map(
  ([number, arabicName, englishName, verseCount, revelationType]) => ({
    number,
    arabicName,
    englishName,
    // Transliteration intentionally left null until reviewed by a qualified Arabic teacher.
    transliteration: null,
    transliterationVerified: false,
    verseCount,
    revelationType,
    metadataStatus: 'under_review',
    sourceEditionNote: 'Index awaiting formal confirmation against approved Mushaf edition.',
  }),
);

export const TOTAL_SURAHS = QURAN_SURAHS.length;
export const TOTAL_VERSES_HAFS = QURAN_SURAHS.reduce((sum, s) => sum + s.verseCount, 0);

export function getSurahByNumber(num: number): SurahMetadata | undefined {
  return QURAN_SURAHS.find((s) => s.number === num);
}

/**
 * Parses verse reference strings such as "2:255" or "36:1" into structured coordinates.
 */
export function parseVerseReference(
  input: string,
): { surahNumber: number; verseNumber: number } | null {
  const match = input.trim().match(/^(\d{1,3})\s*[:.]\s*(\d{1,3})$/);
  if (!match) return null;
  const surahNumber = Number(match[1]);
  const verseNumber = Number(match[2]);
  const surah = getSurahByNumber(surahNumber);
  if (!surah) return null;
  if (verseNumber < 1 || verseNumber > surah.verseCount) return null;
  return { surahNumber, verseNumber };
}
