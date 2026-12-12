import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { LadoB } from './LadoB/LadoB';
import { getDictionary } from '@/i18n/get-dictionary';
import { clientTapes } from '@/content/ladob';

const heroCss = readFileSync(join(__dirname, 'Hero/hero.css'), 'utf8');
/** The declarations of the first rule whose selector is exactly `selector`. */
const rule = (selector: string) => {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return heroCss.match(new RegExp(`(?:^|\\n|\\})\\s*${esc}\\s*\\{([^}]*)\\}`))?.[1] ?? null;
};

describe('About panels', () => {
  it('are not hidden by the base rule, so they show without JavaScript', () => {
    const base = rule('.panel');
    expect(base).not.toBeNull();
    expect(base).not.toMatch(/opacity:\s*0/);
    expect(base).not.toMatch(/visibility:\s*hidden/);
  });

  it('only fade with JavaScript, and stay in the accessibility tree', () => {
    const js = rule('.js .panel');
    expect(js).toMatch(/opacity:\s*0/);
    expect(heroCss).not.toMatch(/(?<![-\w])visibility:\s*hidden/);
  });

  it('unpin the stage without JavaScript', () => {
    expect(rule('html:not(.js) .stage')).toMatch(/height:\s*auto/);
    expect(rule('html:not(.js) .stage-pin')).toMatch(/position:\s*relative/);
  });
});

describe('Lado B server HTML', () => {
  it('carries every client result for readers without JavaScript', () => {
    const t = getDictionary('en').ladoB;
    const html = renderToString(<LadoB locale="en" t={t} num="08" />);
    expect(html).toContain('<noscript>');
    for (const c of clientTapes) {
      expect(html).toContain(c.name);
      expect(html).toContain(c.result.en.replace(/&/g, '&amp;'));
    }
  });
});
