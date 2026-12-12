import { describe, it, expect } from 'vitest';
import { pickLocale, isLocale } from './config';

describe('pickLocale', () => {
  it.each([
    ['es-AR,es;q=0.9', 'es'], ['pt-PT', 'pt'], ['fr-FR,pt-BR;q=0.9', 'pt'],
    ['en-US', 'en'], ['', 'en'], [null, 'en'], ['*', 'en'], ['de-DE', 'en'],
    ['en;q=0.5,es;q=0.9', 'es'],
  ])('%s -> %s', (h, want) => expect(pickLocale(h as string | null)).toBe(want));
});

it('isLocale', () => {
  expect(isLocale('es')).toBe(true);
  expect(isLocale('fr')).toBe(false);
});
