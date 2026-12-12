'use client';

import { useSyncExternalStore } from 'react';
import type { Dictionary } from '@/i18n/get-dictionary';
import { contact } from '@/content/contact';
import { goTo } from '@/motion/engine';
import { BOOT_KEY } from '@/motion/env';
import './footer.css';

const BUILD_YEAR = new Date().getFullYear();
const noop = () => () => {};

/** Footer: year, source link, back to top and "restart system" (replays the boot). No company number. */
export function Footer({ t }: { t: Dictionary['footer'] }) {
  // Server HTML carries the build year; the browser swaps in the current one after hydration.
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => BUILD_YEAR);
  const restart = () => {
    try { sessionStorage.removeItem(BOOT_KEY); } catch { /* storage blocked: reload anyway */ }
    window.scrollTo(0, 0);
    window.location.reload();
  };
  return (
    <footer>
      <div className="wrap">
        <span>
          © {year} Paulo Cesar · <a href={`${contact.github}/portfolio`} target="_blank" rel="noopener noreferrer">{t.built}</a>
        </span>
        <div className="foot-btns">
          <button type="button" onClick={() => goTo(0)}>{t.toTop}</button>
          <button type="button" onClick={restart}>{t.restart}</button>
        </div>
      </div>
    </footer>
  );
}
