# Registro de cambios

Formato: fecha · bloque · qué · verificación.

## 2026-12-03
- **Fase 0** · Pull de `origin/main` (3 commits), `npm ci` local, auditoría solo lectura. Documentación inicial (`94904e1`).
- **Bloque 1 — Medición (parte A)** · Vercel: añadida variable `PUBLIC_GA_MEASUREMENT_ID=G-XXY67PM3D0` (tipo Config, solo Production). Verificado: producción carga `gtag/js?id=G-XXY67PM3D0`.
- **Bloque 1 — Medición (parte B)** · `src/layouts/Layout.astro`: `window.gtag` quedaba fuera de ámbito por `define:vars`, por lo que los eventos `whatsapp_click`/`phone_click` nunca se enviaban. Corregido (`7f7c461`). Verificado en producción: `typeof gtag === 'function'` y el `dataLayer` recibe `content_view`, `whatsapp_click`, `phone_click`.
  - Limitación: el navegador Brave bloquea `google-analytics.com`, por lo que el tiempo real de GA4 no se pudo ver desde ahí. Pendiente: confirmar con visitas reales (o con Shields desactivado en el sitio) y marcar `whatsapp_click` y `phone_click` como eventos clave en GA4 (solo se puede cuando el evento ya ha llegado una vez).
- **Fase 2 — Documentación** · README raíz reescrito; documentos heredados movidos a `docs/archivo/`; `MENCIONES_EXTERNAS.md` → `docs/seo/menciones-externas.md`; creados inventario de URL, registro, plan y backlog; eliminadas carpetas vacías `03_backend` y `04_frontend`.
