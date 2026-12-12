'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { goTo, measureAll, setLenis } from '@/motion/engine';
import { pageTop } from '@/motion/math';
import { focusTarget } from '@/motion/focus';

/** Starts smooth scrolling (unless reduced motion) and smooth in-page anchor navigation. */
export function MotionRoot() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), autoRaf: false });
      setLenis(lenis);
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a || a.origin !== location.origin || a.pathname !== location.pathname) return;
      const id = decodeURIComponent(a.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      history.replaceState(null, '', `#${id}`);
      goTo(id === 'top' ? 0 : pageTop(target) - 64);
      focusTarget(target);
    };
    document.addEventListener('click', onClick);
    measureAll();
    return () => {
      document.removeEventListener('click', onClick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
