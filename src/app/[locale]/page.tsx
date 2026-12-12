import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { Topbar } from '@/components/Topbar/Topbar';
import { SECTION_IDS } from '@/lib/sections';

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <>
      <a className="skip" href="#about">{dict.nav.skip}</a>
      <Topbar locale={locale} nav={dict.nav} home />
      <main id="main">
        {SECTION_IDS.map((id) => (
          <section key={id} id={id} style={{ minHeight: '60vh', padding: '120px var(--pad)' }}>
            <h2 className="sec-title">{dict.nav[id]}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
