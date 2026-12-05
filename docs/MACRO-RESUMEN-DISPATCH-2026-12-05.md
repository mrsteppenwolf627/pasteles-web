# Macro resumen de Dispatch: traspaso a Projects (5-dic-2026)

Documento para continuar el trabajo en el nuevo entorno (Projects / Cowork / Claude Code) sin perder contexto. Léelo entero antes de proponer nada.

---

## 1. Quién es el usuario y cómo trabajar con él

- Aitor (aitoralmu21@gmail.com). Trabaja desde un ordenador de oficina con Windows (usuario a.alarcon) y desde el móvil.
- **Preferencias de respuesta:** serio y breve. Sin sugerencias, preguntas ni planes salvo que los pida, o salvo que haga falta una decisión suya. Al final de cada mensaje: número de mensajes y contexto usado.
- **Modelos:** Haiku para lo sencillo; Sonnet para cambios delicados en producción.
- **Autonomía:** autorizado a publicar en producción de forma autónoma, con pruebas, verificación y vuelta atrás si algo falla. Una publicación por bloque.
- **Norma de oro:** no romper nada de lo que funciona. Solo cambios constructivos.
- **Metodología que le gusta:** plan → su visto bueno → ejecución por bloques → briefing corto al cerrar cada bloque. Documentación viva en `docs/` de cada repo.
- **Recursos del ordenador:** sin procesos en segundo plano, tests con `--maxWorkers=2`, un build cada vez y cerrar las pestañas del navegador al terminar (el equipo se ralentizó una vez).
- **Navegador:** Brave, con sus sesiones (GSC en la cuenta `/u/2/`, GA4, GitHub, Vercel, Pinterest, Amazon Afiliados, Gemini, Supabase). Claude in Chrome funciona en Brave. El navegador integrado de Claude no tiene sus sesiones.
- **Fin de semana sagrado** (salvo lo que pida él).
- No mencionar la prueba de cobro de Stripe salvo que la saque él.
- Credenciales: nunca se escriben en el chat. Él las pega en `.env` locales o en formularios de secretos.

---

## 2. Proyecto KAKEBO (metodokakebo.com)

- **Repo:** privado `mrsteppenwolf627/kakebo`. Carpeta local `C:\Users\a.alarcon\Desktop\Cursor projects\kakebo`.
- **Stack:** Next.js en Vercel Hobby, Supabase (proyecto `kakebo-ahorro`, ref `fajqfjouqauyfiajfonf`), ES y /en.
- **Documentación:** `docs/README.md` (índice), `docs/plan-de-mejora-2026-12-01.md` (plan de mejora y cola), `docs/plan-trafico-2026-12.md`, `docs/inventario/` (inventario de URL + script), `docs/calidad/pipeline-validacion.md`, `docs/seo/`, `docs/geo/`, `docs/analytics/`, `docs/marketplaces/`, `docs/registro-de-cambios-nov-2026.md`.

### Estado (3-dic)
- **Tráfico (GSC, 28 días):** 648 clics (+87 %), 10.900 impresiones (casi ×3), CTR 6,0 %, posición 9,6. Récord el 1-dic: 50 clics y 1.018 impresiones. El crecimiento lo empujan las plantillas (no la temporada, que pesa ~12 %).
- **Ventas:** aún ninguna (ni Amazon, ni PDF, ni Plus).
- **Hecho estos días:** indexación, TAE, inventario, plan de tráfico (R1-R4, aguinaldo LatAm, plantilla de Navidad), arreglos de CTR, embudo corregido (entrega de archivos por correo con enlaces firmados, máx. 10 descargas, 7 días), registro gratis ilimitado (código, BD y textos), /kakebo-plus con capturas y precio de lanzamiento, muestra del 2027 Plus, /app-kakebo-gratis, hub /en/templates (PDF y Excel EN), plantillas por perfil (quincenal, estudiantes, familia, primer sueldo), las 50 provincias de vivienda, secuencia de 3 correos M6 activa (solo altas nuevas), GEO (robots.txt con bots de IA, llms.txt, contenido citable), renderizado SSG/ISR/SSR/CSR, etiquetas y schema revisados, enlazado interno a cero infracciones (3 reglas), **pipeline de validación** (capas 0-3: schema-dts, Zod, JSON-LD, grafo, allowlist de huérfanas, noindex por meta y cabecera) en GitHub Actions y en el build de Vercel, Amazon en 8 páginas con IDs de seguimiento por grupo (plantillas, blog, libros, herramientas) y contador de clics sin cookies en Supabase, opción B para LatAm (fuera de España se muestra la alternativa en lugar de Amazon), ahorro de minutos de Actions (validación con paths-ignore e IndexNow solo con URL cambiadas).
- **Análisis GSC 3-dic:** `docs/analytics/analisis-gsc-2026-12-03.md`.

### Pendiente con fecha
- **Pinterest:** el pin 38 está programado para el 1-ene; **moverlo al 3-ene** (decisión del usuario). El pin 39 está pendiente de programar para el 4-ene (se puede desde el 5-dic; lunes 7).
- **Indexación GSC:** quedan unas 30 de las 38 provincias nuevas (primero Santa Cruz de Tenerife y Gipuzkoa). Cupo diario de unas 10.
- **7-dic:** primera lectura de métricas propias (clics de Amazon por grupo y vistas o clics de la alternativa LatAm).
- **10-dic:** medir el CTR del artículo del Excel (bajó del 17,8 % al 7,1 % tras el cambio del 1-dic; no tocar antes de 2 semanas de datos).
- **18-dic:** revisión general de ventas, tráfico y conversión, a mano (la tarea programada local se pierde con Dispatch).
- **28-dic:** cambiar 2026 por 2027 en los títulos (M9).
- **1-ene:** actualizar las TAE de la comparativa. Diciembre: fecha de cierre del depósito de bienvenida de ING.
- **7-15 ene:** enviar la nota de prensa del estudio de vivienda (docs/pr/).
- **2-6 semanas:** medir GEO (GA4 con referentes de IA y repetir las consultas), revisar hreflang EN y decidir el 301 de la herramienta 50/30/20.
- **Largo plazo:** app en Google Play, moneda en la app y el escáner, vídeo y Shorts, artículos EN en noindex con señal, enlaces y regalo del PDF (Stripe).

### Pendiente del usuario
Bing Webmaster Tools; enviar el correo a periodistas (docs/pr/); Etsy (pagos y fichas); ASIN del libro KDP EN; financeAds (RGPD, datos bancarios y fiscales, solicitar campañas → luego enlaces en NEXT_PUBLIC_AFF_*; las que mejor encajan: WiZink Depósito 93 €, Raisin 80 €, Bunq, Sabadell, imagin, ING); Google Sheets EN; cuenta de servicio de Google para el informe semanal (M7).

### Productos y datos clave
Kakebo 2027 Plus PDF 5,95 €; planner EN 6,95 $; pack Excel 9,90 €; libros KDP ES B0HSY22DF7 y B0HSXZXQW2; Plus 3,99 €/mes o 39,90 €/año (29,90 € el primer año hasta el 31-01-2027), con 14 días de prueba sin tarjeta; tag de Amazon metodokakebo6-21 más los tags por grupo; newsletter Brevo por GitHub Actions (L/X/V).

---

## 3. Proyecto RADAR TR (tr-macro-radar)

- **Repo:** privado `https://github.com/mrsteppenwolf627/tr-macro-radar`. Carpeta local `C:\Users\a.alarcon\Desktop\NEWSLETTER\tr-macro-radar (1)\tr-macro-radar`.
- **Qué hace:** GitHub Actions L-V a las 07:30 y 14:00 UTC (08:30 y 15:00 CET; una hora más tarde en verano) → descarga datos (yfinance), Gemini → ficha táctica a Telegram (@Newsletter_inversiones_bot).
- **Gemini:** nivel gratuito en la cuenta aitoralmu21 («Default Gemini Project», clave «tr-macro-radar»). La cuenta aitor.luvstudio no tiene nivel gratuito (prepago). Modelo gemini-3.5-flash-lite con respaldos y reintentos.
- **Secretos en GitHub:** GEMINI_API_KEY, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID. Falta TELEGRAM_GROUP_CHAT_ID (grupo privado, por crear).
- **Ficha personal (aprobada):** todo el contenido general (universo ampliado de 39 acciones, 6 ETF y 5 materias primas, macro, geopolítica, lectura por bloques, ideas, riesgos y agenda) más «Decisión para tu cartera» con 2-4 acciones; reglas: cooldown de 5 días hábiles (VIX ≤ 28), peaje de 1 €, umbral de +6/+10 %, ventana EU 09:15-17:15 y US 15:45-21:45, objetivo +8/+12 % y stop -4 %, ROJO → liquidez. Cifras siempre del código. Registro de recomendaciones (`recommendations_log.json`) con aciertos semanales. Sin disclaimers.
- **Ficha general** (para un grupo privado en petit comité): sin cartera personal y con una línea informativa. Saldrá cuando exista el secreto del grupo.
- **Gráficos** (matplotlib, álbum de 3: macro 30 días, mapa de calor y valor recomendado): probados con envío real; **pendiente del visto bueno del usuario para hacer push**.
- **Modo de prueba:** DRY_RUN=1 (no envía ni toca el estado).
- **Editar state.json tras operar en Trade Republic:** en GitHub, state.json → lápiz → `ultima_operacion_manual` = fecha de hoy; actualizar `capital_disponible_eur` y `posicion_actual` → Commit. Activa el cooldown.
- ANT = Anthropic (Nasdaq desde el 19-nov-2026). Ojo: hay otro ANT en la bolsa canadiense (CSE).
- **Pendiente del usuario:** aprobar los gráficos; crear el grupo privado (añadir el bot; si no aparece, /setjoingroups en @BotFather) y escribir /start@Newsletter_inversiones_bot; decidir si borrar el .env local.

---

## 4. Proyecto MANOLI PASTELES DE PAÑALES

- **Carpeta local:** `C:\Users\a.alarcon\Desktop\Cursor projects\pasteles-web` (repo en GitHub, al día). Astro 5, Tailwind, Sanity (lo edita el usuario; sin cambios en un año) y Vercel.
- **Negocio:** tartas de pañales y regalos de nacimiento en Badalona. Encargos por WhatsApp o teléfono. **Recogida en Badalona; entrega solo dentro de Badalona**; se posiciona también para Barcelona. No se entrega en hospitales.
- **GSC (3 meses):** 92 clics, 4.250 impresiones, posición 5,8 (la home se lleva 80 clics). Ficha de Google: 5,0 con 22 reseñas. 1.ª en «tarta de pañales Badalona».
- **Documentación:** `docs/README.md`, `docs/estado-inicial-2026-12-03.md`, `docs/plan-de-mejora-2026-12-03.md`, `docs/seo/` (keywords, local y técnico, CTR, catalán, CWV, indexación pendiente, calendario), `docs/local/` (textos del Perfil de Empresa), `docs/merchant/`, `docs/pinterest/`, `docs/validacion.md`, `docs/pendiente-final.md`.
- **Hecho:** GA4 restaurado (faltaba PUBLIC_GA_MEASUREMENT_ID = G-XXY67PM3D0 en Vercel) y eventos whatsapp_click y phone_click corregidos; fichas y títulos; redirección sin www 308; imágenes optimizadas (LCP de /productos/ de 4,8 s a 0,43 s; Lighthouse móvil 92-99); schema alineado con Maps (sin aggregateRating propio, área de servicio Badalona, HowTo «Cómo encargar»); llms.txt; 3 pilares (/tartas-de-panales/, /regalos-nacimiento/, /tarta-de-panales-barcelona/); 13 artículos nuevos con FAQ; enlazado con las 3 reglas; pipeline de validación (19 pruebas, puerta en Vercel); barra fija en móvil con WhatsApp y Llamar; WhatsApp prellenado por página; IndexNow; 8 imágenes nuevas de Gemini (con la nota «imagen ilustrativa»); FAQ en las fichas. Catalán descartado por falta de demanda (revisar en 90 días).
- **Estimación:** 28 clics/28 días hoy → base de 50-75 a 3 meses, 100-150 a 6 meses y 150-250 a 12 meses. El éxito se mide en encargos; la palanca principal es el Perfil de Empresa y las reseñas.
- **Pendiente técnico:** indexación escalonada en GSC (`docs/seo/indexacion-pendiente.md`, home y pilares primero); confirmar si se regeneraron las imágenes de baby shower y «niño o niña».
- **Pendiente del usuario:** precios y tamaños exactos por modelo (para fichas y Merchant Center; no inventar precios); horario; si se muestra la calle (Carrer Apenins 62); acceso al Perfil de Empresa de Manoli (la sesión de Brave solo ve otro negocio) y pedir reseñas; cuentas de Pinterest y Merchant Center; cuenta de servicio para el informe mensual; primer clic de WhatsApp y teléfono desde un móvil sin Brave (para marcar los eventos clave en GA4); 3 consultas en ChatGPT y Gemini desde el móvil.

---

## 5. Infraestructura común

- **GitHub:** cuenta mrsteppenwolf627, plan Free. Actions incluye 12 $/mes compartidos entre repos privados (2,42 $ gastados a 3-dic, casi todo de Kakebo). Sin método de pago: si se agota, los workflows se paran hasta el mes siguiente.
- **Lo que funciona solo (en la nube, no depende de Dispatch):** radar TR, newsletter de Kakebo, secuencia M6, IndexNow y validaciones.
- **Tareas programadas locales de Claude:** casi todas vencidas o desactivadas; la única útil era la revisión del 18-dic, que se hará a mano.
- **Copia de seguridad de Dispatch:** `Escritorio\Dispatch-backup-2026-12-03\agent` (memoria y chats), más la copia del 5-dic si se hizo.

---

## 6. Cómo retomar en el entorno nuevo

1. En un Project nuevo, sube este documento y, si puedes, la copia de seguridad o el «Copy to project» de Ajustes > Desktop app (esa opción sigue disponible al menos 30 días desde el aviso).
2. Para el trabajo con código, abre Claude Code en la carpeta de cada proyecto y pídele que lea primero `docs/README.md` y el plan de mejora.
3. Primeras tareas al volver al ordenador: mover el pin 38 al 3-ene, programar el pin 39, la indexación pendiente (Kakebo y Manoli), la lectura de métricas de Kakebo y aprobar los gráficos del radar.
