[English](README.md) · [Italiano](README.it.md) · [Español](README.es.md)

<div align="center">

<img src="docs/assets/atlante-banner.png" width="100%" alt="Atlante: original 3D exercise animations showing dumbbell bench press, lateral raise and leg extension; 22 available, 900+ roadmap, free MP4s">

<a href="https://golfettina.github.io/Atlante/?lang=en"><img src="docs/assets/website-button-en.svg" width="370" alt="Visit Atlante website"></a>

# Atlante

**A growing library of 3D exercise animations, built in Blender.**

Free full-HD video · highlighted muscle groups · optional editable Blender sources

[Developer guide](https://golfettina.github.io/Atlante/developers/) · [Free videos](#exercise-library) · [Download collection](https://github.com/golfettina/Atlante/releases/tag/v0.3.2) · [Catalog JSON](catalog.json)

**WORK IN PROGRESS** · **1,116 interactive 3D exercises · 938 Full HD videos available** · [CC BY 4.0](LICENSE)

[Free video manifest — English](videos/en.json) · [Italiano](videos/it.json) · [Español](videos/es.json). The manifests list all 938 completed MP4s, IDs, direct video/thumbnail paths and checksums. The original 22 have independently reviewed classifications; the additional 916 have preliminary project-registry metadata. The 22-record SDK catalog and original source packs remain unchanged.

[Interactive GLB model manifest](models3d.json) — 1,116 models, animation duration and checksums.


[Interactive exercise index (1,094 with 3D and without MP4)](preview/en.json)

</div>

**Jump to:** [Integration](#use-atlante-in-your-app) · [Exercise library](#exercise-library) · [Quick start](#quick-start) · [Roadmap](#roadmap) · [Licensing](#licensing)

## The idea

Developing a fitness app is hard enough without having to assemble hundreds of inconsistent exercise GIFs. Atlante is designed to give developers, designers and fitness creators a single, consistent visual exercise library.

Each exercise is animated in Blender with an anatomically styled 3D character and muscle highlights. Every finished MP4 is free. Editable Blender source files are optional: the barbell bench press is provided as a free example, and additional exercise-source packs are available separately in the [Atlante store](https://payhip.com/AtlanteRender) to support the creation of new animations.

> **WORK IN PROGRESS:** Atlante is in active development. The library now contains 1,116 interactive 3D exercise models and 938 completed free videos. Of those, 22 previously published exercises have independently reviewed metadata; the remaining 916 have preliminary classification. A further 178 videos are still in preparation.

## Use Atlante in your app

**Reviewed SDK catalog: 22 free Full HD MP4 animations.** A stable JSON catalog is available without API keys or accounts. Each published exercise has its own video, thumbnail, primary and secondary muscles, equipment and an original three-step tutorial. Choose the clips you need; none of the SDKs requires purchasing Blender sources.

| Platform | Player & library | Minimum |
|:--|:--|:--|
| Web | [ES module](sdk/web/atlante.mjs) · [Live example](https://golfettina.github.io/Atlante/sdk/web/example.html) | Modern browser |
| iOS / macOS | [Swift Package — AtlanteKit](Package.swift) | iOS 15 / macOS 12 |
| Android | [Compiled AAR](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-Android-0.3.0.aar) · [Kotlin source](android/) · native VideoView / Compose interop | API 23 |

Atlante renders animations in Blender ahead of time; its player plays **MP4** video, not interactive 3D meshes. Camera rotation, alternate body models and live muscle isolation are not provided. Playback speed is adjustable with standard web and native controls.

[**Full developer tutorial (Web, React, SwiftUI, Android, offline, API)**](https://golfettina.github.io/Atlante/developers/)

### Catalog endpoint

- Latest published catalog: [English](https://golfettina.github.io/Atlante/catalog.json) · [Italiano](https://golfettina.github.io/Atlante/locales/it/catalog.json) · [Español](https://golfettina.github.io/Atlante/locales/es/catalog.json)
- Version-pinned catalog: [v0.3.2](https://cdn.jsdelivr.net/gh/golfettina/Atlante@v0.3.2/catalog.json)
- Per-video metadata example: [exercise 1619892959](https://golfettina.github.io/Atlante/Esercizi/1619892959/metadata.json)
- Direct MP4 example: [exercise 1619892959](https://golfettina.github.io/Atlante/Esercizi/1619892959/1619892959.mp4)

The fields `video`, `thumbnail` and `metadata_file` are relative to the catalog directory. Each SDK resolves them automatically. For offline use, keep the same directory structure; download the [free video collection with metadata](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-v0.3.2-videos-en.zip) or copy only the desired exercise folders and filter `catalog.json` accordingly.

### Quick integration

- **Web:** import [the ES module](https://cdn.jsdelivr.net/gh/golfettina/Atlante@v0.3.0/sdk/web/atlante.mjs), then load the JSON catalog and bind an exercise to a native video element. [Web and React tutorial](https://golfettina.github.io/Atlante/developers/#web).
- **iOS / macOS:** add the Swift Package with URL `https://github.com/golfettina/Atlante.git` (0.3.0+) and link `AtlanteKit`. [SwiftUI tutorial](https://golfettina.github.io/Atlante/developers/#ios).
- **Android:** download the [compiled AAR](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-Android-0.3.0.aar) or integrate from [source](android/README.md). Gradle compilation and JVM unit test passed; device playback has not yet been verified. [Android tutorial](https://golfettina.github.io/Atlante/developers/#android).

### Integration attribution

[CC BY 4.0](LICENSE) permits redistribution and commercial reuse with credit, a license link and an indication of changes. Include the [credits and attribution details](ATTRIBUTION.md) when reusing catalog metadata.

---

**Breaking data change from v0.3.2:** Atlante now defines independent exercise identities, numeric IDs and media paths. Older numeric IDs and slugs are not accepted by this catalog. Re-select exercises using the current catalog; SDK parsing remains compatible. [ID generation and verification](locales/README.md).

## Exercise library

The [independent classification review](docs/classification-review.md) records the observed movement and scientific/clinical references for all 22 exercises. The catalog also includes exact anatomical details and movement descriptors alongside compatible broad-group filters. These are editorial classifications, not measured muscle activation.

[**Browse the complete searchable catalog →**](https://golfettina.github.io/Atlante/#gallery) · [Machine-readable catalog](catalog.json) · [Free download collection](https://github.com/golfettina/Atlante/releases/tag/v0.3.2)

Every published exercise includes a free MP4, thumbnail, original tutorial, primary and secondary muscles, and equipment. For an example, see [Dumbbell bench press](Esercizi/1619892959/metadata.json) or [Leg extension](Esercizi/1191123342/metadata.json). Find every exercise in the searchable gallery rather than scrolling through a growing table here.

## Quick start

### Watch or download a video

Use the MP4 links above, or download the collection from [Releases](https://github.com/golfettina/Atlante/releases). No special player is needed.

### Edit an exercise in Blender

1. Download the free bench press Blender demo from the first release and extract it as a folder.
2. Keep the shared `Atlante_M01.blend` next to the `Esercizi` directory. Do not move an individual linked scene out of that structure.
3. Open the included exercise scene inside the extracted Esercizi directory, in Blender 4.5 LTS or a compatible later version.
4. Use the timeline to inspect the animation. You can adjust the scene and render a custom output in Blender.

### Integrate the catalog

The full catalog is in [`catalog.json`](catalog.json); a downloadable `metadata.json` is alongside **each** MP4. `equipment_taxonomy` provides independently reviewed canonical equipment labels, `equipment` names the equipment in the Atlante animation, and `equipment_category` groups machines, free weights and bodyweight. `tutorial` is an array of three steps. Empty secondary muscle lists mean none are listed, not that no other muscles work. Future releases should preserve exact exercise IDs and slugs, source provenance and independently written tutorials; avoid guessing ambiguous variants. Each exercise has an `id`, `slug`, `name`, `description`, `equipment`, `primary_muscles`, `secondary_muscles`, `video`, `thumbnail`, `source`, `width`, `height`, `fps`, `duration_seconds` and video `sha256`. Video and thumbnail paths are relative to the repository. The `source` field describes Blender availability.

```js
const { exercises } = await fetch("./catalog.json").then(r => r.json());
const chestExercises = exercises.filter(e => e.primary_muscles.includes("Chest"));
```

For a local app, download only the MP4s you need and use the native player. For editing, try the free bench press Blender sample first. No API key, account or external service is required to open downloaded files.

## Roadmap

- Expand the catalog toward 900+ gym and bodyweight movements.
- Review motion quality and equipment contact exercise by exercise.
- Add more languages, richer metadata, and previews as the collection grows.
- Publish new batches with changelogs as they are ready.

## Feedback

Found a movement that could be improved? Open an [issue](https://github.com/golfettina/Atlante/issues) with the exercise ID, timestamp and what you noticed. For a useful report, include the part of the movement and your suggested correction.

## Quality and limits

These are created 3D visual demonstrations, not footage of an athlete and not measured muscle activation. Muscle highlights are illustrative. Animations are under active review; they are not medical or individualized exercise advice.

## Free videos, optional source packs

Every exercise video is free. Editable Blender sources are optional: the free bench press sample lets you inspect the workflow. The [Atlante store](https://payhip.com/AtlanteRender) offers 21 verified individual source packs (€3 each) and the [first collection of 10 exercises](https://payhip.com/b/RBiq7) (€10). The original 22 videos have a matching editable source: the bench press demo is free, while the other 21 are optional paid packs. Applicable taxes may be added at checkout. The 100-exercise pack and full source collection are coming soon and are not available for purchase or preorder. More exercise videos are free; not all have optional editable source packs.

## Licensing

All published Atlante MP4s, thumbnails and catalog are free. The sample Blender scene is free; optional additional Blender source packs support continued development. Atlante assets distributed by the project are licensed under the [Creative Commons Attribution 4.0 International license (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). You may reuse and adapt them, including in commercial apps, with attribution, a license link and an indication of changes.

Suggested attribution: **Atlante by golfettina — https://github.com/golfettina/Atlante — CC BY 4.0**. If modified, add a note identifying the changes.

The license does not extend to third-party reference material, which is not included in this repository. See [LICENSE](LICENSE) and [credits and attribution](ATTRIBUTION.md).

---

Built by [golfettina](https://github.com/golfettina) · Follow the development on [X](https://x.com/iacwpo).
