# Registro de cambios

Formato: fecha · bloque · qué · verificación.

## 2026-12-03
- **Fase 0** · Pull de `origin/main` (3 commits), `npm ci` local, auditoría solo lectura. Documentación inicial (`94904e1`).
- **Bloque 1 — Medición (parte A)** · Vercel: añadida variable `PUBLIC_GA_MEASUREMENT_ID=G-XXY67PM3D0` (tipo Config, solo Production). Verificado: producción carga `gtag/js?id=G-XXY67PM3D0`.
- **Bloque 1 — Medición (parte B)** · `src/layouts/Layout.astro`: `window.gtag` quedaba fuera de ámbito por `define:vars`, por lo que los eventos `whatsapp_click`/`phone_click` nunca se enviaban. Corregido (`7f7c461`). Verificado en producción: `typeof gtag === 'function'` y el `dataLayer` recibe `content_view`, `whatsapp_click`, `phone_click`.
  - Limitación: el navegador Brave bloquea `google-analytics.com`, por lo que el tiempo real de GA4 no se pudo ver desde ahí. Pendiente: confirmar con visitas reales (o con Shields desactivado en el sitio) y marcar `whatsapp_click` y `phone_click` como eventos clave en GA4 (solo se puede cuando el evento ya ha llegado una vez).
- **Fase 2 — Documentación** · README raíz reescrito; documentos heredados movidos a `docs/archivo/`; `MENCIONES_EXTERNAS.md` → `docs/seo/menciones-externas.md`; creados inventario de URL, registro, plan y backlog; eliminadas carpetas vacías `03_backend` y `04_frontend`.

## 2026-12-03 (continuación)
- **Bloque 3 — Indexación/enlazado** (`85cae21`): títulos cortos y metas de ~155 caracteres en las 4 fichas (antes 70–93); enlaces internos con barra final en cabecera, pie, listados y breadcrumbs; bloque «Cómo encargar» en la home con enlaces a landing, guía y FAQ (recogida en Badalona, entrega solo en Badalona, Barcelona/Sant Adrià/Santa Coloma para recoger). Verificado: 200 en todas las URL y títulos nuevos en producción.
- **Bloque 4 — CTR** (`8d9d9ad`): títulos/metas de home, `/productos/` y `/pasteles-panales-badalona/` orientados a «pasteles de pañales», «regalo bebé», «personalizadas», Badalona y Barcelona. Verificado en producción.
- **Bloque 3b — Calidad de fichas** (`dd19f3e`): sección «Cómo pedir» (plazos, recogida) y «Otros modelos» en cada ficha. Motivo: la ficha del carrito está «Rastreada, actualmente sin indexar» (contenido escaso). Verificado en producción.
- **Vercel** · Dominio sin www: redirección cambiada de 307 a **308 Permanente** (equivalente a 301). Verificado con curl.
- **GSC**: la solicitud de indexación falló por «Cuota excedida». Pendiente repetir mañana.

## 2026-12-03 (investigación, sin cambios en producción)
- Investigación de keywords, SERP, competencia, GBP, técnica y GEO; plan de mejora a 90 días propuesto (`plan-de-mejora-2026-12-03.md`). Solo documentación.

## 2026-12-03 (Bloque C: contenido y arquitectura de enlaces)
- 3 páginas pilar: `/tartas-de-panales/`, `/regalos-nacimiento/`, `/tarta-de-panales-barcelona/`; 9 artículos nuevos (cluster tartas y regalos) desde `src/data/` con componente común `Contenido.astro` (FAQ + schema).
- Enlazado: pilar↔artículos (bidireccional), laterales por cluster, sin cruces entre clusters; pilares en Header, Footer, home y landing; «Sigue leyendo» en artículos de Sanity.
- docs/local/ (textos GBP, reseñas, directorios) añadidos; política confirmada: sin entrega en hospitales.
- Pendiente: fichas de producto con FAQ propia (requieren tallas/precios reales del usuario).

## 2026-12-03 (Fase D preparada, GSC, revisión GBP)
- `scripts/generate-merchant-feed.mjs` + `docs/merchant/{README.md,feed.tsv}`: feed de 4 productos desde Sanity, **sin publicar**. Bloqueo: los precios son «desde»; Merchant exige precio exacto.
- GSC: cuota de indexación agotada; cola priorizada en `docs/seo/indexacion-pendiente.md`.
- GBP: sin cambios; la sesión de Brave no tiene acceso al perfil de Manoli (ver `docs/local/revision-perfil-google.md`).

## 2026-12-03 (Bloque 1: protección y velocidad)
- Pipeline `npm run validate` (ver `docs/validacion.md`): 19 tests negativos, validación Zod del contenido, grafo de enlaces, canonical, sitemap, robots, JSON-LD con propiedades obligatorias. Puerta en Vercel (`buildCommand` + `ignoreCommand`) y workflow `validate.yml` con `paths-ignore`.
- Hallazgo real corregido: enlace roto `/productos/null/` (producto de Sanity sin slug) → consulta filtra `defined(slug.current)`.
- Auditoría de etiquetas (35 URL): 0 errores; títulos largos recortados desde componentes; width/height en todas las imágenes de Sanity; primeras 2 imágenes del catálogo y la home con carga prioritaria; preconnect a cdn.sanity.io.
- CWV (móvil): PageSpeed API sin cuota; medición en navegador: `/productos/` LCP 4,8 s antes (imagen perezosa como LCP). Después (producción, desplegado): LCP 0,43 s (H1), CLS 0. Medición de escritorio en navegador; PSI móvil sin cuota (repetir cuando se restablezca).
- Plan ampliado (14 acciones) en `plan-de-mejora-2026-12-03.md` §8.

## 2026-12-03 (Bloque 2: catalán)
- Demanda validada con datos: sin demanda medible → no se traduce. Documentado en `docs/seo/catalan-demanda-2026-12-03.md` (revisión a 90 días).

## 2026-12-03 (Bloque 3: CTR y schema)
- `docs/seo/ctr-y-schema-2026-12-03.md`. Home: HowTo «Cómo encargar» con pasos visibles; `areaServed` ajustado a Badalona (política de entrega). Breadcrumb y FAQ ya existían en pilares/artículos.

## 2026-12-03 (Bloque 4: ocasiones y calendario)
- 4 artículos nuevos (revelación de sexo, bautizo, compañeros de trabajo, Navidad); baby shower y gemelos ya existían (no se duplican). Calendario en `docs/seo/calendario-contenido-estacional.md`; inventario actualizado.

## 2026-12-03 (Bloque 5: IndexNow y Pinterest)
- IndexNow: clave en `public/<clave>.txt` y `scripts/indexnow.mjs` (solo URLs nuevas/cambiadas). Pinterest preparado en `docs/pinterest/README.md`; pendiente la cuenta del usuario.
- Auditoría GEO: `docs/seo/auditoria-geo-2026-12-03.md` (Perplexity: Manoli nº 1 para Badalona, ausente para Barcelona; ChatGPT/Gemini pendientes a mano). IndexNow enviado (202, 10 URLs).

## 2026-12-03 (Bloque 6: conversión y medición)
- Barra fija móvil (WhatsApp + Llamar) y mensaje prellenado por página; revisión en `docs/recorrido-conversion.md`.
- Informe mensual GSC+GA4: script y workflow listos; requiere cuenta de servicio (`docs/informe-mensual-configuracion.md`).

## 2026-12-03 (Imágenes ilustrativas de artículos y pilares)
- Auditoría: los 13 artículos nuevos y los 3 pilares ya tenían imagen destacada, pero 5 compartían la misma. Se generaron 8 imágenes únicas con Gemini (sesión del usuario), sin texto, logotipos ni personas, y se asignaron a: bautizo, revelación de sexo, gemelos, regalo para hospital, moto/castillo/carrito, Navidad, pilar regalos-nacimiento y «bebé que lo tiene todo».
- Optimización: WebP 1200×800 y 640×400 (`srcset`), width/height, carga prioritaria en cabecera; alt en español («Ilustración de…»); nota visible «Imagen ilustrativa: no es una foto de un producto real»; og:image y ImageObject (Article y WebPage) con dimensiones.
- Completado: baby shower y niño o niña regeneradas y publicadas (10 imágenes únicas en total).

## 2026-12-03 (cierre del día)
- CWV móvil (Lighthouse local): rendimiento 92–99, CLS 0; corregidos aria-label del menú y contraste (`docs/seo/cwv-movil-2026-12-03.md`).
- GEO: bloque «En resumen» en `/tarta-de-panales-barcelona/` y respuesta corta en `llms.txt`; ChatGPT/Gemini quedan para el usuario (sesión propia).
- Fichas de producto: FAQ visible + FAQPage (sin datos nuevos inventados).
- GSC: cuota excedida de nuevo; cola actualizada. Lista final: `docs/pendiente-final.md`.
