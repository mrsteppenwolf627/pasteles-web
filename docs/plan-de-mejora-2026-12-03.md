# Plan de mejora — Manoli Pasteles de Pañales (propuesta, pendiente de visto bueno)

Fecha: 2026-12-03 · Horizonte: 90 días (hasta ~2027-03-03) · Estado: **investigación hecha, nada ejecutado de este plan**.
Investigación: [seo/investigacion-keywords-2026-12-03.md](seo/investigacion-keywords-2026-12-03.md) · [seo/local-y-tecnico-2026-12-03.md](seo/local-y-tecnico-2026-12-03.md) · [seo/autocompletado-2026-12-03.md](seo/autocompletado-2026-12-03.md).

## 1. Diagnóstico en una página
1. **El volumen de búsqueda es pequeño** (≈1.300 impresiones y ≈28 clics por 28 días). Cada clic cuenta; el objetivo real son **encargos por WhatsApp/llamada**, no tráfico bruto.
2. **Ya somos 1.ª en Google para «tarta/pasteles de pañales Badalona»** y 3.ª de 4 en Maps para Barcelona. La demanda local explícita en GSC es casi nula (68 impresiones): el valor está en **Maps + «Barcelona» + consultas «personalizadas»**.
3. **La mayoría de impresiones son de intención ajena o genérica** («pañales», «pañalera», «regalos para bebes»). Diluyen CTR y posición; no se persiguen.
4. **Demanda con potencial real mal posicionada**: «tartas de pañales personalizadas» (pos. 24), «comprar tarta de pañales» (pos. 1,6 con 0 clics: Shopping con precio domina).
5. **Competidores muestran precio, envío y filtros**; Manoli no muestra precio (y el schema usa 30 € por defecto si falta).
6. **Técnico**: blog de 18,9 MB, NAP incoherente con GBP, sin llms.txt, 8 páginas sin indexar, poco contenido propio.
7. **Palanca principal: local (GBP + reseñas + NAP)**, después contenido por pilares y fichas con precio.

## 2. Estrategia
- **Mensaje**: «Pasteles de pañales artesanales en Badalona · recogida en Badalona (entrega a domicilio solo en Badalona) · para Barcelona y alrededores». Coherente en web, GBP, directorios.
- **Arquitectura por pilares** (tres reglas de enlazado):
  1. *Bidireccionalidad*: cada artículo del cluster enlaza al pilar y el pilar a cada artículo.
  2. *Laterales*: entre artículos del mismo cluster (p. ej. precio ↔ tamaños ↔ cuántos pañales).
  3. *Aislamiento temático*: no enlazar cluster «tartas» con «regalos» salvo vía pilares/home/catálogo.
- Pilar 1 **Tartas de pañales** (`/tartas-de-panales/`, nuevo): personalizadas, niño/niña/gemelos, baby shower, precios, tamaños.
- Pilar 2 **Regalos de nacimiento** (`/regalos-nacimiento/`, nuevo): recién nacido, hospital, canastilla de pañales, baby shower.
- Pilar 3 **Local** (`/pasteles-panales-badalona/`, existente) + **una** página Barcelona (`/tarta-de-panales-barcelona/`, recogida en Badalona; cómo llegar). **Sin páginas por municipio** (Santa Coloma, Sant Adrià, Montgat, Maresme: sin demanda; se mencionan como zona en la landing local).
- Las páginas nuevas se crean como `.astro` en el repo (como la guía existente) para **no depender de Sanity**, que lleva un año sin editarse. Sanity: solo precios, descripciones y fotos de producto (lo edita el usuario; Claude prepara los textos).

## 3. Fases, impacto, esfuerzo y responsable
Impacto = esperado en clics/encargos · Esfuerzo B/M/A · Resp.: C = Claude, U = usuario.

### Fase A — Quick wins técnicos y de datos (semanas 1–2: 4–17 dic) — impacto M, esfuerzo B
| # | Acción | Resp. |
|---|---|---|
| A1 | Solicitar indexación en GSC (cuota diaria): carrito, home, `/productos/`, landing, 4 fichas, guía; luego las nuevas | C (diario) |
| A2 | Convertir las 9 imágenes PNG de `/public` a WebP/dimensionadas (<150 KB), `width/height` y `loading=lazy` (blog de 18,9 MB a <1,5 MB) | C |
| A3 | Corregir schema: CP 08917, geo de Maps, reseñas reales (22) o retirar `aggregateRating`/`review` autopromocionales, `sameAs` ampliado, precio no inventado | C (con datos del usuario) |
| A4 | `public/llms.txt` + revisar `robots.txt` (mantener abierto a bots de IA) | C |
| A5 | Marcar `whatsapp_click` y `phone_click` como eventos clave en GA4; UTM en el enlace web de GBP | C |
| A6 | Redirección `/productos`→`/productos/` y `/blog`→`/blog/` (301) | C |

### Fase B — Local: GBP, reseñas, directorios (semanas 1–6) — impacto **Alto**, esfuerzo M, el usuario lleva el peso
| # | Acción | Resp. |
|---|---|---|
| B1 | GBP: revisar categorías (primaria + «Tienda de regalos» y similares), servicios y **productos con fotos y precio «desde»**, descripción con «Badalona/Barcelona/recogida», horario, área de servicio, mensaje de recogida; atributo «A domicilio» coherente con «solo Badalona» | U (Claude entrega textos) |
| B2 | Publicar en GBP **1 post/semana** (pedido real, tamaño, temporada); subir **≥ 20 fotos** reales (productos, recogida, detalle); activar mensajes/WhatsApp | U |
| B3 | **Reseñas**: pedir reseña a cada clienta tras la recogida (enlace corto de reseña + mensaje de WhatsApp preparado). Objetivo 22 → 45 en 90 días; responder a todas | U (Claude prepara plantilla y QR) |
| B4 | Citas/directorios con NAP idéntico: Páginas Amarillas, Infoisinfo, Cylex, Bing Places, Apple Business Connect, Facebook; enlazar web y Wallapop → web | U / C (preparar fichas) |
| B5 | Decidir si la calle se muestra públicamente (y aplicarlo a web, schema y GBP) | U |

### Fase C — Páginas y contenido (semanas 3–10: 18 dic–23 feb) — impacto Alto, esfuerzo A
| # | Entrega (todas con FAQ+schema, fotos propias, CTA WhatsApp/teléfono) | Resp. |
|---|---|---|
| C1 | Pilar `/tartas-de-panales/`: tamaños, **tabla de precios**, personalización, niño/niña/gemelos, plazos, recogida | C (precios: U) |
| C2 | Pilar `/regalos-nacimiento/` (regalo recién nacido, canastilla de pañales, hospital) | C |
| C3 | `/tarta-de-panales-barcelona/`: recogida en Badalona, cómo llegar, distancias, tiempo de preparación | C |
| C4 | Cluster tartas (8–10 artículos cortos y útiles): *cuántos pañales lleva*, *cuánto cuesta*, *tarta de pañales niña/niño/gemelos*, *baby shower*, *qué incluye* (ya existe), *cómo cuidarla/desmontarla* | C |
| C5 | Reescribir las 4 fichas con descripciones propias (400–600 palabras, medidas, nº de pañales, marca, personalización, preguntas) y **precio real** | U (Claude redacta; U sube a Sanity) |
| C6 | Home: reforzar mensaje «recogida en Badalona, para Barcelona» y enlaces a pilares (CTR/SERP) | C |
| C7 | Enlazado según las 3 reglas; actualizar sitemap/inventario | C |

### Fase D — Precio y Shopping (semanas 4–8) — impacto M-A, esfuerzo M
| # | Acción | Resp. |
|---|---|---|
| D1 | Mostrar precio real en fichas y listados (competidores lo hacen; GSC ya detecta 1 producto) | U decide, C implementa |
| D2 | **Google Merchant Center (fichas gratuitas)** con los 4 productos (feed + recogida local) para entrar en el panel Shopping, que domina el SERP | U (alta) / C (feed) |

### Fase E — Seguimiento y mejora continua (desde semana 3, mensual)
Informe GSC + GA4 + GBP (visitas, llamadas, mensajes), ajuste de títulos por CTR, solicitudes de indexación, backlog. C.

## 4. Calendario resumido
| Periodo | Hitos |
|---|---|
| 4–17 dic | Fase A completa; GBP revisado (B1–B2); plantilla de reseñas |
| 18 dic–14 ene | Pilar 1 + landing Barcelona (C1, C3); precios reales; directorios (B4) |
| 15 ene–11 feb | Pilar 2 + 4–5 artículos (C2, C4); fichas reescritas (C5); Merchant Center (D2) |
| 12 feb–3 mar | Resto del cluster, ajuste por GSC, revisión de resultados a 90 días |
Estacionalidad: dic–ene (Reyes, rebajas) y feb–mar (nacimientos) mantienen demanda; sin picos grandes esperados.

## 5. Métricas objetivo (ventanas de 28 días; GSC salvo indicación)
Baseline (últimos 91 días, normalizado a 28 días): ≈28 clics · ≈1.300 impresiones · CTR 2,2 % · 12 páginas indexadas · GBP 22 reseñas · eventos WhatsApp/teléfono: **sin datos** (la medición empezó el 3 dic).

| Métrica | Día 30 | Día 60 | Día 90 |
|---|---|---|---|
| Clics GSC (28 d) | 35 | 50 | 75 |
| Impresiones (28 d) | 1.600 | 2.300 | 3.300 |
| CTR | 2,5 % | 2,8 % | 3,0–3,5 % |
| Posición «pasteles/tartas de pañales» | top 5 | top 4 | top 3 |
| Posición «tartas de pañales personalizadas» | 15–20 | 10–15 | ≤10 |
| Páginas indexadas | 16 | 20 | 24+ |
| Clics WhatsApp+teléfono (GA4, 28 d) | fijar línea base | +25 % | +50 % |
| Reseñas GBP | 28 | 36 | 45 |
| Visitas a la ficha GBP / llamadas (GBP) | línea base | +20 % | +40 % |
Notas: las cifras son **estimaciones prudentes** con volumen pequeño; la variación semanal es grande. Se evalúa tendencia de 28 días. El CTR global se ve penalizado por consultas genéricas de intención ajena (no se persiguen); se mide también el **CTR de consultas cualificadas** (cluster tartas y local).

## 6. Riesgos
- Volumen bajo: los resultados dependen más de conversión (WhatsApp) y de Maps que de clics.
- Precio: mostrar precios obliga a mantenerlos; si no se desea, usar «desde» y rangos.
- Dependencia de acciones del usuario (GBP, reseñas, Sanity): sin ellas el impacto local cae a la mitad.
- Cuota diaria de GSC para solicitar indexación (≈10/día): se escalona.
- Brave bloquea GA4 en el navegador del usuario: verificar con visitas reales.

## 7. Decisiones que necesito del usuario
1. ¿Se muestra la dirección de calle (Carrer Apenins 62) en la web? ¿O solo «Badalona» con área de servicio?
2. ¿Precios reales visibles (rangos «desde» por modelo)? Pasar lista de precios y tamaños (nº de pañales por piso).
3. ¿Quién gestiona GBP (acceso para revisar categorías/productos) y se compromete a pedir reseñas?
4. ¿Apruebas crear pilares nuevos (tartas, regalos), la página Barcelona y el alta en Merchant Center?

> Estado y pendientes actuales: ver `docs/pendiente-final.md`.

## 8. Ampliación aprobada por el usuario (2026-12-03): 14 acciones, 6 bloques
Una publicación por bloque; build, verificación en producción y vuelta atrás si falla.
- **Bloque 1 — protección y velocidad:** (1) pipeline de validación previo al despliegue (`npm run validate`, Zod, schema-dts, grafo de enlaces, canonical, sitemap, noindex, robots, tests negativos, GitHub Actions con `paths-ignore` y mínimo de minutos); (2) auditoría de etiquetas de todas las URL; (3) imágenes y Core Web Vitals medidos antes y después.
- **Bloque 2 — catalán (6):** validar demanda con datos antes de traducir; solo si hay demanda, versión `ca` de páginas clave con hreflang.
- **Bloque 3 — CTR y schema (4, 5):** auditoría CTR/SERP; schema completo (área de servicio, HowTo, Breadcrumb, FAQ en pilares).
- **Bloque 4 — contenido (7, 8):** landings por ocasión sin canibalizar; calendario estacional.
- **Bloque 5 — GEO y canales (9, 10, 11):** auditoría GEO en asistentes de IA, IndexNow, Pinterest (preparado; cuenta del usuario).
- **Bloque 6 — conversión y medición (12, 13, 14):** WhatsApp prellenado por página, botones fijos móviles, recorrido, informe mensual GSC+GA4 por Actions.
