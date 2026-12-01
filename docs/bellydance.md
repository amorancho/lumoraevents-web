# Landing comercial de Bellydance

Landing basada en `LumoraEvents_Bellydance_Codex.md`, con los ajustes de contenido, logotipos e imagen del hero solicitados posteriormente por el propietario. El push a `main` activa el flujo de despliegue existente de GitHub Pages.

## Alcance e implementación

- Español: `/bellydance/`. Inglés: `/en/bellydance/`.
- Las barras finales siguen la configuración existente de Astro y se generan dos archivos `index.html`, aptos para acceso directo en GitHub Pages.
- `src/pages/bellydance.astro` y `src/pages/en/bellydance.astro` son las únicas páginas nuevas.
- `src/landings/bellydance/Landing.astro`: estructura y componentes visuales exclusivos de la landing.
- `src/landings/bellydance/Layout.astro`: documento HTML, idioma, SEO y metadatos sociales propios.
- `src/landings/bellydance/styles.css`: estilos aislados bajo `.bd-page` y `html.bd-document`, con variables locales y una declaración tipográfica propia que reutiliza el archivo Manrope instalado.
- `src/landings/bellydance/messages.ts`: textos ES/EN exclusivos, incluidos los metadatos.
- `src/landings/bellydance/data.ts`: una lista compartida de ocho festivales y otra de once jueces. Cada registro admite imagen local opcional.
- `src/landings/bellydance/Pricing.astro`: sección de precios independiente, sin tarifas ni planes.
- `tests/bellydance.test.mjs`: comprobaciones específicas de acceso directo, SEO, idiomas, contenido, contacto, recursos y aislamiento.

Se reutilizan sin modificar el logo oficial, los logotipos de eventos disponibles (incluidos los nuevos facilitados por el propietario), la imagen social corporativa, la fuente instalada y los helpers de rutas/configuración existentes. No se importan `BaseLayout`, la cabecera/footer corporativos ni `global.css`. La landing no necesita JavaScript ni añade analítica, cookies, formularios, dependencias o backend.

## Dirección de diseño

La audiencia es la organización de festivales, con llegada habitual desde enlaces de Instagram en móvil. El objetivo es que identifique la gestión integral y solicite una demostración mediante contacto directo.

Se conserva el negro `#0a0a0a`, el antracita `#111111`/`#18181b`, el morado `#7c3aed`, los textos `#f5f7fb`/`#a1a1aa` y Manrope del proyecto. El acento verde `#96cf24` procede del asset oficial `public/favicon.svg`; no se altera ningún logo.

El hero combina la tipografía existente con la imagen de Bellydance facilitada por el propietario, conservando el claim inferior sobre morado y los bordes redondeados. En móvil se mantienen titular, descripción y CTA antes de la imagen, que se apila sobre el claim para conservar su legibilidad. El lado izquierdo permanece intacto. La imagen no lleva filtros ni alteraciones cromáticas. El bloque de reservas ocupa un campo morado propio, con cuatro conceptos diferenciados y el mismo peso que la competición. Las secciones alternan texto, listas editoriales y diagramas explicativos; soporte tiene su propio fondo y tono. No hay carruseles, vídeo, popups ni animaciones de entrada que oculten contenido.

La plantilla mantiene las once secciones. Por petición del propietario, se elimina la franja inicial de confianza en ambos idiomas para evitar duplicar la sección inferior de festivales, que conserva los logos y nombres. El selector lleva a la misma landing en el otro idioma. Los CTA interiores llevan a `#contacto`, estable en ambas versiones. Instagram y email son los únicos canales de contacto.

## Recursos y decisiones pendientes

Se han reutilizado los logos corporativos existentes de Etoiles, Weekend Experience y Leyla Raqs BCN. Se han añadido los archivos facilitados por el propietario para Gold Festival, London Raks Intensive, Star Shine y Alraqs Festival, y sustituido el logo de Hips Don't Lie por el nuevo PNG. Los ocho festivales tienen ya su logotipo asignado. Las grafías públicas de los nombres permanecen exactamente como en el documento, incluidos **Etoiles d'Oriente Fest** y **Weekined Experience**; el propietario debe validarlas.

La imagen del hero procede del archivo `Bailarina de danza del vientre bajo luces púrpura.png` adjuntado por el propietario. Se convierte con la dependencia `sharp` ya instalada a WebP de 640 y 1280 píxeles de ancho, calidad 85, sin filtros ni recortes del archivo. Los derivados pesan 32.076 y 83.224 bytes, frente a los 1.937.525 bytes del PNG, y se guardan en `public/images/bellydance/hero-640.webp` y `hero-1280.webp`, compartidos por ES/EN mediante `srcset`. El encuadre se controla con CSS, priorizando el rostro; la imagen se carga con prioridad alta y dimensiones explícitas.

Faltan capturas anonimizadas de inscripciones, reservas, jurado y seguimiento público, foto opcional del equipo y los once retratos autorizados. Para esos recursos se mantienen los fallbacks previstos: diagramas, bloques tipográficos y nombres visibles. No hay avisos de recursos pendientes en la página, interfaces ficticias ni imágenes rotas.

La imagen Open Graph reutiliza `/images/social/og-lumoraevents.jpg` (1200 × 630), sin cambios. Los títulos, descripciones, URL, locale y texto alternativo se localizan. Una imagen social específica de Bellydance puede sustituirse posteriormente. La visualización real dentro de Instagram depende de su caché y solo podrá comprobarse tras publicar.

Antes de publicar quedan por validar grafías, presentación pública de los nombres, permisos de los recursos y decisión de indexación. No se añade `noindex`. **El sitemap existente es automático e incorpora las dos rutas al construir**; no se ha tocado su configuración ni se han añadido enlaces en la navegación corporativa. Excluir las nuevas rutas del sitemap requeriría autorizar un cambio de configuración.

## Previsualización

```sh
npm run dev
```

Abrir `http://localhost:4321/bellydance/` y `http://localhost:4321/en/bellydance/`. Para revisar la salida estática:

```sh
npm run build
npm run preview
```

Las URL con `?utm_source=instagram&utm_medium=dm&utm_campaign=bellydance` sirven la misma landing. No se almacenan ni envían esos parámetros a ningún servicio nuevo.

## Verificaciones

- `npm run build`: correcto, 21 páginas estáticas (19 anteriores y dos landings).
- `npm run check`: sin errores, advertencias ni hints.
- `node --test tests/bellydance.test.mjs`: 8/8 correctas. Comprueba GET/HEAD, recarga y UTM en las rutas canónicas y sus archivos estáticos, metadatos y enlaces recíprocos, las listas completas, los cuatro conceptos de reserva, contacto y recursos locales.
- `npm test`: 28 correctas y dos fallos, exclusivamente las aserciones antiguas de inventario cerrado de HTML y sitemap. `tests/language-migration.test.mjs` permanece intacto por indicación del propietario. No se han eliminado ni cambiado comprobaciones para ocultar esos resultados.
- Prettier sobre los diez archivos nuevos: correcto. No existe un script de lint separado en el proyecto; se ha ejecutado `astro check`.
- Detector de diseño sobre todos los archivos de la landing: sin hallazgos.
- Navegador Chrome real: diez combinaciones ES/EN a 320 × 780, 375 × 812, 390 × 844, 1280 × 900 y 1440 × 1000. Sin desbordamiento horizontal, elementos/textos recortados, errores de consola, excepciones o peticiones fallidas. Titular y CTA principal visibles en el primer pantallazo. CTA a contacto y selector de idioma probados con clics; foco visible y enlace de salto con teclado; preferencia de movimiento reducido comprobada.
- Comparación SHA-256 contra el build previo: los HTML, CSS, JS y recursos corporativos existentes conservan exactamente los mismos bytes. De 49 archivos previos, únicamente cambia `sitemap-0.xml`, al incorporar automáticamente las dos rutas. La captura de la home antes/después también conserva el mismo SHA-256.
- `git diff` sobre los archivos existentes: vacío. Los nuevos archivos corresponden exclusivamente a las dos rutas, su implementación aislada, sus pruebas y este documento. No se han modificado archivos compartidos, configuración, dependencias, navegación, estilos globales ni otras páginas.

Las capturas y resultados auxiliares se guardan fuera del repositorio en `%TEMP%/lumora-bellydance-review/`:

- `preview-es/1440x1000.png`, `preview-es/390x844.png`: primer pantallazo ES.
- `preview-en/1440x1000.png`, `preview-en/390x844.png`: primer pantallazo EN.
- `es/` y `en/`: capturas completas de página a los cinco tamaños, con nombres como `390x844-full.png`.
- `first-es/` y `first-en/`: comprobaciones del primer pantallazo y clic del CTA.
- `browser-results.json`: resultados de interacción, tamaños, desbordamiento y errores.
- `baseline.json` y `corporate-before/`/`corporate-after/`: evidencia de aislamiento.
- `photo-hero-es/` y `photo-hero-en/`: revisión del nuevo hero con la imagen adjunta en móvil, tableta y escritorio. `photo-hero-browser-results.json` registra las diez comprobaciones de navegador tras el cambio. La comparación del componente confirma que la cabecera, el lado izquierdo, los textos del claim y las demás secciones permanecen idénticos; las modificaciones CSS se limitan al bloque derecho.

Las pruebas se han hecho en navegador local, no en dispositivos físicos ni en el navegador integrado real de Instagram. `astro preview` respeta estrictamente la barra final: utilizar las URL de previsualización indicadas arriba. La salida contiene los directorios estáticos requeridos por el hosting actual, sin depender de un router cliente o de nuevas redirecciones.
