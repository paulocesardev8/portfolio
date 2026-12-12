import { Fragment, type ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { Topbar } from '@/components/Topbar/Topbar';
import { SECTION_IDS, type SectionId } from '@/lib/sections';
import { Boot } from '@/components/Boot/Boot';
import { MotionRoot } from '@/components/MotionRoot';
import { Hero } from '@/components/scenes/Hero/Hero';
import { HowIWork } from '@/components/scenes/HowIWork/HowIWork';
import { Work } from '@/components/scenes/Work/Work';
import { Journey } from '@/components/scenes/Journey/Journey';
import { Faq } from '@/components/scenes/Faq/Faq';
import { LadoB } from '@/components/scenes/LadoB/LadoB';
import { Contact } from '@/components/scenes/Contact/Contact';
import { Footer } from '@/components/Footer';
import { Skills } from '@/components/scenes/Skills/Skills';
import { SectionProgress } from '@/components/SectionProgress/SectionProgress';

/** Section number as shown in the "NN / tag" labels: the position in SECTION_IDS. */
const num = (id: SectionId) => String(SECTION_IDS.indexOf(id) + 1).padStart(2, '0');

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const scenes: Partial<Record<SectionId, ReactNode>> = {
    work: <Work locale={locale} work={dict.work} num={num('work')} />,
    how: <HowIWork how={dict.how} num={num('how')} />,
    journey: <Journey locale={locale} t={dict.journey} num={num('journey')} />,
    skills: <Skills locale={locale} skills={dict.skills} num={num('skills')} />,
    faq: <Faq faq={dict.faq} num={num('faq')} />,
    ladob: <LadoB locale={locale} t={dict.ladoB} num={num('ladob')} />,
    contact: <Contact locale={locale} t={dict.contact} num={num('contact')} />,
  };

  return (
    <>
      <Boot dict={dict.boot} />
      <MotionRoot />
      <a className="skip" href="#about">{dict.nav.skip}</a>
      <Topbar locale={locale} nav={dict.nav} home />
      <main id="main">
        <Hero locale={locale} hero={dict.hero} about={dict.about} />
        {SECTION_IDS.filter((id) => id !== 'top' && id !== 'about').map((id) =>
          scenes[id] ? (
            <Fragment key={id}>{scenes[id]}</Fragment>
          ) : (
            <section key={id} id={id} style={{ minHeight: '60vh', padding: '120px var(--pad)' }}>
              <h2 className="sec-title">{dict.nav[id]}</h2>
            </section>
          ),
        )}
      </main>
      <Footer t={dict.footer} />
      <SectionProgress nav={dict.nav} />
    </>
  );
}
