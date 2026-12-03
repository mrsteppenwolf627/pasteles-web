# Investigación de palabras clave y SERP — 2026-12-03

Fuentes: GSC (3 meses, 2 sep–1 dic 2026, 347 consultas), autocompletado de Google ([autocompletado-2026-12-03.md](autocompletado-2026-12-03.md)), SERP y Google Maps vistos en el navegador del usuario (es-ES), «Preguntas de los usuarios» del SERP. No se usaron herramientas de pago: **el volumen real de búsqueda es una estimación** (impresiones de GSC + presencia en autocompletado).

## 1. Qué dice GSC (baseline)
Total: 92 clics · 4.250 impresiones · CTR 2,2 % · posición media 5,8. Móvil 74 clics/3.376 impr. (CTR 2,2 %, pos. 5,2); escritorio 18/803 (pos. 8,0).

Por tramo de posición (nº de consultas / impresiones / clics):
| Tramo | Consultas | Impresiones | Clics | Lectura |
|---|---|---|---|---|
| 1–3 | 166 | 738 | 2 | Muy pocas impresiones por consulta (1–5): ruido de cola larga |
| 4–10 | 155 | 1.539 | 12 | Mayor volumen, CTR ~0,8 %: palanca de **título/meta/ficha** |
| 11–20 | 14 | 90 | 0 | Poco |
| 21+ | 12 | 266 | 5 | «tartas de pañales personalizadas» (pos. 24, 5 clics): demanda real, mal posicionada |

Importante: la «posición media 5,8» **engaña**. Muchas consultas tienen 1–3 impresiones y entran en posiciones altas por casualidad. Las consultas con volumen real son pocas.

### Consultas con más impresiones
| Consulta | Clics | Impr. | Pos. | Comentario |
|---|---|---|---|---|
| regalos para bebes | 1 | 193 | 3,8 | Genérica, dominada por grandes tiendas; CTR 0,5 % |
| pasteles de pañales | 4 | 168 | 3,9 | **Núcleo del negocio** |
| tartas de pañales personalizadas | 5 | 110 | 24,1 | Demanda real; mejorar posición |
| pañales / pañalera / pañal / pañaleras | 0 | ~300 | 2–5 | **Intención equivocada** (producto, no regalo). Diluyen el CTR |
| regalos bebé(s) / regalo bebe | 3 | ~300 | 3–5 | Genérica; competir solo en «personalizado» y «original» |
| manoli | 1 | 86 | 2,5 | Marca |
| tartas pañales personalizadas | 0 | 72 | 36,9 | Variante sin «de» |
| pastel pañales / tarta de pañales | 0 | ~90 | 4,8–7 | Genéricas del núcleo |
| comprar tartas de pañales | 0 | 40 | 1,6 | Intención de compra, posición 1,6 y 0 clics: revisar SERP (Shopping domina) |
| cestas de pañales originales | 0 | 36 | 6,4 | Cluster cesta |

### Clusters en los datos actuales
| Cluster | Consultas | Impr. | Clics |
|---|---|---|---|
| Tarta/pastel/cesta de pañales | 62 | 811 | 11 |
| Regalo bebé (genérico/personalizado) | 80 | 1.010 | 6 |
| Pañal/pañalera (intención ajena) | 21 | ~300 | 0 |
| Local (Badalona, Barcelona…) | 10 | 68 | 0 |
| Precio/comprar | 16 | 72 | 0 |
| Baby shower | 11 | 41 | 0 |
| Niño/niña/gemelos | 14 | 25 | 2 |
| Nacimiento/hospital/recién nacido | 14 | 17 | 0 |
| Canastilla | 1 | 1 | 1 |

Local (68 impresiones): «pasteles personalizados badalona» (27, pos. 10,9), «pastel personalizado badalona» (14), «tienda bebe badalona» (11, pos. 2,9). **El tráfico local es casi inexistente en GSC**, pese a que en el SERP de «tarta de pañales badalona» la web es el primer resultado orgánico: la demanda local explícita es baja y hay que captarla por Maps y por «Barcelona».

## 2. Mapa de clusters (propuesta)
Demanda estimada: A alta · M media · B baja (por autocompletado y GSC).

**Pilar 1 — Tartas de pañales** (URL pilar nueva `/tartas-de-panales/`)
- Genérico: tarta de pañales (A), pastel de pañales (A), tartas de pañales personalizadas (M, pos. 24), comprar tarta de pañales (M).
- Niño / niña (M, autocompletado «para niña», «niño»), gemelos/mellizos (B, pero hay reseña de pedido real).
- Baby shower (M: «pastel de pañales para baby shower» aparece en autocompletado).
- Precio (M, preguntas del SERP «¿Cuánto valen las tartas de pañales?»), tamaños/«cuántos pañales lleva» (M, PAA).
- Cesta/moto/carrito de pañales (M: «moto de pañales», «carrito de pañales» tienen mucho autocompletado, pero de tipo «cómo hacer»: intención DIY; solo útil con un enfoque «ya hecha»).

**Pilar 2 — Regalos de nacimiento** (pilar `/regalos-nacimiento/`)
- regalo recién nacido original/personalizado (A, genérico: competir solo en cola larga), regalo hospital (B), canastilla bebé (A pero dominada por Caprabo/hospitales/gratis; solo «canastilla de pañales», B-M), regalo baby shower (A, genérico).

**Pilar 3 — Local** (pilar existente `/pasteles-panales-badalona/`)
- Badalona (B explícita, pero decisiva en Maps), Barcelona (M: aparece en autocompletado «tarta de pañales barcelona», «regalos bebe barcelona»), Santa Coloma, Sant Adrià, Montgat, Maresme (**B/nula**: sin sugerencias de autocompletado).
- Matiz de recogida: *«Barcelona»* se atiende con mensaje de recogida en Badalona; **no crear páginas por cada municipio**: sin demanda y riesgo de contenido duplicado.

Consultas descartadas: «pañales», «pañalera», «cómo hacer una tarta de pañales» (intención DIY; solo un artículo si se quiere captar tráfico de marca/confianza), «canastilla gratis/Caprabo».

## 3. Preguntas de los usuarios (PAA) detectadas
«¿Cuánto valen las tartas de pañales?», «¿Cuánto suele costar una tarta personalizada?», «¿Cuántos pañales lleva una tarta de pañales?», «¿Qué se puede poner en una tarta de pañales?», «¿Qué regalar a un bebé que lo tiene todo?», «¿Cuál es el mejor regalo para un recién nacido?». → Base de FAQ y de artículos (FAQ ya existe; faltan **precios** y **cuántos pañales**).

## 4. SERP de las consultas clave
| Consulta | Qué se ve | Implicación |
|---|---|---|
| tarta de pañales badalona | Shopping patrocinado (39–86 €, envío), web de Manoli **1.ª** (con títulos/snippet antiguos), imágenes de Manoli, Wallapop (anuncios de Manoli M. y otros), Instagram, Infoisinfo | Posición alcanzada; falta actualizar el snippet y añadir precio |
| pasteles de pañales | Manoli **1.ª**, Amazon, Pinterest, La Cestita del Bebé, Shopping con precios 54–183 €, Tartas de Pañales y Más, Cestaland (24,99 € · 4,9 ★), Bebeyou | Competidores nacionales con precio visible y envío (4,95–6,95 €) |
| tartas de pañales personalizadas | Hi Baby, Tartas de Pañales y Más, Walamami, Cestaland; Shopping; PAA de precio | Manoli no aparece en top 10 (pos. 24): hace falta pilar con «personalizadas» y precios |
| regalos para bebes | ChinPum, El Corte Inglés, Cositas Chulas, Pinpi, BabyBjörn, Shopping | Inalcanzable en genérico; priorizar «personalizado/original» |
| tarta de pañales barcelona (Maps) | Lorena Bakery (tartas), **Bebeyou** (4,9 ★/27), **Manoli (5,0 ★/22, 3.ª de 4)**, Bébé Bloom BCN (5,0/6) | Competencia local escasa: oportunidad |

No se vieron AI Overviews en estas búsquedas (puede depender de usuario/sesión). Sí aparece el panel Shopping en casi todas las consultas del núcleo: los competidores con precio y envío ocupan el espacio.

## 5. Competencia relevante
- **Locales**: Bebeyou (Barcelona, Sagrera; web con envío 24–48 h, tienda online), Bébé Bloom BCN, otro vendedor en Badalona listado en Infoisinfo (C/ Baldomer Sola 54). **Ninguno tiene la recogida artesanal en Badalona como propuesta**.
- **Nacionales con web**: La Cestita del Bebé, Tartas de Pañales y Más, Hi Baby, Cestaland, Cositas Chulas, Walamami: catálogo con **precios visibles**, envío a toda España, categorías por niño/niña.
- Rasgos comunes: precio y envío visibles, filtros por precio (<60, 61–90, >90 €), personalización explícita, reseñas, muchas fotos.
- Rasgos de Manoli: reseñas 5,0 en Maps, contacto cercano (reseñas), mellizos, presupuesto a medida, fotos propias. Debilidades: precio no visible en SERP, fotos de producto de Sanity, solo 4 productos, sin Shopping.
