import type { Dictionary } from '@/i18n/get-dictionary';
import './how.css';

/** "How I work": the source's lab table, one row per principle. Static, no JS needed. */
export function HowIWork({ how, num }: { how: Dictionary['how']; num: string }) {
  return (
    <section className="lab" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="sec-tag">{num} / <span>{how.tag}</span></div>
        <h2 className="sec-title" id="how-title" dangerouslySetInnerHTML={{ __html: how.title }} />
        <p className="sec-sub">{how.sub}</p>
        <div className="lab-table">
          {how.rows.map((r, i) => (
            <div className="lab-row" key={r.h}>
              <span className="dir">{String(i + 1).padStart(2, '0')}</span>
              <h3>{r.h}</h3>
              <p>{r.p}</p>
              <span className="st">{r.st}</span>
              <span className="arr" aria-hidden="true">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
