export type Env = { reducedMotion: boolean; desktop: boolean; webgl2: boolean; booted: boolean };

export const BOOT_KEY = 'pf:booted';
export const DESKTOP_QUERY = '(min-width: 900px) and (hover: hover) and (pointer: fine)';

export const shouldBoot = (e: Env) => e.desktop && !e.reducedMotion && !e.booted;
export const shouldUse3D = (e: Env) => e.desktop && e.webgl2 && !e.reducedMotion;

function hasWebGL2() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

/** Reads the visitor's environment. Browser only. */
export function readEnv(): Env {
  let booted = false;
  try {
    booted = sessionStorage.getItem(BOOT_KEY) === '1';
  } catch {}
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia(DESKTOP_QUERY).matches;
  // Creating a WebGL context is expensive; only probe where the 3D laptop could be used.
  const webgl2 = desktop && !reducedMotion && hasWebGL2();
  return { reducedMotion, desktop, webgl2, booted };
}
