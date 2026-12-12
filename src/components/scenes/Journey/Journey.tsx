'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { certifications, journey, languages } from '@/content/journey';
import { skillGroups } from '@/content/skills';
import { useScene } from '@/motion/useScene';
import { clamp } from '@/motion/math';
import './journey.css';

type Props = { locale: Locale; t: Dictionary['journey']; num: string };

/** Journey as an amber-CRT changelog; a radar dot and a fill line follow the scroll (source "#sobre"). */
export function Journey({ locale, t, num }: Props) {
  const tl = useRef<HTMLDivElement>(null);
  const radar = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useScene((_y, vh) => {
    const list = tl.current;
    if (!list || !radar.current || !fill.current) return;
    const r = list.getBoundingClientRect();
    if (r.bottom < -50 || r.top > vh + 50) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>('.cl-item'));
    const last = items[items.length - 1];
    const pos = clamp(vh * 0.55 - r.top, 0, last.offsetTop + 6);
    radar.current.style.transform = `translateY(${pos.toFixed(1)}px)`;
    fill.current.style.height = `${(pos + 9).toFixed(1)}px`;
    let now = -1;
    items.forEach((it, k) => {
      const on = it.offsetTop + 6 <= pos + 2;
      it.classList.toggle('on', on);
      if (on) now = k;
    });
    items.forEach((it, k) => it.classList.toggle('now', k === now));
  });

  return (
    <section className="changelog" id="journey" aria-labelledby="journey-title">
      <div className="wrap">
        <div className="sec-tag">{num} / <span>{t.tag}</span></div>
        <div className="cmd" aria-hidden="true">{t.cmd}</div>
        <h2 className="sec-title" id="journey-title" dangerouslySetInnerHTML={{ __html: t.title }} />

        <div className="about">
          <div className="about-photo">
            <Image src="/images/paulo-estudio.webp" alt={t.photoAlt} width={600} height={600} sizes="300px" />
          </div>
          <div className="about-text">
            <h3>{t.h3}</h3>
            <p>{t.p1}</p>
            <p dangerouslySetInnerHTML={{ __html: t.p2 }} />
            <div className="chips-row">
              {skillGroups.map((g) => <span key={g.id}>{g.title[locale]}</span>)}
            </div>
          </div>
        </div>

        <div className="timeline" ref={tl}>
          <span className="tl-fill" ref={fill} aria-hidden="true" />
          <span className="tl-radar" ref={radar} aria-hidden="true" />
          <ol>
          {journey.map((j) => (
            <li className={`cl-item${j.current ? ' latest' : ''}`} key={j.version}>
              <div className="cl-ver">
                {j.version}.0 <span className="year">{j.period[locale]}</span>
                {j.current && <span className="tag">{t.current}</span>}
              </div>
              <div className="cl-title">{j.title[locale]}</div>
              <div className="cl-notes">{j.body[locale]}</div>
              {j.tags.length > 0 && (
                <div className="cl-subjects">{j.tags.map((g) => <span key={g.en}>{g[locale]}</span>)}</div>
              )}
            </li>
          ))}
          </ol>
        </div>

        <div className="jr-extra">
          <section aria-labelledby="jr-certs">
            <h3 id="jr-certs">{t.certsTitle}</h3>
            <ul>{certifications.map((c) => <li key={c.name.en}>{c.name[locale]}<span>{c.issuer}</span></li>)}</ul>
          </section>
          <section aria-labelledby="jr-langs">
            <h3 id="jr-langs">{t.langsTitle}</h3>
            <ul>{languages.map((l) => <li key={l.name.en}>{l.name[locale]}<span>{l.level[locale]}</span></li>)}</ul>
          </section>
        </div>
      </div>
    </section>
  );
}
