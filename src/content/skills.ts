import type { L10n, SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: { en: 'Front-end', pt: 'Front-end', es: 'Front-end' },
    items: ['Next.js', 'React', 'TypeScript', 'HTML & CSS', 'Tailwind CSS', 'Three.js', 'Web performance', 'Accessibility'],
  },
  {
    id: 'backend',
    title: { en: 'Back-end & data', pt: 'Back-end e dados', es: 'Back-end y datos' },
    items: ['Node.js', 'Fastify', 'Supabase', 'PostgreSQL', 'Docker', 'tRPC', 'Zod', 'REST & webhooks', 'Python · pandas'],
  },
  {
    id: 'growth',
    title: { en: 'Growth & analytics', pt: 'Growth e analytics', es: 'Growth y analítica' },
    items: ['Meta Conversions API', 'Meta Ads', 'Google Ads', 'GA4', 'Google Tag Manager', 'UTMs & attribution'],
  },
  {
    id: 'ai',
    title: { en: 'AI & automation', pt: 'IA e automação', es: 'IA y automatización' },
    items: ['OpenAI API', 'Mastra', 'n8n', 'Claude Code', 'Playwright'],
  },
];

export type KeyTool = { name: string; desc: L10n };

/** Tools on the toolbox keyboard, by key. Keys not listed render as blank keys. */
export const keyTools: Record<string, KeyTool> = {
  Q: { name: 'Tailwind CSS', desc: { en: 'Utility CSS for Next.js products.', pt: 'CSS utilitário para os produtos em Next.js.', es: 'CSS utilitario para los productos en Next.js.' } },
  W: { name: 'Web Vitals', desc: { en: 'LCP, INP and CLS: the budget every page has to meet.', pt: 'LCP, INP e CLS: o orçamento que toda página precisa cumprir.', es: 'LCP, INP y CLS: el presupuesto que toda página debe cumplir.' } },
  E: { name: 'ESLint · Biome', desc: { en: 'Linting and formatting, so reviews focus on logic.', pt: 'Lint e formatação, pra revisão focar na lógica.', es: 'Lint y formato, para que la revisión se centre en la lógica.' } },
  R: { name: 'React', desc: { en: 'Components, hooks and server components.', pt: 'Componentes, hooks e server components.', es: 'Componentes, hooks y server components.' } },
  T: { name: 'TypeScript', desc: { en: 'Types end to end: fewer bugs in production.', pt: 'Tipos de ponta a ponta: menos bug em produção.', es: 'Tipos de punta a punta: menos errores en producción.' } },
  Y: { name: 'n8n', desc: { en: 'Workflows that react to webhooks and schedules.', pt: 'Fluxos que reagem a webhooks e agendamentos.', es: 'Flujos que reaccionan a webhooks y horarios.' } },
  U: { name: 'UTMs', desc: { en: 'A tag on every link to know which ad brought which sale.', pt: 'Etiqueta em cada link pra saber qual anúncio trouxe qual venda.', es: 'Una etiqueta en cada enlace para saber qué anuncio trajo qué venta.' } },
  I: { name: 'Claude Code', desc: { en: 'AI pair programmer for code and analysis.', pt: 'Par de programação com IA para código e análise.', es: 'Programación en pareja con IA para código y análisis.' } },
  O: { name: 'OpenAI API', desc: { en: 'Assistants with plan-based credits and review summaries.', pt: 'Assistentes com créditos por plano e resumos de avaliações.', es: 'Asistentes con créditos por plan y resúmenes de reseñas.' } },
  P: { name: 'PostgreSQL', desc: { en: 'Relational data, migrations and seeds.', pt: 'Dados relacionais, migrations e seeds.', es: 'Datos relacionales, migraciones y seeds.' } },
  A: { name: 'GA4', desc: { en: 'Behaviour, funnels and the source of every sale.', pt: 'Comportamento, funil e a origem de cada venda.', es: 'Comportamiento, embudo y el origen de cada venta.' } },
  S: { name: 'Supabase', desc: { en: 'Database and storage for the apps, without a server to babysit.', pt: 'Banco de dados e storage dos apps, sem servidor pra cuidar.', es: 'Base de datos y almacenamiento de las apps, sin servidor que vigilar.' } },
  D: { name: 'Python · pandas', desc: { en: 'Notebooks to join sales with ad data.', pt: 'Notebooks pra cruzar venda com dado de anúncio.', es: 'Notebooks para cruzar ventas con datos de anuncios.' } },
  F: { name: 'Figma', desc: { en: 'Wireframes and layout before the first line of code.', pt: 'Wireframe e layout antes da primeira linha de código.', es: 'Wireframes y diseño antes de la primera línea de código.' } },
  G: { name: 'Google Ads', desc: { en: 'Search, Performance Max and YouTube campaigns.', pt: 'Campanhas de pesquisa, Performance Max e YouTube.', es: 'Campañas de búsqueda, Performance Max y YouTube.' } },
  H: { name: 'HTML + CSS', desc: { en: 'The foundation. Semantic markup and modern CSS.', pt: 'A base de tudo. Marcação semântica e CSS moderno.', es: 'La base de todo. Marcado semántico y CSS moderno.' } },
  J: { name: 'Node.js', desc: { en: 'Webhooks, integrations and scripts that connect tools.', pt: 'Webhooks, integrações e scripts que ligam uma ferramenta na outra.', es: 'Webhooks, integraciones y scripts que conectan herramientas.' } },
  K: { name: 'GTM', desc: { en: 'Google Tag Manager: every tag in one place.', pt: 'Google Tag Manager: as tags organizadas num lugar só.', es: 'Google Tag Manager: todas las etiquetas en un solo lugar.' } },
  L: { name: 'Lighthouse', desc: { en: 'Audits for performance, accessibility and SEO.', pt: 'Auditoria de performance, acessibilidade e SEO.', es: 'Auditorías de rendimiento, accesibilidad y SEO.' } },
  Z: { name: 'Zod', desc: { en: 'Runtime validation wherever data enters the app.', pt: 'Validação em tempo de execução onde o dado entra no app.', es: 'Validación en tiempo de ejecución donde los datos entran a la app.' } },
  X: { name: 'tRPC', desc: { en: 'Type-safe API between server and UI.', pt: 'API tipada entre servidor e interface.', es: 'API tipada entre servidor e interfaz.' } },
  C: { name: 'Conversions API', desc: { en: 'Server-side events: Meta sees the sale even with ad blockers.', pt: 'Evento pelo servidor: a Meta enxerga a venda mesmo com bloqueador.', es: 'Eventos desde el servidor: Meta ve la venta incluso con bloqueadores.' } },
  V: { name: 'Vercel', desc: { en: 'Hosting, previews and serverless functions.', pt: 'Hospedagem, previews e funções serverless.', es: 'Hosting, previews y funciones serverless.' } },
  B: { name: 'bcrypt · jose', desc: { en: 'Password hashing and signed session tokens.', pt: 'Hash de senha e tokens de sessão assinados.', es: 'Hash de contraseñas y tokens de sesión firmados.' } },
  N: { name: 'Next.js', desc: { en: 'The framework for my sites and apps, including this one.', pt: 'O framework dos meus sites e apps, inclusive este.', es: 'El framework de mis sitios y apps, incluido este.' } },
  M: { name: 'Meta Ads', desc: { en: 'Facebook and Instagram campaigns, with clean tracking.', pt: 'Campanhas no Facebook e Instagram, com tracking limpo.', es: 'Campañas en Facebook e Instagram, con tracking limpio.' } },
  ' ': { name: 'Git · GitHub', desc: { en: 'Small commits, readable history, public code.', pt: 'Commits pequenos, histórico legível, código público.', es: 'Commits pequeños, historial legible, código público.' } },
};

export const keyRows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'] as const;
