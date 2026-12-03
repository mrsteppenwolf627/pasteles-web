# Revisión del recorrido de conversión (2026-12-03)
Recorrido: Google → home/pilar/artículo → ficha/catálogo → **WhatsApp o llamada**.
- Home: botón de WhatsApp en la cabecera de la sección principal y sección «Cómo encargar» con 4 pasos y enlaces a pilares.
- Pilares/artículos: CTA de WhatsApp con mensaje prellenado propio al final (`Contenido.astro`).
- Fichas: sección «Cómo pedir» y «Otros modelos»; precio solo si es real.
- **Nuevo:** barra fija en móvil (WhatsApp + Llamar) en todas las páginas, con espacio inferior para no tapar contenido; todo enlace `wa.me` sin texto recibe un mensaje con el nombre de la página («Hola Manoli, estoy viendo «…»…»), lo que permite saber de qué página viene cada consulta.
Fricciones pendientes (requieren datos del usuario): precios exactos y tallas por modelo en las fichas, horario real visible, formulario de contacto no necesario (el canal es WhatsApp).
Medición: eventos `whatsapp_click`/`phone_click` ya enviados a GA4; marcarlos como eventos clave tras el primer clic real desde un móvil sin Brave.
