'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import type { Shot } from '@/content/types';

type Props = { shots: Shot[]; locale: Locale; t: Dictionary['project'] };

/** Screenshot grid; a click opens a lightbox (native dialog): Esc closes, arrow keys move. */
export function Gallery({ shots, locale, t }: Props) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open === null) { if (d.open) d.close(); return; }
    if (!d.open) d.showModal();
  }, [open]);

  if (!shots.length) return null;
  const go = (step: number) => setOpen((i) => (i === null ? i : (i + step + shots.length) % shots.length));
  const cur = open === null ? null : shots[open];

  return (
    <>
      <ul className="gal">
        {shots.map((s, i) => (
          <li key={s.src}>
            <button type="button" onClick={() => setOpen(i)} aria-label={s.alt[locale]}>
              <Image src={s.src} alt="" width={s.width} height={s.height} sizes="(min-width: 900px) 33vw, 100vw" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dlg}
        className="lightbox"
        aria-label={cur?.alt[locale]}
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        {cur && (
          <figure>
            <Image src={cur.src} alt={cur.alt[locale]} width={cur.width} height={cur.height} sizes="92vw" />
            <figcaption>{cur.alt[locale]} · {(open ?? 0) + 1}/{shots.length}</figcaption>
          </figure>
        )}
        <div className="lb-ctrl">
          {shots.length > 1 && <button type="button" onClick={() => go(-1)} aria-label={t.prev}>←</button>}
          {shots.length > 1 && <button type="button" onClick={() => go(1)} aria-label={t.next}>→</button>}
          <button type="button" onClick={() => setOpen(null)} aria-label={t.close} autoFocus>×</button>
        </div>
      </dialog>
    </>
  );
}
