export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=br.com.copiloto.financeiro';

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'recursos', label: 'Recursos' },
  { id: 'app', label: 'App' },
  { id: 'planos', label: 'Planos e preços' },
  { id: 'seguranca', label: 'Privacidade e dados' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'duvidas', label: 'Dúvidas frequentes' },
];

export const REASONS = [
  {
    tag: 'Privacidade real',
    title: 'Registro 100% manual, sem conectar seu banco',
    description:
      'Você não informa senhas bancárias, não ativa Open Finance e não importa extratos automaticamente. Seus dados financeiros só entram no aplicativo quando você decide registrar.',
  },
  {
    tag: 'Clareza visual',
    title: 'Organização em tabelas sem montar fórmulas',
    description:
      'Visualize receitas, despesas, cartões, contas, metas e patrimônio em tabelas diretas para revisar o mês com rapidez, sem precisar configurar planilhas complexas.',
  },
  {
    tag: 'Decisão no período',
    title: 'Cálculo automático da margem do período',
    description:
      'Acompanhe em tempo real a relação entre tudo o que entra e tudo o que sai no intervalo escolhido para saber exatamente quanto sobra no orçamento.',
  },
  {
    tag: 'Apoio inteligente',
    title: 'IA Tamanduá integrada aos seus registros',
    description:
      'Tire dúvidas e peça interpretações sobre os lançamentos que você mesmo cadastrou. Se a cota de 30 dias terminar, apenas a IA pausa — todo o restante do app continua funcionando.',
  },
];

export const PLANS = [
  {
    id: 'pro',
    name: 'Pro',
    price: 'R$ 23,90',
    period: '/ 30 dias',
    dailyHint: 'Cerca de R$ 0,80 por dia',
    audience: 'Ideal para controle individual ou a dois com o essencial sempre organizado.',
    featured: false,
    badge: null,
    highlights: [
      'Até 2 membros no controle compartilhado',
      'IA Tamanduá com até 30 usos no ciclo de 30 dias',
      'Controle completo de receitas, despesas, cartões e contas',
      'Metas financeiras, patrimônio e visão em tabelas',
      'Cálculo automático da margem do período',
    ],
  },
  {
    id: 'max',
    name: 'Max',
    price: 'R$ 35,90',
    period: '/ 30 dias',
    dailyHint: 'Cerca de R$ 1,20 por dia',
    audience: 'O equilíbrio ideal para famílias que precisam compartilhar o orçamento e consultar mais a IA.',
    featured: true,
    badge: 'Mais escolhido para famílias',
    highlights: [
      'Até 6 membros no controle compartilhado',
      'IA Tamanduá com até 100 usos no ciclo de 30 dias',
      'Todos os recursos do plano Pro incluídos',
      'Gestão conjunta de cartões, contas e metas da casa',
      'Acesso completo por 30 dias sem renovação automática',
    ],
  },
  {
    id: 'ultra',
    name: 'Ultra',
    price: 'R$ 59,90',
    period: '/ 30 dias',
    dailyHint: 'Cerca de R$ 2,00 por dia',
    audience: 'Para quem busca visão profunda de longo prazo, projeções e uso intenso da IA.',
    featured: false,
    badge: null,
    highlights: [
      'Membros ilimitados no controle compartilhado',
      'IA Tamanduá com até 300 usos no ciclo de 30 dias',
      'Relatórios avançados para análise detalhada do orçamento',
      'Patrimônio histórico e simulador financeiro integrados',
      'Todos os recursos dos planos Pro e Max incluídos',
    ],
  },
];

export const SECURITY_PILLARS = [
  {
    title: 'Zero vínculo bancário',
    description:
      'O Copiloto Financeiro não possui integração com bancos ou instituições financeiras. Não há risco de sincronização indevida nem exposição de credenciais bancárias.',
  },
  {
    title: 'Você no comando de cada dado',
    description:
      'Como o lançamento é manual, você mantém consciência real de cada gasto e decide exatamente o que fica registrado no controle pessoal ou familiar.',
  },
  {
    title: 'Pagamento seguro via Google Play',
    description:
      'A contratação dos 30 dias acontece diretamente dentro do app Android pela infraestrutura oficial da Google Play, sem renovação automática.',
  },
];

export const FAQS = [
  {
    question: 'O Copiloto Financeiro conecta na minha conta bancária?',
    answer:
      'Não. O registro é 100% manual. O aplicativo não usa Open Finance, não pede senhas de banco e não importa extratos automaticamente.',
  },
  {
    question: 'Como funciona o pagamento e o acesso aos planos?',
    answer:
      'Você escolhe entre os planos Pro (R$ 23,90), Max (R$ 35,90) ou Ultra (R$ 59,90) dentro do próprio aplicativo Android, com pagamento processado pela Google Play para liberar 30 dias corridos de uso.',
  },
  {
    question: 'O plano renova sozinho depois de 30 dias?',
    answer:
      'Não. Cada contratação libera 30 dias corridos de acesso sem renovação automática e sem cobrança surpresa no cartão.',
  },
  {
    question: 'O que acontece quando acaba a cota da IA Tamanduá?',
    answer:
      'Apenas a IA Tamanduá fica pausada até o próximo ciclo de 30 dias ou nova contratação. Todos os seus lançamentos, tabelas, cartões, metas e cálculos de margem continuam funcionando normalmente.',
  },
  {
    question: 'Para quais celulares o aplicativo está disponível?',
    answer:
      'O Copiloto Financeiro é um aplicativo exclusivo para Android, disponível oficialmente na Google Play.',
  },
];
export const RESOURCE_GROUPS = [
  { title: 'Controle financeiro', description: 'Tenha em um só lugar os principais registros usados para acompanhar o dinheiro que entra, sai e fica comprometido.', items: [
    { title: 'Receitas', description: 'Cadastre entradas e consulte o que foi recebido no período.' },
    { title: 'Despesas', description: 'Registre gastos e veja os lançamentos que compõem sua movimentação.' },
    { title: 'Cartões', description: 'Organize cartões e acompanhe compromissos registrados neles.' },
    { title: 'Contas', description: 'Mantenha suas contas cadastradas e consulte seus compromissos financeiros.' },
  ]},
  { title: 'Família', description: 'Leve a organização financeira para dentro de casa e reúna informações dos membros incluídos no seu plano.', items: [
    { title: 'Membros', description: 'Inclua os membros previstos no plano e organize a estrutura financeira da família.' },
    { title: 'Organização compartilhada', description: 'Reúna as informações financeiras da casa em uma estrutura comum.' },
    { title: 'Escolha pelo tamanho da família', description: 'Compare Pro, Max e Ultra de acordo com a quantidade de membros que você precisa incluir.' },
  ]},
  { title: 'Planejamento', description: 'Use os registros do dia a dia para acompanhar objetivos e compromissos que fazem parte das suas decisões financeiras.', items: [
    { title: 'Metas', description: 'Cadastre objetivos financeiros e acompanhe os valores registrados para cada um.' },
    { title: 'Acompanhamento', description: 'Consulte seus registros para entender o cenário atual e planejar os próximos passos.' },
    { title: 'Dívidas', description: 'Registre compromissos relacionados às dívidas e acompanhe as informações cadastradas.' },
  ]},
  { title: 'Patrimônio e relatórios', description: 'Amplie sua visão para além das movimentações do mês, registrando patrimônio e consultando informações organizadas ao longo do tempo.', items: [
    { title: 'Patrimônio', description: 'Cadastre seus bens e acompanhe as informações que compõem seu patrimônio.' },
    { title: 'Relatórios', description: 'Consulte os dados organizados para enxergar sua situação financeira com mais contexto.' },
    { title: 'Histórico', description: 'Acompanhe registros anteriores para perceber a evolução das informações cadastradas.' },
  ]},
];

export const APP_FEATURES = [
  { title: 'Organização do dia a dia', description: 'Registre entradas, saídas, compromissos e informações financeiras em um só lugar.' },
  { title: 'Família e objetivos', description: 'Organize membros, acompanhe metas e mantenha uma visão compartilhada conforme o plano.' },
  { title: 'Patrimônio e visão geral', description: 'Registre patrimônio e consulte informações organizadas para entender melhor sua evolução.' },
  { title: 'Sem conexão bancária', description: 'Você cadastra as informações no aplicativo. O Copiloto não acessa sua conta bancária para importar movimentações.' },
];

export const ABOUT_SECTIONS = [
  { eyebrow: 'SOBRE O PRODUTO', title: 'Uma proposta simples: transformar informação espalhada em uma visão mais organizada da vida financeira.', description: 'O Copiloto é um aplicativo Android independente, criado para reunir em um só lugar os registros que fazem parte da rotina financeira pessoal e familiar.', items: [
    { title: 'Por que o Copiloto existe', description: 'Receitas, despesas, cartões, contas, metas e patrimônio costumam ficar espalhados entre anotações, aplicativos e planilhas. O Copiloto nasceu com a proposta de reunir essas informações em uma experiência mais clara, para facilitar o acompanhamento do dia a dia e a tomada de decisões.' },
    { title: 'Para quem foi pensado', description: 'Para quem quer ter mais clareza sobre o próprio dinheiro e também para famílias que desejam organizar suas finanças em conjunto. A proposta não é prometer resultados financeiros, mas oferecer uma estrutura para registrar, acompanhar e entender melhor a própria situação.' },
  ]},
  { eyebrow: 'COMO PENSAMOS O PRODUTO', title: 'Organização antes de complicação.', description: 'O foco está em deixar as informações acessíveis sem transformar o controle financeiro em uma tarefa difícil de manter.', items: [
    { title: 'Visão do dia a dia', description: 'Acompanhar o que entra, o que sai e os compromissos financeiros ajuda a entender melhor como o dinheiro está sendo utilizado.' },
    { title: 'Planejamento', description: 'Metas e organização financeira fazem parte da mesma visão, permitindo acompanhar não apenas o presente, mas também aquilo que você pretende construir.' },
    { title: 'Família', description: 'O produto foi pensado para também atender estruturas familiares que precisam compartilhar a organização financeira de acordo com o plano contratado.' },
  ]},
  { eyebrow: 'RESPONSABILIDADE', title: 'Um projeto independente.', description: 'Gustavo Sena é o idealizador e responsável pelo desenvolvimento e evolução do Copiloto Financeiro.', items: [
    { title: 'Desenvolvimento', description: 'O Copiloto é desenvolvido como um projeto independente, com foco em organização financeira pessoal e familiar.' },
    { title: 'Proposta', description: 'A ideia é evoluir o produto sem perder o princípio central: tornar o controle financeiro mais claro, acessível e consistente.' },
  ]},
];
