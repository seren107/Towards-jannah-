package com.towardsjannah.app.ui.screens

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Bookmark
import androidx.compose.material.icons.outlined.BookmarkBorder
import androidx.compose.material.icons.outlined.Close
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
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
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.towardsjannah.app.data.ContentCatalog
import com.towardsjannah.app.data.QuranAssetRepository
import com.towardsjannah.app.model.QuranTranslationEdition
import com.towardsjannah.app.model.SurahSummary

private enum class SurahFilter(val label: String) {
    ALL("All (114)"),
    MECCAN("Meccan"),
    MEDINAN("Medinan"),
    SAVED("Saved"),
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun QuranScreen(
    selectedEdition: QuranTranslationEdition,
    bookmarkedSurahs: Set<Int>,
    onSelectEdition: (QuranTranslationEdition) -> Unit,
    onToggleBookmark: (Int) -> Unit,
    onOpenSurah: (Int) -> Unit,
) {
    val context = LocalContext.current
    val repository = remember(context) { QuranAssetRepository(context.applicationContext) }

    var allSurahs by remember { mutableStateOf<List<SurahSummary>>(emptyList()) }
    var isLoading by remember { mutableStateOf(true) }
    var searchQuery by remember { mutableStateOf("") }
    var activeFilter by remember { mutableStateOf(SurahFilter.ALL) }

    LaunchedEffect(Unit) {
        try {
            allSurahs = repository.loadSurahIndex()
        } catch (_: Exception) {
            allSurahs = ContentCatalog.featuredSurahs
        } finally {
            isLoading = false
        }
    }

    val visibleSurahs = remember(allSurahs, searchQuery, activeFilter, bookmarkedSurahs) {
        val q = searchQuery.trim().lowercase()
        allSurahs.filter { surah ->
            val matchesFilter = when (activeFilter) {
                SurahFilter.ALL -> true
                SurahFilter.MECCAN -> surah.revelationType.equals("Meccan", ignoreCase = true)
                SurahFilter.MEDINAN -> surah.revelationType.equals("Medinan", ignoreCase = true)
                SurahFilter.SAVED -> bookmarkedSurahs.contains(surah.number)
            }
            val matchesQuery = q.isEmpty() ||
                surah.englishName.lowercase().contains(q) ||
                surah.englishNameTranslation.lowercase().contains(q) ||
                surah.arabicName.contains(q) ||
                surah.number.toString() == q
            matchesFilter && matchesQuery
        }
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(horizontal = 20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        item {
            Column(
                modifier = Modifier.padding(top = 20.dp, bottom = 6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp),
            ) {
                Text("Quran (114 Surahs)", style = MaterialTheme.typography.headlineMedium)
                Text(
                    text = "All 114 Surahs bundled offline. Original Uthmani Arabic is never replaced; choose your preferred attributed translation independently.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
        }

        item {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text("Translation Edition", style = MaterialTheme.typography.titleMedium)
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalArrangement = Arrangement.spacedBy(4.dp),
                ) {
                    QuranTranslationEdition.entries.forEach { edition ->
                        FilterChip(
                            selected = edition == selectedEdition,
                            onClick = { onSelectEdition(edition) },
                            label = { Text(edition.label) },
                        )
                    }
                }
                Text(
                    text = "Active attribution: ${selectedEdition.translator} (${selectedEdition.id})",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.primary,
                )
            }
        }

        item {
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true,
                placeholder = { Text("Search Surah name, meaning, or number (1–114)") },
                leadingIcon = {
                    Icon(imageVector = Icons.Outlined.Search, contentDescription = null)
                },
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        IconButton(onClick = { searchQuery = "" }) {
                            Icon(imageVector = Icons.Outlined.Close, contentDescription = "Clear search")
                        }
                    }
                },
            )
        }

        item {
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp),
            ) {
                SurahFilter.entries.forEach { filter ->
                    val label = if (filter == SurahFilter.SAVED) {
                        "Saved (${bookmarkedSurahs.size})"
                    } else {
                        filter.label
                    }
                    FilterChip(
                        selected = activeFilter == filter,
                        onClick = { activeFilter = filter },
                        label = { Text(label) },
                    )
                }
            }
        }

        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Text("Dataset Status: Bundled Offline · Under Scholarly Review", style = MaterialTheme.typography.titleMedium)
                    Text(
                        text = "6,236 verses imported from api.alquran.cloud/v1 (quran-uthmani + Saheeh International, Pickthall, Jalandhry, Nadwi & Khan). Complete scholarly review before store release.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
            }
        }

        if (isLoading) {
            item {
                Box(
                    modifier = Modifier.fillMaxWidth().padding(32.dp),
                    contentAlignment = Alignment.Center,
                ) {
                    CircularProgressIndicator()
                }
            }
        } else if (visibleSurahs.isEmpty()) {
            item {
                Text(
                    text = "No Surahs match your search or filter.",
                    modifier = Modifier.padding(vertical = 24.dp),
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
        } else {
            items(visibleSurahs, key = { it.number }) { surah ->
                val isSaved = bookmarkedSurahs.contains(surah.number)
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onOpenSurah(surah.number) },
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth().padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween,
                    ) {
                        Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                            Text(
                                text = "${surah.number}. ${surah.englishName}",
                                style = MaterialTheme.typography.titleMedium,
                            )
                            val subtitle = buildString {
                                if (surah.englishNameTranslation.isNotBlank()) {
                                    append(surah.englishNameTranslation)
                                    append(" · ")
                                }
                                append("${surah.ayahCount} ayahs")
                                if (surah.revelationType.isNotBlank()) {
                                    append(" · ${surah.revelationType}")
                                }
                            }
                            Text(
                                text = subtitle,
                                style = MaterialTheme.typography.bodyMedium,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                            )
                        }
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                            Text(
                                text = surah.arabicName,
                                style = MaterialTheme.typography.titleLarge,
                                color = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.padding(horizontal = 8.dp),
                            )
                        }
                        IconButton(onClick = { onToggleBookmark(surah.number) }) {
                            Icon(
                                imageVector = if (isSaved) Icons.Filled.Bookmark else Icons.Outlined.BookmarkBorder,
                                contentDescription = if (isSaved) "Remove bookmark" else "Bookmark Surah",
                                tint = MaterialTheme.colorScheme.primary,
                            )
                        }
                    }
                }
            }
        }
    }
}
