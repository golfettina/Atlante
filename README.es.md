<div align="center">

[English](README.md) · [Italiano](README.it.md) · **Español**

<img src="docs/assets/atlante-banner.png" width="100%" alt="Atlante: animaciones 3D originales de press de banca, elevaciones laterales y extensiones de piernas; 22 ejercicios disponibles, más de 900 previstos, MP4 gratuitos">

<a href="https://golfettina.github.io/Atlante/?lang=es"><img src="docs/assets/website-button-es.svg" width="370" alt="Visita el sitio Atlante"></a>

# Atlante

**Una biblioteca de animaciones 3D de ejercicios en crecimiento, creada con Blender.**

Vídeos Full HD gratuitos · grupos musculares resaltados · archivos fuente editables de Blender opcionales

[Guía para desarrolladores](https://golfettina.github.io/Atlante/developers/es/) · [Catálogo JSON en español](locales/es/catalog.json) · [Descarga los vídeos](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-v0.3.2-videos-es.zip)

**EN DESARROLLO** · **1.116 ejercicios 3D interactivos · 1056 vídeos Full HD disponibles** · [CC BY 4.0](LICENSE)

[Índice de vídeos gratuitos — Español](videos/es.json) · [English](videos/en.json) · [Italiano](videos/it.json). Incluye los 1056 MP4 completados, identificadores, rutas y checksums. Los 22 originales tienen clasificaciones revisadas; los 1034 adicionales tienen metadatos preliminares. El catálogo SDK de 22 ejercicios y los paquetes fuente originales se mantienen.

**[Manifiesto GLB (JSON)](https://golfettina.github.io/Atlante/models3d.json) · [Explorar la rama de modelos GLB](https://github.com/golfettina/Atlante/tree/atlante-3d-assets/models) · [Guía de integración 3D interactiva](https://golfettina.github.io/Atlante/developers/es/#glb)**


[Índice de ejercicios adicionales (1.094 entradas, 60 pendientes de MP4)](preview/es.json)

</div>

## ¿Qué es Atlante?

Atlante ofrece una biblioteca visual coherente a quienes desarrollan aplicaciones de fitness, diseñan interfaces o crean contenidos. Cada ejercicio se anima con Blender, utilizando un personaje 3D y resaltando los grupos musculares. Todos los MP4 publicados son gratuitos. Ya hay disponibles 1.116 modelos GLB y 1056 vídeos MP4; los otros 60 vídeos están en preparación.

## Modelos 3D interactivos (GLB)

Los 1.116 modelos GLB animados y optimizados están disponibles directamente en la rama de recursos, independientemente de los vídeos MP4 y los archivos fuente de Blender editables opcionales.

- **[Manifiesto GLB (JSON)](https://golfettina.github.io/Atlante/models3d.json)** · [Explorar la rama de modelos GLB](https://github.com/golfettina/Atlante/tree/atlante-3d-assets/models)
- [Ejemplo GLB directo: press de banca con mancuernas](https://raw.githubusercontent.com/golfettina/Atlante/53d021688c5167e6ff06df60eaf746cce610006e/models/1619892959.glb)
- [Guía de integración 3D interactiva](https://golfettina.github.io/Atlante/developers/es/#glb) · [Abrir la galería 3D](https://golfettina.github.io/Atlante/?lang=es#gallery)

Usa el ID actual del ejercicio Atlante como clave en el manifiesto. Cada entrada indica la URL exacta, el tamaño en bytes, la duración de la animación en segundos y la suma SHA-256. No construyas las URL manualmente: los archivos corregidos pueden estar fijados a commits inmutables. Los catálogos de ejercicios utilizan los mismos ID.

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

Los SDK de Web, Swift y Android existentes reproducen MP4 prerenderizados. El formato GLB interactivo es independiente: contiene animación esquelética, materiales y colores musculares; utiliza un motor 3D compatible para girar el modelo durante la ejecución.

En iOS y Android, los SDK AtlanteKit y AAR existentes son reproductores MP4, no motores GLB. Para usar los modelos interactivos, incorpora un visor WebGL en una WebView o integra un renderizador glTF 2.0 nativo que admita explícitamente la compresión Meshopt, la animación esquelética y morph y los colores de vértices. El proyecto no ha validado la reproducción GLB nativa.

Los recursos originales de Atlante y el catálogo se publican bajo CC BY 4.0: atribuye la autoría, enlaza la licencia e indica los cambios. Consulta las condiciones de atribución y su alcance. Los paquetes de archivos editables de Blender son independientes. [CC BY 4.0](LICENSE) · [Attribution](ATTRIBUTION.md).

## Integra Atlante en tu aplicación

El catálogo SDK de 22 ejercicios revisados no requiere claves de API ni cuentas. Cada entrada de ese catálogo incluye vídeo, vista previa, descripción, músculos principales y secundarios, equipamiento y una guía original en tres pasos. Los demás vídeos publicados tienen metadatos preliminares. Los SDK existentes reproducen vídeos MP4. Para un modelo animado que se pueda girar, utiliza la biblioteca GLB independiente descrita arriba. No se ofrecen modelos corporales alternativos ni aislamiento muscular en tiempo real.

| Plataforma | Biblioteca y reproductor | Requisitos mínimos |
|:--|:--|:--|
| Web | [Módulo ES](sdk/web/atlante.mjs) · [Ejemplo interactivo](https://golfettina.github.io/Atlante/sdk/web/example.html) | Navegador moderno |
| iOS / macOS | [Paquete Swift AtlanteKit](Package.swift) | iOS 15 / macOS 12 |
| Android | [AAR compilado](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-Android-0.3.0.aar) · [Código Kotlin](android/) · VideoView / Compose | API 23 |

[**Tutorial completo: HTML, JavaScript, React, SwiftUI, Android, sin conexión y API**](https://golfettina.github.io/Atlante/developers/es/). [Descarga el AAR compilado](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-Android-0.3.0.aar). Compilación Gradle y prueba unitaria JVM superadas; reproducción en dispositivo aún no verificada.

- Catálogo en español: [JSON](https://golfettina.github.io/Atlante/locales/es/catalog.json)
- Catálogo canónico en inglés: [JSON](catalog.json)
- Los ID, los slug y los valores canónicos de los filtros son idénticos entre los tres idiomas de la misma versión. El objeto `localized` contiene los textos para la visualización en español.
- Para usarlo sin conexión, extrae el [ZIP gratuito en español](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-v0.3.2-videos-es.zip) y conserva la estructura de carpetas. No necesitas archivos de Blender de pago.

## Biblioteca de ejercicios

[**Busca y filtra todos los ejercicios publicados →**](https://golfettina.github.io/Atlante/?lang=es#gallery)

La galería te permite consultar ejercicios y seleccionarlos por músculo, equipamiento o al azar. Cada vídeo cuenta con sus metadatos asociados. No necesitas recorrer una tabla interminable aquí.

## Archivos fuente de Blender opcionales

Todos los vídeos MP4 y las vistas GLB interactivas siguen siendo gratuitos. Prueba la [demo gratuita de press de banca en Blender](https://github.com/golfettina/Atlante/releases/tag/v0.1.0). [Elige entre los 1.116 archivos Blender editables](https://golfettina.github.io/Atlante/pack100/?lang=es&target=10): 1–9 a 3 € cada uno, 10–99 a 1 € cada uno en una sola compra, 100 por 15 € o la biblioteca completa por 25 € (antes de impuestos). Las selecciones personalizadas se entregan por enlace privado en 48 horas tras verificar el pago y el código válido. El ZIP de la biblioteca completa se descarga directamente desde Payhip en el idioma seleccionado.

## Desarrollo y comentarios

- Ampliar la biblioteca hasta más de 900 ejercicios.
- Revisar los movimientos, el contacto con el equipamiento y la calidad de las animaciones.
- Añadir nuevos vídeos, traducciones y metadatos.

¿Has encontrado un movimiento que podría mejorar? Abre una [incidencia](https://github.com/golfettina/Atlante/issues) con el ID del ejercicio, el momento del vídeo y tu sugerencia.

[Revisión anatómica independiente](docs/classification-review.md) de los 22 ejercicios: detalles anatómicos, fuentes y límites. Los filtros por grupo siguen siendo compatibles. Los nuevos detalles están disponibles en los JSON.

**Cambio de datos desde v0.3.2:** Atlante define identificadores numéricos, identidades y rutas propios. Los identificadores y slugs anteriores no son válidos en el nuevo catálogo; vuelve a seleccionar los ejercicios desde el catálogo actual. El formato sigue siendo compatible con los SDK. [Generación de identificadores](locales/README.md).

## Licencia

Los vídeos, las vistas previas, los metadatos publicados y el código del repositorio se distribuyen bajo la licencia [CC BY 4.0](LICENSE): también permiten el uso comercial con atribución, enlace a la licencia e indicación de cambios. Al reutilizar los metadatos, incluye los [créditos y detalles de atribución](ATTRIBUTION.md).

Atribución sugerida: **Atlante by golfettina — https://github.com/golfettina/Atlante — CC BY 4.0**.

Las animaciones son demostraciones ilustrativas, no mediciones de activación muscular ni recomendaciones de entrenamiento personalizadas.

Creado por [golfettina](https://github.com/golfettina) · [Sigue el desarrollo en X](https://x.com/iacwpo).
