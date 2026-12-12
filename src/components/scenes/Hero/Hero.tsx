'use client';

import { useEffect, useRef } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { contact } from '@/content/contact';
import { useScene } from '@/motion/useScene';
import { clamp, ease, easeOut, lerp, pageTop, seg } from '@/motion/math';
import { readEnv, shouldUse3D } from '@/motion/env';
import { onIntro } from '@/motion/intro';
import { Laptop, LaptopBase } from './Laptop';
import type { HeroState } from './laptopScene';
import './hero.css';

type Props = { locale: Locale; hero: Dictionary['hero']; about: Dictionary['about'] };

const html = (s: string) => ({ __html: s });
const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

/** Formats build-log lines for the CSS screen: a leading ✓ gets the "ok" colour. */
const fmtBuild = (lines: string[]) =>
  lines.map((l) => (l.startsWith('✓') ? `<span class="ok">✓</span>${l.slice(1)}` : l));

export function Hero({ locale, hero, about }: Props) {
  const stageRef = useRef<HTMLElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const state = useRef<HeroState>({
    mode: 'wave', on: false, build: -1, buildLines: fmtBuild(hero.build), damp: 1, mx: 0, my: 0,
    hasMouse: false, p: 0, intro: false, reduceMotion: false,
  });
  const dims = useRef({ vw: 0, vh: 0, isDesk: true, stageTop: 0, stageLen: 1 });

  // Screen power-on, mouse tilt and the optional WebGL laptop.
  useEffect(() => {
    const s = state.current;
    const rig = rigRef.current!;
    const screen = rig.querySelector<HTMLElement>('.screen')!;
    const tilt = rig.querySelector<HTMLElement>('.tilt')!;
    const env = readEnv();
    s.reduceMotion = env.reducedMotion;
    s.hasMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

    const stopIntro = onIntro(() => {
      s.intro = true;
      const since = performance.now() - ((window as { __pfIntroAt?: number }).__pfIntroAt ?? performance.now());
      window.setTimeout(() => {
        screen.dataset.on = 'true';
        rig.classList.add('on');
        s.on = true;
      }, env.reducedMotion ? 0 : Math.max(0, 1250 - since));
    });

    let mTX = 0, mTY = 0, raf = 0;
    const onMove = (e: MouseEvent) => {
      mTX = (e.clientX / innerWidth) * 2 - 1;
      mTY = (e.clientY / innerHeight) * 2 - 1;
    };
    const onLeave = () => { mTX = 0; mTY = 0; };
    const tiltLoop = (t: number) => {
      raf = requestAnimationFrame(tiltLoop);
      if (s.p >= 0.999) return;
      let ry: number, rx: number;
      if (s.hasMouse) {
        s.mx += (mTX - s.mx) * 0.06;
        s.my += (mTY - s.my) * 0.06;
        ry = s.mx * 14;
        rx = 4 - s.my * 8;
      } else {
        ry = Math.sin(t / 1900) * 7;
        rx = 4 + Math.sin(t / 2600) * 2.5;
      }
      tilt.style.transform = `rotateX(${(rx * s.damp).toFixed(2)}deg) rotateY(${(ry * s.damp).toFixed(2)}deg)`;
    };
    if (!env.reducedMotion) {
      addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mouseleave', onLeave);
      raf = requestAnimationFrame(tiltLoop);
    }

    let unmount3D: (() => void) | undefined;
    let cancelled = false;
    if (shouldUse3D(env)) {
      const idle = (cb: () => void) =>
        typeof requestIdleCallback === 'function' ? requestIdleCallback(cb, { timeout: 2500 }) : setTimeout(cb, 1200);
      idle(() => {
        import('./laptopScene')
          .then(({ mountLaptop }) => {
            if (!cancelled) unmount3D = mountLaptop(rig, s, { photo: '/images/paulo-terno.webp', hero });
          })
          .catch((err) => console.warn('3D laptop unavailable', err));
      });
    }

    return () => {
      cancelled = true;
      stopIntro();
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      unmount3D?.();
    };
  }, [hero]);

  useScene(
    (y) => {
      const stage = stageRef.current;
      const rig = rigRef.current;
      if (!stage || !rig) return;
      const s = state.current;
      const { vw, vh, isDesk, stageTop, stageLen } = dims.current;
      const root = document.documentElement;
      const q = <T extends HTMLElement>(sel: string) => stage.querySelector<T>(sel)!;

      const p = clamp((y - stageTop) / stageLen, 0, 1);
      if (p >= 1 && s.p >= 1) return;
      s.p = p;

      const a = ease(seg(p, 0, 0.12));
      const tl1 = q('.tl-1'), tl2 = q('.tl-2');
      tl1.style.transform = `translateX(${-a * 75}vw)`;
      tl2.style.transform = `translateX(${a * 75}vw)`;
      tl1.style.opacity = tl2.style.opacity = String(1 - seg(p, 0.03, 0.11));
      const fi = seg(p, 0, 0.05);
      const introOn = root.classList.contains('intro');
      const introTop = q('.intro-top'), introBottom = q('.intro-bottom'), cue = q('.scroll-cue');
      introTop.style.opacity = introOn ? String(1 - fi) : '';
      introBottom.style.visibility = cue.style.visibility = fi >= 1 ? 'hidden' : '';
      if (introOn) introBottom.style.opacity = cue.style.opacity = String(1 - fi);

      const x0 = 0, y0 = isDesk ? vh * 0.3 : vh * 0.33, s0 = isDesk ? 0.8 : 0.78;
      const x1 = isDesk ? vw * 0.22 : 0, y1 = isDesk ? vh * 0.02 : -vh * 0.17, s1 = isDesk ? 1 : 0.9;
      let dx = lerp(x0, x1, a), dy = lerp(y0, y1, a), sc = lerp(s0, s1, a);

      const z = seg(p, 0.8, 0.96);
      if (z > 0) {
        const ez = ease(z);
        const screen = rig.querySelector<HTMLElement>('.screen')!;
        const rr = rig.getBoundingClientRect(), sr = screen.getBoundingClientRect();
        const curS = rr.width / rig.offsetWidth;
        const ox = (sr.left + sr.width / 2 - (rr.left + rr.width / 2)) / curS;
        const oy = (sr.top + sr.height / 2 - (rr.top + rr.height / 2)) / curS;
        const sw = sr.width / curS, sh = sr.height / curS;
        const Z = isDesk ? Math.max(vw / sw, vh / sh) * 1.04 : (vw / sw) * 1.02;
        const sz = s1 * Math.pow(Z / s1, ez);
        const cx = lerp(x1 + ox * s1, 0, ez), cy = lerp(y1 + oy * s1, 0, ez);
        dx = cx - ox * sz;
        dy = cy - oy * sz;
        sc = sz;
      }
      s.damp = 1 - seg(p, 0.7, 0.77);
      rig.style.transform = `translate(-50%, -50%) translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${sc.toFixed(4)})`;

      const panels = stage.querySelectorAll<HTMLElement>('.panel');
      panels.forEach((pn, i) => {
        const st = 0.12 + i * 0.22, en = i === panels.length - 1 ? 0.8 : st + 0.22;
        const inT = seg(p, st, st + 0.04), outT = seg(p, en - 0.04, en);
        const op = inT * (1 - outT);
        pn.style.opacity = String(op);
        const ty = (1 - easeOut(inT)) * 40 - easeOut(outT) * 40;
        pn.style.transform = isDesk ? `translateY(calc(-50% + ${ty}px))` : `translateY(${ty}px)`;
        pn.classList.toggle('vis', op > 0.02);
      });

      const mode = p < 0.12 ? 'wave' : p < 0.34 ? 'photo' : p < 0.56 ? 'code' : 'build';
      if (mode !== s.mode) {
        s.mode = mode;
        const screen = rig.querySelector<HTMLElement>('.screen')!;
        screen.dataset.mode = mode;
        if (!s.reduceMotion) {
          screen.classList.add('glitch');
          window.setTimeout(() => screen.classList.remove('glitch'), 140);
        }
      }
      const n = Math.round(seg(p, 0.57, 0.78) * s.buildLines.length);
      if (n !== s.build) {
        s.build = n;
        rig.querySelector('.scr-build pre')!.innerHTML = s.buildLines.slice(0, n).join('\n') + '<span class="cur"></span>';
      }
      q('.blackout').style.opacity = String(seg(p, 0.93, 1));
    },
    () => {
      const stage = stageRef.current;
      if (!stage) return;
      const vw = innerWidth, vh = innerHeight;
      dims.current = { vw, vh, isDesk: vw >= 900, stageTop: pageTop(stage), stageLen: Math.max(1, stage.offsetHeight - vh) };
    },
  );

  const title = `${strip(hero.line1)} ${strip(hero.lead)}`;
  return (
    <section className="stage" id="top" ref={stageRef} aria-label={title}>
      <span className="anchor" id="about" />
      <div className="stage-pin">
        <div className="intro-top">
          <span>{hero.introLeft}</span>
          <span className="live">{hero.introLive}</span>
        </div>

        <h1 className="hero-title" aria-label={title}>
          <span className="tl tl-1" aria-hidden="true"><span dangerouslySetInnerHTML={html(hero.line1)} /></span>
          <span className="tl tl-2" aria-hidden="true"><span dangerouslySetInnerHTML={html(hero.line2)} /></span>
        </h1>

        <div className="intro-bottom">
          <p className="lead" dangerouslySetInnerHTML={html(hero.lead)} />
          <p>{hero.body}</p>
          <div className="btn-row">
            <a className="btn" href={`mailto:${contact.email}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              {hero.ctaEmail}
            </a>
            <a className="btn btn-ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer">{hero.ctaLinkedIn}</a>
            <a className="btn btn-ghost" href={`/cv/paulo-cesar-${locale}.pdf`} download>{hero.ctaCv}</a>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true"><i />{hero.scrollCue}</div>

        <div className="panels">
          {about.panels.map((pn, i) => (
            <article className="panel" data-i={i} key={i}>
              <div className="sec-tag">{String(i + 1).padStart(2, '0')} / <span>{pn.tag}</span></div>
              <h2 dangerouslySetInnerHTML={html(pn.title)} />
              <p dangerouslySetInnerHTML={html(pn.body)} />
              {!('quote' in pn) ? (
                <ul className="mini">
                  {about.habits.map((h, k) => (
                    <li key={k} className={k === about.habits.length - 1 ? 'hide-m' : undefined}>
                      <span><b>{h.b}</b> {h.t}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <>
                  <p className="hide-m">{pn.extra}</p>
                  <div className="quote">{pn.quote}</div>
                </>
              )}
            </article>
          ))}
        </div>

        <div className="rig" ref={rigRef} aria-hidden="true">
          <div className="rig-enter">
            <div className="tilt">
              <Laptop hero={hero} />
              <LaptopBase />
            </div>
          </div>
        </div>

        <div className="blackout" />
      </div>
    </section>
  );
}
