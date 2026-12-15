import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { projects } from './projects';
import { certifications, journey, languages } from './journey';
import { readFileSync } from 'node:fs';
import { skillGroups } from './skills';
import { contact } from './contact';
import { classTapes, clientTapes } from './ladob';
import { locales } from '@/i18n/config';
import en from '@/i18n/dictionaries/en';
import pt from '@/i18n/dictionaries/pt';
import es from '@/i18n/dictionaries/es';

function l10ns(obj: unknown): Record<string, string>[] {
  if (obj === null || typeof obj !== 'object') return [];
  const o = obj as Record<string, unknown>;
  const keys = Object.keys(o);
  if (keys.length === 3 && locales.every((l) => typeof o[l] === 'string')) return [o as Record<string, string>];
  return Object.values(o).flatMap(l10ns);
}

describe('content', () => {
  it('every localized field has en, pt and es filled', () => {
    const all = [...l10ns(projects), ...l10ns(journey), ...l10ns(skillGroups), ...l10ns(languages), ...l10ns(classTapes), ...l10ns(clientTapes)];
    expect(all.length).toBeGreaterThan(40);
    for (const t of all) for (const l of locales) expect(t[l]?.trim(), JSON.stringify(t)).toBeTruthy();
  });

  it('has the five project slugs in order', () => {
    expect(projects.map((p) => p.slug)).toEqual([
      'sintonia-landing', 'guides-members-app', 'subscription-webhooks', 'product-review-platform', 'sg-brasil',
    ]);
  });

  it('never contains the stolen LinkedIn, WhatsApp, prices or a phone number', () => {
    const blob = JSON.stringify({ projects, journey, skillGroups, contact, classTapes, clientTapes, en, pt, es });
    expect(blob).not.toContain('tech-mkt');
    expect(blob).not.toContain('wa.me');
    expect(blob).not.toContain('R$');
    expect(blob).not.toMatch(/\(?\d{2}\)?\s?9\d{4}-?\d{4}/);
  });

  it('lado B has 8 class tapes and 4 client tapes, each with an image in public/', () => {
    expect(classTapes).toHaveLength(8);
    expect(clientTapes.map((c) => c.name)).toEqual(['Trevo Pisos e Revestimentos', 'SG Brasil Porcelanato', 'Assadão Pena Branca', 'Capital Aventuras']);
    for (const t of [...classTapes, ...clientTapes]) expect(existsSync(join('public', t.img)), t.img).toBe(true);
    expect(JSON.stringify(clientTapes)).not.toMatch(/\b(price|preço|precio|\/mês|\/month)\b/i);
  });

  it('every project has 3-8 screenshots, each file in public/ and at most 250 KB', () => {
    for (const p of projects) {
      expect(p.shots.length, p.slug).toBeGreaterThanOrEqual(3);
      expect(p.shots.length, p.slug).toBeLessThanOrEqual(8);
      for (const s of p.shots) {
        const file = join('public', s.src);
        expect(existsSync(file), s.src).toBe(true);
        expect(statSync(file).size, s.src).toBeLessThanOrEqual(250 * 1024);
      }
    }
  });

  it('uses the correct LinkedIn', () => {
    expect(contact.linkedin).toBe('https://www.linkedin.com/in/paulo-cesar-techmkt/');
  });

  it('keeps the Sintonia landing numbers from the case study', () => {
    const p = projects.find((x) => x.slug === 'sintonia-landing')!;
    const text = p.results.map((r) => r.en).join(' ');
    expect(text).toContain('16 MB → 1.6 MB');
    expect(text).toContain('~6 → ~9');
  });

  it('lists the journey versions newest first', () => {
    expect(journey.map((j) => j.version)).toEqual(['v6.0', 'v5.1', 'v4.0', 'v3.0', 'v2.5', 'v2.0']);
  });
});

describe('certifications', () => {
  it('are the same list on the site and in every CV', () => {
    for (const l of locales) {
      const cv: string[] = JSON.parse(readFileSync(join(process.cwd(), 'cv', `data.${l}.json`), 'utf8')).certifications;
      const site = certifications.map((c) => (c.issuer ? `${c.name[l]} · ${c.issuer}` : c.name[l]));
      expect(cv).toEqual(site);
    }
  });
  it('cover the spec list: DIO, GFT Start #6, Microsoft Copilot and Descomplica modules', () => {
    const all = JSON.stringify(certifications);
    for (const s of ['DIO', 'GFT Start #6', 'Microsoft Copilot', 'Descomplica']) expect(all).toContain(s);
    expect(all).not.toContain('bootcamps');
  });
});
