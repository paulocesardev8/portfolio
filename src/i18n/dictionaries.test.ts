import { describe, it, expect } from 'vitest';
import en from './dictionaries/en';
import pt from './dictionaries/pt';
import es from './dictionaries/es';

type Leaf = { path: string; value: unknown };

function leaves(obj: unknown, prefix = ''): Leaf[] {
  if (obj === null || typeof obj !== 'object') return [{ path: prefix, value: obj }];
  return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
    leaves(v, prefix ? `${prefix}.${k}` : k),
  );
}

/** Strings that are legitimately identical across languages (brands, tech names, commands). */
const ALLOW_SAME = new Set([
  'Next.js', 'TypeScript', 'GitHub', 'LinkedIn', 'Email', 'E-mail', 'Lado B', 'CV',
  'whoami', 'timezone', 'languages', 'availability', 'stack', 'contact', 'help', 'clear',
  'PT', 'EN', 'ES', 'POWER', 'Paulo Cesar.', 'lado B',
  // tech terms used as-is in Portuguese
  'CH1 · WEB VITALS', '$ npm run build', 'performance', 'front-end', 'growth engineering', 'growth marketing',
  // words spelled the same in Portuguese and Spanish
  'Habilidades', 'Idioma', 'Idiomas', 'MONITOR DE LCP', 'BRASIL · REMOTO', 'Código', 'Ver código',
  'Automatizado', 'n8n · IA', 'Documentado', 'CLIENTES', 'CLIENTE', 'Brasil · UTC-3',
  '↻ reiniciar sistema', 'Resultados',
]);

const enLeaves = leaves(en);
const byPath = (d: unknown) => new Map(leaves(d).map((l) => [l.path, l.value]));

describe('dictionaries', () => {
  for (const [name, dict] of [['pt', pt], ['es', es]] as const) {
    it(`${name} has exactly the key paths of en`, () => {
      expect(leaves(dict).map((l) => l.path).sort()).toEqual(enLeaves.map((l) => l.path).sort());
    });
  }

  it('no value is empty', () => {
    for (const d of [en, pt, es]) {
      for (const l of leaves(d)) {
        expect(typeof l.value === 'string' ? l.value.trim() : l.value, l.path).toBeTruthy();
      }
    }
  });

  it('en and es never repeat the Portuguese text', () => {
    const ptMap = byPath(pt);
    for (const [name, dict] of [['en', en], ['es', es]] as const) {
      for (const l of leaves(dict)) {
        if (typeof l.value !== 'string' || ALLOW_SAME.has(l.value)) continue;
        expect(l.value, `${name}:${l.path}`).not.toBe(ptMap.get(l.path));
      }
    }
  });
});
