package com.towardsjannah.app.data

import com.towardsjannah.app.model.LearningLanguage
import com.towardsjannah.app.model.LibraryCategory
import com.towardsjannah.app.model.ProphetSummary
import com.towardsjannah.app.model.SurahSummary

/**
 * Foundation catalog preserving authentic Surah numbering and verified references.
 * Full verified Uthmani Quran JSON and scholar-reviewed Hadith/Tafseer bundles should
 * be imported from traceable sources (e.g., bundled verified assets or AlQuran Cloud API)
 * rather than invented inline.
 */
object ContentCatalog {

    val featuredSurahs = listOf(
        SurahSummary(1, "Al-Fatihah", "سُورَةُ ٱلْفَاتِحَةِ", 7),
        SurahSummary(2, "Al-Baqarah", "سُورَةُ البَقَرَةِ", 286),
        SurahSummary(12, "Yusuf", "سُورَةُ يُوسُفَ", 111),
        SurahSummary(18, "Al-Kahf", "سُورَةُ الكَهْفِ", 110),
        SurahSummary(19, "Maryam", "سُورَةُ مَرْيَمَ", 98),
        SurahSummary(36, "Ya-Sin", "سُورَةُ يسٓ", 83),
        SurahSummary(55, "Ar-Rahman", "سُورَةُ الرَّحْمَٰنِ", 78),
        SurahSummary(67, "Al-Mulk", "سُورَةُ المُلْكِ", 30),
        SurahSummary(93, "Ad-Duhaa", "سُورَةُ الضُّحَىٰ", 11),
        SurahSummary(112, "Al-Ikhlas", "سُورَةُ الإِخْلَاصِ", 4),
        SurahSummary(113, "Al-Falaq", "سُورَةُ الفَلَقِ", 5),
        SurahSummary(114, "An-Nas", "سُورَةُ النَّاسِ", 6),
    )

    val libraryCategories = listOf(
        LibraryCategory("quran", "Quran & Translations", "قرآن اور تراجم", "القرآن الكريم والترجمات", "Original Arabic preserved verbatim with attributed translations."),
        LibraryCategory("tafseer", "Tafseer", "تفسیر", "التفسير", "Structured commentary awaiting scholarly review."),
        LibraryCategory("hadith", "Hadith", "حدیث", "الحديث النبوي", "Collections and grading templates pending authentication."),
        LibraryCategory("sunnah", "Sunnah", "سنت", "السنة النبوية", "Daily prophetic etiquette and verified manners."),
        LibraryCategory("duas", "Duas & Azkaar", "دعائیں اور اذکار", "الأدعية والأذكار", "Morning, evening, and daily supplications with source slots."),
        LibraryCategory("worship", "Salah, Wudu & Ghusl", "نماز، وضو اور غسل", "الصلاة والوضوء والغسل", "Structured step-by-step worship guides."),
        LibraryCategory("seerah", "Seerah & History", "سیرت اور تاریخ", "السيرة والتاريخ", "Prophetic biography and historical milestones."),
    )

    val prophets = listOf(
        ProphetSummary("adam", "Prophet Adam", "عليه السلام", "آدم", "Al-Baqarah 2:30–37"),
        ProphetSummary("nuh", "Prophet Nuh", "عليه السلام", "نوح", "Nuh 71:1–28"),
        ProphetSummary("ibrahim", "Prophet Ibrahim", "عليه السلام", "إبراهيم", "Al-Baqarah 2:125–129"),
        ProphetSummary("ismail", "Prophet Ismail", "عليه السلام", "إسماعيل", "Maryam 19:54–55"),
        ProphetSummary("yusuf", "Prophet Yusuf", "عليه السلام", "يوسف", "Yusuf 12:1–111"),
        ProphetSummary("musa", "Prophet Musa", "عليه السلام", "موسى", "Ta-Ha 20:25–44"),
        ProphetSummary("yunus", "Prophet Yunus", "عليه السلام", "يونس", "Al-Anbiya 21:87–88"),
        ProphetSummary("dawud", "Prophet Dawud", "عليه السلام", "داود", "Sad 38:17–26"),
        ProphetSummary("sulayman", "Prophet Sulayman", "عليه السلام", "سليمان", "An-Naml 27:15–19"),
        ProphetSummary("isa", "Prophet Isa", "عليه السلام", "عيسى", "Maryam 19:27–36"),
        ProphetSummary("muhammad", "Prophet Muhammad", "ﷺ", "محمد", "Al-Anbiya 21:107"),
    )

    fun heroHeading(language: LearningLanguage): String = when (language) {
        LearningLanguage.URDU -> "سکون کی طرف ایک سفر۔"
        LearningLanguage.ARABIC -> "رحلة نحو السكينة والسلام."
        LearningLanguage.HINDI -> "शांति की ओर एक यात्रा।"
        LearningLanguage.ROMAN_URDU -> "Sukoon ki taraf aik safar."
        else -> "A journey towards peace."
    }

    fun heroSubtitle(language: LearningLanguage): String = when (language) {
        LearningLanguage.URDU -> "اسلام سیکھیں۔ قرآن دریافت کریں۔ اللہ سے اپنا تعلق مضبوط کریں۔"
        LearningLanguage.ARABIC -> "تعلّم الإسلام. استكشف القرآن الكريم. قوّي صلتك بالله."
        LearningLanguage.HINDI -> "इस्लाम सीखें। क़ुरआन को जानें। अल्लाह से अपना रिश्ता मज़बूत करें।"
        LearningLanguage.ROMAN_URDU -> "Islam seekhein. Quran explore karein. Allah se apna rishta mazboot karein."
        else -> "Learn Islam. Explore the Quran. Strengthen your connection with Allah."
    }
}
