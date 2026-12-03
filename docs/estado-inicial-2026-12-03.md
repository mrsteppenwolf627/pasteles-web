# Estado inicial — 2026-12-03 (Fase 0, solo lectura)

## 1. Git
- Local estaba limpio y 3 commits por detrás de `origin/main`; se hizo `pull --ff-only` (de `782ea0a` a `9ae32eb`). Sin cambios locales, sin ramas extra.
- Se ejecutó `npm ci` (solo `node_modules`, ignorado por git) porque las dependencias locales estaban desactualizadas.
- Último commit del repo: 2026-10-12. Nada publicado desde entonces.

## 2. Proyecto
- **Qué es**: web de un negocio local de Badalona (pasteles/tartas de pañales y regalos de nacimiento, hechos a mano). Conversión por **WhatsApp y teléfono** (enlaces `wa.me` / `tel:`); no hay carrito ni pagos ni formularios.
- **Stack**: Astro 5 (SSG, `trailingSlash: always`) + Tailwind 3 + React islands + Sanity (projectId `y7m52g15`, dataset `global`) para productos y blog. Hosting Vercel (HTTPS; http→308, apex→307 a www).
- **Build**: compila correctamente, 23 páginas.
- **Rutas** (23): inicio, `/productos/` + 4 fichas (desde Sanity), `/pasteles-panales-badalona/`, `/contacto/`, `/sobre-nosotros/`, `/preguntas-frecuentes/`, `/entrega-hospitales/` (noindex), `/aviso-legal/` y `/privacidad/` (noindex), `/blog/` + 8 artículos (1 página `.astro` fija + 7 desde Sanity), 404.
- **SEO técnico**: title, meta description, canonical, robots, OG/Twitter en `Layout.astro`; 1 H1 por página; JSON-LD en casi todas (LocalBusiness, Breadcrumb, Product, FAQ, Article); `robots.txt` correcto; `/sitemap-index.xml` (19 URLs, excluye legales y hospitales) enviado a GSC. Meta descriptions de las 4 fichas de producto muy cortas (70–93 caracteres). Títulos de producto largos (con "Regalo para bebé en Badalona" añadido). Algunas páginas sin sufijo de marca (inconsistencia menor).
- **Analítica**: GA4 `G-XXY67PM3D0` se carga solo si existe la variable `PUBLIC_GA_MEASUREMENT_ID` en el build. Hay eventos propios (clic WhatsApp/teléfono, vistas de producto) en `Layout.astro`.

## 3. Hallazgo crítico: GA4 no se carga en producción
- El HTML de producción **no contiene** `googletagmanager` ni el ID. `.env.example` documenta la variable, pero probablemente no está definida en Vercel (no verificado: la integración de Vercel pidió re-autorizar el equipo).
- GA4 (propiedad `517776168`, cuenta `378788667`) muestra "sin datos" en los últimos 7 días, aunque en 90 días registró 89 sesiones → el seguimiento se ha perdido o es intermitente. Hay que confirmarlo.
- **Eventos clave = 0**: no hay conversiones definidas (clic en WhatsApp/llamada no está marcado como evento clave).

## 4. Search Console (propiedad prefijo URL `https://www.manolipastelesdepañales.com/`, cuenta `/u/2/`)
Últimos 3 meses (2 sep–1 dic 2026): **92 clics · 4,25 K impresiones · CTR 2,2 % · posición media 5,8** (vs. auditoría de marzo: 58 clics, 3.390 impr., CTR 1,7 %, pos. 9,2 → mejora).
- Consultas (347 en total): "tartas de pañales personalizadas" 5 clics/110 impr.; "pasteles de pañales" 4/168; "regalo bebe" 2/59; "regalos para bebes" 1/193; "manoli" 1/86 (marca); "regalos bebes" 1/69; "regalos bebe personalizados" 1/32.
- Páginas (13): la home concentra 80 clics y 4.062 impr. (95 %). `/pasteles-panales-badalona/` 7/149; blog "qué es un pastel de pañales" 3/113; `/contacto/` 1/103; fichas de producto 1 clic cada una (78, 64, 48, 10 impr.); `como-elegir-tarta-panales-badalona` 0/73.
- Indexación: **12 indexadas, 14 no**: 6 "Descubierta, no indexada actualmente", 2 "Rastreada, no indexada", 4 "alternativa con canonical", 2 noindex (esperado). Validaciones sin iniciar.
- Sitemap: `/sitemap-index.xml` leído el 26-nov, correcto, 19 descubiertas.
- Existe también la propiedad sin www (`https://manolipastelesdepañales.com/`): no consultada.

## 5. GA4 (últimos 90 días, 4 sep–2 dic)
- 89 sesiones, 69 usuarios activos, 228 vistas, 67 % interacción, 0 eventos clave.
- Canales: Orgánico 51 (57 %), Directo 29 (33 %), **AI Assistant 9 (10 %, mayor interacción: 1 min)**.
- Páginas: `/` 99 vistas, `/productos` 60, ficha tarta clásica 12, FAQ 7, ficha carrito 7, contacto 6.
- Rutas en GA4 sin barra final en algunas (`/productos`), por redirecciones desde versiones antiguas.

## 6. Problemas y oportunidades priorizados
1. **Restaurar GA4 en producción** (definir `PUBLIC_GA_MEASUREMENT_ID` en Vercel + redeploy y verificar). Sin esto no se mide nada.
2. **Definir conversiones**: marcar clic WhatsApp, llamada y (si procede) vista de contacto como eventos clave.
3. **Indexación**: 8 páginas sin indexar (6 descubiertas/2 rastreadas). Revisar cuáles (probablemente blog nuevo y fichas), mejorar enlazado interno y solicitar indexación por bloque.
4. **Dependencia de la home** (95 % de impresiones): las demás páginas casi no reciben tráfico. Reforzar landings (`/pasteles-panales-badalona/`, `/productos/`).
5. **Consultas genéricas con muchas impresiones y 1 clic** ("regalos para bebes" 193, "pasteles de pañales" 168): optimizar title/meta de home y categoría para subir CTR.
6. **Meta descriptions cortas y títulos largos en las 4 fichas de producto**.
7. **Contenido del blog** (8 artículos, casi sin clics): decidir si ampliar con consultas reales de GSC o consolidar.
8. **Aprovechar tráfico de asistentes IA (10 %)**: mantener contenido GEO/FAQ y datos estructurados claros.
9. **Higiene del repo**: `README.md` de plantilla Astro, `README new.md`, `CONTEXT.md`, carpetas `01–04`, `.sanity`, `.env`/`.env.local` presentes (comprobar que están ignorados, ya lo están en `.gitignore`), build con avisos de scripts de npm. Consolidar en `docs/`.
10. **Unificar propiedades GSC** (www / sin www / dominio) y verificar redirección apex (307 temporal → debería ser 308/301).

## 7. Plan propuesto por fases (a validar)
- **Fase 1 — Medición** (bloque 1): GA4 en producción, eventos clave, verificación en tiempo real.
- **Fase 2 — Base documental**: inventario de URL, registro de cambios, backlog, carpeta `seo/` y `analytics/`.
- **Fase 3 — Indexación y SEO de fichas**: metas/títulos de productos, enlazado interno, solicitud de indexación.
- **Fase 4 — CTR en home y landings**: títulos/metas guiados por consultas de GSC.
- **Fase 5 — Contenido**: revisión del blog y nuevas landings locales según datos.
- **Fase 6 — Seguimiento mensual** de GSC y GA4.
Cada bloque: build + pruebas, publicación única, verificación en producción, vuelta atrás si falla.

## 8. Preguntas abiertas para el usuario
Ver mensaje de entrega (objetivo del negocio, zona de entrega, acceso a Vercel, quién edita Sanity).
