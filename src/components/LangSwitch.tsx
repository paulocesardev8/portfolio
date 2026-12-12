'use client';

import { usePathname } from 'next/navigation';
import { locales, type Locale } from '@/i18n/config';
import { swapLocale, htmlLang } from '@/lib/site';

export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  return (
    <div className="lang" role="group" aria-label={label}>
      {locales.map((l) => {
        const href = swapLocale(pathname, l);
        return (
          <a
            key={l}
            href={href}
            hrefLang={htmlLang[l]}
            lang={htmlLang[l]}
            aria-current={l === locale ? 'true' : undefined}
            onClick={(e) => {
              if (l === locale) return e.preventDefault();
              e.preventDefault();
              window.location.assign(href + window.location.hash);
            }}
          >
            {l.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}
