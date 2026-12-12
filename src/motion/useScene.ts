'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { register } from './engine';

/** Runs `update(scrollY, viewportHeight)` in the shared animation loop while the component is mounted. */
export function useScene(update: (y: number, vh: number) => void, measure?: () => void) {
  const u = useRef(update);
  const m = useRef(measure);
  // Keep the latest callbacks without re-registering (refs are written after render, not during it).
  useLayoutEffect(() => {
    u.current = update;
    m.current = measure;
  });
  useEffect(
    () => register({ update: (y, vh) => u.current(y, vh), measure: () => m.current?.() }),
    [],
  );
}
