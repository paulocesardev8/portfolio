import { describe, it, expect } from 'vitest';
import { shouldBoot, shouldUse3D, type Env } from './env';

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
