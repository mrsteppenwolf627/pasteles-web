// Validación del sitio generado (dist/). Devuelve incidencias {level:'error'|'warn', url, msg}.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { z } from 'zod';

export const SITE = 'https://www.xn--manolipastelesdepaales-1ec.com';
// Páginas que pueden no estar enlazadas desde otras (legales/redirecciones/404).
export const ORPHAN_ALLOWLIST = ['/404.html', '/entrega-hospitales/'];

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const attr = (tag, name) => (tag.match(new RegExp(`\\b${name}=("([^"]*)"|'([^']*)')`, 'i')) || [])[2] ?? (tag.match(new RegExp(`\\b${name}=("([^"]*)"|'([^']*)')`, 'i')) || [])[3];
const metas = (html) => [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
const metaContent = (html, key, val) => { const m = metas(html).find((t) => (attr(t, key) || '').toLowerCase() === val); return m ? attr(m, 'content') : undefined; };

// Esquemas Zod de las propiedades que Google exige por tipo de rich result.
const str = z.string().min(1);
const req = z.any().refine((v) => v !== undefined && v !== null && v !== '', 'obligatorio');
const Offer = z.object({ price: z.union([str, z.number()]), priceCurrency: str });
const SCHEMAS = {
  LocalBusiness: z.object({ name: str, address: req, telephone: str }),
  Product: z.object({ name: str, image: req, offers: Offer.optional() }),
  FAQPage: z.object({ mainEntity: z.array(z.object({ name: str, acceptedAnswer: z.object({ text: str }) })).min(1) }),
  BreadcrumbList: z.object({ itemListElement: z.array(z.object({ position: z.number(), name: str })).min(1) }),
  BlogPosting: z.object({ headline: str, datePublished: str, image: req }),
  Article: z.object({ headline: str, datePublished: str, image: req }),
  HowTo: z.object({ name: str, step: z.array(z.object({ text: str })).min(2) }),
};

function jsonLdNodes(html, issues, url) {
  const out = [];
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const j = JSON.parse(m[1]);
      const arr = Array.isArray(j) ? j : j['@graph'] ? j['@graph'] : [j];
      if (!j['@context'] && !Array.isArray(j)) issues.push({ level: 'error', url, msg: 'JSON-LD sin @context' });
      out.push(...arr);
    } catch (e) { issues.push({ level: 'error', url, msg: 'JSON-LD no es JSON válido' }); }
  }
  return out;
}

export function validateSite(dist, { siteUrl = SITE, orphanAllowlist = ORPHAN_ALLOWLIST } = {}) {
  const issues = [];
  const add = (level, url, msg) => issues.push({ level, url, msg });
  const files = walk(dist).filter((f) => f.endsWith('.html'));
  const toUrl = (f) => { const r = '/' + relative(dist, f).split(sep).join('/'); return r.endsWith('/index.html') ? r.slice(0, -10) : r; };
  const pages = new Map(files.map((f) => [toUrl(f), readFileSync(f, 'utf8')]));
  const exists = (u) => pages.has(u) || existsSync(join(dist, u.split('#')[0].split('?')[0]));

  // robots.txt
  const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
  if (!robots) add('error', '/robots.txt', 'falta robots.txt');
  else {
    if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) add('error', '/robots.txt', 'robots.txt bloquea todo el sitio');
    if (!/^Sitemap:\s*https?:\/\//im.test(robots)) add('error', '/robots.txt', 'robots.txt sin línea Sitemap');
  }

  const incoming = new Map();
  const indexable = new Set();
  for (const [url, html] of pages) {
    if (url === '/404.html') continue;
    const robotsMeta = (metaContent(html, 'name', 'robots') || '').toLowerCase();
    const noindex = /noindex/.test(robotsMeta);
    if (!noindex) indexable.add(url);
    const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim();
    if (!title) add('error', url, 'sin <title>'); else if (title.length > 70) add('warn', url, `title largo (${title.length})`); else if (title.length < 15) add('warn', url, 'title muy corto');
    const desc = metaContent(html, 'name', 'description');
    if (!desc) add('error', url, 'sin meta description'); else if (desc.length > 175) add('warn', url, `meta description larga (${desc.length})`); else if (desc.length < 50) add('warn', url, 'meta description corta');
    const canon = (html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i) || [])[0];
    const href = canon && attr(canon, 'href');
    if (!href) { if (!noindex) add('error', url, 'sin canonical'); }
    else if (href !== siteUrl + url) add('error', url, `canonical no coincide: ${href}`);
    if (!/<html[^>]*\blang=/i.test(html)) add('error', url, 'sin lang en <html>');
    const h1 = (html.match(/<h1\b/gi) || []).length;
    if (h1 !== 1) add('error', url, `debe haber 1 h1 (hay ${h1})`);
    if (!metaContent(html, 'property', 'og:title')) add('warn', url, 'sin og:title');
    if (!metaContent(html, 'property', 'og:image')) add('warn', url, 'sin og:image');
    if (!metaContent(html, 'name', 'viewport')) add('error', url, 'sin viewport');
    // imágenes
    for (const t of html.matchAll(/<img\b[^>]*>/gi)) {
      if (attr(t[0], 'alt') === undefined) add('error', url, `img sin alt: ${attr(t[0], 'src')}`);
      if (!attr(t[0], 'width') || !attr(t[0], 'height')) add('warn', url, `img sin width/height: ${attr(t[0], 'src')}`);
    }
    // JSON-LD tipado
    for (const n of jsonLdNodes(html, issues, url)) {
      const types = [].concat(n['@type'] || []);
      for (const ty of types) {
        const key = ty === 'Store' || ty === 'ChildCare' ? 'LocalBusiness' : ty;
        const sc = SCHEMAS[key];
        if (!sc) continue;
        const r = sc.safeParse(n);
        if (!r.success) add('error', url, `JSON-LD ${ty}: ${r.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join('; ')}`);
      }
      if (n.aggregateRating && types.includes('LocalBusiness')) add('error', url, 'aggregateRating autoservido en LocalBusiness');
    }
    // enlaces internos
    for (const a of html.matchAll(/<a\b[^>]*>/gi)) {
      const h = attr(a[0], 'href');
      if (!h || /^(mailto:|tel:|javascript:|#)/.test(h)) continue;
      let path;
      if (h.startsWith('/')) path = h; else if (h.startsWith(siteUrl)) path = h.slice(siteUrl.length) || '/'; else continue;
      path = path.split('#')[0].split('?')[0];
      if (!path) continue;
      if (!exists(path)) add('error', url, `enlace roto: ${h}`);
      else if (!/\.[a-z0-9]+$/i.test(path) && !path.endsWith('/')) add('warn', url, `enlace sin barra final: ${h}`);
      else incoming.set(path, (incoming.get(path) || new Set()).add(url));
    }
  }
  // huérfanas
  for (const url of pages.keys()) {
    if (orphanAllowlist.includes(url)) continue;
    const inc = [...(incoming.get(url) || [])].filter((u) => u !== url);
    if (inc.length === 0) add('error', url, 'página huérfana (nadie la enlaza)');
  }
  // sitemap
  const smFiles = existsSync(dist) ? walk(dist).filter((f) => /sitemap-\d+\.xml$/.test(f)) : [];
  if (!smFiles.length) add('error', '/sitemap', 'no hay sitemap generado');
  const inSitemap = new Set();
  for (const f of smFiles) for (const m of readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = m[1].startsWith(siteUrl) ? m[1].slice(siteUrl.length) || '/' : m[1];
    inSitemap.add(u);
    if (!m[1].startsWith(siteUrl)) add('error', u, 'URL del sitemap fuera del dominio canónico');
    else if (!pages.has(u)) add('error', u, 'URL del sitemap que no existe');
    else if (!indexable.has(u)) add('error', u, 'URL del sitemap con noindex');
  }
  for (const u of indexable) if (!inSitemap.has(u) && !['/aviso-legal/', '/privacidad/', '/entrega-hospitales/'].includes(u)) add('error', u, 'indexable y ausente del sitemap');
  return { issues, pages: pages.size };
}
