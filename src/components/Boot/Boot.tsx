'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n/get-dictionary';
import { startIntro } from '@/motion/intro';
import './boot.css';

const BAR = 20;

/** Short dev-style boot screen. Only visible when <html> has the `booting` class. */
export function Boot({ dict }: { dict: Dictionary['boot'] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState(0);
  const [pct, setPct] = useState(0);
  const [lit, setLit] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!document.documentElement.classList.contains('booting')) return;
    let finished = false;
    const timers: number[] = [];
    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach((t) => window.clearInterval(t));
      setDone(true);
      window.setTimeout(startIntro, 420);
    };
    let li = 0;
    timers.push(window.setInterval(() => setLines(++li), 150));
    let p = 0;
    timers.push(
      window.setInterval(() => {
        p = Math.min(100, p + Math.round(Math.random() * 6 + 8));
        setPct(p);
        if (p >= 100) {
          setLit(true);
          timers.push(window.setTimeout(finish, 450));
        }
      }, 70),
    );
    timers.push(window.setTimeout(finish, 2500));
    const el = ref.current;
    el?.addEventListener('click', finish);
    el?.addEventListener('touchstart', finish, { passive: true });
    document.addEventListener('keydown', finish, { once: true });
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      el?.removeEventListener('click', finish);
      document.removeEventListener('keydown', finish);
    };
  }, []);

  const filled = Math.floor(pct / (100 / BAR));
  return (
    <div ref={ref} className={`boot${lit ? ' lit' : ''}${done ? ' done' : ''}`} aria-hidden="true">
      <div className="boot-screen">
        <div className="boot-inner">
          <pre className="boot-log">
            {dict.lines.slice(0, lines).map((l, i) => {
              const ok = l.endsWith(' OK');
              return (
                <span key={i}>
                  {ok ? l.slice(0, -2) : l}
                  {ok && <span className="ok">OK</span>}
                  {'\n'}
                </span>
              );
            })}
          </pre>
          <div className="boot-logo">
            <svg className="boot-bulb" viewBox="0 0 64 64" style={{ ['--warm' as string]: (pct / 100).toFixed(2) }}>
              <g className="rays"><path d="M32 3v6M13 10l4 4M51 10l-4 4M6 26h6M58 26h-6" /></g>
              <path className="glass" d="M24 45c0-6-7-9-7-18a15 15 0 0 1 30 0c0 9-7 12-7 18z" />
              <path className="fil" d="M28 44v-8q4-5 8 0v8" />
              <path d="M25 49h14M26 53h12M29 57h6" />
            </svg>
            paulo <span>cesar_</span>
          </div>
          <div className="boot-status">{lit ? dict.ready : dict.status}</div>
          <div className="boot-bar">[{'█'.repeat(filled)}{'░'.repeat(BAR - filled)}] {pct}%</div>
          <div className="boot-skip">{dict.skip}</div>
        </div>
        <div className="boot-flash" />
      </div>
    </div>
  );
}
