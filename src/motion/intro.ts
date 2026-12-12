import { BOOT_KEY, DESKTOP_QUERY } from './env';

/** Runs in <head> before first paint: decides between the boot layer and the immediate intro. */
export const introScript = `(function(){var d=document.documentElement;d.classList.add('js');
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,desk=matchMedia('${DESKTOP_QUERY}').matches,seen=false;
try{seen=sessionStorage.getItem('${BOOT_KEY}')==='1'}catch(e){}
if(desk&&!rm&&!seen){d.classList.add('booting');setTimeout(function(){if(d.classList.contains('booting')){d.classList.remove('booting');d.classList.add('intro','intro-done')}},4500)}
else{window.__pfIntroAt=performance.now();d.classList.add('intro');setTimeout(function(){d.classList.add('intro-done')},rm?0:1700)}})()`;

export const INTRO_EVENT = 'pf:intro';

/** Called when the boot layer finishes: starts the hero intro. */
export function startIntro() {
  const d = document.documentElement;
  try {
    sessionStorage.setItem(BOOT_KEY, '1');
  } catch {}
  d.classList.remove('booting');
  d.classList.add('intro');
  (window as { __pfIntroAt?: number }).__pfIntroAt = performance.now();
  window.dispatchEvent(new Event(INTRO_EVENT));
  window.setTimeout(() => d.classList.add('intro-done'), 1700);
}

/** Calls `fn` once the intro has started (immediately if it already has). */
export function onIntro(fn: () => void): () => void {
  if (document.documentElement.classList.contains('intro')) {
    fn();
    return () => {};
  }
  window.addEventListener(INTRO_EVENT, fn, { once: true });
  return () => window.removeEventListener(INTRO_EVENT, fn);
}
