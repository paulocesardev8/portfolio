import { describe, expect, it } from 'vitest';
import { checkPage, extractText, findPortuguese } from './check-html.mjs';

describe('extractText', () => {
  it('keeps text nodes, alt, aria-label and title, and drops scripts and styles', () => {
    const html = `<style>.x{}</style><p>Hello <b>world</b></p><img alt="A photo"><a aria-label="Open" title="Tip">x</a><script>var não=1</script>`;
    const text = extractText(html);
    expect(text).toContain('Hello');
    expect(text).toContain('world');
    expect(text).toContain('A photo');
    expect(text).toContain('Open');
    expect(text).toContain('Tip');
    expect(text).not.toContain('não');
    expect(text).not.toContain('.x{}');
  });
});

describe('findPortuguese', () => {
  it('flags Portuguese words on an English page', () => {
    expect(findPortuguese('Download the currículo, você', 'en')).toEqual(['você', 'currículo']);
  });
  it('ignores words that are also Spanish on a Spanish page', () => {
    expect(findPortuguese('Habilidades y currículo', 'es')).toEqual([]);
    expect(findPortuguese('Ver contato', 'es')).toEqual(['contato']);
  });
  it('is clean on an English sentence', () => {
    expect(findPortuguese('Skills, journey and contact', 'en')).toEqual([]);
  });
});

describe('checkPage', () => {
  it('reports a missing section and a section heading without text', () => {
    const html = `<h1>Paulo</h1><section id="top"></section><span id="about"></span>
      <section id="work"><h2 id="work-title">Work</h2></section>
      <section id="how"><h2 id="how-title"></h2></section>`;
    const errors = checkPage(html, 'en', ['top', 'about', 'work', 'how', 'faq']);
    expect(errors).toContain('missing section #faq');
    expect(errors).toContain('section #how has no heading text');
    expect(errors.join()).not.toContain('#work');
  });
  it('reports a page with no h1', () => {
    expect(checkPage('<p>x</p>', 'en', [])).toContain('no <h1> text');
  });
});
