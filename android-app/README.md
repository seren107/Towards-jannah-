# Towards Jannah — Native Android App (Kotlin + Jetpack Compose)

Genuine native Android foundation built with **Kotlin**, **Jetpack Compose**, **Material 3**, **Navigation Compose**, and **Jetpack DataStore** (no WebView, no PWA wrapper).

> **Build Status Notice**: This project was generated inside a web/Node.js workspace that does not have JDK 17, Gradle, Android SDK, or an Android Emulator installed. No `.apk` or `.aab` has been compiled here. Open this `android-app/` folder in **Android Studio** to sync Gradle, compile, preview on an emulator, and produce a signed release `.aab`.

## Open & Run in Android Studio
1. Install **Android Studio Ladybug (2024.2+)** with **Android SDK 35** and **JDK 17**.
2. Click **Open** and choose the `android-app/` directory.
3. Let Gradle sync (`gradle/libs.versions.toml` pins AGP `8.7.3`, Kotlin `2.0.21`, Compose BOM `2024.12.01`).
4. Create an AVD (Pixel 8, API 35) in **Device Manager** and press **Run**.

## Signed Release Android App Bundle (Google Play)
1. Generate an upload keystore locally (never commit it to Git):
   ```bash
   keytool -genkey -v -keystore release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias towardsjannah
   ```
2. Set environment variables (or add to `android-app/local.properties`, which is gitignored):
   - `TJ_KEYSTORE_PATH`
   - `TJ_KEYSTORE_PASSWORD`
   - `TJ_KEY_ALIAS`
   - `TJ_KEY_PASSWORD`
3. Build the signed bundle:
   ```bash
   ./gradlew :app:bundleRelease
   ```
   Output: `app/build/outputs/bundle/release/app-release.aab`
   (Or run the included `.github/workflows/android-release.yml` workflow with matching GitHub Actions secrets.)

## Bundled Offline Quran Assets
All 114 Surahs (6,236 verses, ~7.4 MB) plus `surah-index.json` and `import-report.json` are already bundled in `app/src/main/assets/quran/` from `https://api.alquran.cloud/v1` (`quran-uthmani` Arabic with `en.sahih`, `en.pickthall`, `ur.jalandhry`, and `hi.hindi` attributed translations). `QuranAssetRepository` loads them offline on `Dispatchers.IO`, and `SurahReaderScreen` renders original RTL Arabic with independent translation selection. Complete qualified scholarly verification before publishing to Google Play.
