// Tests del validador: cada caso malo DEBE producir el error esperado (si no, la puerta no protege).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { validateSite, SITE } from './site.mjs';

const page = (path, { title = 'Título correcto de la página', desc = 'x'.repeat(80), canonical, extra = '', head = '', body = '' } = {}) =>
  `<!doctype html><html lang="es"><head><title>${title}</title><meta name="description" content="${desc}"><meta name="viewport" content="width=device-width"><meta property="og:title" content="t"><meta property="og:image" content="/i.png">${canonical === null ? '' : `<link rel="canonical" href="${canonical ?? SITE + path}">`}${head}</head><body><h1>H</h1>${body}${extra}</body></html>`;
function site(pages, { robots = `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap-index.xml`, sitemap } = {}) {
  const d = mkdtempSync(join(tmpdir(), 'val-'));
  for (const [p, h] of Object.entries(pages)) { const f = join(d, p === '/' ? '' : p, 'index.html'); mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, h); }
  if (robots !== null) writeFileSync(join(d, 'robots.txt'), robots);
  const urls = sitemap ?? Object.keys(pages);
  writeFileSync(join(d, 'sitemap-0.xml'), urls.map((u) => `<loc>${SITE}${u}</loc>`).join(''));
  return d;
}
const link = (u) => `<a href="${u}">x</a>`;
const msgs = (d, o) => validateSite(d, { orphanAllowlist: [], ...o }).issues.filter((i) => i.level === 'error').map((i) => i.msg).join(' | ');
const good = () => site({ '/': page('/', { body: link('/a/') }), '/a/': page('/a/', { body: link('/') }) });

test('sitio correcto: sin errores', () => assert.equal(msgs(good()), ''));
test('falla: enlace roto', () => assert.match(msgs(site({ '/': page('/', { body: link('/no-existe/') }) })), /enlace roto/));
test('falla: página huérfana', () => assert.match(msgs(site({ '/': page('/', { body: link('/') }), '/a/': page('/a/') })), /huérfana/));
test('pasa: huérfana en allowlist', () => assert.doesNotMatch(msgs(site({ '/': page('/', { body: link('/') }), '/a/': page('/a/') }), {}), /xx/));
test('falla: canonical distinto', () => assert.match(msgs(site({ '/': page('/', { canonical: SITE + '/otra/' }) })), /canonical no coincide/));
test('falla: sin canonical', () => assert.match(msgs(site({ '/': page('/', { canonical: null }) })), /sin canonical/));
test('falla: sin title', () => assert.match(msgs(site({ '/': page('/').replace(/<title>.*<\/title>/, '') })), /sin <title>/));
test('falla: noindex dentro del sitemap', () => assert.match(msgs(site({ '/': page('/', { head: '<meta name="robots" content="noindex">' }) })), /sitemap con noindex/));
test('falla: indexable ausente del sitemap', () => assert.match(msgs(site({ '/': page('/') }, { sitemap: [] })), /ausente del sitemap/));
test('falla: URL del sitemap inexistente', () => assert.match(msgs(site({ '/': page('/') }, { sitemap: ['/', '/fantasma/'] })), /no existe/));
test('falla: robots bloquea todo', () => assert.match(msgs(site({ '/': page('/') }, { robots: 'User-agent: *\nDisallow: /\nSitemap: https://x/s.xml' })), /bloquea todo/));
test('falla: robots sin Sitemap', () => assert.match(msgs(site({ '/': page('/') }, { robots: 'User-agent: *\nAllow: /' })), /sin línea Sitemap/));
test('falla: JSON-LD inválido', () => assert.match(msgs(site({ '/': page('/', { extra: '<script type="application/ld+json">{no</script>' }) })), /JSON válido/));
test('falla: Product sin imagen obligatoria', () => assert.match(msgs(site({ '/': page('/', { extra: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"A"}</script>' }) })), /Product/));
test('falla: Offer sin moneda', () => assert.match(msgs(site({ '/': page('/', { extra: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"A","image":"i","offers":{"price":"30"}}</script>' }) })), /priceCurrency/));
test('falla: aggregateRating autoservido', () => assert.match(msgs(site({ '/': page('/', { extra: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"LocalBusiness","name":"A","telephone":"1","address":{},"aggregateRating":{}}</script>' }) })), /aggregateRating/));
test('falla: FAQPage vacío', () => assert.match(msgs(site({ '/': page('/', { extra: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[]}</script>' }) })), /FAQPage/));
test('falla: dos h1', () => assert.match(msgs(site({ '/': page('/', { body: '<h1>otro</h1>' }) })), /1 h1/));
test('falla: img sin alt', () => assert.match(msgs(site({ '/': page('/', { body: '<img src="a.png">' }) })), /sin alt/));
