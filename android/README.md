# Atlante Android SDK

Native Kotlin catalog reader and looping MP4 player. No real-time 3D or third-party media decoder. API 23+, compilation uses JDK 17, Android SDK 35 and Gradle 8.9.

## Depend on the library

Download the [compiled AAR](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-Android-0.3.0.aar) (23,538 bytes), place it in your app's `libs/` folder, and add:

```kotlin
dependencies {
    implementation(files("libs/Atlante-Android-0.3.0.aar"))
}
```

Alternatively use this Gradle project from source: copy `android/player` into your project as a library module, include it in settings.gradle.kts and depend on `project(":player")`. Use the Android and Kotlin plugins compatible with your app.

## Load and play

Catalog loaders perform blocking I/O: call from a worker thread (example uses your app's existing coroutine scope and Dispatchers.IO).

```kotlin
import io.github.golfettina.atlante.ExerciseLibrary
import io.github.golfettina.atlante.ExercisePlayerView

// Run on a worker thread, then hand the result to your UI:
val library = ExerciseLibrary.loadRemote(
    "https://cdn.jsdelivr.net/gh/golfettina/Atlante@v0.3.2/catalog.json"
)
val exercise = library.exercise(1619892959) ?: error("Unknown exercise")
val chest = library.filter(primary=listOf("Chest"), equipment=listOf("Dumbbells"))

// On the UI thread:
val player = ExercisePlayerView(context)
player.bind(exercise, library)
```

Add the player to your Activity/Fragment layout. Its native media controls handle pause and seeking. It stops playback when detached from a window; call `pause()` in your screen lifecycle and `release()` on permanent disposal. Remote playback needs Internet permission, declared by the library manifest.

### Jetpack Compose

Use Compose's existing AndroidView interop (the SDK has no Compose dependency):

```kotlin
AndroidView(
    factory = { context -> ExercisePlayerView(context).also { it.bind(exercise, library) } },
    modifier = Modifier.fillMaxWidth().aspectRatio(16f / 9f),
    update = { view ->
        // Bind only if the exercise/library changes; avoid restarting on recomposition.
    },
    onRelease = { it.release() }
)
```

### Offline

Copy `catalog.json` and chosen `Esercizi/` folders beneath `src/main/assets/atlante/` preserving paths (remove unused catalog entries if desired):

```kotlin
val library = ExerciseLibrary.fromAssets(context, "atlante")
```

Video assets are copied lazily to app cache as seekable MP4 files; paid Blender sources are never included. If an exercise's video was omitted, playback reports an error.

## Build and test

The published AAR was built from exact v0.3.0 code (unchanged in v0.3.1) using Gradle 8.9, Android SDK 35, Kotlin 2.0.21, AGP 8.7.3 and JDK 21 targeting JVM 17. The JVM unit test passed (1/1). SHA-256: `9b283f7de5c25dd2507963851abc0490ec520522242219ff17a88d14336ce8f0`. Actual playback on an Android device/emulator is not yet verified.

Open this directory in Android Studio or use an installed Gradle 8.9 with Android SDK 35 and JDK 17:

```sh
gradle :player:testDebugUnitTest :player:assembleRelease
```

The generated AAR is `player/build/outputs/aar/player-release.aar`. The tests use the published 22-exercise catalog fixture to verify ID/slug lookup, filtering, URLs, and tutorial metadata. Device playback needs an actual Android device/emulator for runtime verification.

License: repository [CC BY 4.0](../LICENSE). See [credits and attribution](../ATTRIBUTION.md) for metadata reuse.
