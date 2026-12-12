const FOCUSABLE = new Set(['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'SUMMARY']);

/**
 * Moves keyboard focus to an in-page anchor target. Sections and spans are not focusable,
 * so they get tabindex="-1" first; otherwise focus() does nothing and the next Tab
 * starts from the old position.
 */
export function focusTarget(el: HTMLElement) {
  if (!FOCUSABLE.has(el.tagName) && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
