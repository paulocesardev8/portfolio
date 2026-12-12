import { describe, expect, it, vi } from 'vitest';
import { focusTarget } from './focus';

const el = (tag: string, attrs: Record<string, string> = {}) => {
  const a = { ...attrs };
  return {
    tagName: tag.toUpperCase(),
    hasAttribute: (n: string) => n in a,
    setAttribute: vi.fn((n: string, v: string) => { a[n] = v; }),
    focus: vi.fn(),
    attrs: a,
  };
};

describe('focusTarget', () => {
  it('makes a section focusable with tabindex -1 before focusing it', () => {
    const s = el('section');
    focusTarget(s as unknown as HTMLElement);
    expect(s.attrs.tabindex).toBe('-1');
    expect(s.focus).toHaveBeenCalledWith({ preventScroll: true });
  });
  it('keeps an existing tabindex', () => {
    const s = el('div', { tabindex: '0' });
    focusTarget(s as unknown as HTMLElement);
    expect(s.setAttribute).not.toHaveBeenCalled();
  });
  it('leaves natively focusable elements alone', () => {
    const b = el('button');
    focusTarget(b as unknown as HTMLElement);
    expect(b.setAttribute).not.toHaveBeenCalled();
    expect(b.focus).toHaveBeenCalled();
  });
});
