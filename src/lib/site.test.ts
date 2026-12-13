import { describe, it, expect } from 'vitest';
import { SITE_URL, alternatesFor, resolveSiteUrl, swapLocale } from './site';

describe('alternatesFor', () => {
  it('builds canonical and hreflang URLs', () => {
    const a = alternatesFor('/projects/sg-brasil', 'en');
    expect(a.canonical).toBe(`${SITE_URL}/en/projects/sg-brasil`);
    expect(a.languages['pt-BR']).toBe(`${SITE_URL}/pt/projects/sg-brasil`);
    expect(a.languages.es).toBe(`${SITE_URL}/es/projects/sg-brasil`);
    expect(a.languages['x-default']).toBe(`${SITE_URL}/en/projects/sg-brasil`);
  });
  it('uses the current locale for canonical', () => {
    expect(alternatesFor('', 'es').canonical).toBe(`${SITE_URL}/es`);
  });
});

describe('swapLocale', () => {
  it.each([
    ['/en/projects/sg-brasil', 'es', '/es/projects/sg-brasil'],
    ['/pt', 'en', '/en'],
    ['/pt/', 'es', '/es/'],
    ['/', 'pt', '/pt'],
  ])('%s -> %s', (from, to, want) => expect(swapLocale(from, to as 'en')).toBe(want));
});

describe('resolveSiteUrl', () => {
  it('prefers NEXT_PUBLIC_SITE_URL and strips the trailing slash', () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: 'https://paulo.dev/', VERCEL_PROJECT_PRODUCTION_URL: 'x.vercel.app' })).toBe('https://paulo.dev');
  });
  it('falls back to the production URL Vercel assigns', () => {
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: 'portfolio-abc.vercel.app' })).toBe('https://portfolio-abc.vercel.app');
  });
  it('never guesses a public domain', () => {
    expect(resolveSiteUrl({})).toBe('http://localhost:3000');
  });
});
