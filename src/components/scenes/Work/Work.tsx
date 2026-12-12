'use client';

import { useRef } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { projects } from '@/content/projects';
import { ProjectWindow } from '@/components/ProjectWindow';
import { useScene } from '@/motion/useScene';
import { clamp, pageTop } from '@/motion/math';
import './work.css';

type Props = { locale: Locale; work: Dictionary['work']; num: string };

/** Selected Work: on desktop the section pins and the windows slide sideways as you scroll (source "cases"). */
export function Work({ locale, work, num }: Props) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const now = useRef<HTMLElement>(null);
  const st = useRef({ pinned: false, top: 0, len: 1, max: 0, vw: 0, last: -1 });

  const mark = (i: number) => {
    if (i === st.current.last || !now.current) return;
    st.current.last = i;
    now.current.textContent = String(i + 1).padStart(2, '0');
  };

  useScene(
    (y) => {
      const s = st.current;
      const tr = track.current;
      if (!s.pinned || !tr) return;
      const p = clamp((y - s.top) / s.len, 0, 1);
      const x = -p * s.max;
      tr.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      let best = 0, bestD = 9;
      tr.querySelectorAll<HTMLElement>('.win').forEach((w, i) => {
        const c = w.offsetLeft + w.offsetWidth / 2 + x;
        const d = (c - s.vw / 2) / (s.vw * 0.55);
        const ad = Math.min(1, Math.abs(d));
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
        w.style.transform = `translateY(${(ad * 34).toFixed(1)}px) rotate(${(clamp(d, -1, 1) * 3.5).toFixed(2)}deg) scale(${(1 - ad * 0.14).toFixed(3)})`;
        w.style.opacity = (1 - ad * 0.35).toFixed(2);
      });
      mark(best);
    },
    () => {
      const el = sec.current, tr = track.current;
      if (!el || !tr) return;
      const s = st.current;
      const vw = innerWidth, vh = innerHeight;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      s.vw = vw;
      s.pinned = vw >= 900 && !reduce;
      el.classList.toggle('pinned', s.pinned);
      tr.style.transform = '';
      if (s.pinned) {
        const padL = Math.max(48, (vw - Math.min(vw * 0.54, 720)) / 2);
        tr.style.paddingLeft = tr.style.paddingRight = `${padL}px`;
        s.max = Math.max(0, tr.scrollWidth - vw);
        el.style.height = `${s.max + vh}px`;
        s.top = pageTop(el);
        s.len = Math.max(1, s.max);
      } else {
        el.style.height = '';
        tr.style.paddingLeft = tr.style.paddingRight = '';
        tr.querySelectorAll<HTMLElement>('.win').forEach((w) => { w.style.transform = ''; w.style.opacity = ''; });
      }
    },
  );

  // Phones: the track scrolls sideways with snap; keep the counter in step.
  const onTrackScroll = () => {
    const tr = track.current;
    if (!tr || st.current.pinned) return;
    const mid = tr.scrollLeft + tr.clientWidth / 2;
    let best = 0, bestD = Infinity;
    tr.querySelectorAll<HTMLElement>('.win').forEach((w, i) => {
      const d = Math.abs(w.offsetLeft + w.offsetWidth / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    });
    mark(best);
  };

  return (
    <section className="cases" id="work" ref={sec} aria-labelledby="work-title">
      <div className="cases-pin">
        <div className="wrap">
          <div className="cases-head">
            <div>
              <div className="sec-tag">{num} / <span>{work.tag}</span></div>
              <h2 className="sec-title" id="work-title" dangerouslySetInnerHTML={{ __html: work.title }} />
            </div>
            <div className="cases-count" aria-hidden="true">
              <b ref={now}>01</b> / {String(projects.length).padStart(2, '0')}
            </div>
          </div>
        </div>
        <div className="cases-track" ref={track} onScroll={onTrackScroll}>
          {projects.map((p, i) => (
            <ProjectWindow key={p.slug} project={p} index={i} total={projects.length} locale={locale} work={work} />
          ))}
        </div>
      </div>
    </section>
  );
}
