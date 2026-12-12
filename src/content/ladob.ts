import type { L10n } from './types';

/** A tape on the Lado B shelf. `img` is served from /public. */
export type ClassTape = { name: string; niche: L10n; img: string };
export type ClientTape = { name: string; kind: L10n; result: L10n; img: string; alt: L10n; width: number; height: number };

const d = '/images/ladob/';

/** Live 1:1 classes (first names as published on the Sintonia site, with consent). */
export const classTapes: ClassTape[] = [
  { name: 'Ana Flávia', img: `${d}aula-ana.webp`, niche: { en: 'E-commerce', pt: 'E-commerce', es: 'E-commerce' } },
  { name: 'Guilherme', img: `${d}aula-guilherme.webp`, niche: { en: 'Dog trainer', pt: 'Adestrador', es: 'Adiestrador de perros' } },
  { name: 'Nani', img: `${d}aula-nani.webp`, niche: { en: 'Integrative therapies', pt: 'Terapias integrativas', es: 'Terapias integrativas' } },
  { name: 'Vinícius', img: `${d}aula-vinicius.webp`, niche: { en: 'Tour agency', pt: 'Agência de turismo', es: 'Agencia de turismo' } },
  { name: 'Flávia', img: `${d}aula-flavia.webp`, niche: { en: 'Therapist', pt: 'Terapeuta', es: 'Terapeuta' } },
  { name: 'Leandro', img: `${d}aula-leandro.webp`, niche: { en: 'Meat-plant parts', pt: 'Peças p/ frigorífico', es: 'Piezas para frigoríficos' } },
  { name: 'Renata', img: `${d}aula-renata.webp`, niche: { en: 'Real estate', pt: 'Imobiliária', es: 'Inmobiliaria' } },
  { name: 'Tom', img: `${d}aula-tom.webp`, niche: { en: 'Physiotherapist', pt: 'Fisioterapeuta', es: 'Fisioterapeuta' } },
];

/** Paid-media results for real clients (numbers from the Sintonia site; no prices). */
export const clientTapes: ClientTape[] = [
  {
    name: 'Trevo Pisos e Revestimentos',
    img: `${d}case-trevo.webp`, width: 900, height: 253,
    kind: { en: 'Meta + Google + Mercado Livre', pt: 'Meta + Google + Mercado Livre', es: 'Meta + Google + Mercado Livre' },
    result: {
      en: '9,147 WhatsApp conversations from Meta Ads. On Mercado Livre, sales went from 61 to ~135 a month after the campaigns.',
      pt: '9.147 conversas no WhatsApp via Meta Ads. No Mercado Livre, as vendas foram de 61 para ~135 por mês depois das campanhas.',
      es: '9.147 conversaciones de WhatsApp desde Meta Ads. En Mercado Livre, las ventas pasaron de 61 a ~135 al mes tras las campañas.',
    },
    alt: {
      en: 'Trevo Pisos e Revestimentos banner with marble-look porcelain tiles',
      pt: 'Banner da Trevo Pisos e Revestimentos com porcelanatos marmorizados',
      es: 'Banner de Trevo Pisos e Revestimentos con porcelanatos efecto mármol',
    },
  },
  {
    name: 'SG Brasil Porcelanato',
    img: `${d}case-sg.webp`, width: 720, height: 484,
    kind: { en: 'Website + store · Next.js', pt: 'Site + loja · Next.js', es: 'Sitio + tienda · Next.js' },
    result: {
      en: 'Premium landing page and a niche store whose cart sends the quote straight to WhatsApp. Meta Pixel live from day one.',
      pt: 'Landing page de alto padrão e loja de nichos com carrinho que fecha o orçamento direto no WhatsApp. Pixel da Meta desde o primeiro dia.',
      es: 'Landing page premium y una tienda por nichos cuyo carrito envía el presupuesto directo a WhatsApp. Píxel de Meta desde el primer día.',
    },
    alt: {
      en: 'Home page of the SG Brasil Porcelanato website',
      pt: 'Página inicial do site da SG Brasil Porcelanato',
      es: 'Página de inicio del sitio de SG Brasil Porcelanato',
    },
  },
  {
    name: 'Assadão Pena Branca',
    img: `${d}case-assadao.webp`, width: 640, height: 486,
    kind: { en: 'Delivery · contract renewed', pt: 'Delivery · contrato renovado', es: 'Delivery · contrato renovado' },
    result: {
      en: 'Rotisserie chicken delivery. Meta Ads creatives and campaigns bring orders straight to WhatsApp, with a daily offer and weekend reservations.',
      pt: 'Frango assado com delivery. Criativos e campanhas no Meta Ads levando o pedido direto pro WhatsApp, com oferta do dia e reserva pro fim de semana.',
      es: 'Pollo asado a domicilio. Creatividades y campañas en Meta Ads llevan el pedido directo a WhatsApp, con oferta del día y reservas para el fin de semana.',
    },
    alt: {
      en: 'Assadão Pena Branca ad creative: reserve your rotisserie chicken',
      pt: 'Criativo do Assadão Pena Branca: reserve o seu frango assado',
      es: 'Creatividad de Assadão Pena Branca: reserva tu pollo asado',
    },
  },
  {
    name: 'Capital Aventuras',
    img: `${d}case-capav.webp`, width: 560, height: 560,
    kind: { en: 'Freelance + classes · tourism', pt: 'Freelance + aulas · turismo', es: 'Freelance + clases · turismo' },
    result: {
      en: 'Tour agency. Creatives and campaigns for destinations like Caldas Novas and Porto Seguro, plus classes so the team can run it on their own.',
      pt: 'Agência de excursões. Criativos e campanhas de destinos como Caldas Novas e Porto Seguro, e aulas pra equipe tocar o dia a dia sozinha.',
      es: 'Agencia de excursiones. Creatividades y campañas de destinos como Caldas Novas y Porto Seguro, y clases para que el equipo lo lleve solo.',
    },
    alt: {
      en: 'Capital Aventuras ad creative: trip to Caldas Novas',
      pt: 'Criativo da Capital Aventuras: excursão para Caldas Novas',
      es: 'Creatividad de Capital Aventuras: excursión a Caldas Novas',
    },
  },
];
