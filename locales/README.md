# Atlante localized data

Localized catalogs and per-exercise metadata use the same schema and IDs as the English catalog. The canonical English fields remain for SDK compatibility and stable filtering. Use the record's `localized` object for the selected language (name, description, tutorial, primary/secondary muscles, equipment, movement pattern and difficulty). Catalog-level `labels` maps canonical filter values to localized labels.

- Italian: [catalog](it/catalog.json)
- Spanish: [catalog](es/catalog.json)
- English: [localized schema](en/catalog.json) or [canonical catalog](../catalog.json)

Live locale catalog URLs resolve video and thumbnail paths relative to their directory (no duplicate MP4s on GitHub). The metadata link points to a per-exercise JSON in the same locale directory. In downloadable ZIPs, the paths point to media/metadata within the archive. All videos are original Atlante assets and stay free; no paid Blender files are included.

To regenerate after adding exercises, review all translations in `translations.json`, then run:

```sh
python3 locales/build.py --version <new-version> --output /tmp/atlante-localized
```

The generator checks stable IDs, source attribution and MP4 checksums, and verifies all entries in each archive. The translation data contains independently authored names and taxonomy labels for the reviewed classification, plus original Atlante descriptions/tutorials. See [classification review](../docs/classification-review.md) for independent evidence and [credits and attribution](../ATTRIBUTION.md) for historical provenance. No source-reference clips or licensed coaching text are included.

License: CC BY 4.0. [Credits and attribution](../ATTRIBUTION.md).

## Exercise identity

The v0.3.2 catalog uses independently defined immutable exercise identities and signed 31-bit Atlante IDs. Generate a new ID with `python3 tools/atlante_id.py <exercise-identity>`, based on the depicted movement, implement, position and variant. Verify with `python3 tools/atlante_id.py --check catalog.json`. Check the candidate against the entire catalog before publication, and never rename an established identity simply to change wording. Numeric IDs, slugs and media paths from older releases do not resolve in this catalog; old release archives remain unchanged. Store product identifiers are separate from exercise identities.
