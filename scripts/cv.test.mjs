import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALES, loadData, renderCv } from './build-cv.mjs';

const root = join(import.meta.dirname, '..');
const contactSrc = readFileSync(join(root, 'src/content/contact.ts'), 'utf8');
const email = contactSrc.match(/email: '([^']+)'/)[1];

const headings = {
  en: ['Experience', 'Education', 'Skills', 'Languages'],
  pt: ['Experiência', 'Formação', 'Habilidades', 'Idiomas'],
  es: ['Experiencia', 'Formación', 'Habilidades', 'Idiomas'],
};

describe('CV', () => {
  for (const lang of LOCALES) {
    describe(lang, () => {
      const data = loadData(lang);
      const html = renderCv(data, email);

      it('has the title, location and contact links, and no phone', () => {
        expect(data.lang).toBe(lang);
        expect(html).toContain(data.role.replaceAll('&', '&amp;'));
        expect(data.role).toMatch(/Growth Marketing/);
        expect(html).toContain('github.com/paulocesardev8/subscription-webhooks');
        expect(html).toContain('Rio Claro, SP');
        expect(html).toContain(email);
        expect(html).toContain('https://www.linkedin.com/in/paulo-cesar-techmkt/');
        expect(html).toContain('https://github.com/paulocesardev8');
        expect(html).not.toContain('tech-mkt');
        expect(html).not.toContain('wa.me');
        expect(html).not.toContain('R$');
        expect(html).not.toMatch(/\(?\d{2}\)?\s?9\d{4}-?\d{4}/);
      });

      it('has the section headings in its own language', () => {
        for (const h of headings[lang]) expect(html).toContain(`>${h}<`);
        expect(html).toContain(`<html lang="${lang}">`);
      });

      it('lists Data Science as completed and the ESIC master as in progress', () => {
        const edu = JSON.stringify(data.education);
        expect(edu).toContain('Descomplica');
        expect(edu).toContain('2023');
        expect(edu).toMatch(/nov 2026/i);
        expect(edu).toContain('ESIC');
        expect(edu).toContain('CODERS');
      });

      it('has every job from the journey with its dates', () => {
        const jobs = data.experience.map((j) => `${j.org} ${j.period}`).join(' | ');
        for (const org of ['Sintonia Solutions', 'DOOP', 'Grupo Viviani', 'PQ Corporation', 'Silva e Barbosa']) {
          expect(jobs).toContain(org);
        }
        expect(jobs).toMatch(/Jun.*2024|jun.*2024/);
      });

      it('links the portfolio only when its URL is known', () => {
        expect(html).not.toContain('paulocesar-portfolio');
        expect(renderCv(data, email, 'https://example.dev')).toContain('https://example.dev/' + lang);
      });

      it('has a built PDF under public/cv', () => {
        const pdf = join(root, 'public/cv', `paulo-cesar-${lang}.pdf`);
        expect(existsSync(pdf)).toBe(true);
        expect(statSync(pdf).size).toBeLessThan(600_000);
      });
    });
  }
});
