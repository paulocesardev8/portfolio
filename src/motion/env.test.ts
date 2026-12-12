import { afterEach, describe, expect, it, vi } from 'vitest';
import { readEnv, shouldBoot, shouldUse3D, type Env } from './env';

const base: Env = { reducedMotion: false, desktop: true, webgl2: true, booted: false };

describe('shouldBoot', () => {
  it('boots on a first desktop visit', () => expect(shouldBoot(base)).toBe(true));
  it.each([
    { reducedMotion: true }, { desktop: false }, { booted: true },
  ])('skips when %o', (patch) => expect(shouldBoot({ ...base, ...patch })).toBe(false));
});

describe('shouldUse3D', () => {
  it('uses 3D on desktop with WebGL2', () => expect(shouldUse3D(base)).toBe(true));
  it.each([
    { webgl2: false }, { desktop: false }, { reducedMotion: true },
  ])('falls back when %o', (patch) => expect(shouldUse3D({ ...base, ...patch })).toBe(false));
  it('ignores the boot flag', () => expect(shouldUse3D({ ...base, booted: true })).toBe(true));
});

describe('readEnv', () => {
  const stub = (desktop: boolean, reduced: boolean) => {
    const createElement = vi.fn(() => ({ getContext: () => ({}) }));
    vi.stubGlobal('document', { createElement });
    vi.stubGlobal('sessionStorage', { getItem: () => null });
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduced-motion') ? reduced : desktop }));
    return createElement;
  };
  afterEach(() => vi.unstubAllGlobals());

  it('never creates a WebGL context off desktop', () => {
    const createElement = stub(false, false);
    expect(readEnv().webgl2).toBe(false);
    expect(createElement).not.toHaveBeenCalled();
  });
  it('never creates a WebGL context with reduced motion', () => {
    const createElement = stub(true, true);
    readEnv();
    expect(createElement).not.toHaveBeenCalled();
  });
  it('probes WebGL2 on desktop', () => {
    stub(true, false);
    expect(readEnv().webgl2).toBe(true);
  });
});
