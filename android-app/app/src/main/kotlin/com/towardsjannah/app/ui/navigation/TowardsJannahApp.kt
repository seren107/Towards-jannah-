package com.towardsjannah.app.ui.navigation

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.AutoStories
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.LocalLibrary
import androidx.compose.material.icons.outlined.MenuBook
import androidx.compose.material.icons.outlined.NightsStay
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.LayoutDirection
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.towardsjannah.app.model.LearningLanguage
import com.towardsjannah.app.model.QuranTranslationEdition
import com.towardsjannah.app.model.UserPreferences
import com.towardsjannah.app.ui.components.AtmosphericBackdrop
import com.towardsjannah.app.ui.screens.HomeScreen
import com.towardsjannah.app.ui.screens.LibraryScreen
import com.towardsjannah.app.ui.screens.ProphetsScreen
import com.towardsjannah.app.ui.screens.QuranScreen
import com.towardsjannah.app.ui.screens.RamadanScreen
import com.towardsjannah.app.ui.screens.SettingsScreen
import com.towardsjannah.app.ui.screens.SurahReaderScreen
import com.towardsjannah.app.ui.theme.AccentPreset
import com.towardsjannah.app.ui.theme.ThemeMode

sealed class AppDestination(val route: String, val label: String, val icon: ImageVector) {
    data object Home : AppDestination("home", "Home", Icons.Outlined.Home)
    data object Quran : AppDestination("quran", "Quran", Icons.Outlined.MenuBook)
    data object Library : AppDestination("library", "Library", Icons.Outlined.LocalLibrary)
    data object Prophets : AppDestination("prophets", "Prophets", Icons.Outlined.AutoStories)
    data object Ramadan : AppDestination("ramadan", "Ramadan", Icons.Outlined.NightsStay)
    data object Settings : AppDestination("settings", "Settings", Icons.Outlined.Settings)

    companion object {
        val items = listOf(Home, Quran, Library, Prophets, Ramadan, Settings)
    }
}

private const val SURAH_READER_ROUTE = "quran/surah/{surahNumber}"

@Composable
fun TowardsJannahApp(
    prefs: UserPreferences,
    onSetThemeMode: (ThemeMode) -> Unit,
    onSetAccentPreset: (AccentPreset) -> Unit,
    onSetLearningLanguage: (LearningLanguage) -> Unit,
    onSetQuranEdition: (QuranTranslationEdition) -> Unit,
    onToggleBookmark: (Int) -> Unit,
) {
    val navController = rememberNavController()
    val backStack by navController.currentBackStackEntryAsState()
    val currentRoute = backStack?.destination?.route
    val showBottomBar = currentRoute != SURAH_READER_ROUTE

    // Keep global app navigation shell in English LTR consistently
    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
        Box(modifier = Modifier.fillMaxSize()) {
            AtmosphericBackdrop()

            Scaffold(
                containerColor = Color.Transparent,
                bottomBar = {
                    if (showBottomBar) {
                        NavigationBar {
                            AppDestination.items.forEach { dest ->
                                NavigationBarItem(
                                    selected = currentRoute == dest.route,
                                    onClick = {
                                        navController.navigate(dest.route) {
                                            popUpTo(navController.graph.findStartDestination().id) {
                                                saveState = true
                                            }
                                            launchSingleTop = true
                                            restoreState = true
                                        }
                                    },
                                    icon = { Icon(dest.icon, contentDescription = dest.label) },
                                    label = {
                                        Text(
                                            text = dest.label,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis,
                                        )
                                    },
                                )
                            }
                        }
                    }
                },
            ) { innerPadding ->
                NavHost(
                    navController = navController,
                    startDestination = AppDestination.Home.route,
                    modifier = Modifier.padding(innerPadding),
                ) {
                    composable(AppDestination.Home.route) {
                        HomeScreen(
                            learningLanguage = prefs.learningLanguage,
                            onExploreQuran = { navController.navigate(AppDestination.Quran.route) },
                            onExploreLibrary = { navController.navigate(AppDestination.Library.route) },
                            onExploreProphets = { navController.navigate(AppDestination.Prophets.route) },
                        )
                    }
                    composable(AppDestination.Quran.route) {
                        QuranScreen(
                            selectedEdition = prefs.quranEdition,
                            bookmarkedSurahs = prefs.bookmarkedSurahs,
                            onSelectEdition = onSetQuranEdition,
                            onToggleBookmark = onToggleBookmark,
                            onOpenSurah = { num ->
                                navController.navigate("quran/surah/$num")
                            },
                        )
                    }
                    composable(
                        route = SURAH_READER_ROUTE,
                        arguments = listOf(navArgument("surahNumber") { type = NavType.IntType }),
                    ) { entry ->
                        val surahNumber = entry.arguments?.getInt("surahNumber") ?: 1
                        SurahReaderScreen(
                            surahNumber = surahNumber,
                            selectedEdition = prefs.quranEdition,
                            isBookmarked = prefs.bookmarkedSurahs.contains(surahNumber),
                            onSelectEdition = onSetQuranEdition,
                            onToggleBookmark = { onToggleBookmark(surahNumber) },
                            onBack = { navController.popBackStack() },
                            onOpenSurah = { next ->
                                navController.navigate("quran/surah/$next") {
                                    popUpTo(SURAH_READER_ROUTE) { inclusive = true }
                                }
                            },
                        )
                    }
                    composable(AppDestination.Library.route) {
                        LibraryScreen(learningLanguage = prefs.learningLanguage)
                    }
                    composable(AppDestination.Prophets.route) {
                        ProphetsScreen()
                    }
                    composable(AppDestination.Ramadan.route) {
                        RamadanScreen(ramadanStartNote = prefs.ramadanStartDateNote)
                    }
                    composable(AppDestination.Settings.route) {
                        SettingsScreen(
                            prefs = prefs,
                            onSetThemeMode = onSetThemeMode,
                            onSetAccentPreset = onSetAccentPreset,
                            onSetLearningLanguage = onSetLearningLanguage,
                            onSetQuranEdition = onSetQuranEdition,
                        )
                    }
                }
            }
        }
    }
}
