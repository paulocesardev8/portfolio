import type Lenis from 'lenis';

/** A scroll scene: `update` runs once per frame when the scroll position changed. */
export type Scene = { update: (y: number, vh: number) => void; measure?: () => void };

const scenes = new Set<Scene>();
let running = false;
let lastY = -1;
let lenis: Lenis | null = null;

function frame(t: number) {
  lenis?.raf(t);
  const y = window.scrollY;
  if (y !== lastY) {
    lastY = y;
    const vh = window.innerHeight;
    scenes.forEach((s) => s.update(y, vh));
  }
  requestAnimationFrame(frame);
}

export function measureAll() {
  scenes.forEach((s) => s.measure?.());
  lastY = -1;
}

function start() {
  if (running) return;
  running = true;
  window.addEventListener('resize', measureAll);
  window.addEventListener('load', measureAll);
  document.fonts?.ready.then(measureAll);
  requestAnimationFrame(frame);
}

/** Registers a scene in the single shared rAF loop. Returns the unregister function. */
export function register(scene: Scene): () => void {
  scenes.add(scene);
  scene.measure?.();
  lastY = -1;
  start();
  return () => {
    scenes.delete(scene);
  };
}

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

export function goTo(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.6 });
  else window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
