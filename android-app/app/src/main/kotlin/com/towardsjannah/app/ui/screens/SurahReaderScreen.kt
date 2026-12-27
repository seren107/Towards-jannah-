package com.towardsjannah.app.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.Bookmark
import androidx.compose.material.icons.outlined.BookmarkBorder
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.towardsjannah.app.data.QuranAssetRepository
import com.towardsjannah.app.model.QuranTranslationEdition
import com.towardsjannah.app.model.SurahDetail

private const val BISMILLAH_TEXT = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun SurahReaderScreen(
    surahNumber: Int,
    selectedEdition: QuranTranslationEdition,
    isBookmarked: Boolean,
    onSelectEdition: (QuranTranslationEdition) -> Unit,
    onToggleBookmark: () -> Unit,
    onBack: () -> Unit,
    onOpenSurah: (Int) -> Unit,
) {
    val context = LocalContext.current
    val repository = remember(context) { QuranAssetRepository(context.applicationContext) }

    var surah by remember(surahNumber) { mutableStateOf<SurahDetail?>(null) }
    var errorMessage by remember(surahNumber) { mutableStateOf<String?>(null) }
    var isLoading by remember(surahNumber) { mutableStateOf(true) }

    LaunchedEffect(surahNumber) {
        isLoading = true
        errorMessage = null
        try {
            surah = repository.loadSurah(surahNumber)
        } catch (err: Exception) {
            errorMessage = err.message ?: "Unable to load Surah $surahNumber."
            surah = null
        } finally {
            isLoading = false
        }
    }

    Column(modifier = Modifier.fillMaxSize()) {
        // Top navigation bar inside reader
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 8.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                IconButton(onClick = onBack) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                        contentDescription = "Back to Surahs",
                    )
                }
                Text(
                    text = surah?.let { "${it.number}. ${it.englishName}" } ?: "Surah $surahNumber",
                    style = MaterialTheme.typography.titleMedium,
                )
            }
            IconButton(onClick = onToggleBookmark) {
                Icon(
                    imageVector = if (isBookmarked) Icons.Filled.Bookmark else Icons.Outlined.BookmarkBorder,
                    contentDescription = if (isBookmarked) "Remove bookmark" else "Bookmark Surah",
                    tint = MaterialTheme.colorScheme.primary,
                )
            }
        }
        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)

        when {
            isLoading -> {
                Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    CircularProgressIndicator()
                }
            }
            errorMessage != null -> {
                Box(
                    modifier = Modifier.fillMaxSize().padding(24.dp),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(
                        text = errorMessage ?: "Error loading Surah.",
                        style = MaterialTheme.typography.bodyLarge,
                        color = MaterialTheme.colorScheme.error,
                    )
                }
            }
            surah != null -> {
                val loaded = surah!!
                LazyColumn(
                    modifier = Modifier.fillMaxSize().padding(horizontal = 18.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    item {
                        Card(
                            modifier = Modifier.fillMaxWidth().padding(top = 14.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        ) {
                            Column(
                                modifier = Modifier.fillMaxWidth().padding(20.dp),
                                horizontalAlignment = Alignment.CenterHorizontally,
                                verticalArrangement = Arrangement.spacedBy(6.dp),
                            ) {
                                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                                    Text(
                                        text = loaded.arabicName,
                                        style = MaterialTheme.typography.headlineMedium,
                                        color = MaterialTheme.colorScheme.primary,
                                        textAlign = TextAlign.Center,
                                    )
                                }
                                Text(
                                    text = "${loaded.englishName} · ${loaded.englishNameTranslation}",
                                    style = MaterialTheme.typography.titleMedium,
                                    textAlign = TextAlign.Center,
                                )
                                Text(
                                    text = "${loaded.revelationType} · ${loaded.numberOfAyahs} verses · ${loaded.reviewStatus.label}",
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    textAlign = TextAlign.Center,
                                )
                                Spacer(modifier = Modifier.height(6.dp))
                                FlowRow(
                                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                                    verticalArrangement = Arrangement.spacedBy(4.dp),
                                ) {
                                    QuranTranslationEdition.entries.forEach { edition ->
                                        val shortLabel = when (edition) {
                                            QuranTranslationEdition.SAHEEH -> "EN · Saheeh"
                                            QuranTranslationEdition.PICKTHALL -> "EN · Pickthall"
                                            QuranTranslationEdition.JALANDHRY -> "Urdu"
                                            QuranTranslationEdition.NADWI -> "Hindi"
                                        }
                                        FilterChip(
                                            selected = edition == selectedEdition,
                                            onClick = { onSelectEdition(edition) },
                                            label = { Text(shortLabel) },
                                        )
                                    }
                                }
                                Text(
                                    text = "Source: ${loaded.arabicEdition} + ${selectedEdition.translator}",
                                    style = MaterialTheme.typography.labelMedium,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    textAlign = TextAlign.Center,
                                )
                            }
                        }
                    }

                    // Show Bismillah for every Surah except Surah 1 (already verse 1) and Surah 9 (At-Tawbah)
                    if (loaded.number != 1 && loaded.number != 9) {
                        item {
                            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                                Text(
                                    text = BISMILLAH_TEXT,
                                    modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp),
                                    fontSize = 24.sp,
                                    lineHeight = 40.sp,
                                    textAlign = TextAlign.Center,
                                    color = MaterialTheme.colorScheme.primary,
                                )
                            }
                        }
                    }

                    items(loaded.verses, key = { it.numberInSurah }) { verse ->
                        val translation = verse.translations[selectedEdition.id]
                            ?: "Translation not available for this edition."
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        ) {
                            Column(
                                modifier = Modifier.fillMaxWidth().padding(16.dp),
                                verticalArrangement = Arrangement.spacedBy(10.dp),
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically,
                                ) {
                                    Text(
                                        text = "${loaded.number}:${verse.numberInSurah}",
                                        style = MaterialTheme.typography.labelLarge,
                                        fontWeight = FontWeight.SemiBold,
                                        color = MaterialTheme.colorScheme.primary,
                                    )
                                }
                                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                                    Text(
                                        text = verse.arabicText,
                                        modifier = Modifier.fillMaxWidth(),
                                        fontSize = 24.sp,
                                        lineHeight = 42.sp,
                                        textAlign = TextAlign.Start,
                                        color = MaterialTheme.colorScheme.onSurface,
                                    )
                                }
                                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                                CompositionLocalProvider(LocalLayoutDirection provides selectedEdition.direction) {
                                    Text(
                                        text = translation,
                                        modifier = Modifier.fillMaxWidth(),
                                        style = MaterialTheme.typography.bodyLarge,
                                        lineHeight = 26.sp,
                                        textAlign = TextAlign.Start,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                                    )
                                }
                            }
                        }
                    }

                    item {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(top = 8.dp, bottom = 28.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                        ) {
                            if (loaded.number > 1) {
                                TextButton(onClick = { onOpenSurah(loaded.number - 1) }) {
                                    Icon(
                                        imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                                        contentDescription = null,
                                    )
                                    Text("  Surah ${loaded.number - 1}")
                                }
                            } else {
                                Spacer(modifier = Modifier.height(1.dp))
                            }
                            if (loaded.number < 114) {
                                TextButton(onClick = { onOpenSurah(loaded.number + 1) }) {
                                    Text("Surah ${loaded.number + 1}  ")
                                    Icon(
                                        imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                                        contentDescription = null,
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
