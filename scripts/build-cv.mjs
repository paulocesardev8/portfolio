// Builds public/cv/paulo-cesar-{en,pt,es}.pdf from cv/cv.html + cv/data.{lang}.json
// using Microsoft Edge headless. Run: npm run cv
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const LOCALES = ['en', 'pt', 'es'];

const root = join(import.meta.dirname, '..');
const EDGE = process.env.EDGE_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
/** Public portfolio URL for the CV header; left out until the deploy exists. Set PORTFOLIO_URL to include it. */
const PORTFOLIO = process.env.PORTFOLIO_URL ?? '';
const LINKEDIN = 'https://www.linkedin.com/in/paulo-cesar-techmkt/';
const GITHUB = 'https://github.com/paulocesardev8';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const bare = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

export function loadData(lang) {
  return JSON.parse(readFileSync(join(root, 'cv', `data.${lang}.json`), 'utf8'));
}

/** The email lives only in src/content/contact.ts; read it from there. */
export function readEmail() {
  const src = readFileSync(join(root, 'src/content/contact.ts'), 'utf8');
  return src.match(/email: '([^']+)'/)[1];
}

export function renderCv(d, email, portfolio = PORTFOLIO) {
  const L = d.labels;
  const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
  const jobs = d.experience
    .map(
      (j) => `<div class="job">
  <div class="job-head"><h3>${esc(j.role)} <span>· ${esc(j.org)}</span></h3><span class="period">${esc(j.period)}</span></div>
  ${j.place ? `<p class="place">${esc(j.place)}</p>` : ''}
  <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
</div>`,
    )
    .join('\n');
  const projects = d.projects
    .map(
      (p) => `<div class="project"><h3>${esc(p.name)}</h3><a class="url" href="https://${esc(p.url)}">${esc(p.url).replaceAll("/", "/<wbr>")}</a><p>${esc(p.desc)}</p></div>`,
    )
    .join('\n');
  const edu = d.education
    .map(
      (e) => `<div class="edu"><div><h3>${esc(e.degree)}</h3><p>${esc(e.org)}</p></div><span class="period">${esc(e.period)}</span></div>`,
    )
    .join('\n');
  const skills = d.skills.map((s) => `<dt>${esc(s.group)}</dt><dd>${esc(s.items)}</dd>`).join('');
  const langs = d.languages.map((l) => `<li><b>${esc(l.name)}</b> · ${esc(l.level)}</li>`).join('');
  const certs = d.certifications.map((c) => `<li>${esc(c)}</li>`).join('');

  const body = `<header>
  <p class="prompt">paulo@dev:~$ whoami</p>
  <h1>Paulo Cesar Pereira Junior</h1>
  <p class="role">${esc(d.role)}</p>
  <p class="meta">
    <span>${esc(d.location)}</span>
    <span><b>Email</b>${link(`mailto:${email}`, email)}</span>
    <span><b>LinkedIn</b>${link(LINKEDIN, bare(LINKEDIN))}</span>
    <span><b>GitHub</b>${link(GITHUB, bare(GITHUB))}</span>
    ${portfolio ? `<span><b>${esc(L.portfolio)}</b>${link(`${portfolio}/${d.lang}`, `${bare(portfolio)}/${d.lang}`)}</span>` : ""}
  </p>
</header>
<section><h2>${esc(L.summary)}</h2><p class="summary">${esc(d.summary)}</p></section>
<section><h2>${esc(L.experience)}</h2>${jobs}</section>
<section><h2>${esc(L.projects)}</h2><div class="projects">${projects}</div></section>
<section><h2>${esc(L.education)}</h2>${edu}</section>
<section><h2>${esc(L.skills)}</h2><dl class="skills">${skills}</dl></section>
<div class="cols">
  <section><h2>${esc(L.languages)}</h2><ul class="plain">${langs}</ul></section>
  <section><h2>${esc(L.certifications)}</h2><ul>${certs}</ul></section>
</div>`;

  return readFileSync(join(root, 'cv', 'cv.html'), 'utf8')
    .replace('{{lang}}', esc(d.lang))
    .replace('{{body}}', () => body);
}

/** Edge can hand off to an updater and return before the PDF is on disk: wait until the file exists and its size settles. */
function waitForFile(file, timeoutMs = 30000) {
  const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  const end = Date.now() + timeoutMs;
  let last = -1;
  while (Date.now() < end) {
    if (existsSync(file)) {
      const size = statSync(file).size;
      if (size > 0 && size === last) return true;
      last = size;
    }
    pause(250);
  }
  return false;
}

function build() {
  if (!existsSync(EDGE)) throw new Error(`Edge not found at ${EDGE} (set EDGE_PATH)`);
  const email = readEmail();
  const outDir = join(root, 'public', 'cv');
  mkdirSync(outDir, { recursive: true });
  const tmp = mkdtempSync(join(tmpdir(), 'cv-'));
  try {
    for (const lang of LOCALES) {
      const html = join(tmp, `cv.${lang}.html`);
      writeFileSync(html, renderCv(loadData(lang), email));
      const out = join(outDir, `paulo-cesar-${lang}.pdf`);
      rmSync(out, { force: true });
      execFileSync(EDGE, [
        '--headless',
        '--disable-gpu',
        `--user-data-dir=${join(tmp, 'profile')}`,
        '--no-pdf-header-footer',
        '--virtual-time-budget=8000',
        `--print-to-pdf=${out}`,
        pathToFileURL(html).href,
      ], { stdio: 'ignore' });
      if (!waitForFile(out)) throw new Error(`Edge did not write ${out}`);
      console.log(`wrote public/cv/paulo-cesar-${lang}.pdf`);
    }
  } finally {
    try {
      rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
    } catch {
      // Edge may still hold its profile lock; the OS temp cleaner removes the folder later.
    }
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) build();
