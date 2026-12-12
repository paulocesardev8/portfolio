import en from '@/i18n/dictionaries/en';
import pt from '@/i18n/dictionaries/pt';
import es from '@/i18n/dictionaries/es';

/** Shown for unknown URLs; we cannot know the visitor's language here, so it speaks all three. */
export function NotFoundView() {
  return (
    <main className="nf">
      <p className="sec-tag">404</p>
      <h1 className="sec-title">{en.notFound.title}</h1>
      <ul>
        {([['en', en], ['pt', pt], ['es', es]] as const).map(([l, d]) => (
          <li key={l} lang={l === 'pt' ? 'pt-BR' : l}>
            {d.notFound.body} <a href={`/${l}`}>{d.notFound.home} →</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
