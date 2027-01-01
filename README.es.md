<div align="center">

[English](README.md) · [Italiano](README.it.md) · **Español**

<img src="docs/assets/atlante-banner.png" width="100%" alt="Atlante: animaciones 3D originales de press de banca, elevaciones laterales y extensiones de piernas; 22 ejercicios disponibles, más de 900 previstos, MP4 gratuitos">

<a href="https://golfettina.github.io/Atlante/?lang=es"><img src="docs/assets/website-button-es.svg" width="370" alt="Visita el sitio Atlante"></a>

# Atlante

**Una biblioteca de animaciones 3D de ejercicios en crecimiento, creada con Blender.**

Vídeos Full HD gratuitos · grupos musculares resaltados · archivos fuente editables de Blender opcionales

[Guía para desarrolladores](https://golfettina.github.io/Atlante/developers/es/) · [Catálogo JSON en español](locales/es/catalog.json) · [Descarga los vídeos](https://github.com/golfettina/Atlante/releases/download/v0.3.2/Atlante-v0.3.2-videos-es.zip)

**EN DESARROLLO** · **1.116 ejercicios 3D interactivos · 887 vídeos Full HD disponibles** · [CC BY 4.0](LICENSE)

[Índice de vídeos gratuitos — Español](videos/es.json) · [English](videos/en.json) · [Italiano](videos/it.json). Incluye los 887 MP4 completados, identificadores, rutas y checksums. Los 22 originales tienen clasificaciones revisadas; los 865 adicionales tienen metadatos preliminares. El catálogo SDK de 22 ejercicios y los paquetes fuente originales se mantienen.

[Manifiesto de modelos GLB interactivos](models3d.json) — 1.116 modelos, duración y sumas de verificación.


[Índice de ejercicios interactivos (1.094 con 3D y sin MP4)](preview/es.json)

</div>

## ¿Qué es Atlante?

Atlante ofrece una biblioteca visual coherente a quienes desarrollan aplicaciones de fitness, diseñan interfaces o crean contenidos. Cada ejercicio se anima con Blender, utilizando un personaje 3D y resaltando los grupos musculares. Todos los MP4 publicados son gratuitos. Los más de 900 ejercicios son el objetivo del proyecto, no la cantidad ya disponible.

## Integra Atlante en tu aplicación

El catálogo no requiere claves de API ni cuentas. Cada ejercicio publicado incluye vídeo, vista previa, descripción, músculos principales y secundarios, equipamiento y una guía original en tres pasos. Los vídeos son MP4 prerenderizados, no modelos 3D interactivos en tiempo real.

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

Todos los vídeos son gratuitos. Puedes probar el [ejemplo gratuito de press de banca en Blender](https://github.com/golfettina/Atlante/releases/tag/v0.1.0). Los archivos fuente editables de los otros 21 ejercicios están disponibles por separado en la [tienda Atlante](https://payhip.com/AtlanteRender). El paquete de 100 y la colección completa aún no están a la venta.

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
