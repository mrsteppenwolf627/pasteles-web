# Google Merchant Center (fichas gratuitas) — preparado, NO publicado

Estado: `feed.tsv` generado desde Sanity con `node scripts/generate-merchant-feed.mjs` (4 productos). **No está público ni subido.**

## Bloqueos (decide el usuario)
1. Los precios de Sanity son «desde» (30/40/50/65 €). Merchant exige un precio exacto por producto y lo compara con la web: hay que fijar un precio base real por modelo (o no subirlos). Sin eso, no subir el feed.
2. Crear la cuenta en merchants.google.com (la crea el usuario, con la cuenta de Google del negocio) y verificar/reclamar el dominio en GSC.
3. Políticas obligatorias en la web: devoluciones y envíos (aquí: sin envío por mensajería; recogida en Badalona; entrega a domicilio solo en Badalona). Hay que indicarlo en Merchant (envío: recogida en tienda) y tener una página visible. Revisar si el producto personalizado puede declararse «no admite devolución».
4. Imágenes: las de Sanity CDN sirven; mejor ≥ 800 px, fondo limpio.

## Pasos de alta
1. merchants.google.com → crear cuenta, país España, nombre y dirección del negocio (la dirección no se muestra en la web).
2. Verificar y reclamar `manolipastelesdepañales.com` (Search Console, ya verificada).
3. Programas → Fichas gratuitas (Surfaces across Google) → activar.
4. Productos → Añadir → Feed → subida programada o manual de `docs/merchant/feed.tsv` (TSV, UTF-8).
5. Envío: ajustar a «recogida» / zona Badalona; impuestos: según el régimen del negocio.
6. Revisar diagnóstico y corregir rechazos; las fichas gratuitas tardan días en aparecer.

## Regenerar
`node scripts/generate-merchant-feed.mjs` (omite productos sin precio o sin imagen y lo lista).
