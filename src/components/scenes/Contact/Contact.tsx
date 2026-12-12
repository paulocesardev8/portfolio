'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { contact } from '@/content/contact';
import { Bulb } from '@/components/scenes/Hero/Laptop';
import './contact.css';

type Props = { locale: Locale; t: Dictionary['contact']; num: string };

/** Contact: marquee, the lamp badge and big links (source "#contato"). Email is the primary action. */
export function Contact({ locale, t, num }: Props) {
  const sec = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);
  const [flick, setFlick] = useState(0);
  const touched = useRef(false);

  // The lamp turns itself on the first time the heading is on screen.
  useEffect(() => {
    const h = head.current;
    if (!h) return;
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting && !touched.current) {
        touched.current = true;
        window.setTimeout(() => { setLit(true); setFlick((f) => f + 1); }, 350);
        io.disconnect();
      }
    }, { threshold: 0.45 });
    io.observe(h);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    touched.current = true;
    setLit((l) => !l);
    setFlick((f) => f + 1);
  };

  const items = [...t.marquee, ...t.marquee];
  const links = [
    { nm: 'Email', hd: contact.email, href: `mailto:${contact.email}` },
    { nm: 'LinkedIn', hd: 'in/paulo-cesar-techmkt', href: contact.linkedin, ext: true },
    { nm: 'GitHub', hd: `@${contact.githubUser}`, href: contact.github, ext: true },
    { nm: t.cv, hd: t.cvHandle, href: `/cv/paulo-cesar-${locale}.pdf`, download: true },
  ];

  return (
    <section className={`contact${lit ? ' lamp-on' : ''}`} id="contact" ref={sec} aria-labelledby="contact-title">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {items.map((m, i) => (
            <span key={i} style={{ display: 'contents' }}>
              <span>{m}</span>
              <span className="spark">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="contact-head" ref={head}>
          <div>
            <div className="sec-tag">{num} / <span>{t.tag}</span></div>
            <h2 className="sec-title" id="contact-title" dangerouslySetInnerHTML={{ __html: t.title }} />
            <p className="sec-sub">{t.sub}</p>
            <p className="contact-line">{t.line}</p>
          </div>
          <div className="badge">
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <circle cx="100" cy="100" r="98" fill="#0A0A0B" />
              <text fontFamily="JetBrains Mono, monospace" fontSize="13.5" fill="#FFFFFF">
                <textPath href="#circ" textLength="486" lengthAdjust="spacing">{t.badge}</textPath>
              </text>
            </svg>
            <button
              type="button"
              key={flick}
              className={`bulb${lit ? ' lit' : ''}${flick ? ' flick' : ''}`}
              aria-pressed={lit}
              aria-label={lit ? t.lampOff : t.lampOn}
              onClick={toggle}
            >
              <Bulb />
            </button>
          </div>
        </div>

        <nav className="links" aria-labelledby="contact-title">
          {links.map((l) => (
            <a
              key={l.nm}
              href={l.href}
              {...(l.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(l.download ? { download: '' } : {})}
            >
              <span className="nm">{l.nm}</span>
              <span className="hd"><span>{l.hd}</span><i aria-hidden="true">→</i></span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
