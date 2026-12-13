import { locales, type Locale } from '@/i18n/config';

type SiteEnv = { NEXT_PUBLIC_SITE_URL?: string; VERCEL_PROJECT_PRODUCTION_URL?: string };

/** The public origin: the explicit setting, else the production URL Vercel assigns at build, else localhost. */
export function resolveSiteUrl(env: SiteEnv): string {
  const raw = env.NEXT_PUBLIC_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');
  return raw.replace(/\/$/, '');
}

export const SITE_URL = resolveSiteUrl({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
});

export const htmlLang: Record<Locale, string> = { en: 'en', pt: 'pt-BR', es: 'es' };

/** Canonical URL for `path` (without locale, e.g. "" or "/projects/x") plus hreflang alternates. */
export function alternatesFor(path: string, locale: Locale) {
  const url = (l: Locale) => `${SITE_URL}/${l}${path}`;
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [htmlLang[l], url(l)]));
  languages['x-default'] = url('en');
  return { canonical: url(locale), languages };
}

/** Replaces the locale segment of a pathname, keeping the rest of the path. */
export function swapLocale(pathname: string, to: Locale): string {
  const parts = pathname.split('/');
  if ((locales as readonly string[]).includes(parts[1])) parts[1] = to;
  else return `/${to}${pathname === '/' ? '' : pathname}`;
  return parts.join('/');
}
