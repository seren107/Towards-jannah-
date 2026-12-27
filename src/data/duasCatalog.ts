import type { DuaCategory, DuaEntry } from '../types/duas';

/**
 * All 15 requested Duas & Adhkar categories.
 * Strictly zero invented Arabic duas, Hadith references, reward claims, or transliterations.
 */
export const DUA_CATEGORIES: DuaCategory[] = [
  {
    id: 'quranic-duas',
    slug: 'quranic-duas',
    index: '01',
    title: { en: 'Quranic Duas', 'ur-Latn': 'Qurani Duain', ur: 'قرآنی دعائیں', hi: 'क़ुरआनी दुआएँ' },
    description: {
      en: 'Reserved for verified supplications sourced directly from approved Mushaf editions.',
      'ur-Latn': 'Manzoor shuda Mushaf se li gayi tasdeeq shuda Qurani duaon ke liye.',
      ur: 'منظور شدہ مصحف سے لی گئی تصدیق شدہ قرآنی دعاؤں کے لیے۔',
      hi: 'स्वीकृत मुसहफ़ से ली गई सत्यापित क़ुरआनी दुआओं के लिए आरक्षित।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'hadith-based-duas',
    slug: 'hadith-based-duas',
    index: '02',
    title: { en: 'Hadith-Based Duas', 'ur-Latn': 'Hadith ki Duain', ur: 'حدیث سے ماخوذ دعائیں', hi: 'हदीस-आधारित दुआएँ' },
    description: {
      en: 'Reserved for authenticated prophetic supplications with traceable collection references.',
      'ur-Latn': 'Mustanad hawalon ke saath tasdeeq shuda nabawi duaon ke liye.',
      ur: 'مستند حوالوں کے ساتھ تصدیق شدہ نبوی دعاؤں کے لیے۔',
      hi: 'सत्यापित संदर्भों सहित प्रामाणिक दुआओं के लिए आरक्षित।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'morning-adhkar',
    slug: 'morning-adhkar',
    index: '03',
    title: { en: 'Morning Adhkar', 'ur-Latn': 'Subah ke Azkar', ur: 'صبح کے اذکار', hi: 'सुबह के अज़कार' },
    description: {
      en: 'Calm reading slots reserved for verified morning remembrances.',
      'ur-Latn': 'Tasdeeq shuda subah ke azkar ke liye pur-sukoon jagah.',
      ur: 'تصدیق شدہ صبح کے اذکار کے لیے پُرسکون خانے۔',
      hi: 'सत्यापित प्रातः अज़कार हेतु शांत पठन स्थान।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'evening-adhkar',
    slug: 'evening-adhkar',
    index: '04',
    title: { en: 'Evening Adhkar', 'ur-Latn': 'Sham ke Azkar', ur: 'شام کے اذکار', hi: 'शाम के अज़कार' },
    description: {
      en: 'Calm reading slots reserved for verified evening remembrances.',
      'ur-Latn': 'Tasdeeq shuda sham ke azkar ke liye pur-sukoon jagah.',
      ur: 'تصدیق شدہ شام کے اذکار کے لیے پُرسکون خانے۔',
      hi: 'सत्यापित सायं अज़कार हेतु शांत पठन स्थान।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'daily-life-duas',
    slug: 'daily-life-duas',
    index: '05',
    title: { en: 'Daily Life Duas', 'ur-Latn': 'Rozmarra Duain', ur: 'روزمرہ زندگی کی دعائیں', hi: 'दैनिक जीवन की दुआएँ' },
    description: {
      en: 'Verified supplications for everyday household routines awaiting scholarly review.',
      'ur-Latn': 'Rozmarra gharelu mamoolat ki tasdeeq shuda duaon ke liye.',
      ur: 'روزمرہ معمولات کی تصدیق شدہ دعاؤں کے لیے۔',
      hi: 'दैनिक दिनचर्या से जुड़ी सत्यापित दुआओं हेतु आरक्षित।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'sleeping-and-waking',
    slug: 'sleeping-and-waking',
    index: '06',
    title: { en: 'Sleeping and Waking', 'ur-Latn': 'Sona aur Jagna', ur: 'سونے اور جاگنے کی دعائیں', hi: 'सोने और जागने की दुआएँ' },
    description: {
      en: 'Structured placeholder for verified night and waking supplications.',
      'ur-Latn': 'Sone aur jagne ki tasdeeq shuda duaon ke liye makhsoos.',
      ur: 'سونے اور جاگنے کی تصدیق شدہ دعاؤں کے لیے مختص۔',
      hi: 'सोने और जागने की सत्यापित दुआओं हेतु आरक्षित।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'eating-and-drinking',
    slug: 'eating-and-drinking',
    index: '07',
    title: { en: 'Eating and Drinking', 'ur-Latn': 'Khana aur Peena', ur: 'کھانے اور پینے کی دعائیں', hi: 'खान-पान की दुआएँ' },
    description: {
      en: 'Reserved for sourced mealtime supplications pending Arabic teacher review.',
      'ur-Latn': 'Khaane peene ki mustanad duaon ke liye (Arabi jaanch baaqi).',
      ur: 'کھانے پینے کی مستند دعاؤں کے لیے (عربی جائزہ باقی)۔',
      hi: 'भोजन से जुड़ी प्रामाणिक दुआओं हेतु आरक्षित।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'travel-duas',
    slug: 'travel-duas',
    index: '08',
    title: { en: 'Travel Duas', 'ur-Latn': 'Safar ki Duain', ur: 'سفر کی دعائیں', hi: 'यात्रा की दुआएँ' },
    description: {
      en: 'Placeholder for verified journey supplications with exact citations.',
      'ur-Latn': 'Safar ki tasdeeq shuda duaon aur hawalon ke liye.',
      ur: 'سفر کی تصدیق شدہ دعاؤں اور حوالوں کے لیے۔',
      hi: 'सटीक संदर्भ सहित यात्रा की सत्यापित दुआओं हेतु।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'protection-duas',
    slug: 'protection-duas',
    index: '09',
    title: { en: 'Protection Duas', 'ur-Latn': 'Hifazat ki Duain', ur: 'حفاظت کی دعائیں', hi: 'सुरक्षा की दुआएँ' },
    description: {
      en: 'Reserved for authenticated seeking-refuge supplications without unverified reward claims.',
      'ur-Latn': 'Mustanad hifazat ki duaon ke liye (baghair ghair-tasdeeq fawaid ke).',
      ur: 'مستند حفاظت کی دعاؤں کے لیے (بغیر غیر مصدقہ فضائل کے)۔',
      hi: 'बिना असत्यापित दावों के प्रामाणिक दुआओं हेतु आरक्षित।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'forgiveness-repentance',
    slug: 'forgiveness-repentance',
    index: '10',
    title: { en: 'Forgiveness and Repentance', 'ur-Latn': 'Maghfirat aur Tauba', ur: 'مغفرت اور توبہ', hi: 'क्षमा और तौबा' },
    description: {
      en: 'Structured index awaiting verified supplications of repentance and forgiveness.',
      'ur-Latn': 'Istighfar aur tauba ki tasdeeq shuda duaon ke liye.',
      ur: 'استغفار اور توبہ کی تصدیق شدہ دعاؤں کے لیے۔',
      hi: 'तौबा और क्षमा की सत्यापित दुआओं हेतु आरक्षित।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'salah-related-duas',
    slug: 'salah-related-duas',
    index: '11',
    title: { en: 'Salah-Related Duas', 'ur-Latn': 'Namaz ki Duain', ur: 'نماز سے متعلق دعائیں', hi: 'नमाज़ से जुड़ी दुआएँ' },
    description: {
      en: 'Reserved for verified prayer supplications reviewed under approved methodology.',
      'ur-Latn': 'Manzoor shuda manhaj ke tehat namaz ki tasdeeq shuda duaon ke liye.',
      ur: 'منظور شدہ منہج کے تحت نماز کی تصدیق شدہ دعاؤں کے لیے۔',
      hi: 'स्वीकृत कार्यप्रणाली के तहत सत्यापित नमाज़ दुआओं हेतु।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'ramadan-duas',
    slug: 'ramadan-duas',
    index: '12',
    title: { en: 'Ramadan Duas', 'ur-Latn': 'Ramadan ki Duain', ur: 'رمضان کی دعائیں', hi: 'रमज़ान की दुआएँ' },
    description: {
      en: 'Reserved for verified seasonal supplications with clear source attribution.',
      'ur-Latn': 'Mustanad hawalon ke saath Ramadan ki tasdeeq shuda duaon ke liye.',
      ur: 'مستند حوالوں کے ساتھ رمضان کی تصدیق شدہ دعاؤں کے لیے۔',
      hi: 'सत्यापित संदर्भ सहित रमज़ान की दुआओं हेतु।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'jummah-duas',
    slug: 'jummah-duas',
    index: '13',
    title: { en: 'Jummah Duas', 'ur-Latn': 'Jummah ki Duain', ur: 'جمعہ کی دعائیں', hi: 'जुमा की दुआएँ' },
    description: {
      en: 'Placeholder for verified Friday supplications reviewed by qualified scholars.',
      'ur-Latn': 'Ulama se tasdeeq shuda Jummah ki duaon ke liye.',
      ur: 'علماء سے تصدیق شدہ جمعہ کی دعاؤں کے لیے۔',
      hi: 'विद्वानों द्वारा समीक्षित शुक्रवार की दुआओं हेतु।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'difficult-situations',
    slug: 'difficult-situations',
    index: '14',
    title: { en: 'Duas for Difficult Situations', 'ur-Latn': 'Mushkil Halaat ki Duain', ur: 'مشکل حالات کی دعائیں', hi: 'कठिन परिस्थितियों की दुआएँ' },
    description: {
      en: 'Calm shelf reserved for verified supplications in hardship without guaranteed-outcome claims.',
      'ur-Latn': 'Pareshani aur mushkil waqt ki mustanad duaon ke liye.',
      ur: 'مشکل وقت کی مستند دعاؤں کے لیے (بغیر بے بنیاد دعووں کے)۔',
      hi: 'कठिन समय की प्रामाणिक दुआओं हेतु आरक्षित।',
    },
    status: 'not_yet_added',
  },
  {
    id: 'other-verified',
    slug: 'other-verified',
    index: '15',
    title: { en: 'Other Verified Authentic Supplications', 'ur-Latn': 'Digar Mustanad Duain', ur: 'دیگر مستند دعائیں', hi: 'अन्य सत्यापित प्रामाणिक दुआएँ' },
    description: {
      en: 'General placeholder for additional scholar-approved supplications.',
      'ur-Latn': 'Mazeed ulama se manzoor shuda duaon ke liye jagah.',
      ur: 'مزید علماء سے منظور شدہ دعاؤں کے لیے جگہ۔',
      hi: 'अतिरिक्त विद्वान-स्वीकृत दुआओं हेतु आरक्षित स्थान।',
    },
    status: 'not_yet_added',
  },
];

/**
 * Intentionally empty — zero fabricated Arabic duas or transliterations.
 */
export const VERIFIED_DUA_ENTRIES: DuaEntry[] = [];

export function findDuaCategory(slug: string): DuaCategory | undefined {
  return DUA_CATEGORIES.find((c) => c.slug === slug);
}
