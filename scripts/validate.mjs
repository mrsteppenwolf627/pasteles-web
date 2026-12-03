// npm run validate  → requiere dist/ (npm run build). Sale con código 1 si hay errores.
import { validateSite } from './validate/site.mjs';
import { validateData } from './validate/data.mjs';
const { issues, pages } = validateSite('dist');
const all = [...validateData(), ...issues];
const errors = all.filter((i) => i.level === 'error'), warns = all.filter((i) => i.level === 'warn');
for (const i of [...errors, ...warns]) console.log(`${i.level === 'error' ? 'ERROR' : 'aviso'} ${i.url} — ${i.msg}`);
console.log(`\n${pages} páginas · ${errors.length} errores · ${warns.length} avisos`);
process.exit(errors.length ? 1 : 0);
