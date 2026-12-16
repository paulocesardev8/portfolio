import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { projects, projectBySlug } from '@/content/projects';
import { alternatesFor } from '@/lib/site';
import { Topbar } from '@/components/Topbar/Topbar';
import { Gallery } from '@/components/Gallery';
import '@/components/ProjectPage/project.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = projectBySlug(slug);
  if (!isLocale(locale) || !p) return {};
  const title = `${p.title[locale]} · Paulo Cesar`;
  const description = p.oneLiner[locale];
  return {
    title,
    description,
    alternates: alternatesFor(`/projects/${slug}`, locale),
    openGraph: { type: 'article', title, description, url: `/${locale}/projects/${slug}`, images: [p.shots[0] ? { url: p.shots[0].src, width: p.shots[0].width, height: p.shots[0].height, alt: p.shots[0].alt[locale] } : { url: `/images/og/${locale}.png?v=2`, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ProjectPage({ params }: PageProps<'/[locale]/projects/[slug]'>) {
  const { locale, slug } = await params;
  const p = projectBySlug(slug);
  if (!isLocale(locale) || !p) notFound();
  const dict = getDictionary(locale);
  const t = dict.project;
  const others = projects.filter((o) => o.slug !== p.slug);

  return (
    <>
      <a className="skip" href="#main">{dict.nav.skip}</a>
      <Topbar locale={locale} nav={dict.nav} />
      <main id="main" className="pp">
        <div className="wrap">
          <Link className="pp-back" href={`/${locale}#work`}>{t.back}</Link>

          <header className="pp-head">
            <div className="sec-tag"><span>{p.kind[locale]}</span></div>
            <h1 className="sec-title">{p.title[locale]}</h1>
            <p className="sec-sub">{p.oneLiner[locale]}</p>
            <div className="btn-row">
              {p.live && <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">{t.live} ↗</a>}
              {p.repo && <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noopener noreferrer">{t.code} ↗</a>}
            </div>
          </header>

          <div className="pp-grid">
            <section aria-labelledby="pp-problem">
              <h2 id="pp-problem"><span>01</span> {t.problem}</h2>
              <p>{p.problem[locale]}</p>
            </section>
            <section aria-labelledby="pp-solution">
              <h2 id="pp-solution"><span>02</span> {t.solution}</h2>
              <ul>{p.solution.map((s) => <li key={s.en}>{s[locale]}</li>)}</ul>
            </section>
            <section aria-labelledby="pp-results">
              <h2 id="pp-results"><span>03</span> {t.results}</h2>
              <ul className="pp-results">{p.results.map((r) => <li key={r.en}>{r[locale]}</li>)}</ul>
            </section>
            <section aria-labelledby="pp-stack">
              <h2 id="pp-stack"><span>04</span> {t.stack}</h2>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </section>
          </div>

          {p.shots.length > 0 && (
            <section className="pp-gallery" aria-labelledby="pp-gallery">
              <h2 id="pp-gallery">{t.gallery}</h2>
              <Gallery shots={p.shots} locale={locale} t={t} />
            </section>
          )}

          <nav className="pp-more" aria-labelledby="pp-more">
            <h2 id="pp-more">{t.other}</h2>
            <ul>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${locale}/projects/${o.slug}`}>
                    <small>{o.exe}</small>
                    <b>{o.title[locale]}</b>
                    <span>{o.oneLiner[locale]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
    </>
  );
}
