// IndexNow (Bing, Yandex, etc.): notifica solo URLs nuevas o cambiadas.
// Uso: node scripts/indexnow.mjs <url-o-ruta> ...   |   node scripts/indexnow.mjs --changed  (URLs del último commit en src/pages)
import { execSync } from 'node:child_process';
const HOST = 'www.xn--manolipastelesdepaales-1ec.com', KEY = '3d91ab7689f565c6647bce6337d9d216';
let urls = process.argv.slice(2);
if (urls[0] === '--changed') {
  const files = execSync('git diff --name-only HEAD~1 HEAD -- src/pages', { encoding: 'utf8' }).split('\n').filter((f) => f.endsWith('.astro') && !f.includes('['));
  urls = files.map((f) => f.replace('src/pages', '').replace(/index\.astro$/, '').replace(/\.astro$/, '/'));
}
urls = [...new Set(urls.map((u) => (u.startsWith('http') ? u : `https://${HOST}${u.startsWith('/') ? u : '/' + u}`)))];
if (!urls.length) { console.log('Sin URLs que notificar'); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }) });
console.log(r.status, urls.length + ' URLs');
