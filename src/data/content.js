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
    tag: 'Clareza',
    title: 'Saiba para onde o dinheiro está indo',
    description:
      'Registre receitas e despesas e consulte os movimentos do mês sem depender da memória para acompanhar sua organização.',
  },
  {
    tag: 'Compromissos',
    title: 'Veja seus compromissos com mais clareza',
    description:
      'Organize cartões e contas para ter uma visão mais clara dos compromissos que você cadastrou.',
  },
  {
    tag: 'Família',
    title: 'Organize a vida financeira em família',
    description:
      'Reúna a organização da casa e acompanhe objetivos compartilhados, conforme os recursos do plano.',
  },
  {
    tag: 'Objetivos',
    title: 'Não perca de vista seus objetivos',
    description:
      'Registre metas e patrimônio e acompanhe as informações que ajudam a visualizar sua evolução ao longo do tempo.',
  },
];

export const TOOLS = [
  {
    tag: 'Tabelas',
    title: 'Organização de tabelas',
    description:
      'Visualize lançamentos em formato tabular para acompanhar o mês com mais clareza.',
  },
  {
    tag: 'Resultado',
    title: 'Margem de lucro',
    description:
      'Acompanhe a relação entre o que entra e o que sai para entender o resultado do período.',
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
      'Você cadastra os dados. O app não importa movimentações da sua conta bancária.',
  },
];

export const RESOURCE_GROUPS = [
  {
    title: 'Controle financeiro',
    description:
      'Tenha em um só lugar os principais registros usados para acompanhar o dinheiro que entra, sai e fica comprometido.',
    items: [
      { title: 'Receitas', description: 'Cadastre entradas e consulte o que foi recebido no período.' },
      { title: 'Despesas', description: 'Registre gastos e veja os lançamentos que compõem sua movimentação.' },
      { title: 'Cartões', description: 'Organize cartões e acompanhe compromissos registrados neles.' },
      { title: 'Contas', description: 'Mantenha suas contas cadastradas e consulte seus compromissos financeiros.' },
    ],
  },
  {
    title: 'Família',
    description:
      'Leve a organização financeira para dentro de casa e reúna informações dos membros incluídos no seu plano.',
    items: [
      { title: 'Membros', description: 'Inclua os membros previstos no plano e organize a estrutura financeira da família.' },
      { title: 'Organização compartilhada', description: 'Reúna as informações financeiras da casa em uma estrutura comum.' },
      { title: 'Escolha pelo tamanho da família', description: 'Compare Pro, Max e Ultra de acordo com a quantidade de membros que você precisa incluir.' },
    ],
  },
  {
    title: 'Planejamento',
    description:
      'Use os registros do dia a dia para acompanhar objetivos e compromissos que fazem parte das suas decisões financeiras.',
    items: [
      { title: 'Metas', description: 'Cadastre objetivos financeiros e acompanhe os valores registrados para cada um.' },
      { title: 'Acompanhamento', description: 'Consulte seus registros para entender o cenário atual e planejar os próximos passos.' },
      { title: 'Dívidas', description: 'Registre compromissos relacionados às dívidas e acompanhe as informações cadastradas.' },
    ],
  },
  {
    title: 'Patrimônio e relatórios',
    description:
      'Amplie sua visão para além das movimentações do mês, registrando patrimônio e consultando informações organizadas ao longo do tempo.',
    items: [
      { title: 'Patrimônio', description: 'Cadastre seus bens e acompanhe as informações que compõem seu patrimônio.' },
      { title: 'Relatórios', description: 'Consulte os dados organizados para enxergar sua situação financeira com mais contexto.' },
      { title: 'Histórico', description: 'Acompanhe registros anteriores para perceber a evolução das informações cadastradas.' },
    ],
  },
];

export const APP_FEATURES = [
  {
    title: 'Organização do dia a dia',
    description: 'Registre entradas, saídas, compromissos e informações financeiras em um só lugar.',
  },
  {
    title: 'Família e objetivos',
    description: 'Organize membros, acompanhe metas e mantenha uma visão compartilhada conforme o plano.',
  },
  {
    title: 'Patrimônio e visão geral',
    description: 'Registre patrimônio e consulte informações organizadas para entender melhor sua evolução.',
  },
  {
    title: 'Sem conexão bancária',
    description: 'Você cadastra as informações no aplicativo. O Copiloto não acessa sua conta bancária para importar movimentações.',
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

export const ABOUT_SECTIONS = [
  {
    eyebrow: 'Sobre o produto',
    title: 'Uma proposta simples: transformar informação espalhada em uma visão mais organizada da vida financeira.',
    description:
      'O Copiloto é um aplicativo Android independente, criado por Gustavo Sena, para reunir em um só lugar os registros da rotina financeira pessoal e familiar — com tabelas, margem de lucro e a IA Tamanduá nos planos, sem conectar à conta bancária.',
    items: [
      {
        title: 'Por que o Copiloto existe',
        description:
          'Receitas, despesas, cartões, contas, metas e patrimônio costumam ficar espalhados entre anotações, aplicativos e planilhas. O Copiloto nasceu para reunir isso com mais clareza — e para quem prefere cadastrar os dados por conta própria, em vez de abrir a conta bancária para um app terceiro.',
      },
      {
        title: 'Para quem foi pensado',
        description:
          'Para quem quer ter mais clareza sobre o próprio dinheiro e também para famílias que desejam organizar suas finanças em conjunto. A proposta não é prometer resultados financeiros, mas oferecer uma estrutura para registrar, acompanhar e entender melhor a própria situação.',
      },
    ],
  },
  {
    eyebrow: 'Como pensamos o produto',
    title: 'Organização antes de complicação.',
    description:
      'O foco está em deixar as informações acessíveis sem transformar o controle financeiro em uma tarefa difícil de manter.',
    items: [
      {
        title: '01 · Visão do dia a dia',
        description:
          'Acompanhar o que entra, o que sai e os compromissos financeiros ajuda a entender melhor como o dinheiro está sendo utilizado.',
      },
      {
        title: '02 · Planejamento',
        description:
          'Metas e organização financeira fazem parte da mesma visão, permitindo acompanhar não apenas o presente, mas também aquilo que você pretende alcançar.',
      },
      {
        title: '03 · Vida pessoal e familiar',
        description:
          'O produto também foi pensado para situações em que a organização financeira precisa envolver mais de uma pessoa da família.',
      },
      {
        title: 'Um projeto em evolução',
        description:
          'O Copiloto Financeiro é um projeto independente e continua sendo aprimorado a partir das necessidades de organização que fazem sentido para quem utiliza a aplicação.',
      },
      {
        title: 'Uma escolha consciente',
        description:
          'O aplicativo não acessa sua conta bancária para importar movimentações. As informações financeiras são cadastradas pelo próprio usuário, que pode consultar como seus dados são tratados na Política de Privacidade.',
      },
    ],
  },
];

export const FAQS = [
  {
    category: 'Sobre o aplicativo',
    question: 'O que é o Copiloto Financeiro?',
    answer:
      'É um aplicativo Android voltado ao controle financeiro pessoal e familiar. Ele reúne recursos para organizar receitas, despesas, cartões, contas, metas e patrimônio.',
  },
  {
    category: 'Sobre o aplicativo',
    question: 'O que posso organizar no aplicativo?',
    answer:
      'Você pode registrar e acompanhar receitas e despesas, organizar cartões e contas, acompanhar metas financeiras e registrar informações relacionadas ao patrimônio, de acordo com os recursos disponíveis no seu plano.',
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
      'Não. As informações financeiras utilizadas pelo aplicativo são cadastradas por você; o Copiloto não depende de acesso à sua conta bancária para buscar esses dados.',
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
      'Todos os planos duram 30 dias e incluem organização de tabelas e margem de lucro. O Pro permite até 2 membros e até 30 usos da IA Tamanduá; o Max até 6 membros e 100 usos; o Ultra tem membros ilimitados, até 300 usos, relatórios avançados, patrimônio histórico e simulador.',
  },
  {
    category: 'Planos e contratação',
    question: 'Qual é o preço final que vou pagar?',
    answer:
      'Os preços dos planos aparecem na vitrine e a Google Play apresenta o valor final antes de você confirmar a compra, junto das condições aplicáveis.',
  },
  {
    category: 'Planos e contratação',
    question: 'O que acontece quando meus 30 dias terminam?',
    answer:
      'O acesso pago termina ao final dos 30 dias contratados e não há renovação automática. Se quiser continuar usando o serviço, você poderá contratar novamente um período de acesso disponível no aplicativo.',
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
      'Os dados cadastrados no aplicativo são tratados para fornecer os recursos de organização financeira e familiar, manter a conta, sincronizar informações autorizadas entre membros e operar segurança, pagamentos e exclusão. A Política de Privacidade detalha as categorias de dados, finalidades e fornecedores envolvidos.',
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
