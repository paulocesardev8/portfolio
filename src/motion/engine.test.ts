import { beforeEach, describe, expect, it, vi } from 'vitest';

type Listener = () => void;

function fakeWindow() {
  const listeners = new Map<string, Listener[]>();
  let frameCb: ((t: number) => void) | null = null;
  let y = 0;
  const reads = { scrollY: 0 };
  const win = {
    get scrollY() {
      reads.scrollY++;
      return y;
    },
    innerHeight: 800,
    addEventListener: (name: string, fn: Listener) => listeners.set(name, [...(listeners.get(name) ?? []), fn]),
  };
  vi.stubGlobal('window', win);
  vi.stubGlobal('document', { fonts: undefined });
  vi.stubGlobal('requestAnimationFrame', (cb: (t: number) => void) => {
    frameCb = cb;
    return 1;
  });
  return {
    reads,
    tick: (t = 0) => frameCb?.(t),
    scrollTo: (v: number) => {
      y = v;
      listeners.get('scroll')?.forEach((fn) => fn());
    },
  };
}

describe('scroll engine', () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it('does not read scrollY on frames without a scroll event', async () => {
    const w = fakeWindow();
    const { register } = await import('./engine');
    const update = vi.fn();
    register({ update });
    w.tick();
    expect(update).toHaveBeenCalledTimes(1);
    const before = w.reads.scrollY;
    for (let i = 0; i < 10; i++) w.tick();
    expect(w.reads.scrollY).toBe(before);
    expect(update).toHaveBeenCalledTimes(1);
  });

  it('updates scenes with the new position after a scroll event', async () => {
    const w = fakeWindow();
    const { register } = await import('./engine');
    const update = vi.fn();
    register({ update });
    w.tick();
    w.scrollTo(420);
    w.tick();
    expect(update).toHaveBeenLastCalledWith(420, 800);
  });

  it('updates again after measureAll even without scrolling', async () => {
    const w = fakeWindow();
    const { register, measureAll } = await import('./engine');
    const update = vi.fn();
    register({ update });
    w.tick();
    measureAll();
    w.tick();
    expect(update).toHaveBeenCalledTimes(2);
  });
});
