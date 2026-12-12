import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { projects } from '@/content/projects';
import { alternatesFor } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => {
      const a = alternatesFor(path, locale);
      return { url: a.canonical, alternates: { languages: a.languages }, changeFrequency: 'monthly' as const, priority: path ? 0.7 : 1 };
    }),
  );
}
