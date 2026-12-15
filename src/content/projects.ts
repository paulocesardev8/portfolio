import type { Project } from './types';

const gh = 'https://github.com/paulocesardev8/';

export const projects: Project[] = [
  {
    slug: 'sintonia-landing',
    exe: 'sintonia.exe',
    repo: `${gh}sintonia-landing`,
    live: 'https://sintoniasolutions.com.br',
    stack: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'Lenis', 'Vercel Functions', 'Meta Conversions API', 'Trello API'],
    featured: true,
    title: {
      en: 'Sintonia Solutions: landing page & server-side tracking',
      pt: 'Sintonia Solutions: landing page e tracking server-side',
      es: 'Sintonia Solutions: landing page y tracking en servidor',
    },
    kind: {
      en: 'Landing page · tracking · serverless',
      pt: 'Landing page · tracking · serverless',
      es: 'Landing page · tracking · serverless',
    },
    oneLiner: {
      en: 'A framework-free landing page with a lazy 3D laptop, lead capture and server-side purchase tracking.',
      pt: 'Landing page sem framework, com laptop 3D sob demanda, captura de leads e tracking de compra no servidor.',
      es: 'Landing page sin framework, con un portátil 3D bajo demanda, captura de leads y tracking de compras en el servidor.',
    },
    problem: {
      en: 'A service business needs a page that loads fast on mobile, looks premium and tells the ad platforms which visitors became leads and customers. Browser-only pixels lose a large share of events to ad blockers, iOS privacy rules and closed tabs.',
      pt: 'Um negócio de serviços precisa de uma página que carregue rápido no celular, pareça premium e diga às plataformas de anúncio quais visitantes viraram leads e clientes. Pixel só no navegador perde boa parte dos eventos com bloqueadores, regras de privacidade do iOS e abas fechadas.',
      es: 'Un negocio de servicios necesita una página que cargue rápido en el móvil, se vea premium y diga a las plataformas de anuncios qué visitantes se convirtieron en leads y clientes. Un píxel solo en el navegador pierde muchos eventos por bloqueadores, las reglas de privacidad de iOS y pestañas cerradas.',
    },
    solution: [
      {
        en: 'Hand-written HTML, CSS and JavaScript tuned for Core Web Vitals, with scroll-driven scenes and smooth scrolling.',
        pt: 'HTML, CSS e JavaScript escritos à mão e ajustados para os Core Web Vitals, com cenas guiadas pela rolagem e rolagem suave.',
        es: 'HTML, CSS y JavaScript escritos a mano y ajustados para los Core Web Vitals, con escenas guiadas por el scroll y desplazamiento suave.',
      },
      {
        en: 'A lead form backed by a Vercel Function that creates a CRM card with UTMs, fbclid and gclid.',
        pt: 'Formulário de lead com uma Vercel Function que cria um card no CRM com UTMs, fbclid e gclid.',
        es: 'Formulario de leads con una Vercel Function que crea una tarjeta en el CRM con UTMs, fbclid y gclid.',
      },
      {
        en: 'A payment webhook that hashes customer data with SHA-256 and sends a server-side Purchase event to the Meta Conversions API.',
        pt: 'Webhook de pagamento que aplica hash SHA-256 nos dados do cliente e envia um evento Purchase pela API de Conversões da Meta.',
        es: 'Webhook de pago que aplica hash SHA-256 a los datos del cliente y envía un evento Purchase del lado del servidor a la API de Conversiones de Meta.',
      },
    ],
    results: [
      {
        en: 'Hero video cut by ~90% (16 MB → 1.6 MB), with a poster image and immutable caching.',
        pt: 'Vídeo do hero ~90% menor (16 MB → 1,6 MB), com imagem de capa e cache imutável.',
        es: 'Video del hero ~90 % más ligero (16 MB → 1,6 MB), con imagen de portada y caché inmutable.',
      },
      {
        en: 'Event Match Quality raised from ~6 → ~9 with Advanced Matching on the Lead event.',
        pt: 'Qualidade de correspondência de eventos subiu de ~6 → ~9 com a correspondência avançada no evento Lead.',
        es: 'La calidad de coincidencia de eventos pasó de ~6 → ~9 con la coincidencia avanzada en el evento Lead.',
      },
      {
        en: 'Three.js loaded on demand through dynamic import(), so 3D never blocks the first render.',
        pt: 'Three.js carregado sob demanda com import() dinâmico, então o 3D nunca trava a primeira renderização.',
        es: 'Three.js cargado bajo demanda con import() dinámico, así el 3D nunca bloquea el primer renderizado.',
      },
    ],
    shots: [
      {
        src: '/images/projects/sintonia-landing/01.webp',
        alt: {
          en: 'Hero with the scroll-driven laptop',
          pt: 'Hero com o laptop animado pelo scroll',
          es: 'Hero con el portátil animado por el scroll'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sintonia-landing/02.webp',
        alt: {
          en: 'Client results shown as app windows on a pinned horizontal track',
          pt: 'Resultados de clientes como janelas de app num trilho horizontal fixo',
          es: 'Resultados de clientes como ventanas de app en un carril horizontal fijo'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sintonia-landing/03.webp',
        alt: {
          en: 'Interactive keyboard: press a key to see the tool behind it',
          pt: 'Teclado interativo: aperte uma tecla e veja a ferramenta',
          es: 'Teclado interactivo: pulsa una tecla y ve la herramienta'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sintonia-landing/04.webp',
        alt: {
          en: 'Retro TV with VHS tapes of real classes',
          pt: 'TV retrô com fitas VHS de aulas reais',
          es: 'TV retro con cintas VHS de clases reales'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sintonia-landing/05.webp',
        alt: {
          en: 'Four-pillar method section',
          pt: 'Seção do método de quatro pilares',
          es: 'Sección del método de cuatro pilares'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sintonia-landing/06.webp',
        alt: {
          en: 'Mobile layout of the hero',
          pt: 'Layout mobile do hero',
          es: 'Diseño móvil del hero'
        },
        width: 780,
        height: 1688
      }
    ],
  },
  {
    slug: 'guides-members-app',
    exe: 'members-app.exe',
    repo: `${gh}guides-members-app`,
    stack: ['Next.js 16', 'TypeScript', 'Supabase', 'OpenAI', 'Resend', 'jose', 'bcrypt'],
    featured: true,
    title: {
      en: 'Guides Members App: payments, AI assistant & admin',
      pt: 'Área de membros: pagamentos, assistente de IA e admin',
      es: 'App de miembros: pagos, asistente de IA y admin',
    },
    kind: {
      en: 'Full-stack · in production',
      pt: 'Full-stack · em produção',
      es: 'Full-stack · en producción',
    },
    oneLiner: {
      en: 'A production members area where a payment webhook creates the account, unlocks the guides and meters an AI assistant by plan.',
      pt: 'Área de membros em produção: o webhook de pagamento cria a conta, libera os guias e controla um assistente de IA por plano.',
      es: 'Área de miembros en producción: el webhook de pago crea la cuenta, desbloquea las guías y controla un asistente de IA por plan.',
    },
    problem: {
      en: 'Selling digital guides meant creating accounts by hand, sending passwords by email and revoking access after refunds. Every manual step was a chance to grant the wrong access or forget a customer.',
      pt: 'Vender guias digitais exigia criar contas na mão, mandar senha por e-mail e tirar o acesso depois de reembolsos. Cada passo manual era uma chance de liberar o acesso errado ou esquecer um cliente.',
      es: 'Vender guías digitales obligaba a crear cuentas a mano, enviar contraseñas por correo y quitar el acceso tras los reembolsos. Cada paso manual era una oportunidad de dar un acceso equivocado u olvidar a un cliente.',
    },
    solution: [
      {
        en: 'A checkout webhook that handles purchases, refunds, chargebacks and the full subscription lifecycle, with two-factor webhook authentication.',
        pt: 'Webhook do checkout que trata compra, reembolso, chargeback e todo o ciclo da assinatura, com autenticação do webhook em dois fatores.',
        es: 'Webhook del checkout que gestiona compras, reembolsos, contracargos y todo el ciclo de la suscripción, con autenticación del webhook en dos factores.',
      },
      {
        en: 'Email and password login with bcrypt hashes and a signed, httpOnly JWT session cookie checked in middleware.',
        pt: 'Login com e-mail e senha, hash bcrypt e sessão em cookie JWT assinado e httpOnly, verificada no middleware.',
        es: 'Inicio de sesión con correo y contraseña, hash bcrypt y sesión en una cookie JWT firmada y httpOnly, verificada en el middleware.',
      },
      {
        en: 'An AI assistant on the OpenAI API that answers from the guides themselves, says when an answer is outside them, and counts messages per plan in a 30-day cycle that resets on its own.',
        pt: 'Assistente de IA com a API da OpenAI que responde com base nos próprios guias, avisa quando a resposta vem de fora deles e conta as mensagens por plano, num ciclo de 30 dias que se renova sozinho.',
        es: 'Asistente de IA con la API de OpenAI que responde a partir de las propias guías, avisa cuando la respuesta viene de fuera de ellas y cuenta los mensajes por plan, en un ciclo de 30 días que se renueva solo.',
      },
      {
        en: 'A guide reader with a chapter sidebar and one-click copy for every ready-made prompt.',
        pt: 'Leitor de guias com sumário lateral por capítulo e botão de copiar em cada prompt pronto.',
        es: 'Lector de guías con sumario lateral por capítulo y botón de copiar en cada prompt listo.',
      },
      {
        en: 'An admin panel to find members, grant or revoke each guide, change the plan, filter webhooks by status and review an audit log of every action.',
        pt: 'Painel admin para buscar membros, liberar ou revogar cada guia, trocar o plano, filtrar webhooks por status e conferir o histórico de cada ação.',
        es: 'Panel de administración para buscar miembros, dar o quitar cada guía, cambiar el plan, filtrar webhooks por estado y revisar el historial de cada acción.',
      },
    ],
    results: [
      {
        en: 'Idempotent webhook: every event is stored with a dedup key, so retries never grant or revoke access twice.',
        pt: 'Webhook idempotente: cada evento é salvo com uma chave de deduplicação, então retentativas nunca liberam nem tiram acesso duas vezes.',
        es: 'Webhook idempotente: cada evento se guarda con una clave de deduplicación, así los reintentos nunca dan ni quitan acceso dos veces.',
      },
      {
        en: 'From payment to account, unlocked guides and welcome email with no manual step.',
        pt: 'Do pagamento à conta criada, guias liberados e e-mail de boas-vindas sem nenhum passo manual.',
        es: 'Del pago a la cuenta creada, las guías desbloqueadas y el correo de bienvenida sin ningún paso manual.',
      },
      {
        en: 'Running in production for my own business; the public repository is the showcase version with demo guides.',
        pt: 'Rodando em produção no meu próprio negócio; o repositório público é a versão de vitrine, com guias de demonstração.',
        es: 'En producción en mi propio negocio; el repositorio público es la versión de muestra, con guías de demostración.',
      },
    ],
    shots: [
      {
        src: '/images/projects/guides-members-app/01.webp',
        alt: {
          en: 'Member area: plan, AI assistant credits and the unlocked guides',
          pt: 'Área do membro: plano, créditos do assistente de IA e guias liberados',
          es: 'Área del miembro: plan, créditos del asistente de IA y guías desbloqueadas',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/guides-members-app/02.webp',
        alt: {
          en: 'Guide reader with chapter navigation (paid content blurred)',
          pt: 'Leitor do guia com navegação por capítulos (conteúdo pago borrado)',
          es: 'Lector de la guía con navegación por capítulos (contenido de pago difuminado)',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/guides-members-app/03.webp',
        alt: {
          en: 'AI assistant that answers from the guides, metered by plan',
          pt: 'Assistente de IA que responde com base nos guias, com limite por plano',
          es: 'Asistente de IA que responde a partir de las guías, con límite por plan',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/guides-members-app/04.webp',
        alt: {
          en: 'Admin: members with plan, unlocked guides and last login (demo emails)',
          pt: 'Admin: membros com plano, guias liberados e último login (e-mails de demonstração)',
          es: 'Admin: miembros con plan, guías desbloqueadas y último acceso (correos de demostración)',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/guides-members-app/05.webp',
        alt: {
          en: 'Admin: grant or revoke guides, change the plan and read the audit log',
          pt: 'Admin: liberar ou revogar guias, trocar o plano e ver o histórico de ações',
          es: 'Admin: dar o quitar guías, cambiar el plan y ver el historial de acciones',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/guides-members-app/06.webp',
        alt: {
          en: 'Admin: checkout webhooks with status and dedup key for each event',
          pt: 'Admin: webhooks do checkout com status e chave de deduplicação de cada evento',
          es: 'Admin: webhooks del checkout con estado y clave de deduplicación de cada evento',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/guides-members-app/07.webp',
        alt: {
          en: 'Member sign-in',
          pt: 'Login do membro',
          es: 'Inicio de sesión del miembro',
        },
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: 'subscription-webhooks',
    exe: 'webhooks.exe',
    repo: `${gh}subscription-webhooks`,
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Drizzle', 'pg-boss', 'Stripe', 'Vitest', 'Testcontainers', 'Docker', 'GitHub Actions'],
    featured: true,
    title: {
      en: 'Subscription Webhooks API: Stripe events to access',
      pt: 'API de webhooks de assinatura: do evento do Stripe ao acesso',
      es: 'API de webhooks de suscripción: del evento de Stripe al acceso',
    },
    kind: {
      en: 'Back-end · API · queue',
      pt: 'Back-end · API · fila',
      es: 'Back-end · API · cola',
    },
    oneLiner: {
      en: 'A back-end service that turns Stripe webhooks into the right access, even when events repeat, fail or arrive out of order.',
      pt: 'Um serviço de back-end que transforma webhooks do Stripe no acesso certo, mesmo quando os eventos se repetem, falham ou chegam fora de ordem.',
      es: 'Un servicio de back-end que convierte los webhooks de Stripe en el acceso correcto, incluso cuando los eventos se repiten, fallan o llegan desordenados.',
    },
    problem: {
      en: 'Payment providers resend events, deliver them out of order and sometimes send two copies at once. If the handler is not ready for that, a customer can lose access they paid for or keep access after a refund. I first met this problem building my own members area, and rebuilt it here as an open service with tests for the hard cases.',
      pt: 'Provedores de pagamento reenviam eventos, entregam fora de ordem e às vezes mandam duas cópias ao mesmo tempo. Se o sistema não estiver preparado, o cliente pode perder um acesso que pagou ou continuar com acesso depois do reembolso. Conheci esse problema construindo a minha própria área de membros e o refiz aqui como um serviço aberto, com testes para os casos difíceis.',
      es: 'Los proveedores de pago reenvían eventos, los entregan desordenados y a veces mandan dos copias a la vez. Si el sistema no está preparado, un cliente puede perder un acceso que pagó o conservarlo después de un reembolso. Conocí este problema al construir mi propia área de miembros y lo rehíce aquí como un servicio abierto, con pruebas para los casos difíciles.',
    },
    solution: [
      {
        en: 'The endpoint verifies the Stripe signature on the raw body, stores the event once, with the Stripe event id as primary key, and puts it in a queue.',
        pt: 'O endpoint confere a assinatura do Stripe no corpo original da requisição, grava o evento uma única vez, com o id do Stripe como chave primária, e o coloca numa fila.',
        es: 'El endpoint verifica la firma de Stripe sobre el cuerpo original, guarda el evento una sola vez, con el id de Stripe como clave primaria, y lo pone en una cola.',
      },
      {
        en: 'A separate worker locks the event and applies it in one transaction, together with its audit entry.',
        pt: 'Um worker separado trava o evento e o aplica numa única transação, junto com o registro de auditoria.',
        es: 'Un worker aparte bloquea el evento y lo aplica en una sola transacción, junto con su registro de auditoría.',
      },
      {
        en: 'Failures retry with exponential backoff. After 5 failed retries the event is marked dead, and an admin endpoint can replay it.',
        pt: 'Falhas são tentadas de novo com espera crescente. Depois de 5 retentativas sem sucesso, o evento é marcado como morto, e um endpoint de admin pode reprocessá-lo.',
        es: 'Los fallos se reintentan con espera exponencial. Tras 5 reintentos fallidos, el evento se marca como muerto y un endpoint de administración puede reprocesarlo.',
      },
      {
        en: 'Full refunds and disputes revoke access even if the subscription stays active in Stripe. Only a won dispute restores it.',
        pt: 'Reembolso total e contestação tiram o acesso mesmo que a assinatura continue ativa no Stripe. Só uma contestação ganha devolve o acesso.',
        es: 'Los reembolsos totales y las disputas quitan el acceso aunque la suscripción siga activa en Stripe. Solo una disputa ganada lo devuelve.',
      },
    ],
    results: [
      {
        en: '80 automated tests against a real PostgreSQL, including two workers racing for the same event.',
        pt: '80 testes automatizados num PostgreSQL real, incluindo dois workers disputando o mesmo evento.',
        es: '80 pruebas automatizadas sobre un PostgreSQL real, incluidos dos workers compitiendo por el mismo evento.',
      },
      {
        en: 'API, worker and database start with one Docker Compose command, and CI checks every pull request.',
        pt: 'API, worker e banco sobem com um único comando do Docker Compose, e o CI confere cada pull request.',
        es: 'API, worker y base de datos arrancan con un solo comando de Docker Compose, y el CI revisa cada pull request.',
      },
      {
        en: 'The README explains each decision and its trade-off, and names the limits that remain.',
        pt: 'O README explica cada decisão e o que ela custa, e mostra os limites que ainda existem.',
        es: 'El README explica cada decisión y lo que cuesta, y señala los límites que quedan.',
      },
    ],
    shots: [
      {
        src: '/images/projects/subscription-webhooks/01.webp',
        alt: {
          en: 'Architecture: Stripe, API, queue, worker and the database tables',
          pt: 'Arquitetura: Stripe, API, fila, worker e as tabelas do banco',
          es: 'Arquitectura: Stripe, API, cola, worker y las tablas de la base de datos',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/subscription-webhooks/02.webp',
        alt: {
          en: 'Local run: a duplicate event, a rejected signature, a stale event and a dead one',
          pt: 'Execução local: um evento duplicado, uma assinatura recusada, um evento antigo e um morto',
          es: 'Ejecución local: un evento duplicado, una firma rechazada, un evento antiguo y uno muerto',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/subscription-webhooks/03.webp',
        alt: {
          en: 'Excerpt of the test suite: concurrency, worker and webhook tests',
          pt: 'Trecho dos testes: concorrência, worker e webhook',
          es: 'Extracto de las pruebas: concurrencia, worker y webhook',
        },
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/subscription-webhooks/04.webp',
        alt: {
          en: 'OpenAPI docs with the webhook, customer access and admin endpoints',
          pt: 'Documentação OpenAPI com os endpoints de webhook, acesso do cliente e admin',
          es: 'Documentación OpenAPI con los endpoints de webhook, acceso del cliente y administración',
        },
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: 'product-review-platform',
    exe: 'reviews.exe',
    repo: `${gh}modulo-engajamento-sistema-avaliacao-produto`,
    stack: ['Next.js 16', 'tRPC', 'Supabase', 'Zod', 'Mastra', 'OpenAI', 'n8n', 'Tailwind CSS'],
    featured: true,
    title: {
      en: 'Product Review & Engagement Platform',
      pt: 'Plataforma de avaliação e engajamento de produtos',
      es: 'Plataforma de reseñas y engagement de productos',
    },
    kind: {
      en: 'Full-stack · AI · automation',
      pt: 'Full-stack · IA · automação',
      es: 'Full-stack · IA · automatización',
    },
    oneLiner: {
      en: 'Users review products, n8n reacts to every new review and an AI agent summarizes what customers are saying.',
      pt: 'Usuários avaliam produtos, o n8n reage a cada nova avaliação e um agente de IA resume o que os clientes estão dizendo.',
      es: 'Los usuarios reseñan productos, n8n reacciona a cada nueva reseña y un agente de IA resume lo que dicen los clientes.',
    },
    problem: {
      en: 'Product teams collect reviews but rarely read all of them, and negative feedback gets lost among the positive ones.',
      pt: 'Times de produto coletam avaliações, mas raramente leem todas, e o feedback negativo se perde no meio dos positivos.',
      es: 'Los equipos de producto recogen reseñas pero rara vez las leen todas, y los comentarios negativos se pierden entre los positivos.',
    },
    solution: [
      {
        en: 'A type-safe API with tRPC routers for the UI and REST endpoints under /api/v1 for external integrations, validated end to end with Zod.',
        pt: 'API tipada com rotas tRPC para a interface e endpoints REST em /api/v1 para integrações externas, validada de ponta a ponta com Zod.',
        es: 'API tipada con routers tRPC para la interfaz y endpoints REST en /api/v1 para integraciones externas, validada de punta a punta con Zod.',
      },
      {
        en: 'An n8n workflow fired on every new review, with a separate branch for low scores (≤ 2).',
        pt: 'Fluxo no n8n disparado a cada nova avaliação, com um ramo separado para notas baixas (≤ 2).',
        es: 'Un flujo de n8n que se dispara con cada nueva reseña, con una rama aparte para puntuaciones bajas (≤ 2).',
      },
      {
        en: 'A Mastra agent on gpt-4o-mini that turns all the reviews of a product into a short summary on the product page.',
        pt: 'Um agente Mastra com gpt-4o-mini que transforma todas as avaliações de um produto num resumo curto na página do produto.',
        es: 'Un agente de Mastra con gpt-4o-mini que convierte todas las reseñas de un producto en un resumen breve en su página.',
      },
    ],
    results: [
      {
        en: 'Negative reviews are routed automatically instead of waiting for someone to read them.',
        pt: 'Avaliações negativas são encaminhadas automaticamente, sem esperar alguém ler.',
        es: 'Las reseñas negativas se enrutan automáticamente, sin esperar a que alguien las lea.',
      },
      {
        en: 'One AI summary per product instead of dozens of individual reviews.',
        pt: 'Um resumo por IA por produto, no lugar de dezenas de avaliações soltas.',
        es: 'Un resumen con IA por producto, en lugar de decenas de reseñas sueltas.',
      },
      {
        en: 'Same data contract for the UI and for external automations.',
        pt: 'O mesmo contrato de dados para a interface e para as automações externas.',
        es: 'El mismo contrato de datos para la interfaz y para las automatizaciones externas.',
      },
    ],
    shots: [
      {
        src: '/images/projects/product-review-platform/01.webp',
        alt: {
          en: 'Product catalog with review counts',
          pt: 'Catálogo de produtos com contagem de avaliações',
          es: 'Catálogo de productos con número de reseñas'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/product-review-platform/02.webp',
        alt: {
          en: 'Product page',
          pt: 'Página do produto',
          es: 'Página del producto'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/product-review-platform/03.webp',
        alt: {
          en: 'Rating breakdown and the sign-in prompt to leave a review',
          pt: 'Distribuição das notas e convite para entrar e avaliar',
          es: 'Distribución de notas e invitación a entrar para reseñar'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/product-review-platform/04.webp',
        alt: {
          en: 'Sign-in screen with the live review signals panel',
          pt: 'Tela de login com o painel de sinais das avaliações',
          es: 'Pantalla de acceso con el panel de señales de las reseñas'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/product-review-platform/05.webp',
        alt: {
          en: 'Mobile catalog',
          pt: 'Catálogo no celular',
          es: 'Catálogo en el móvil'
        },
        width: 780,
        height: 1688
      }
    ],
  },
  {
    slug: 'sg-brasil',
    exe: 'sg-brasil.exe',
    repo: `${gh}sg-brasil-landing-page`,
    live: 'https://sg-brasil-landing-page.vercel.app',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Static export', 'Meta Pixel'],
    featured: true,
    title: {
      en: 'SG Brasil Porcelanato: landing page & niche store',
      pt: 'SG Brasil Porcelanato: landing page e loja de nichos',
      es: 'SG Brasil Porcelanato: landing page y tienda de nichos',
    },
    kind: {
      en: 'Client project · Next.js',
      pt: 'Projeto de cliente · Next.js',
      es: 'Proyecto de cliente · Next.js',
    },
    oneLiner: {
      en: 'A premium landing page for a porcelain tile brand, plus a small store whose cart turns into a quote request.',
      pt: 'Landing page de alto padrão para uma marca de porcelanato, com uma loja de nichos cujo carrinho vira pedido de orçamento.',
      es: 'Una landing page premium para una marca de porcelanato, con una pequeña tienda cuyo carrito se convierte en una solicitud de presupuesto.',
    },
    problem: {
      en: 'A porcelain tile manufacturer was running paid traffic to pages that did not show the product the way it deserved, and had no simple way to collect quote requests.',
      pt: 'Uma fábrica de porcelanato mandava tráfego pago para páginas que não mostravam o produto como ele merecia, e não tinha um jeito simples de receber pedidos de orçamento.',
      es: 'Un fabricante de porcelanato enviaba tráfico pagado a páginas que no mostraban el producto como merecía, y no tenía una forma sencilla de recibir solicitudes de presupuesto.',
    },
    solution: [
      {
        en: 'A Next.js and Tailwind landing page showcasing large-format, marble and wood-look tiles.',
        pt: 'Landing page em Next.js e Tailwind mostrando porcelanatos de grande formato, marmorizados e amadeirados.',
        es: 'Una landing page con Next.js y Tailwind que muestra porcelanatos de gran formato, marmolados y efecto madera.',
      },
      {
        en: 'A niche store with a cart that closes the quote with the sales team.',
        pt: 'Uma loja de nichos com carrinho que fecha o orçamento com o time de vendas.',
        es: 'Una tienda de nichos con un carrito que cierra el presupuesto con el equipo de ventas.',
      },
      {
        en: 'Static export for shared hosting, with the Meta Pixel installed from day one.',
        pt: 'Exportação estática para hospedagem compartilhada, com o Pixel da Meta instalado desde o primeiro dia.',
        es: 'Exportación estática para hosting compartido, con el Píxel de Meta instalado desde el primer día.',
      },
    ],
    results: [
      {
        en: 'Ads now land on a page built for the product and the campaign.',
        pt: 'Os anúncios agora caem numa página feita para o produto e para a campanha.',
        es: 'Los anuncios ahora llegan a una página hecha para el producto y la campaña.',
      },
      {
        en: 'Quote requests arrive with the chosen products already listed.',
        pt: 'Os pedidos de orçamento chegam com os produtos escolhidos já listados.',
        es: 'Las solicitudes de presupuesto llegan con los productos elegidos ya listados.',
      },
      {
        en: 'Conversion data available from launch day.',
        pt: 'Dados de conversão disponíveis desde o dia do lançamento.',
        es: 'Datos de conversión disponibles desde el día del lanzamiento.',
      },
    ],
    shots: [
      {
        src: '/images/projects/sg-brasil/01.webp',
        alt: {
          en: 'Landing page hero for premium porcelain tiles',
          pt: 'Hero da landing page de porcelanatos de alto padrão',
          es: 'Hero de la landing de porcelanatos de alta gama'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sg-brasil/02.webp',
        alt: {
          en: 'Why choose SG Brasil: five differentiators',
          pt: 'Por que escolher a SG Brasil: cinco diferenciais',
          es: 'Por qué elegir SG Brasil: cinco diferenciales'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sg-brasil/03.webp',
        alt: {
          en: 'Collections by room',
          pt: 'Coleções por ambiente',
          es: 'Colecciones por ambiente'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sg-brasil/04.webp',
        alt: {
          en: 'Niche store: the cart sends the quote to WhatsApp',
          pt: 'Loja de nichos: o carrinho envia o orçamento pro WhatsApp',
          es: 'Tienda de nichos: el carrito envía el presupuesto a WhatsApp'
        },
        width: 1440,
        height: 900
      },
      {
        src: '/images/projects/sg-brasil/05.webp',
        alt: {
          en: 'Mobile layout',
          pt: 'Layout mobile',
          es: 'Diseño móvil'
        },
        width: 780,
        height: 1688
      }
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
