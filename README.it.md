<div align="center">

[English](README.md) · **Italiano** · [Español](README.es.md)

<img src="docs/assets/atlante-banner.png" width="100%" alt="Atlante: animazioni 3D originali di distensioni su panca, alzate laterali e leg extension; 22 esercizi disponibili, oltre 900 previsti, MP4 gratuiti">

<a href="https://golfettina.github.io/Atlante/?lang=it"><img src="docs/assets/website-button-it.svg" width="370" alt="Apri il sito Atlante"></a>

# Atlante

**Una libreria di animazioni 3D di esercizi in crescita, realizzate con Blender.**

Video Full HD gratuiti · gruppi muscolari evidenziati · sorgenti Blender modificabili facoltativi

[Guida per sviluppatori](https://golfettina.github.io/Atlante/developers/it/) · [Catalogo JSON in italiano](locales/it/catalog.json) · [Scarica i video](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-v0.3.2-videos-it.zip)

**IN SVILUPPO** · **1.116 esercizi 3D interattivi · 938 video Full HD disponibili** · [CC BY 4.0](LICENSE)

[Indice dei video gratuiti — Italiano](videos/it.json) · [English](videos/en.json) · [Español](videos/es.json). Include tutti gli 938 MP4 completati, ID, percorsi e checksum. I 22 originali hanno classificazioni revisionate; gli altri 916 hanno metadati preliminari del registro. Il catalogo SDK dei 22 e i pacchetti sorgente rimangono invariati.

[Manifest dei modelli GLB interattivi](models3d.json) — 1.116 modelli, durata e checksum.


[Indice interattivo degli esercizi (1.094 con modello 3D e senza MP4)](preview/it.json)

</div>

## Cos’è Atlante

Atlante offre una libreria visiva coerente a chi sviluppa app di fitness, crea contenuti o progetta interfacce. Ogni esercizio è animato in Blender con un personaggio 3D e con i gruppi muscolari evidenziati. Ogni MP4 pubblicato è gratuito. Gli oltre 900 esercizi rappresentano l’obiettivo del progetto, non il numero di esercizi già disponibili.

## Integra Atlante nella tua app

Il catalogo non richiede chiavi API né account. Ogni esercizio pubblicato include video, anteprima, descrizione, muscoli principali e secondari, attrezzatura e tutorial originale in tre passaggi. I video sono MP4 già renderizzati: non sono modelli 3D interattivi in tempo reale.

| Piattaforma | Libreria e lettore | Requisiti minimi |
|:--|:--|:--|
| Web | [Modulo ES](sdk/web/atlante.mjs) · [Esempio interattivo](https://golfettina.github.io/Atlante/sdk/web/example.html) | Browser moderno |
| iOS / macOS | [Swift Package AtlanteKit](Package.swift) | iOS 15 / macOS 12 |
| Android | [AAR compilato](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-Android-0.3.0.aar) · [Sorgente Kotlin](android/) · VideoView / Compose | API 23 |

[**Tutorial completo: HTML, JavaScript, React, SwiftUI, Android, offline e API**](https://golfettina.github.io/Atlante/developers/it/). [Scarica l’AAR compilato](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-Android-0.3.0.aar). Compilazione Gradle e test unitario JVM superati; riproduzione su dispositivo non ancora verificata.

- Catalogo italiano: [JSON](https://golfettina.github.io/Atlante/locales/it/catalog.json)
- Catalogo inglese canonico: [JSON](catalog.json)
- Gli ID, gli slug e i valori canonici per i filtri sono identici tra le tre lingue della stessa versione. L’oggetto `localized` contiene i testi per la visualizzazione in italiano.
- Per l’uso offline, estrai lo [ZIP gratuito in italiano](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-v0.3.2-videos-it.zip), mantenendo la struttura delle cartelle. Non servono sorgenti Blender a pagamento.

## Libreria degli esercizi

[**Cerca e filtra tutti gli esercizi pubblicati →**](https://golfettina.github.io/Atlante/?lang=it#gallery)

La galleria permette di consultare gli esercizi e selezionarli in base al muscolo, all’attrezzatura o tramite una selezione casuale. Ogni video dispone anche di metadati associati. Non è necessario scorrere una tabella interminabile qui.

## Sorgenti Blender facoltativi

I video sono tutti gratuiti. Puoi provare l’[esempio Blender gratuito della panca piana](https://github.com/golfettina/Atlante/releases/tag/v0.1.0). I sorgenti modificabili degli altri 21 esercizi sono disponibili separatamente nello [store Atlante](https://payhip.com/AtlanteRender). Il pacchetto da 100 e la raccolta completa non sono ancora in vendita.

## Sviluppo e feedback

- Ampliare la libreria fino a oltre 900 esercizi.
- Verificare movimento, contatto con l’attrezzatura e qualità delle animazioni.
- Aggiungere nuovi video, traduzioni e metadati.

Hai trovato un movimento da migliorare? Apri una [segnalazione](https://github.com/golfettina/Atlante/issues) con ID dell’esercizio, timestamp e suggerimento.

[Revisione anatomica indipendente](docs/classification-review.md) di tutti e 22 gli esercizi: dettagli anatomici, fonti e limiti. I filtri per gruppo restano compatibili. Le nuove informazioni dettagliate sono disponibili nei JSON.

**Modifica dei dati dalla v0.3.2:** Atlante usa identità, ID numerici e percorsi propri. I vecchi ID e slug non sono più accettati nel nuovo catalogo: seleziona di nuovo gli esercizi dal catalogo attuale. Gli SDK continuano a leggere i dati. [Generazione degli ID](locales/README.md).

## Licenza

I video, le anteprime, i metadati pubblicati e il codice del repository sono distribuiti con licenza [CC BY 4.0](LICENSE): anche per uso commerciale, con attribuzione, collegamento alla licenza e indicazione delle modifiche. Per il riutilizzo dei metadati, includi i [crediti e dettagli sull’attribuzione](ATTRIBUTION.md).

Attribuzione consigliata: **Atlante by golfettina — https://github.com/golfettina/Atlante — CC BY 4.0**.

Le animazioni sono dimostrazioni illustrative, non misurazioni dell’attivazione muscolare né consigli di allenamento personalizzati.

Realizzato da [golfettina](https://github.com/golfettina) · [Segui lo sviluppo su X](https://x.com/iacwpo).
