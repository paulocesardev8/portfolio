'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import type { Dictionary } from '@/i18n/get-dictionary';
import { contact } from '@/content/contact';
import { COMMANDS, runCommand } from './terminal';
import './faq.css';

type Line = { id: number; html: string; cls?: string };
type Props = { faq: Dictionary['faq']; num: string };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Recruiter FAQ as a working terminal (source "#faq"): type a command or click a chip. */
export function Faq({ faq, num }: Props) {
  const [lines, setLines] = useState<Line[]>([{ id: 0, html: faq.welcome, cls: 'mu' }]);
  const nextId = useRef(1);
  const hist = useRef<string[]>([]);
  const hi = useRef(0);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const b = body.current;
    if (b) b.scrollTop = b.scrollHeight;
  }, [lines]);

  const run = (raw: string, label?: string) => {
    const shown = (label ?? raw).trim();
    const echo: Line = { id: nextId.current++, html: `<span class="pr">${esc(faq.prompt)}</span> ${esc(shown)}` };
    if (raw.trim()) {
      hist.current.push(raw.trim());
      hi.current = hist.current.length;
    }
    const r = runCommand(raw, faq);
    if (r.kind === 'clear') return setLines([]);
    const out: Line[] = [echo];
    if (r.html) out.push({ id: nextId.current++, html: r.html, cls: r.kind === 'answer' ? 'ans' : r.kind === 'help' ? '' : 'mu' });
    setLines((l) => [...l, ...out]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = input.current?.value ?? '';
    run(v);
    if (input.current) input.current.value = '';
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const h = hist.current;
    if (e.key === 'ArrowUp' && hi.current > 0) {
      hi.current--;
      e.currentTarget.value = h[hi.current];
      e.preventDefault();
    }
    if (e.key === 'ArrowDown') {
      hi.current = Math.min(h.length, hi.current + 1);
      e.currentTarget.value = h[hi.current] ?? '';
      e.preventDefault();
    }
  };

  return (
    <section className="term-section" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="sec-tag">{num} / <span>{faq.tag}</span></div>
        <h2 className="sec-title" id="faq-title" dangerouslySetInnerHTML={{ __html: faq.title }} />
        <p className="sec-sub" dangerouslySetInnerHTML={{ __html: faq.sub }} />

        <div className="terminal">
          <div className="win-bar" aria-hidden="true">
            <span className="ttl">{faq.termTitle}</span>
            <span className="btns"><i>_</i><i>□</i><i>×</i></span>
          </div>
          <div
            className="term-body"
            ref={body}
            data-lenis-prevent
            onClick={(e) => {
              if (!(e.target as Element).closest('a') && !window.getSelection()?.toString()) input.current?.focus({ preventScroll: true });
            }}
          >
            <div aria-live="polite">
              {lines.map((l) => (
                <div key={l.id} className={`ln${l.cls ? ` ${l.cls}` : ''}`} dangerouslySetInnerHTML={{ __html: l.html }} />
              ))}
            </div>
            <form className="term-input" onSubmit={onSubmit} autoComplete="off">
              <label htmlFor="term-in">{faq.prompt}</label>
              <input
                id="term-in"
                ref={input}
                type="text"
                spellCheck={false}
                autoCapitalize="off"
                enterKeyHint="send"
                aria-label={faq.inputLabel}
                onKeyDown={onKey}
              />
            </form>
          </div>
          <div className="term-chips">
            {COMMANDS.map((c) => (
              <button type="button" key={c} onClick={() => run(c, faq.chips[c])}>{faq.chips[c]}</button>
            ))}
            <button type="button" onClick={() => run('clear')}>clear</button>
            <button type="button" className="hot" onClick={() => run('help')}>help</button>
          </div>
        </div>

        <noscript>
          <dl className="term-noscript">
            {COMMANDS.map((c) => (
              <div key={c}>
                <dt>{faq.chips[c]}</dt>
                <dd>{faq.answers[c].replace('{email}', contact.email)}</dd>
              </div>
            ))}
          </dl>
        </noscript>
      </div>
    </section>
  );
}
