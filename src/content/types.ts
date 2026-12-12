import type { Locale } from '@/i18n/config';

export type L10n = Record<Locale, string>;

export type Shot = { src: string; alt: L10n; width: number; height: number };

export type Project = {
  slug: string;
  /** Window title in the Selected Work track, e.g. "sintonia.exe". */
  exe: string;
  repo?: string;
  live?: string;
  stack: string[];
  title: L10n;
  kind: L10n;
  oneLiner: L10n;
  problem: L10n;
  solution: L10n[];
  results: L10n[];
  shots: Shot[];
  featured: boolean;
};

export type JourneyItem = {
  version: string;
  period: L10n;
  title: L10n;
  body: L10n;
  tags: L10n[];
  kind: 'work' | 'education';
  current?: boolean;
};

export type SkillGroup = {
  id: 'frontend' | 'backend' | 'growth' | 'ai';
  title: L10n;
  items: string[];
};
