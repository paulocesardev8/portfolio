import { locales, type Locale } from '@/i18n/config';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://paulocesar-portfolio.vercel.app').replace(/\/$/, '');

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
