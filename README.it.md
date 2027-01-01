<div align="center">

[English](README.md) · **Italiano** · [Español](README.es.md)

<img src="docs/assets/atlante-banner.png" width="100%" alt="Atlante: animazioni 3D originali di distensioni su panca, alzate laterali e leg extension; 22 esercizi disponibili, oltre 900 previsti, MP4 gratuiti">

<a href="https://golfettina.github.io/Atlante/?lang=it"><img src="docs/assets/website-button-it.svg" width="370" alt="Apri il sito Atlante"></a>

# Atlante

**Una libreria di animazioni 3D di esercizi in crescita, realizzate con Blender.**

Video Full HD gratuiti · gruppi muscolari evidenziati · sorgenti Blender modificabili facoltativi

[Guida per sviluppatori](https://golfettina.github.io/Atlante/developers/it/) · [Catalogo JSON in italiano](locales/it/catalog.json) · [Scarica i video](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-v0.3.2-videos-it.zip)

**IN SVILUPPO** · **1.116 esercizi 3D interattivi · 1041 video Full HD disponibili** · [CC BY 4.0](LICENSE)

[Indice dei video gratuiti — Italiano](videos/it.json) · [English](videos/en.json) · [Español](videos/es.json). Include tutti gli 1041 MP4 completati, ID, percorsi e checksum. I 22 originali hanno classificazioni revisionate; gli altri 1019 hanno metadati preliminari del registro. Il catalogo SDK dei 22 e i pacchetti sorgente rimangono invariati.

**[Manifest dei GLB (JSON)](https://golfettina.github.io/Atlante/models3d.json) · [Sfoglia il ramo dei GLB](https://github.com/golfettina/Atlante/tree/atlante-3d-assets/models) · [Guida all’integrazione 3D interattiva](https://golfettina.github.io/Atlante/developers/it/#glb)**


[Indice degli esercizi aggiuntivi (1.094 voci, di cui 75 in attesa di MP4)](preview/it.json)

</div>

## Cos’è Atlante

Atlante offre una libreria visiva coerente a chi sviluppa app di fitness, crea contenuti o progetta interfacce. Ogni esercizio è animato in Blender con un personaggio 3D e con i gruppi muscolari evidenziati. Ogni MP4 pubblicato è gratuito. Sono già disponibili 1.116 modelli GLB e 1041 video MP4; gli altri 75 video sono in preparazione.

## Modelli 3D interattivi (GLB)

I 1.116 modelli GLB animati e ottimizzati sono disponibili direttamente dal ramo degli asset, indipendentemente dai video MP4 e dai sorgenti Blender modificabili facoltativi.

- **[Manifest dei GLB (JSON)](https://golfettina.github.io/Atlante/models3d.json)** · [Sfoglia il ramo dei GLB](https://github.com/golfettina/Atlante/tree/atlante-3d-assets/models)
- [Esempio GLB diretto: distensioni su panca con manubri](https://raw.githubusercontent.com/golfettina/Atlante/53d021688c5167e6ff06df60eaf746cce610006e/models/1619892959.glb)
- [Guida all’integrazione 3D interattiva](https://golfettina.github.io/Atlante/developers/it/#glb) · [Apri la galleria 3D](https://golfettina.github.io/Atlante/?lang=it#gallery)

Usa l’ID attuale dell’esercizio Atlante come chiave nel manifest. Ogni voce indica l’URL esatto da utilizzare, le dimensioni in byte, la durata dell’animazione in secondi e il checksum SHA-256. Non costruire gli URL manualmente: i file corretti possono puntare a commit immutabili. I cataloghi degli esercizi usano gli stessi ID.

```js
const index = await fetch('https://golfettina.github.io/Atlante/models3d.json').then(r => {
  if (!r.ok) throw new Error('GLB index unavailable');
  return r.json();
});
const id = '1619892959';
const model = index.models[id];
if (!model) throw new Error('Unknown exercise ID');
console.log(model.url, model.bytes, model.duration, model.sha256);
```

Gli SDK Web, Swift e Android esistenti riproducono MP4 già renderizzati. Il formato GLB interattivo è separato: contiene scheletro animato, materiali e colori muscolari; usa un motore 3D compatibile per ruotare il modello durante l’esecuzione.

Su iOS e Android, AtlanteKit e l’AAR esistenti sono lettori MP4 e non motori GLB. Per usare i modelli interattivi, incorpora un visore WebGL in una WebView oppure integra un renderer glTF 2.0 nativo che supporti esplicitamente la compressione Meshopt, le animazioni scheletriche e morph e i colori dei vertici. La riproduzione GLB nativa non è stata validata dal progetto.

Gli asset originali di Atlante e il catalogo sono concessi in licenza CC BY 4.0: indica l’autore, il collegamento alla licenza e le eventuali modifiche. Consulta attribuzione e limiti. I pacchetti di sorgenti Blender modificabili sono separati. [CC BY 4.0](LICENSE) · [Attribution](ATTRIBUTION.md).

## Integra Atlante nella tua app

Il catalogo SDK dei 22 esercizi revisionati non richiede chiavi API né account. Ogni voce di questo catalogo include video, anteprima, descrizione, muscoli principali e secondari, attrezzatura e tutorial originale in tre passaggi. Gli altri video pubblicati hanno metadati preliminari. Gli SDK esistenti riproducono video MP4. Per un modello animato ruotabile usa la libreria GLB separata descritta sopra. Non sono disponibili modelli corporei alternativi o isolamento muscolare in tempo reale.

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

Tutti i video MP4 e le anteprime GLB interattive restano gratuiti. Prova la [demo Blender gratuita della panca piana](https://github.com/golfettina/Atlante/releases/tag/v0.1.0). [Scegli fra tutte le 1.116 sorgenti Blender modificabili](https://golfettina.github.io/Atlante/pack100/?lang=it&target=10): 1–9 a 3 € ciascuna, 10–99 a 1 € ciascuna in un unico acquisto, 100 a 15 € oppure la libreria completa a 25 € (IVA eventuale esclusa). Le selezioni personalizzate vengono consegnate via link privato entro 48 ore dal pagamento verificato e dal codice valido. Lo ZIP della libreria completa è scaricabile subito da Payhip nella lingua selezionata.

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
