// Estructura de contenido: pilares, clusters y enlazado.
// Reglas: (1) bidireccionalidad con el pilar, (2) laterales dentro del cluster, (3) aislamiento temático
// (un artículo de «tartas» no enlaza a artículos de «regalos» salvo vía pilares/home/catálogo).

export type Cluster = 'tartas' | 'regalos' | 'local';

export interface Seccion { h2: string; p: string[]; ul?: string[] }
export interface Faq { q: string; a: string }
export interface Entrada {
  slug: string;            // ruta final sin barras (p. ej. "blog/cuanto-cuesta..." o "tartas-de-panales")
  kind: 'pilar' | 'articulo';
  cluster: Cluster;
  title: string;           // <title>
  h1: string;
  description: string;
  kicker: string;
  intro: string;
  image: string;
  imageAlt: string;
  published: string;       // YYYY-MM-DD
  minutes: number;
  secciones: Seccion[];
  faq: Faq[];
  lateral?: string[];      // slugs (de entradas locales o existentes) del mismo cluster
}

export interface Enlace { href: string; title: string }

export const PILAR: Record<Cluster, Enlace> = {
  tartas: { href: '/tartas-de-panales/', title: 'Tartas de pañales personalizadas en Badalona' },
  regalos: { href: '/regalos-nacimiento/', title: 'Regalos de nacimiento personalizados' },
  local: { href: '/pasteles-panales-badalona/', title: 'Pasteles de pañales en Badalona y Barcelona' },
};

// Artículos que ya existían (Sanity + guía en Astro). Se usan para enlazar desde/hacia los pilares.
export const EXISTENTES: Record<string, Enlace & { cluster: Cluster }> = {
  'como-elegir-tarta-panales-badalona': { href: '/blog/como-elegir-tarta-panales-badalona/', title: 'Cómo elegir una tarta de pañales en Badalona', cluster: 'tartas' },
  'que-incluye-una-tarta-de-panales-artesanal-guia-2026': { href: '/blog/que-incluye-una-tarta-de-panales-artesanal-guia-2026/', title: 'Qué incluye una tarta de pañales artesanal', cluster: 'tartas' },
  'como-elegir-tarta-de-panales': { href: '/blog/como-elegir-tarta-de-panales/', title: 'Cómo elegir una tarta de pañales: tamaño y personalización', cluster: 'tartas' },
  'panales-dodot-recien-nacidos-tarta': { href: '/blog/panales-dodot-recien-nacidos-tarta/', title: 'Pañales para recién nacido en una tarta artesanal', cluster: 'tartas' },
  'que-es-un-pastel-de-panales-y-por-que-es-el-regalo-perfecto': { href: '/blog/que-es-un-pastel-de-panales-y-por-que-es-el-regalo-perfecto/', title: 'Qué es un pastel de pañales y por qué regalarlo', cluster: 'tartas' },
  'tarta-de-panales-a-domicilio-badalona': { href: '/blog/tarta-de-panales-a-domicilio-badalona/', title: 'Tarta de pañales en Badalona: cómo encargarla', cluster: 'tartas' },
  'regalos-originales-recien-nacidos': { href: '/blog/regalos-originales-recien-nacidos/', title: 'Regalos originales para recién nacidos: ideas útiles', cluster: 'regalos' },
  'cestas-canastillas-bebes-diferencias': { href: '/blog/cestas-canastillas-bebes-diferencias/', title: 'Cestas y canastillas para bebé: diferencias y elección', cluster: 'regalos' },
};

export const WA = (texto: string) => `https://wa.me/34678846424?text=${encodeURIComponent(texto)}`;
