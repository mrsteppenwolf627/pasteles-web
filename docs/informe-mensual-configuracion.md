# Informe mensual automático (GSC + GA4) — cómo activarlo
Preparado: `scripts/monthly-report.mjs` y `.github/workflows/informe-mensual.yml` (día 2 de cada mes; escribe `docs/informes/AAAA-MM.md`; los commits en `docs/` no lanzan la validación). **No funciona hasta crear una cuenta de servicio.** Pasos (los hace el usuario, ~10 min):
1. console.cloud.google.com → crear proyecto «manoli-informes» → *APIs y servicios* → habilitar **Google Search Console API** y **Google Analytics Data API**.
2. *IAM y administración → Cuentas de servicio* → crear («informe-mensual») → pestaña *Claves* → *Agregar clave → JSON* y descargarla (no subirla al repo).
3. Copiar el correo de la cuenta de servicio (`...@...iam.gserviceaccount.com`).
4. Search Console → *Configuración → Usuarios y permisos* → añadir ese correo con permiso **Restringido** (solo lectura).
5. GA4 → *Administrar → Acceso a la propiedad* → añadir el correo con rol **Lector**; anotar el *ID de propiedad* (Administrar → Detalles de la propiedad).
6. GitHub → repo → *Settings → Secrets and variables → Actions* → crear: `GOOGLE_SA_JSON` (contenido completo del JSON), `GSC_SITE_URL` (la propiedad tal como aparece en GSC; con prefijo de URL: `https://www.manolipastelesdepañales.com/`), `GA4_PROPERTY_ID` (solo números).
7. *Actions → informe-mensual → Run workflow* para probar. Coste: < 1 min/mes.
