#!/usr/bin/env python3
"""Build language-specific Atlante catalogs and free MP4 archives.

Canonical exercise fields are retained for SDK compatibility. Only localized
display fields are added. Published video bytes are never changed.
"""
import argparse
import copy
import hashlib
import json
from pathlib import Path
import zipfile
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from atlante_id import verify_catalog as verify_ids

ROOT = Path(__file__).resolve().parents[1]
LANG = ("en", "it", "es")
DISPLAY_ARRAYS = {
    "primary_muscles": "muscles",
    "secondary_muscles": "muscles",
    "equipment": "equipment",
    "equipment_taxonomy": "equipment",
    "movement_pattern": "movement_pattern",
}
DISPLAY_VALUES = {
    "equipment_category": "equipment",
    "difficulty": "difficulty",
}
PACK_README = {
    "en": """# Atlante — English video collection

These 22 free MP4 videos are the original Atlante exercise animations. No paid Blender files are included.

- Open `catalog.json` for the whole library and `Esercizi/<ID>/metadata.json` for an individual exercise.
- The `localized` object contains exercise names, descriptions, tutorials, muscles, equipment, movement patterns and difficulty in English.
- Original canonical fields, IDs, slugs and paths are preserved for SDK compatibility.
- Retain the folder structure for offline playback and integration.

Attribution: Atlante by golfettina — https://github.com/golfettina/Atlante — CC BY 4.0. Independent anatomy review by Atlante. For the evidence, rights and historical provenance, see CLASSIFICATION.md, LICENSE and ATTRIBUTION.md.
""",
    "it": """# Atlante — raccolta video italiana

Questi 22 video gratuiti MP4 sono gli stessi della raccolta inglese; le animazioni non contengono dialoghi da tradurre. Nessun file Blender a pagamento è incluso.

- Apri `catalog.json` per l'elenco completo e `Esercizi/<ID>/metadata.json` per i dati di un singolo esercizio.
- L'oggetto `localized` contiene nome, descrizione, tutorial, muscoli, attrezzatura, difficoltà e schema motorio in italiano.
- I campi originali in inglese sono mantenuti come chiavi canoniche per la compatibilità con gli SDK; ID, slug e percorsi non cambiano.
- Per riprodurre o integrare i video offline, conserva la struttura delle cartelle.

Attribuzione: Atlante di golfettina — https://github.com/golfettina/Atlante — CC BY 4.0. Classificazione anatomica verificata indipendentemente da Atlante. Per fonti, licenza e provenienza storica consulta CLASSIFICATION.md, LICENSE e ATTRIBUTION.md.
""",
    "es": """# Atlante — colección de vídeos en español

Estos 22 vídeos MP4 gratuitos son los mismos que los de la colección inglesa; las animaciones no contienen diálogos que traducir. No se incluyen archivos Blender de pago.

- Abre `catalog.json` para ver la lista completa y `Esercizi/<ID>/metadata.json` para consultar un ejercicio.
- El objeto `localized` contiene nombre, descripción, tutorial, músculos, equipamiento, dificultad y patrón de movimiento en español.
- Los campos originales en inglés se conservan como claves canónicas para la compatibilidad con los SDK; los ID, slug y rutas no cambian.
- Para reproducir o integrar los vídeos sin conexión, conserva la estructura de carpetas.

Atribución: Atlante de golfettina — https://github.com/golfettina/Atlante — CC BY 4.0. Clasificación anatómica revisada de forma independiente por Atlante. Consulta CLASSIFICATION.md, LICENSE y ATTRIBUTION.md para fuentes, licencia y procedencia histórica.
""",
}

def json_bytes(data):
    return (json.dumps(data, ensure_ascii=False, indent=2) + "\n").encode("utf-8")

def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(json_bytes(data))

def sha256(data):
    return hashlib.sha256(data).hexdigest()

def validate_relative(path):
    p = Path(path)
    assert not p.is_absolute() and ".." not in p.parts, path
    assert p.parts[0] == "Esercizi", path

def label(dictionary, value):
    if value in dictionary:
        return dictionary[value]
    matches = [v for k, v in dictionary.items() if k.casefold() == value.casefold()]
    if len(matches) == 1:
        return matches[0]
    raise ValueError(f"No localized label for {value!r}")

def locale_data(catalog, translated, lang, version):
    dataset = copy.deepcopy(catalog)
    dataset.update({"version": version, "locale": lang})
    dataset["labels"] = copy.deepcopy(translated["labels"])
    dataset["exercise_metadata_attribution"]["localization"] = {
        "en": "Original reviewed English labels and tutorials.",
        "it": "Nomi e categorie anatomiche tradotti indipendentemente in italiano; descrizioni e tutorial originali Atlante.",
        "es": "Nombres y categorías anatómicas traducidos de forma independiente al español; descripciones y tutoriales originales de Atlante.",
    }[lang]
    ids = {str(e["id"]) for e in dataset["exercises"]}
    assert ids == set(translated["exercises"]), (lang, ids.symmetric_difference(translated["exercises"]))
    for e in dataset["exercises"]:
        item = copy.deepcopy(translated["exercises"][str(e["id"])])
        assert all(isinstance(item.get(k), str) and item[k].strip() for k in ("name", "description"))
        assert len(item["tutorial"]) == len(e["tutorial"]) and all(isinstance(t, str) and t.strip() for t in item["tutorial"])
        for field, namespace in DISPLAY_ARRAYS.items():
            item[field] = [label(translated["labels"][namespace], v) for v in e[field]]
        for field, namespace in DISPLAY_VALUES.items():
            item[field] = label(translated["labels"][namespace], e[field])
        e["locale"] = lang
        e["localized"] = item
        e["metadata_source"]["localization"] = dataset["exercise_metadata_attribution"]["localization"]
    return dataset

def verify_catalog(canonical):
    ids=set()
    for e in canonical["exercises"]:
        assert e["id"] not in ids; ids.add(e["id"])
        for key in ("video", "thumbnail", "metadata_file"):
            validate_relative(e[key])
            assert (ROOT/e[key]).is_file(), e[key]
        assert sha256((ROOT/e["video"]).read_bytes()) == e["sha256"], e["video"]
        assert json.loads((ROOT/e["metadata_file"]).read_text()) == e, e["metadata_file"]
        source = e["metadata_source"]
        assert str(source["id"]) == str(e["id"]) and source["slug"] == e["slug"] and source["attribution_url"] == "https://github.com/golfettina/Atlante/blob/main/ATTRIBUTION.md" and source["license"] == "CC BY 4.0", e["id"]

def export(canonical, translated, lang, version, output):
    archive_catalog = locale_data(canonical, translated, lang, version)
    hosted_catalog = copy.deepcopy(archive_catalog)
    directory = ROOT/"locales"/lang
    for hosted in hosted_catalog["exercises"]:
        # Relative URLs resolve correctly from /locales/<lang>/catalog.json.
        hosted["video"] = "../../" + hosted["video"]
        hosted["thumbnail"] = "../../" + hosted["thumbnail"]
        write_json(directory/hosted["metadata_file"], hosted)
    write_json(directory/"catalog.json", hosted_catalog)
    # Verify live and archive copies have matching exercise records and assets.
    for a,h in zip(archive_catalog["exercises"], hosted_catalog["exercises"]):
        assert a["localized"] == h["localized"]
        assert (directory/h["video"]).resolve() == (ROOT/a["video"]).resolve()
        assert (directory/h["thumbnail"]).resolve() == (ROOT/a["thumbnail"]).resolve()
        assert json.loads((directory/h["metadata_file"]).read_text()) == h
    output.mkdir(parents=True,exist_ok=True)
    path = output/f"Atlante-v{version}-videos-{lang}.zip"
    with zipfile.ZipFile(path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        z.writestr("catalog.json", json_bytes(archive_catalog))
        z.writestr("README.md", PACK_README[lang].replace("22",str(len(archive_catalog["exercises"])),1))
        z.write(ROOT/"LICENSE","LICENSE")
        z.writestr("ATTRIBUTION.md",(ROOT/"ATTRIBUTION.md").read_text().replace("docs/classification-review.md","CLASSIFICATION.md"))
        z.writestr("CLASSIFICATION.md",(ROOT/"docs/classification-review.md").read_text().replace("../ATTRIBUTION.md","ATTRIBUTION.md"))
        for e in archive_catalog["exercises"]:
            z.write(ROOT/e["video"], e["video"])
            z.write(ROOT/e["thumbnail"], e["thumbnail"])
            z.writestr(e["metadata_file"], json_bytes(e))
    with zipfile.ZipFile(path) as z:
        assert z.testzip() is None
        expected={"catalog.json","README.md","LICENSE","ATTRIBUTION.md","CLASSIFICATION.md"}
        for e in archive_catalog["exercises"]:
            expected.update([e["video"],e["thumbnail"],e["metadata_file"]])
            assert sha256(z.read(e["video"])) == e["sha256"]
            assert json.loads(z.read(e["metadata_file"])) == e
        assert set(z.namelist()) == expected
        assert json.loads(z.read("catalog.json")) == archive_catalog
    print(f"{lang}: {len(archive_catalog['exercises'])} records, {path.stat().st_size} bytes, SHA256 {sha256(path.read_bytes())}, {path}")

if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--version",required=True)
    parser.add_argument("--output",type=Path,required=True,help="Directory for generated ZIPs, outside the repository")
    args=parser.parse_args()
    canonical=json.loads((ROOT/"catalog.json").read_text())
    translations=json.loads((ROOT/"locales"/"translations.json").read_text())
    verify_ids(canonical)
    verify_catalog(canonical)
    for lang in LANG:
        export(canonical,translations[lang],lang,args.version,args.output)
