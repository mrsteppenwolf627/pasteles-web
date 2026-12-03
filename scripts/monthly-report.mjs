// Informe mensual GSC + GA4 → docs/informes/AAAA-MM.md. Requiere env: GOOGLE_SA_JSON, GSC_SITE_URL, GA4_PROPERTY_ID.
import { GoogleAuth } from 'google-auth-library';
import { writeFileSync, mkdirSync } from 'node:fs';

const { GOOGLE_SA_JSON, GSC_SITE_URL, GA4_PROPERTY_ID } = process.env;
if (!GOOGLE_SA_JSON || !GSC_SITE_URL || !GA4_PROPERTY_ID) { console.error('Faltan GOOGLE_SA_JSON, GSC_SITE_URL o GA4_PROPERTY_ID'); process.exit(1); }
const auth = new GoogleAuth({ credentials: JSON.parse(GOOGLE_SA_JSON), scopes: ['https://www.googleapis.com/auth/webmasters.readonly', 'https://www.googleapis.com/auth/analytics.readonly'] });
const client = await auth.getClient();
const post = async (url, body) => (await client.request({ url, method: 'POST', data: body })).data;

const fmt = (d) => d.toISOString().slice(0, 10);
const hoy = new Date(); const fin = new Date(hoy.getFullYear(), hoy.getMonth(), 0); const ini = new Date(fin.getFullYear(), fin.getMonth(), 1);
const ant1 = new Date(ini.getFullYear(), ini.getMonth() - 1, 1), ant2 = new Date(ini.getFullYear(), ini.getMonth(), 0);
const gsc = (start, end, dims = []) => post(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE_URL)}/searchAnalytics/query`, { startDate: fmt(start), endDate: fmt(end), dimensions: dims, rowLimit: 15 });

const [act, prev, queries, pages] = await Promise.all([gsc(ini, fin), gsc(ant1, ant2), gsc(ini, fin, ['query']), gsc(ini, fin, ['page'])]);
const tot = (r) => r.rows?.[0] ?? { clicks: 0, impressions: 0, ctr: 0, position: 0 };
const ga = await post(`https://analyticsdata.googleapis.com/v1beta/properties/${GA4_PROPERTY_ID}:runReport`, {
  dateRanges: [{ startDate: fmt(ini), endDate: fmt(fin) }],
  dimensions: [{ name: 'eventName' }], metrics: [{ name: 'eventCount' }],
  dimensionFilter: { filter: { fieldName: 'eventName', inListFilter: { values: ['whatsapp_click', 'phone_click', 'session_start', 'page_view'] } } },
});
const ev = Object.fromEntries((ga.rows || []).map((r) => [r.dimensionValues[0].value, r.metricValues[0].value]));
const pct = (a, b) => (b ? `${(((a - b) / b) * 100).toFixed(0)} %` : 'n/d');
const a = tot(act), p = tot(prev);
const tabla = (rows, k) => rows.map((r) => `| ${r.keys[0]} | ${r.clicks} | ${r.impressions} | ${(r.ctr * 100).toFixed(1)} % | ${r.position.toFixed(1)} |`).join('\n');
const md = `# Informe ${fmt(ini).slice(0, 7)}
## Search Console
| | Mes | Mes anterior | Variación |
|---|---|---|---|
| Clics | ${a.clicks} | ${p.clicks} | ${pct(a.clicks, p.clicks)} |
| Impresiones | ${a.impressions} | ${p.impressions} | ${pct(a.impressions, p.impressions)} |
| CTR | ${(a.ctr * 100).toFixed(1)} % | ${(p.ctr * 100).toFixed(1)} % | |
| Posición media | ${a.position.toFixed(1)} | ${p.position.toFixed(1)} | |

### Top consultas
| Consulta | Clics | Impr. | CTR | Pos. |
|---|---|---|---|---|
${tabla(queries.rows || [])}

### Top páginas
| Página | Clics | Impr. | CTR | Pos. |
|---|---|---|---|---|
${tabla(pages.rows || [])}

## GA4 (eventos del mes)
- Clics WhatsApp: ${ev.whatsapp_click ?? 0}
- Clics teléfono: ${ev.phone_click ?? 0}
- Sesiones: ${ev.session_start ?? 0} · Páginas vistas: ${ev.page_view ?? 0}
`;
mkdirSync('docs/informes', { recursive: true });
writeFileSync(`docs/informes/${fmt(ini).slice(0, 7)}.md`, md);
console.log('Informe escrito', fmt(ini).slice(0, 7));
