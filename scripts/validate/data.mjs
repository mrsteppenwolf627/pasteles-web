// Validación Zod del contenido del repo (src/data). Node 24 importa .ts directamente.
import { z } from 'zod';
import { ARTICULOS } from '../../src/data/articulos.ts';
import { PILARES } from '../../src/data/pilares.ts';
import { EXISTENTES } from '../../src/data/contenido.ts';

const Entrada = z.object({
  slug: z.string().regex(/^(blog\/)?[a-z0-9-]+$/), kind: z.enum(['pilar', 'articulo']), cluster: z.enum(['tartas', 'regalos', 'local']),
  title: z.string().min(15).max(70), h1: z.string().min(10), description: z.string().min(50).max(175),
  kicker: z.string().min(1), intro: z.string().min(30), image: z.string().startsWith('/'), imageAlt: z.string().min(5),
  published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), minutes: z.number().int().positive(),
  secciones: z.array(z.object({ h2: z.string().min(3), p: z.array(z.string().min(20)).min(1), ul: z.array(z.string()).optional() })).min(3),
  faq: z.array(z.object({ q: z.string().min(8), a: z.string().min(15) })).min(2),
  lateral: z.array(z.string()).optional(),
});

export function validateData() {
  const issues = [];
  const all = { ...ARTICULOS, ...PILARES };
  const known = new Set([...Object.keys(all), ...Object.keys(EXISTENTES)]);
  for (const [k, e] of Object.entries(all)) {
    const r = Entrada.safeParse(e);
    if (!r.success) issues.push({ level: 'error', url: k, msg: 'datos: ' + r.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join('; ') });
    if (e.slug.replace(/^blog\//, '') !== k) issues.push({ level: 'error', url: k, msg: 'la clave no coincide con slug' });
    for (const l of e.lateral || []) if (!known.has(l)) issues.push({ level: 'error', url: k, msg: `lateral desconocido: ${l}` });
    for (const s of e.secciones) for (const p of s.p) if (/\bDesde\s+Desde\b/i.test(p)) issues.push({ level: 'error', url: k, msg: 'texto duplicado «Desde Desde»' });
  }
  return issues;
}
