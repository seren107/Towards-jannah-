package com.towardsjannah.app.data

import android.content.Context
import com.towardsjannah.app.model.QuranVerse
import com.towardsjannah.app.model.ReviewStatus
import com.towardsjannah.app.model.SurahDetail
import com.towardsjannah.app.model.SurahSummary
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject

/**
 * Offline repository reading the bundled 114-Surah dataset from app/src/main/assets/quran/.
 * Source: https://api.alquran.cloud/v1 (quran-uthmani + attributed translations).
 * Uses Android's built-in org.json parser so no extra runtime dependencies are needed.
 */
class QuranAssetRepository(private val context: Context) {

    suspend fun loadSurahIndex(): List<SurahSummary> = withContext(Dispatchers.IO) {
        val raw = context.assets.open("quran/surah-index.json").bufferedReader(Charsets.UTF_8).use {
            it.readText()
        }
        val array = JSONArray(raw)
        val result = ArrayList<SurahSummary>(array.length())
        for (i in 0 until array.length()) {
            val obj = array.getJSONObject(i)
            result.add(
                SurahSummary(
                    number = obj.getInt("number"),
                    englishName = obj.getString("englishName"),
                    arabicName = obj.getString("arabicName"),
                    ayahCount = obj.getInt("numberOfAyahs"),
                    reviewStatus = parseStatus(obj.optString("reviewStatus")),
                    englishNameTranslation = obj.optString("englishNameTranslation"),
                    revelationType = obj.optString("revelationType"),
                ),
            )
        }
        result
    }

    suspend fun loadSurah(surahNumber: Int): SurahDetail = withContext(Dispatchers.IO) {
        require(surahNumber in 1..114) { "Surah number must be between 1 and 114." }
        val raw = context.assets.open("quran/surah-$surahNumber.json").bufferedReader(Charsets.UTF_8).use {
            it.readText()
        }
        val obj = JSONObject(raw)
        val versesJson = obj.getJSONArray("verses")
        val verses = ArrayList<QuranVerse>(versesJson.length())

        for (i in 0 until versesJson.length()) {
            val vObj = versesJson.getJSONObject(i)
            val transObj = vObj.optJSONObject("translations")
            val translations = mutableMapOf<String, String>()
            if (transObj != null) {
                val keys = transObj.keys()
                while (keys.hasNext()) {
                    val key = keys.next()
                    translations[key] = transObj.optString(key)
                }
            }
            verses.add(
                QuranVerse(
                    numberInSurah = vObj.getInt("numberInSurah"),
                    arabicText = vObj.getString("arabicText"),
                    translations = translations,
                ),
            )
        }

        SurahDetail(
            number = obj.getInt("number"),
            arabicName = obj.getString("arabicName"),
            englishName = obj.getString("englishName"),
            englishNameTranslation = obj.optString("englishNameTranslation"),
            revelationType = obj.optString("revelationType"),
            numberOfAyahs = obj.getInt("numberOfAyahs"),
            sourceApi = obj.optString("sourceApi", "https://api.alquran.cloud/v1"),
            arabicEdition = obj.optString("arabicEdition", "quran-uthmani"),
            reviewStatus = parseStatus(obj.optString("reviewStatus")),
            verses = verses,
        )
    }

    private fun parseStatus(raw: String): ReviewStatus = when (raw) {
        "verified" -> ReviewStatus.VERIFIED
        "pending_review" -> ReviewStatus.PENDING_REVIEW
        else -> ReviewStatus.UNDER_REVIEW
    }
}
