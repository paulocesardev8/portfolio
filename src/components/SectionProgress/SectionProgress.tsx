'use client';

import { useRef } from 'react';
import type { Dictionary } from '@/i18n/get-dictionary';
import { SECTION_IDS } from '@/lib/sections';
import { useScene } from '@/motion/useScene';
import { clamp, pageTop } from '@/motion/math';
import './sp.css';

/** Floating pill with the current section, its progress and the next one (ported from the source site). */
export function SectionProgress({ nav }: { nav: Dictionary['nav'] }) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const next = useRef<HTMLSpanElement>(null);
  const dots = useRef<HTMLSpanElement>(null);
  const cur = useRef(-1);

  useScene((y, vh) => {
    const list = SECTION_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!list.length || !root.current) return;
    const mid = y + vh * 0.5;
    let idx = 0;
    list.forEach((el, i) => {
      if (pageTop(el) <= mid) idx = i;
    });
    const el = list[idx];
    const top = pageTop(el);
    // An anchor with no height (e.g. #about inside the hero stage) runs to the end of its section.
    const box = el.offsetHeight < 2 ? (el.closest('section') ?? el) : el;
    const h = Math.max(1, pageTop(box) + box.offsetHeight - top);
    const p = clamp(h > vh * 1.4 ? (y - top) / Math.max(1, h - vh) : (mid - top) / Math.max(1, h), 0, 1);
    bar.current!.style.transform = `scaleX(${p.toFixed(3)})`;
    pct.current!.textContent = `${Math.round(p * 100)}%`;
    if (idx !== cur.current) {
      cur.current = idx;
      const id = SECTION_IDS[idx];
      num.current!.textContent = String(idx + 1).padStart(2, '0');
      name.current!.textContent = nav[id];
      const nx = SECTION_IDS[idx + 1];
      next.current!.innerHTML = nx ? `${nav.next} <b>${nav[nx]}</b>` : '';
      Array.from(dots.current!.children).forEach((d, k) => {
        d.className = k < idx ? 'done' : k === idx ? 'cur' : '';
      });
    }
    const nearEnd = y + vh >= document.documentElement.scrollHeight - 40;
    const booting = document.documentElement.classList.contains('booting');
    root.current.classList.toggle('show', y > vh * 0.25 && !nearEnd && !booting);
  });

  return (
    <div className="sp" ref={root} aria-hidden="true">
      <span className="sp-dots" ref={dots}>
        {SECTION_IDS.map((id) => <i key={id} />)}
      </span>
      <span>
        <span className="sp-num" ref={num}>01</span> <span className="sp-name" ref={name}>{nav.top}</span>
      </span>
      <span className="sp-track"><span className="sp-bar" ref={bar} /></span>
      <span className="sp-pct" ref={pct}>0%</span>
      <span className="sp-next" ref={next} />
    </div>
  );
}
