import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import { projects, projectBySlug } from '@/content/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export default async function ProjectPage({ params }: PageProps<'/[locale]/projects/[slug]'>) {
  const { locale, slug } = await params;
  const project = projectBySlug(slug);
  if (!isLocale(locale) || !project) notFound();
  return <h1>{project.title[locale]}</h1>;
}
