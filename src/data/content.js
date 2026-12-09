export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=br.com.copiloto.financeiro';

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'app', label: 'App' },
  { id: 'planos', label: 'Planos e preços' },
  { id: 'seguranca', label: 'Política de Privacidade' },
  { id: 'duvidas', label: 'Dúvidas frequentes' },
];

export const REASONS = [
  {
    tag: 'Clareza',
    title: 'Saiba para onde o dinheiro está indo',
    description:
      'Registre o que recebe e o que gasta para consultar a movimentação do mês e entender melhor para onde o dinheiro está indo.',
  },
  {
    tag: 'Compromissos',
    title: 'Veja seus compromissos com mais clareza',
    description:
      'Cadastre cartões e contas e reúna os compromissos financeiros que fazem parte da sua rotina.',
  },
  {
    tag: 'Família',
    title: 'Organize a vida financeira em família',
    description:
      'Organize as informações financeiras da casa com os membros incluídos no seu plano.',
  },
  {
    tag: 'Objetivos',
    title: 'Não perca de vista seus objetivos',
    description:
      'Cadastre objetivos e informações do seu patrimônio para acompanhar sua evolução financeira ao longo do tempo.',
  },
];

export const TOOLS = [
  {
    tag: 'Tabelas',
    title: 'Organização de tabelas',
    description:
      'Consulte seus lançamentos em tabelas organizadas e veja os registros que compõem a movimentação do mês.',
  },
  {
    tag: 'Resultado',
    title: 'Margem de lucro',
    description:
      'Compare as receitas e despesas cadastradas para entender o saldo do período.',
  },
  {
    tag: 'IA',
    title: 'IA Tamanduá',
    description:
      'Assistente com limite por ciclo de 30 dias: Pro até 30 usos, Max até 100, Ultra até 300. Quando a cota acaba, o app segue; só a IA pausa.',
  },
  {
    tag: 'Privacidade',
    title: 'Sem conexão bancária',
    description:
      'Você registra as informações no aplicativo. O Copiloto não acessa sua conta bancária nem importa movimentações automaticamente.',
  },
];

export const APP_FEATURES = [
  {
    title: 'Organização do dia a dia',
    description: 'Cadastre receitas e despesas, organize cartões e contas e consulte seus principais registros em um só lugar.',
  },
  {
    title: 'Família e objetivos',
    description: 'Inclua os membros previstos no plano e acompanhe as informações e metas financeiras da família.',
  },
  {
    title: 'Patrimônio e visão geral',
    description: 'Cadastre seus bens e consulte os registros para acompanhar a evolução do seu patrimônio.',
  },
  {
    title: 'Sem conexão bancária',
    description: 'Você insere os dados manualmente. O Copiloto não acessa sua conta bancária nem importa transações.',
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
    title: 'Você controla o que cadastra',
    description:
      'Receitas, despesas, cartões, contas, metas, patrimônio e outras informações financeiras são inseridos por você. O aplicativo não importa movimentações diretamente da sua conta bancária.',
  },
  {
    title: 'Onde os dados ficam',
    description:
      'A estrutura principal de armazenamento está configurada no Supabase em São Paulo, Brasil. A arquitetura também utiliza infraestrutura alternativa no Reino Unido e nos Estados Unidos para continuidade do serviço.',
  },
  {
    title: 'Quem participa da operação',
    description:
      'O Supabase participa da autenticação e do armazenamento do aplicativo. A Google Play processa e valida as compras. Outros fornecedores podem tratar dados técnicos necessários à entrega e operação do serviço, conforme a Política de Privacidade.',
  },
  {
    title: 'Acesso, exclusão e direitos',
    description:
      'Há controles de acesso por família e autenticação para proteger as contas. Você pode solicitar acesso, correção, informações sobre compartilhamento, portabilidade quando aplicável e eliminação nos termos da LGPD.',
  },
];

export const FAQS = [
  {
    category: 'Sobre o aplicativo',
    question: 'O que é o Copiloto Financeiro?',
    answer:
      'É um aplicativo Android para controle financeiro pessoal e familiar. Nele, você registra receitas e despesas, organiza cartões e contas e acompanha metas e patrimônio.',
  },
  {
    category: 'Sobre o aplicativo',
    question: 'O que posso organizar no aplicativo?',
    answer:
      'Você pode cadastrar receitas e despesas, organizar cartões e contas, acompanhar metas e registrar seu patrimônio. Os recursos disponíveis variam conforme o plano.',
  },
  {
    category: 'Sobre o aplicativo',
    question: 'Para quem o Copiloto foi desenvolvido?',
    answer:
      'O Copiloto foi desenvolvido para pessoas que desejam organizar melhor suas finanças e também para famílias que precisam acompanhar suas informações financeiras de forma conjunta.',
  },
  {
    category: 'Sobre o aplicativo',
    question: 'Preciso conectar minha conta bancária?',
    answer:
      'Não. Você registra as informações manualmente. O Copiloto não acessa sua conta bancária nem importa movimentações.',
  },
  {
    category: 'Uso pessoal e familiar',
    question: 'Posso usar o Copiloto com minha família?',
    answer:
      'Sim. Os planos foram estruturados para permitir diferentes quantidades de membros da família, conforme o nível de acesso contratado.',
  },
  {
    category: 'Uso pessoal e familiar',
    question: 'Qual a diferença entre os planos?',
    answer:
      'Todos os planos oferecem 30 dias de acesso. O Pro inclui até 2 membros; o Max, até 6; e o Ultra, membros ilimitados, relatórios avançados, patrimônio histórico e simulador. Os limites de uso da IA também variam por plano.',
  },
  {
    category: 'Planos e contratação',
    question: 'Qual é o preço final que vou pagar?',
    answer:
      'Os valores são apresentados na vitrine. Antes de concluir, a Google Play mostra o preço final e as condições da compra para sua confirmação.',
  },
  {
    category: 'Planos e contratação',
    question: 'O que acontece quando meus 30 dias terminam?',
    answer:
      'O acesso termina ao fim dos 30 dias contratados, sem renovação automática. Para continuar, você pode contratar um novo período pelo aplicativo.',
  },
  {
    category: 'Planos e contratação',
    question: 'Preciso contratar um plano para começar?',
    answer:
      'Sim. Para utilizar o Copiloto Financeiro, é necessário contratar um dos planos disponíveis: Pro, Max ou Ultra. Não há modalidade gratuita nem período de teste. Cada plano oferece 30 dias de acesso.',
  },
  {
    category: 'Ferramentas e IA Tamanduá',
    question: 'O que é a IA Tamanduá?',
    answer:
      'É o assistente de inteligência artificial do Copiloto, pensado para ajudar na organização e na leitura das informações que você cadastra no aplicativo. O uso da IA consome uma cota por ciclo de 30 dias, conforme o plano.',
  },
  {
    category: 'Ferramentas e IA Tamanduá',
    question: 'Qual o limite de uso da IA em cada plano?',
    answer:
      'Pro: até 30 usos no ciclo de 30 dias. Max: até 100 usos. Ultra: até 300 usos.',
  },
  {
    category: 'Ferramentas e IA Tamanduá',
    question: 'O que acontece quando acaba a cota da IA?',
    answer:
      'O restante do aplicativo continua funcionando normalmente. Apenas o uso da IA Tamanduá fica pausado até o próximo ciclo de 30 dias ou até você contratar um novo acesso.',
  },
  {
    category: 'Sobre o produto',
    question: 'Quem é o responsável pelo Copiloto Financeiro?',
    answer:
      'Gustavo Sena é o idealizador e responsável pelo desenvolvimento e evolução do Copiloto Financeiro, um projeto independente voltado à organização financeira pessoal e familiar.',
  },
  {
    category: 'Privacidade e dados',
    question: 'Como meus dados são tratados?',
    answer:
      'As informações são utilizadas para oferecer os recursos do aplicativo, manter sua conta e proteger o serviço. A Política de Privacidade explica quais dados são tratados, por quais motivos e quais fornecedores participam da operação.',
  },
  {
    category: 'Privacidade e dados',
    question: 'Como o Copiloto trata meus dados financeiros?',
    answer:
      'Você cadastra as informações financeiras no aplicativo; o Copiloto não acessa sua conta bancária para importar movimentações. Esses dados são tratados para oferecer os recursos contratados e são armazenados na infraestrutura descrita na Política de Privacidade.',
  },
  {
    category: 'Privacidade e dados',
    question: 'Onde meus dados são armazenados?',
    answer:
      'A estrutura principal de armazenamento está configurada no Supabase em São Paulo, Brasil. O projeto também utiliza infraestrutura alternativa no Reino Unido e nos Estados Unidos para continuidade do serviço. A Política de Privacidade explica esse cenário e as regras aplicáveis às transferências internacionais.',
  },
  {
    category: 'Privacidade e dados',
    question: 'Posso solicitar a exclusão da minha conta?',
    answer:
      'Sim. No aplicativo, abra Conta e privacidade e siga a exclusão. Se não conseguir entrar, use o procedimento público de exclusão de conta.',
  },
  {
    category: 'Ajuda e informações legais',
    question: 'Como recupero o acesso à minha conta?',
    answer:
      'O cadastro não exige confirmação de e-mail. Para recuperar o acesso, utilize o nome de usuário e o código de recuperação informado no cadastro. Guarde esse código em local seguro, porque ele é necessário para redefinir a senha.',
  },
];

export const PLAN_FAQ = [
  {
    title: 'O que vem em todos os planos',
    description:
      'Organização de tabelas, margem de lucro e acesso ao aplicativo durante o período contratado. A IA Tamanduá tem uma cota específica por ciclo de 30 dias.',
  },
  {
    title: 'Como funciona a contratação',
    description:
      'O Copiloto é pago. Escolha Pro, Max ou Ultra no aplicativo. A Google Play processa o pagamento e libera 30 dias de acesso, sem renovação automática. O valor final aparece antes de confirmar a compra.',
  },
];
