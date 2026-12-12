'use client';

import { useEffect, useRef } from 'react';
import { register } from './engine';

/** Runs `update(scrollY, viewportHeight)` in the shared animation loop while the component is mounted. */
export function useScene(update: (y: number, vh: number) => void, measure?: () => void) {
  const u = useRef(update);
  const m = useRef(measure);
  u.current = update;
  m.current = measure;
  useEffect(
    () => register({ update: (y, vh) => u.current(y, vh), measure: () => m.current?.() }),
    [],
  );
}
