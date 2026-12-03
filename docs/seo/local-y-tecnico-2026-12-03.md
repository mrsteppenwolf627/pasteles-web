# SEO local, técnico y GEO — auditoría 2026-12-03

## 1. Perfil de Empresa de Google (GBP) — existe
Visto en Google Maps (solo lectura):
- Nombre: «Manoli - Pasteles de Pañales y Regalos Bebé». Categoría visible: **Tienda de artículos para bebés**. Atributo «A domicilio».
- **5,0 ★ con 22 reseñas** (recientes: hace 3 y 9 meses; la última de hace 2 años con respuesta). Propietaria responde.
- Dirección: Carrer Apenins, 62, 08917 Badalona · tel. 678 84 64 24 · web `manolipastelesdepañales.com` · horario hasta las 20:00 (abierta).
- Aparece en Maps para «tarta de pañales barcelona» (3.º de 4) y es el único resultado en «tarta de pañales badalona».
- No pude ver desde fuera: número de fotos, productos, publicaciones, Q&A, categorías secundarias, área de servicio (requiere el panel del propietario).

### Incoherencias NAP detectadas (corregir)
| Dato | Web (schema) | GBP |
|---|---|---|
| Código postal | 08911 | **08917** |
| Coordenadas | 41,4469 / 2,245 | **41,4553 / 2,2228** |
| Nº de reseñas | 15 | **22** |
| Dirección de calle | no consta | Carrer Apenins, 62 |
| Horario | L–D 10:00–20:00 | hasta 20:00 (verificar días) |
| Mensaje de servicio | «Entrega en mano» / recogida | «A domicilio» |

Decisión pendiente del usuario: ¿se muestra la calle públicamente en la web? (ya es pública en Maps). Si es un negocio desde casa, valorar «área de servicio» en GBP y ocultar la calle.

### Otras observaciones
- Anuncios de **Wallapop** de «Manoli M.» aparecen en el SERP de «tarta de pañales badalona». Añadir la web en el perfil de Wallapop; es tráfico y reseñas de segunda mano que podrían convertirse en consultas directas.
- `sameAs` solo incluye Instagram (`@grageramanoli`). Añadir GBP/Maps, Wallapop, Facebook si existe.
- Directorios locales: Infoisinfo lista a otro proveedor en Badalona; revisar si Manoli está en Infoisinfo, Páginas Amarillas, Cylex, 11870, Yelp, Bing Places, Apple Business Connect (ver `menciones-externas.md`, NAP oficial).

## 2. Datos estructurados (en el código actual)
- `LocalBusiness` en home con `geo`, `areaServed` (Badalona, Barcelona), `openingHours`, `sameAs`, `hasOfferCatalog`, `aggregateRating` 5,0 con 15 reseñas y `review`.
  - Problemas: datos del apartado anterior; **`aggregateRating` y `review` sobre la propia empresa en su propia web son «autopromocionales»**: Google no muestra estrellas por ellos y puede considerarlos engañosos si no están visibles. Recomendado: mantenerlos solo si las reseñas están visibles en la página y con el número real, o eliminarlos y mostrar la valoración de Google en la web (widget/texto).
  - `priceRange` ya existe. Tipo: mantener `LocalBusiness` (o `Store`); **no usar `Bakery`**: no es repostería comestible.
- `Product` en fichas con `offers`; precio por defecto 30 € cuando Sanity no tiene precio (`numericPrice` = 30 si falta). **Riesgo**: ofrecer un precio no real a Google (Shopping/rich results). Revisar con el usuario precios reales o usar `AggregateOffer` con rango.
- GSC muestra enhancements: Breadcrumbs (6) y Review snippets (6) válidos; Product snippets 1 y Merchant listings 1 (válidos, sin errores).
- FAQ (schema) existe en `/preguntas-frecuentes/`.

## 3. Rendimiento y Core Web Vitals
- PageSpeed API sin cuota hoy; medido en navegador real: home TTFB 120 ms, carga completa ~0,5 s, ~6 KB transferidos (imágenes servidas desde Sanity CDN en WebP): **correcta**.
- **Problema serio**: `/blog/` transfiere **18,9 MB** (8 imágenes PNG de 2,1–2,7 MB desde `/public`). Además `imagen-thumbnail2.png` (6,2 MB) es la imagen del schema. Riesgo de LCP malo, abandono móvil y limitación de rastreo. Las imágenes no llevan `width`/`height` (riesgo de CLS).
- Móvil = 79 % del tráfico → prioridad.

## 4. Indexación y enlazado
- 12 indexadas, 14 no: 4 alternativa con canonical, 2 noindex (correctas), 6 «Descubierta, no indexada», 2 «Rastreada, no indexada». Ficha del carrito: rastreada y no indexada; `/productos/` y ficha «tarta clásica»: indexadas.
- La web tiene **pocas páginas con contenido propio** (4 fichas finas, 8 artículos que casi no reciben impresiones). Google rastrea pero no prioriza.
- Enlazado: ya con barra final y bloque de enlaces en la home. Faltan **pilares** y relaciones pilar↔cluster (ver plan).
- Mismo contenido bajo `/productos` sin barra (200) además de `/productos/`: canonical correcto, valorar redirección.
- Oportunidad inmediata: en el SERP Google aún muestra **títulos y snippets antiguos** (p. ej. «Entrega en Mano - Manoli», «Pastel de Pañales Artesanal en Badalona — Personaliza Hoy»); al recrawl se actualizarán.

## 5. GEO (buscadores y asistentes de IA)
- `robots.txt`: permite todo (`User-agent: *` Allow) → GPTBot, ClaudeBot, PerplexityBot, Google-Extended pueden rastrear. Correcto; no bloquear.
- `llms.txt`: **no existe** (404). Crear `public/llms.txt` con descripción del negocio, recogida en Badalona, precios/servicios y enlaces clave (esfuerzo muy bajo).
- GA4: 9 sesiones (10 %) vienen de «AI Assistant» con mayor interacción (1 min): confirmar que se cita contenido de la web; mantener respuestas directas y datos concretos (precio, plazo, recogida, tamaños) en FAQ y artículos.
- Contenido citable: tablas de tamaños/precios, «cuántos pañales lleva», plazos, zona de recogida; fechas de actualización visibles.
