'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { LangSwitch } from '../LangSwitch';
import { SECTION_IDS } from '@/lib/sections';
import './topbar.css';


/** Paulo's local time (UTC-3), so recruiters see the overlap at a glance. */
function brazilTime() {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date());
}

export function Topbar({ locale, nav, home = false }: { locale: Locale; nav: Dictionary['nav']; home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const tick = () => setTime(brazilTime());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearInterval(id);
    };
  }, []);

  const base = home ? '' : `/${locale}`;
  const links = SECTION_IDS.filter((id) => id !== 'top' && id !== 'ladob');

  return (
    <header className={`topbar${scrolled ? ' is-scrolled' : ''}`} id="topbar">
      <a href={`${base}#top`} className="brand" aria-label={nav.home}>
        <span className="brand-mark" aria-hidden="true">PC</span>
        Paulo Cesar
      </a>
      <nav className="nav" aria-label={nav.label}>
        {links.map((id) => (
          <a key={id} href={`${base}#${id}`}>{nav[id]}</a>
        ))}
      </nav>
      <div className="tb-right">
        <div className="status">
          <span className="status-dot" aria-hidden="true" />
          <span>{nav.status}{time ? ` · ${time} UTC-3` : ''}</span>
        </div>
        <LangSwitch locale={locale} label={nav.langLabel} />
      </div>
    </header>
  );
}
