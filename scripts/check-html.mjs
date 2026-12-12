// Checks the server HTML of a running build (default http://localhost:3123):
// every section is present with heading text, and /en and /es pages carry no Portuguese.
// Run: npm run build && npm start, then: node scripts/check-html.mjs [baseUrl]
import { fileURLToPath } from 'node:url';

export const SECTIONS = ['top', 'about', 'work', 'how', 'journey', 'skills', 'faq', 'ladob', 'contact'];
const PT_MARKERS = ['você', 'não', 'trajetória', 'habilidades', 'contato', 'currículo', 'também', 'então'];
/** Markers that are also correct Spanish. */
const ALSO_SPANISH = new Set(['habilidades', 'currículo']);

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' };
const decode = (s) =>
  s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
    return ENTITIES[e] ?? m;
  });

/** Visible text plus alt, aria-label and title values, without scripts, styles and comments. */
export function extractText(html) {
  const clean = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  const attrs = [...clean.matchAll(/\s(?:alt|aria-label|title)="([^"]*)"/gi)].map((m) => m[1]);
  const text = clean.replace(/<[^>]+>/g, ' ');
  return decode(`${text} ${attrs.join(' ')}`).replace(/\s+/g, ' ');
}

export function findPortuguese(text, lang) {
  return PT_MARKERS.filter(
    (w) => !(lang === 'es' && ALSO_SPANISH.has(w)) && new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'iu').test(text),
  );
}

export function checkPage(html, lang, sections = SECTIONS) {
  const errors = [];
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (!h1 || !extractText(h1[1]).trim()) errors.push('no <h1> text');
  for (const id of sections) {
    const at = html.search(new RegExp(`\\sid="${id}"`));
    if (at < 0) {
      errors.push(`missing section #${id}`);
      continue;
    }
    if (id === 'top' || id === 'about') continue;
    const rest = html.slice(at);
    const next = rest.slice(1).search(/<section[\s>]/);
    const body = next < 0 ? rest : rest.slice(0, next + 1);
    const h2 = body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    if (!h2 || !extractText(h2[1]).trim()) errors.push(`section #${id} has no heading text`);
  }
  if (lang !== 'pt') {
    const words = findPortuguese(extractText(html), lang);
    if (words.length) errors.push(`Portuguese on a ${lang} page: ${words.join(', ')}`);
  }
  return errors;
}

async function main() {
  const base = (process.argv[2] ?? 'http://localhost:3123').replace(/\/$/, '');
  const get = async (path) => {
    const res = await fetch(base + path);
    if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
    return res.text();
  };
  let failed = 0;
  for (const lang of ['en', 'pt', 'es']) {
    const home = await get(`/${lang}`);
    const pages = [[`/${lang}`, checkPage(home, lang)]];
    const slugs = [...new Set([...home.matchAll(new RegExp(`href="/${lang}/projects/([\\w-]+)"`, 'g'))].map((m) => m[1]))];
    if (!slugs.length) pages.push([`/${lang}/projects/*`, ['no project links found']]);
    for (const slug of slugs) {
      const path = `/${lang}/projects/${slug}`;
      pages.push([path, checkPage(await get(path), lang, [])]);
    }
    for (const [path, errors] of pages) {
      console.log(`${errors.length ? 'FAIL' : 'ok  '} ${path}${errors.length ? `\n     ${errors.join('\n     ')}` : ''}`);
      failed += errors.length ? 1 : 0;
    }
  }
  console.log(failed ? `\n${failed} page(s) failed` : '\nPASS');
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
