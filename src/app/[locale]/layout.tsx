import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { SITE_URL, alternatesFor, htmlLang } from '@/lib/site';
import { fontVars } from '../fonts';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: '#0A0A0B', colorScheme: 'dark' };

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: alternatesFor('', locale),
    authors: [{ name: 'Paulo Cesar', url: 'https://github.com/paulocesardev8' }],
    openGraph: { type: 'website', siteName: 'Paulo Cesar', title: meta.title, description: meta.description, locale: htmlLang[locale].replace('-', '_'), url: `/${locale}` },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description },
  };
}

/** Marks JS as available before paint, so reveal styles never hide content when JS is off. */
const jsFlag = "document.documentElement.classList.add('js')";

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={htmlLang[locale]} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
