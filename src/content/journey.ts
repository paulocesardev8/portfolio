import type { JourneyItem, L10n } from './types';

export const journey: JourneyItem[] = [
  {
    version: 'v6.0',
    kind: 'education',
    current: true,
    period: { en: 'Dec 2026 → in progress', pt: 'dez 2026 → em andamento', es: 'dic 2026 → en curso' },
    title: {
      en: 'Postgraduate student in AI Systems · ESIC',
      pt: 'Pós-graduando em Sistemas de IA · ESIC',
      es: 'Estudiante de posgrado en Sistemas de IA · ESIC',
    },
    body: {
      en: 'Postgraduate specialization (lato sensu) in Development and Management of AI Systems at ESIC Business & Marketing School, in partnership with CODERS. The first project was a real case: deciding when a problem needs rules, machine learning or an LLM.',
      pt: 'Pós-graduação lato sensu (Master) em Desenvolvimento e Gestão de Sistemas de IA pela ESIC Business & Marketing School, em parceria com a CODERS. O primeiro projeto já foi um caso real: decidir quando um problema pede regras, machine learning ou um LLM.',
      es: 'Posgrado (especialización lato sensu) en Desarrollo y Gestión de Sistemas de IA en ESIC Business & Marketing School, en colaboración con CODERS. El primer proyecto ya fue un caso real: decidir cuándo un problema necesita reglas, machine learning o un LLM.',
    },
    tags: [
      { en: 'AI use cases', pt: 'Casos de uso de IA', es: 'Casos de uso de IA' },
      { en: 'Rules × ML × LLM', pt: 'Regras × ML × LLM', es: 'Reglas × ML × LLM' },
      { en: 'RAG and governance', pt: 'RAG e governança', es: 'RAG y gobernanza' },
      { en: 'AI risk map', pt: 'Mapa de riscos de IA', es: 'Mapa de riesgos de IA' },
    ],
  },
  {
    version: 'v5.1',
    kind: 'education',
    period: { en: '2023 → Nov 2026', pt: '2023 → nov 2026', es: '2023 → nov 2026' },
    title: {
      en: 'Data Science graduate · Descomplica',
      pt: 'Formado em Ciência de Dados · Descomplica',
      es: 'Graduado en Ciencia de Datos · Descomplica',
    },
    body: {
      en: 'Technology degree in Data Science at Centro Universitário União das Américas Descomplica, focused on artificial intelligence.',
      pt: 'Superior Tecnólogo em Ciência de Dados pelo Centro Universitário União das Américas Descomplica, com foco em inteligência artificial.',
      es: 'Título tecnológico en Ciencia de Datos por el Centro Universitário União das Américas Descomplica, con enfoque en inteligencia artificial.',
    },
    tags: [
      { en: 'Neural networks', pt: 'Redes neurais', es: 'Redes neuronales' },
      { en: 'NLP', pt: 'PLN', es: 'PLN' },
      { en: 'Computer vision', pt: 'Visão computacional', es: 'Visión por computadora' },
      { en: 'Statistics', pt: 'Estatística', es: 'Estadística' },
      { en: 'BI & big data', pt: 'BI e big data', es: 'BI y big data' },
    ],
  },
  {
    version: 'v4.0',
    kind: 'work',
    current: true,
    period: { en: '2023 → present', pt: '2023 → atual', es: '2023 → actualidad' },
    title: {
      en: 'Founder · Growth & Tracking · Sintonia Solutions',
      pt: 'Fundador · Growth & Tracking · Sintonia Solutions',
      es: 'Fundador · Growth y Tracking · Sintonia Solutions',
    },
    body: {
      en: 'My own company, working remotely. Landing pages, members areas and server-side tracking for clients, built with AI coding agents, plus paid media from the landing page to the ad account.',
      pt: 'Minha própria empresa, trabalhando remoto. Landing pages, áreas de membros e tracking server-side para clientes, feitos com agentes de IA, além da mídia paga, da landing page à conta de anúncios.',
      es: 'Mi propia empresa, en remoto. Landing pages, áreas de miembros y tracking del lado del servidor para clientes, hechos con agentes de IA, además de medios pagados, de la landing page a la cuenta publicitaria.',
    },
    tags: [
      { en: 'Next.js', pt: 'Next.js', es: 'Next.js' },
      { en: 'Conversions API', pt: 'API de Conversões', es: 'API de Conversiones' },
      { en: 'Client work', pt: 'Projetos de clientes', es: 'Proyectos de clientes' },
    ],
  },
  {
    version: 'v3.0',
    kind: 'work',
    period: { en: '2024 → Dec 2025', pt: '2024 → dez 2025', es: '2024 → dic 2025' },
    title: {
      en: 'Paid media & data strategist · DOOP Comunicação',
      pt: 'Gestor estrategista de tráfego e dados · DOOP Comunicação',
      es: 'Estratega de medios pagados y datos · DOOP Comunicação',
    },
    body: {
      en: 'Remote. Strategy, tracking and reporting for the agency’s paid-media accounts.',
      pt: 'Remoto. Estratégia, tracking e relatórios das contas de mídia paga da agência.',
      es: 'En remoto. Estrategia, tracking e informes de las cuentas de medios pagados de la agencia.',
    },
    tags: [
      { en: 'Meta Ads', pt: 'Meta Ads', es: 'Meta Ads' },
      { en: 'Google Ads', pt: 'Google Ads', es: 'Google Ads' },
      { en: 'Reporting', pt: 'Relatórios', es: 'Informes' },
    ],
  },
  {
    version: 'v2.5',
    kind: 'work',
    period: { en: 'Jun → Dec 2024', pt: 'jun → dez 2024', es: 'jun → dic 2024' },
    title: {
      en: 'Marketing analyst / paid media · Grupo Viviani',
      pt: 'Analista de marketing / gestor de tráfego · Grupo Viviani',
      es: 'Analista de marketing / medios pagados · Grupo Viviani',
    },
    body: {
      en: 'Marketing team of a car dealership group with 20 stores. A school of operating at scale.',
      pt: 'Time de marketing de uma rede de concessionárias com 20 lojas. Escola de operação em escala.',
      es: 'Equipo de marketing de una red de concesionarios con 20 tiendas. Una escuela de operación a escala.',
    },
    tags: [
      { en: 'Automotive', pt: 'Automotivo', es: 'Automotriz' },
      { en: 'Multi-store accounts', pt: 'Contas multiloja', es: 'Cuentas multitienda' },
    ],
  },
  {
    version: 'v2.0',
    kind: 'work',
    period: { en: '2016 → 2023', pt: '2016 → 2023', es: '2016 → 2023' },
    title: {
      en: 'Analytical foundations',
      pt: 'Base analítica',
      es: 'Base analítica',
    },
    body: {
      en: 'Physical-chemical laboratory technician at PQ Corporation (2020–2023) and team lead at Silva e Barbosa (2016–2018). Procedures, measurement and quality control before code.',
      pt: 'Técnico de laboratório físico-químico na PQ Corporation (2020–2023) e líder de setor na Silva e Barbosa (2016–2018). Procedimento, medição e controle de qualidade antes do código.',
      es: 'Técnico de laboratorio fisicoquímico en PQ Corporation (2020–2023) y líder de sector en Silva e Barbosa (2016–2018). Procedimientos, medición y control de calidad antes del código.',
    },
    tags: [
      { en: 'Quality control', pt: 'Controle de qualidade', es: 'Control de calidad' },
      { en: 'Team lead', pt: 'Liderança', es: 'Liderazgo' },
    ],
  },
];

export const certifications: { name: L10n; issuer: string }[] = [
  { name: { en: 'Python Fundamentals and DevOps Fundamentals', pt: 'Python Fundamentals e DevOps Fundamentals', es: 'Python Fundamentals y DevOps Fundamentals' }, issuer: 'DIO' },
  { name: { en: 'GFT Start #6, programming logic', pt: 'GFT Start #6, lógica de programação', es: 'GFT Start #6, lógica de programación' }, issuer: 'GFT · DIO' },
  { name: { en: 'Microsoft Copilot', pt: 'Microsoft Copilot', es: 'Microsoft Copilot' }, issuer: 'Microsoft' },
  { name: { en: 'Data Science modules: cloud computing, cybersecurity, data modelling', pt: 'Módulos de Ciência de Dados: cloud computing, cybersecurity, modelagem de dados', es: 'Módulos de Ciencia de Datos: cloud computing, ciberseguridad, modelado de datos' }, issuer: 'Descomplica' },
  { name: { en: 'Paid traffic and digital performance specialisation', pt: 'Especialização em tráfego pago e performance digital', es: 'Especialización en tráfico pago y rendimiento digital' }, issuer: '' },
];

export const languages: { name: L10n; level: L10n }[] = [
  { name: { en: 'Portuguese', pt: 'Português', es: 'Portugués' }, level: { en: 'native', pt: 'nativo', es: 'nativo' } },
  { name: { en: 'English', pt: 'Inglês', es: 'Inglés' }, level: { en: 'intermediate', pt: 'intermediário', es: 'intermedio' } },
  { name: { en: 'Spanish', pt: 'Espanhol', es: 'Español' }, level: { en: 'intermediate', pt: 'intermediário', es: 'intermedio' } },
];
