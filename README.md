# Manoli Pasteles de Pañales

Web de un negocio local de Badalona (tartas de pañales y regalos de nacimiento artesanales). Objetivo: **encargos por WhatsApp o llamada**. Recogida en Badalona (entrega solo dentro de Badalona); se posiciona también para Barcelona.

- Producción: https://www.manolipastelesdepañales.com (Punycode `www.xn--manolipastelesdepaales-1ec.com`)
- Stack: Astro 5 (SSG) · Tailwind 3 · React · Sanity (`y7m52g15`/`global`) · Vercel (despliegue por push a `main`)
- Documentación viva: [docs/README.md](docs/README.md)

## Comandos
```sh
npm ci          # instalar dependencias
npm run dev     # desarrollo local
npm run build   # compilar a dist/
```

## Variables de entorno
Ver `.env.example`. `PUBLIC_GA_MEASUREMENT_ID` (GA4) debe existir también en Vercel (entorno Production).
