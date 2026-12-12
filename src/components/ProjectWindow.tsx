import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import type { Project } from '@/content/types';

type Props = { project: Project; index: number; total: number; locale: Locale; work: Dictionary['work'] };

/** One "window" of the Selected Work track (the source's case windows). */
export function ProjectWindow({ project: p, index, total, locale, work }: Props) {
  const href = `/${locale}/projects/${p.slug}`;
  const shot = p.shots[0];
  const n = (i: number) => String(i).padStart(2, '0');
  return (
    <article className="win" aria-labelledby={`win-${p.slug}`}>
      <div className="win-bar" aria-hidden="true">
        <span className="ttl">{p.exe} — {n(index + 1)}/{n(total)}</span>
        <span className="btns"><i>_</i><i>□</i><i>×</i></span>
      </div>
      <div className="win-body">
        <div className="win-shot open-proj">
          {shot ? (
            <Image src={shot.src} alt={shot.alt[locale]} width={shot.width} height={shot.height} sizes="(min-width: 900px) 420px, 86vw" />
          ) : (
            <div className="win-mock" aria-hidden="true">
              <b>{p.exe}</b>
              <code>{p.stack.slice(0, 4).map((s) => `import ${s.replace(/[^\w]/g, '')}`).join('\n')}</code>
            </div>
          )}
          <Link className="open-proj" href={href} tabIndex={-1} aria-hidden="true" />
          <span className="shot-hint">{work.shotHint}</span>
        </div>
        <div className="win-info">
          <small>{p.kind[locale]}</small>
          <h3 id={`win-${p.slug}`}>{p.title[locale]}</h3>
          <p>{p.oneLiner[locale]}</p>
          {p.results[0] && <p style={{ marginTop: 10 }}><strong>{p.results[0][locale]}</strong></p>}
          <div className="win-tags">
            {p.stack.slice(0, 4).map((s) => <span key={s}>{s}</span>)}
          </div>
          <div className="win-links">
            <Link className="int" href={href}>{work.caseStudy}</Link>
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">{work.code}</a>}
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">{work.live}</a>}
          </div>
        </div>
      </div>
    </article>
  );
}
