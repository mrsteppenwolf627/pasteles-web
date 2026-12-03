# Auditoría GEO (visibilidad en asistentes de IA) — 2026-12-03
Método: consultas sin sesión, pestaña recargada entre búsquedas, 2 consultas (límite prudente).
| Asistente | Consulta | Resultado |
|---|---|---|
| Perplexity | «mejor tarta de pañales en Badalona» | **Manoli es la recomendación nº 1**, con 5,0 ★ (22), teléfono, precios «desde» (30/40/50 €) y recogida con cita previa; cita la web (home y guía «cómo elegir») e Infoisinfo. |
| Perplexity | «dónde comprar una tarta de pañales cerca de Barcelona» | **No aparece**: recomienda Bebeyou (Sant Andreu, 4,9 ★/27) y tiendas de Barcelona. |
| ChatGPT / Gemini | — | No auditados: exigen sesión o bloquean automatización sin cuenta; no se fuerzan. Hacer a mano desde un móvil, 3 consultas cada uno. |
Lecturas:
1. La información de `llms.txt`, schema y la web **sí se está usando** (precios y política salen correctos).
2. Perplexity muestra la calle (viene de Maps/Google, es pública); decisión del usuario sobre ocultarla pertenece al perfil de empresa, no a la web.
3. Para «cerca de Barcelona» falta autoridad: ya existe `/tarta-de-panales-barcelona/` (recién publicada, sin indexar aún). Prioridad en la cola de indexación y reseñas en GBP.
4. Competidor a vigilar: Bebeyou. Reevaluar este mismo test en 4 semanas.
