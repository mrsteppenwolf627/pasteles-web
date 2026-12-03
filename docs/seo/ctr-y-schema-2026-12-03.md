# Bloque 3: CTR y schema
## CTR por posición (GSC, 3 meses: 92 clics / 4.250 impr. / CTR 2,2 % / pos. 5,8)
- Posiciones 4–10: 1.539 impresiones, CTR ≈ 0,8 % → es la palanca. Referencia orientativa: pos. 4–6 debería dar 3–6 %.
- Intención equivocada (pañales/pañalera, ~300 impr., 0 clics) diluye el CTR global: no se persigue.
- «regalos para bebes»: pos. 3,8 y CTR 0,5 %: dominada por grandes tiendas; se diferencia con «hecho a mano», «Badalona», precio «desde».
## Señales de la competencia en la SERP (tarta de pañales Badalona/Barcelona)
Fichas de Maps con 4,9–5,0 ★ y 6–27 reseñas, precios visibles en la ficha de producto, fotos propias, y títulos con precio/«envío». Manoli: 5,0 ★ (22), única en Badalona, pero títulos/snippets antiguos en la SERP.
## Acciones aplicadas
- Títulos/metas con ciudad, «hecho a mano», «Pídelo por WhatsApp», «desde N €» (fases previas) y recortados a ≤ 70 caracteres (validador).
- Precio «Desde N €» visible y en Offer solo cuando es real; sin aggregateRating autoservido.
- Pendiente fuera del repo: reseñas (22 → 45), productos y fotos en GBP (docs/local/perfil-google.md). Reevaluar el CTR por URL a los 28 días del recrawl.
## Schema (estado tras este bloque)
- Home: LocalBusiness con `areaServed` = Badalona (coherente con la política: entrega solo en Badalona; Barcelona es recogida), horario, geo, hasMap; **HowTo «Cómo encargar»** (4 pasos visibles en la página).
- Pilares y artículos: Article + WebPage + BreadcrumbList + FAQPage (componente `Contenido.astro`); validado por `npm run validate`.
- Nota: Google ya no muestra rich results de HowTo/FAQ para la mayoría de sitios; se mantienen por coherencia semántica y lectura por asistentes de IA.
