import { describe, expect, it } from 'vitest';
import en from '@/i18n/dictionaries/en';
import pt from '@/i18n/dictionaries/pt';
import { contact } from '@/content/contact';
import { COMMANDS, runCommand } from './terminal';

describe('runCommand', () => {
  it('trims and lowercases before matching', () => {
    const r = runCommand('  WHOAMI ', en.faq);
    expect(r.kind).toBe('answer');
    expect(r.html).toContain(en.faq.answers.whoami);
  });

  it('help lists all six commands', () => {
    const r = runCommand('help', en.faq);
    expect(r.kind).toBe('help');
    expect(COMMANDS).toHaveLength(6);
    for (const c of COMMANDS) expect(r.html).toContain(c);
  });

  it('escapes HTML in unknown input', () => {
    const r = runCommand('<img src=x>', en.faq);
    expect(r.kind).toBe('unknown');
    expect(r.html).toContain('&lt;img');
    expect(r.html).not.toContain('<img');
    expect(r.html).toContain(en.faq.unknown);
  });

  it('clear clears', () => {
    expect(runCommand('clear', en.faq).kind).toBe('clear');
  });

  it('replaces {email} with a mailto link in every locale', () => {
    for (const d of [en, pt]) {
      const r = runCommand('contact', d.faq);
      expect(r.html).not.toContain('{email}');
      expect(r.html).toContain(`href="mailto:${contact.email}"`);
    }
  });

  it('empty input is unknown but prints nothing alarming', () => {
    const r = runCommand('   ', en.faq);
    expect(r.kind).toBe('unknown');
    expect(r.html).toBe('');
  });
});
