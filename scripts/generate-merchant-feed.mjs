// Genera el feed de Google Merchant Center (TSV) desde Sanity. NO publica nada.
// Solo incluye productos con precio numérico real. Uso: node scripts/generate-merchant-feed.mjs
import { createClient } from '@sanity/client';
import { writeFileSync, mkdirSync } from 'node:fs';

const SITE = 'https://www.xn--manolipastelesdepaales-1ec.com';
const client = createClient({ projectId: 'y7m52g15', dataset: 'global', apiVersion: '2024-01-01', useCdn: true });

const parse = (raw) => {
  if (typeof raw === 'number') return raw;
  const m = String(raw ?? '').replace(',', '.').match(/\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
};
const clean = (s) => String(s ?? '').replace(/[\t\r\n]+/g, ' ').trim();

const items = await client.fetch(`*[_type in ["producto","product"] && defined(slug.current)]{
  "id": slug.current, title, nombre, precio, price, descripcion, description,
  "img": coalesce(images[0].asset->url, imagen.asset->url, image.asset->url, mainImage.asset->url)
}`);

const cols = ['id', 'title', 'description', 'link', 'image_link', 'availability', 'price', 'condition', 'brand', 'identifier_exists'];
const rows = [], omitidos = [];
for (const p of items) {
  const precio = parse(p.precio ?? p.price);
  const title = clean((p.nombre || p.title || '').split('|')[0]);
  if (precio === null || !p.img) { omitidos.push(`${p.id} (${precio === null ? 'sin precio' : 'sin imagen'})`); continue; }
  const desc = typeof (p.descripcion ?? p.description) === 'string' ? clean(p.descripcion ?? p.description) : `${title} hecho a mano en Badalona con pañales Dodot. Recogida en Badalona con cita previa.`;
  rows.push([p.id, title, desc.slice(0, 5000), `${SITE}/productos/${p.id}/`, p.img, 'in_stock', `${precio.toFixed(2)} EUR`, 'new', 'Manoli Pasteles de Pañales', 'no']);
}
mkdirSync('docs/merchant', { recursive: true });
writeFileSync('docs/merchant/feed.tsv', [cols.join('\t'), ...rows.map(r => r.join('\t'))].join('\n') + '\n');
console.log(`Feed: ${rows.length} productos. Omitidos: ${omitidos.join(', ') || 'ninguno'}`);
