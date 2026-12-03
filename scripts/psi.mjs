// Mide móvil con PageSpeed API: node scripts/psi.mjs <url...>
for (const u of process.argv.slice(2)) {
  const r = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeedApi?strategy=mobile&category=performance&url=${encodeURIComponent(u)}`);
  const d = await r.json();
  if (d.error) { console.log(u, 'ERR', d.error.message.slice(0, 90)); continue; }
  const a = d.lighthouseResult.audits, f = d.loadingExperience?.metrics;
  console.log(u, 'score', d.lighthouseResult.categories.performance.score, 'LCP', a['largest-contentful-paint'].displayValue, 'CLS', a['cumulative-layout-shift'].displayValue, 'TBT', a['total-blocking-time'].displayValue, 'bytes', a['total-byte-weight'].displayValue, f ? 'campo LCP ' + f.LARGEST_CONTENTFUL_PAINT_MS?.category : '');
}
