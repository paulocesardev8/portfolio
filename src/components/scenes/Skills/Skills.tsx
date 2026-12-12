'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { keyRows, keyTools, skillGroups } from '@/content/skills';
import './skills.css';

type Props = { locale: Locale; skills: Dictionary['skills']; num: string };

/** The source's toolbox keyboard: hover, click or type a letter to read about a tool. */
export function Skills({ locale, skills, num }: Props) {
  const kbRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<string | null>(null);
  const [hot, setHot] = useState<string | null>(null);
  const [down, setDown] = useState<string | null>(null);

  const press = (ch: string) => {
    setDown(ch);
    window.setTimeout(() => setDown((d) => (d === ch ? null : d)), 160);
    setShown(ch);
  };

  // Typing a letter while the keyboard is on screen presses that key.
  useEffect(() => {
    const kb = kbRef.current;
    if (!kb) return;
    let visible = false;
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; }, { threshold: 0.3 });
    io.observe(kb);
    const onKey = (e: KeyboardEvent) => {
      if (!visible || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target instanceof Element ? e.target : null;
      if (t?.closest('input, textarea, [contenteditable="true"]')) return;
      // Space on a focused button already clicks it; leave it alone.
      if (e.key === ' ' && t?.tagName === 'BUTTON') return;
      const ch = e.key === ' ' ? ' ' : (e.key || '').toUpperCase();
      if (ch.length !== 1 || !(ch === ' ' || /[A-Z]/.test(ch))) return;
      if (ch === ' ') e.preventDefault();
      setDown(ch);
      window.setTimeout(() => setDown((d) => (d === ch ? null : d)), 160);
      setShown(ch);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      io.disconnect();
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const display = () => {
    if (shown === null) return <>{skills.display}</>;
    const tool = keyTools[shown];
    if (!tool) return <>{`> [${shown}] ${skills.empty}`}</>;
    return <>&gt; <b>{tool.name}</b> — {tool.desc[locale]}</>;
  };

  const keyProps = (ch: string) => ({
    className: ['key', 'tool', ch === ' ' ? 'space' : '', hot === ch ? 'hot' : '', down === ch ? 'down' : ''].filter(Boolean).join(' '),
    onMouseEnter: () => { setHot(ch); setShown(ch); },
    onMouseLeave: () => setHot((h) => (h === ch ? null : h)),
    onFocus: () => setShown(ch),
    onClick: () => press(ch),
  });

  return (
    <section className="stack" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sec-tag">{num} / <span>{skills.tag}</span></div>
        <h2 className="sec-title" id="skills-title" dangerouslySetInnerHTML={{ __html: skills.title }} />
        <p className="sec-sub">{skills.sub}</p>

        <div className="kb-display" aria-live="polite">
          {display()}
          <span className="cur" aria-hidden="true" />
        </div>
        <div className="kb-wrap">
          <div className="kb" ref={kbRef}>
            {keyRows.map((row) => (
              <div className="kb-row" key={row}>
                {row.split('').map((ch) => {
                  const tool = keyTools[ch];
                  if (!tool) {
                    return (
                      <span className="key blank" key={ch} aria-hidden="true">
                        <span className="l">{ch}</span>
                      </span>
                    );
                  }
                  return (
                    <button type="button" key={ch} aria-label={tool.name} {...keyProps(ch)}>
                      <span className="l" aria-hidden="true">{ch}</span>
                      <span className="t" aria-hidden="true">{tool.name}</span>
                    </button>
                  );
                })}
              </div>
            ))}
            <div className="kb-row">
              <button type="button" aria-label={`${skills.space} ${keyTools[' '].name}`} {...keyProps(' ')}>
                <span className="l" aria-hidden="true">{skills.space}</span>
                <span className="t" aria-hidden="true">{keyTools[' '].name}</span>
              </button>
            </div>
          </div>
        </div>

        {/* The same tools as plain lists, for screen readers and search engines. */}
        <div className="sr-only">
          {skillGroups.map((g) => (
            <div key={g.id}>
              <h3>{g.title[locale]}</h3>
              <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
