import { it, expect } from 'vitest';
import { clamp, seg, ease, easeOut, lerp } from './math';

it('clamp', () => { expect(clamp(5, 0, 1)).toBe(1); expect(clamp(-1, 0, 1)).toBe(0); });
it('seg maps a progress window to 0..1', () => {
  expect(seg(0.5, 0, 1)).toBe(0.5);
  expect(seg(-1, 0, 1)).toBe(0);
  expect(seg(0.75, 0.5, 1)).toBe(0.5);
});
it('ease is cubic in-out', () => { expect(ease(0.25)).toBe(0.0625); expect(ease(1)).toBe(1); });
it('easeOut is cubic out', () => { expect(easeOut(1)).toBe(1); expect(easeOut(0)).toBe(0); });
it('lerp', () => { expect(lerp(10, 20, 0.5)).toBe(15); });
