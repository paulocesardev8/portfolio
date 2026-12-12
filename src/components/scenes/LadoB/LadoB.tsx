'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { classTapes, clientTapes } from '@/content/ladob';
import './ladob.css';

type Props = { locale: Locale; t: Dictionary['ladoB']; num: string };
type Tape = { id: string; num: string; title: string; sub: string; img: string; alt: string; caption?: string; color: string };

const COLORS = ['#E8621A', '#C30147', '#FF6208'];

/** One frame of TV static on a small canvas. */
function drawNoise(c: HTMLCanvasElement) {
  const ctx = c.getContext('2d');
  if (!ctx) return;
  const img = ctx.createImageData(c.width, c.height), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const v = (Math.random() * 255) | 0; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
  ctx.putImageData(img, 0, 0);
}

/** Lado B: a CRT TV and two cases of VHS tapes — live classes and client results (source "#aulas"). */
export function LadoB({ locale, t, num }: Props) {
  const two = (i: number) => String(i + 1).padStart(2, '0');
  const tapes: Tape[] = [
    ...classTapes.map((c, i) => ({
      id: `c${i}`, num: `${t.classLabel} ${two(i)}`, title: c.name, sub: c.niche[locale], img: c.img,
      alt: `${c.name} · ${c.niche[locale]}`, color: COLORS[i % 3],
    })),
    ...clientTapes.map((c, i) => ({
      id: `k${i}`, num: `${t.clientLabel} ${two(i)}`, title: c.name, sub: c.kind[locale], img: c.img,
      alt: c.alt[locale], caption: c.result[locale], color: COLORS[(i + 1) % 3],
    })),
  ];
  const groups = [
    { key: 'classes', spine: t.classesSpine, title: t.classesTitle, small: t.classesSmall, color: '#E8621A', ink: '#0A0A0B', from: 0, to: classTapes.length },
    { key: 'clients', spine: t.clientsSpine, title: t.clientsTitle, small: t.clientsSmall, color: '#C30147', ink: '#FFFFFF', from: classTapes.length, to: tapes.length },
  ];

  const [openCase, setOpenCase] = useState<string | null>(null);
  const [on, setOn] = useState(false);
  const [ch, setCh] = useState(0);
  const [shown, setShown] = useState<number | null>(null);
  const [isStatic, setStatic] = useState(false);
  const [osd, setOsd] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const timers = useRef<number[]>([]);
  const noiseOn = useRef(false);

  useEffect(() => () => { timers.current.forEach(clearTimeout); noiseOn.current = false; }, []);

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

  // TV static: only runs for the ~380 ms of a channel change, never while idle or off-screen.
  const noise = () => {
    const c = canvas.current;
    if (!noiseOn.current || !c) return;
    drawNoise(c);
    requestAnimationFrame(noise);
  };

  const tune = (n: number) => {
    const i = (n + tapes.length) % tapes.length;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCh(i);
    setOn(true);
    setShown(null);
    setOpenCase(i < classTapes.length ? 'classes' : 'clients');
    setOsd(true);
    later(() => setOsd(false), 1800);
    if (reduce) { setShown(i); return; }
    setStatic(true);
    noiseOn.current = true;
    noise();
    later(() => { noiseOn.current = false; setStatic(false); setShown(i); }, 380);
  };

  const power = () => {
    if (on) { setOn(false); setShown(null); noiseOn.current = false; setStatic(false); }
    else tune(ch);
  };

  const scrollBy = (el: HTMLElement | null, dir: number) => {
    const tr = el?.closest('.car-in')?.querySelector<HTMLElement>('.car-track');
    if (!tr) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    tr.scrollBy({ left: dir * tr.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  };

  const cur = shown === null ? null : tapes[shown];

  return (
    <section className="ladob" id="ladob" aria-labelledby="ladob-title">
      <div className="wrap ladob-grid">
        <div>
          <div className="sec-tag">{num} / <span>{t.tag}</span></div>
          <h2 className="sec-title" id="ladob-title" dangerouslySetInnerHTML={{ __html: t.title }} />
          <p className="sec-sub">{t.sub}</p>

          <div className="shelf">
            {groups.map((g) => (
              <button
                key={g.key}
                type="button"
                className="case"
                aria-expanded={openCase === g.key}
                aria-controls={`car-${g.key}`}
                style={{ ['--cc' as string]: g.color, ['--ci' as string]: g.ink }}
                onClick={() => setOpenCase((o) => (o === g.key ? null : g.key))}
              >
                <span className="case-spine">{g.spine}</span>
                <span className="case-info"><b>{g.title}</b><small>{g.small}</small></span>
                <span className="case-edges" aria-hidden="true"><i /><i /><i /></span>
              </button>
            ))}
          </div>

          {groups.map((g) => (
            <div className={`carousel${openCase === g.key ? ' open' : ''}`} id={`car-${g.key}`} key={g.key} inert={openCase !== g.key}>
              <div className="car-in">
                <div className="car-track">
                  {tapes.slice(g.from, g.to).map((tp, k) => {
                    const i = g.from + k;
                    return (
                      <button
                        type="button"
                        key={tp.id}
                        className={`tape${on && ch === i ? ' on' : ''}`}
                        style={{ ['--tc' as string]: tp.color }}
                        aria-label={`${tp.num}: ${tp.title}, ${tp.sub}`}
                        aria-pressed={on && ch === i}
                        onClick={(e) => { tune(i); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }}
                      >
                        <span className="t-label" aria-hidden="true">
                          <span className="t-num">{tp.num}</span>
                          <span className="t-title">{tp.title}</span>
                          <span className="t-sub">{tp.sub}</span>
                        </span>
                        <span className="t-win" aria-hidden="true"><i className="reel" /><i className="reel" /></span>
                      </button>
                    );
                  })}
                </div>
                <div className="car-nav">
                  <button type="button" className="car-btn" aria-label={t.prev} onClick={(e) => scrollBy(e.currentTarget, -1)}>‹</button>
                  <span className="car-hint">{t.carHint}</span>
                  <button type="button" className="car-btn" aria-label={t.next} onClick={(e) => scrollBy(e.currentTarget, 1)}>›</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className={`tv${on ? ' on' : ''}`}>
            <div className="tv-body">
              <div className={`tv-screen${isStatic ? ' static' : ''}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- swapped on every channel change */}
                <img src={cur?.img} alt={cur?.alt ?? ''} width={640} height={353} decoding="async" className={cur ? 'show' : undefined} hidden={!cur} />
                <canvas ref={canvas} width={120} height={90} aria-hidden="true" />
                <div className={`tv-osd${osd ? ' show' : ''}`} aria-hidden="true">CH {two(ch)}</div>
                <div className="tv-off" dangerouslySetInnerHTML={{ __html: t.tvOff }} />
              </div>
              <div className="tv-side">
                <button
                  type="button"
                  className="dial"
                  style={{ transform: `rotate(${ch * 30}deg)` }}
                  aria-label={t.next}
                  onClick={() => tune(ch + 1)}
                />
                <div className="grille" />
                <button type="button" className="tv-power" aria-pressed={on} aria-label={`POWER · ${t.powerLabel}`} onClick={power}>POWER</button>
              </div>
            </div>
            <div className="tv-legs"><i /><i /></div>
          </div>
          <p className="tv-cap" aria-live="polite">
            {cur && (
              <>
                <small>{cur.num} · {cur.sub}</small>
                <b>{cur.title}</b>
                {cur.caption}
              </>
            )}
          </p>
        </div>
      </div>

      <noscript>
        <div className="wrap ladob-noscript">
          {groups.map((g) => (
            <div key={g.key}>
              <h3>{g.title}</h3>
              <ul>
                {tapes.slice(g.from, g.to).map((tp) => (
                  <li key={tp.id}>
                    <b>{tp.title}</b> · {tp.sub}
                    {tp.caption && <> — {tp.caption}</>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </noscript>
    </section>
  );
}
