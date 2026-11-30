import React, { useEffect, useState } from 'react';
import {
  ABOUT_SECTIONS,
  APP_FEATURES,
  FAQS,
  NAV_ITEMS,
  PLAN_FAQ,
  PLANS,
  PLAY_STORE_URL,
  REASONS,
  RESOURCE_GROUPS,
  SECURITY_PILLARS,
  TOOLS,
} from './data/content';
import { Navbar } from './components/Navbar';
import { HeroPreview } from './components/HeroPreview';
import { PlanCard } from './components/PlanCard';
import { PlanRecommender } from './components/PlanRecommender';
import { Footer } from './components/Footer';

const VALID_TABS = new Set(NAV_ITEMS.map((item) => item.id));

const META = {
  inicio: [
    'Copiloto Financeiro — Controle financeiro pessoal e familiar',
    'Tenha mais clareza sobre sua vida financeira: receitas, despesas, cartões, contas, metas e patrimônio sem conectar sua conta bancária.',
  ],
  recursos: [
    'Recursos — Copiloto Financeiro',
    'Conheça as áreas do Copiloto para organizar receitas, despesas, cartões, contas, família, metas, patrimônio e relatórios.',
  ],
  app: [
    'App — Copiloto Financeiro',
    'Conheça o aplicativo Android, seus principais recursos e como começar pela Google Play.',
  ],
  planos: [
    'Planos — Copiloto Financeiro',
    'Compare Pro, Max e Ultra, os recursos de cada plano e os 30 dias de acesso sem renovação automática.',
  ],
  seguranca: [
    'Segurança — Copiloto Financeiro',
    'Entenda como o Copiloto trata os dados cadastrados e por que ele não acessa sua conta bancária.',
  ],
  sobre: [
    'Sobre — Copiloto Financeiro',
    'Conheça a proposta do Copiloto Financeiro e o projeto independente responsável pelo aplicativo.',
  ],
  duvidas: [
    'Central de dúvidas — Copiloto Financeiro',
    'Respostas sobre aplicativo, planos, família, IA Tamanduá, privacidade, contratação e acesso.',
  ],
};

function getInitialTab() {
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_TABS.has(hash) ? hash : 'inicio';
}

function updateMeta(tab) {
  const [title, description] = META[tab] ?? META.inicio;
  document.title = title;

  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = description;
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="hero-lead">{text}</p>
        </div>
      </div>
    </section>
  );
}

function AppShowcase() {
  return (
    <section className="section section-white">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Veja por dentro</span>
          <h2>Veja por dentro do Copiloto Financeiro.</h2>
          <p>
            Aqui você pode conhecer visualmente a experiência do aplicativo antes de
            baixar. Veja a tela inicial, a visão das finanças, cartões, contas e metas.
          </p>
        </div>

        <div className="app-preview">
          <div className="preview-top">
            <span>Copiloto Financeiro</span>
            <small>Visão geral</small>
          </div>

          <div className="app-panels">
            <div className="app-panel app-panel-main">
              <small>Saldo disponível</small>
              <strong>R$ 4.820,00</strong>
              <div className="panel-row">
                <span>Receitas</span>
                <b>R$ 7.500,00</b>
              </div>
              <div className="panel-row">
                <span>Despesas</span>
                <b>R$ 2.680,00</b>
              </div>
            </div>

            <div className="app-panel">
              <small>Despesas</small>
              <div className="bars">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <b>Este mês</b>
            </div>

            <div className="app-panel">
              <small>Cartões e contas</small>
              <div className="list-line">
                <span>Cartão principal</span>
                <b>R$ 840</b>
              </div>
              <div className="list-line">
                <span>Conta corrente</span>
                <b>R$ 2.410</b>
              </div>
            </div>

            <div className="app-panel">
              <small>Metas</small>
              <div className="goal">
                <span>Reserva</span>
                <b>68%</b>
              </div>
              <div className="goal-track"><span /></div>
              <div className="goal">
                <span>Viagem</span>
                <b>42%</b>
              </div>
              <div className="goal-track"><span /></div>
            </div>
          </div>

          <div className="app-nav">
            <span>Início</span>
            <span>Finanças</span>
            <span>Cartões</span>
            <span>Metas</span>
          </div>
        </div>

        <div className="hero-actions app-page-actions">
          <a className="btn btn-primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Baixar na Google Play
          </a>
        </div>
      </div>
    </section>
  );
}

function ResourcesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Recursos"
        title="Mais do que registrar: acompanhe sua vida financeira em um só lugar."
        text="Conheça a experiência do aplicativo e veja como cada área ajuda a organizar sua vida financeira: receitas, despesas, cartões, contas, família, metas e patrimônio."
      />

      <AppShowcase />

      <section className="section">
        <div className="container">
          {RESOURCE_GROUPS.map((group) => (
            <div className="content-group" key={group.title}>
              <div className="section-head">
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>

              <div className="reasons-grid">
                {group.items.map((item) => (
                  <article className="reason-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}

          <div className="cta-inline">
            <a className="btn btn-primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              Baixar e conhecer o app
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function AppPage({ onSelectTab }) {
  return (
    <>
      <PageIntro
        eyebrow="O aplicativo"
        title="Organize sua vida financeira dentro do Copiloto."
        text="Veja o que o aplicativo oferece, entenda como começar e baixe pela Google Play. Os planos e preços ficam concentrados na página de Planos."
      />

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <h2>O que você encontra no app</h2>
            <p>Receitas e despesas, cartões e contas, família, metas, patrimônio e relatórios reunidos para acompanhar sua organização financeira.</p>
          </div>

          <div className="reasons-grid">
            {APP_FEATURES.map((item) => (
              <article className="reason-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="compare-grid">
            <article className="compare-card">
              <h3>Quer ver o aplicativo por dentro?</h3>
              <p>Na página de Recursos você encontra a apresentação visual das principais áreas do Copiloto.</p>
              <button type="button" className="btn btn-secondary" onClick={() => onSelectTab('recursos')}>
                Ver recursos e telas
              </button>
            </article>

            <article className="compare-card">
              <h3>Quanto custa?</h3>
              <p>O Copiloto é pago e oferece Pro, Max e Ultra, todos com 30 dias de acesso e sem renovação automática.</p>
              <button type="button" className="btn btn-secondary" onClick={() => onSelectTab('planos')}>
                Comparar planos
              </button>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

function SecurityPage() {
  return (
    <>
      <PageIntro
        eyebrow="Segurança e privacidade"
        title="Saiba onde os dados ficam e como o serviço os trata."
        text="O Copiloto não acessa sua conta bancária. As informações financeiras usadas pelos recursos são cadastradas por você e tratadas para permitir o funcionamento do aplicativo."
      />

      <section className="section">
        <div className="container">
          <div className="reasons-grid">
            {SECURITY_PILLARS.map((pillar) => (
              <article key={pillar.title} className="reason-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>

          <div className="info-banner">
            <strong>Sobre transferências internacionais</strong>
            <span>
              A existência de infraestrutura fora do Brasil não significa que todos os
              dados sejam armazenados fora do país. A Política de Privacidade descreve
              as estruturas utilizadas e as regras aplicáveis às transferências
              internacionais.
            </span>
          </div>

          <div className="hero-actions app-page-actions">
            <a className="btn btn-secondary" href="privacidade.html">
              Ver Política de Privacidade
            </a>
            <a className="btn btn-secondary" href="excluir-conta.html">
              Excluir conta
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sobre"
        title="Um projeto independente para organizar a vida financeira."
        text="Conheça a proposta do Copiloto Financeiro e a pessoa responsável por seu desenvolvimento."
      />

      <section className="section section-white">
        <div className="container">
          {ABOUT_SECTIONS.map((section) => (
            <div className="content-group" key={section.title}>
              <div className="section-head">
                <span className="eyebrow">{section.eyebrow}</span>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </div>

              <div className="reasons-grid">
                {section.items.map((item) => (
                  <article className="reason-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function FAQPage() {
  const categories = [...new Set(FAQS.map((faq) => faq.category))];

  return (
    <>
      <PageIntro
        eyebrow="Central de dúvidas"
        title="Perguntas e respostas sobre o Copiloto Financeiro."
        text="Reunimos as principais dúvidas sobre o aplicativo, planos, uso familiar, privacidade e contratação para ajudar você a entender o produto antes de começar."
      />

      <section className="section">
        <div className="container">
          <div className="faq-list">
            {categories.map((category) => (
              <div className="content-group faq-group" key={category}>
                <div className="section-head">
                  <h2>{category}</h2>
                </div>

                <div className="faq-list">
                  {FAQS.filter((faq) => faq.category === category).map((faq) => (
                    <article key={faq.question} className="faq-item">
                      <h3>{faq.question}</h3>
                      <p>{faq.answer}</p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function PlansPage() {
  return (
    <section className="section section-cream">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Planos e ferramentas</span>
          <h2>Escolha o acesso que combina com o tamanho da família e o uso da IA.</h2>
          <p>
            Todos os planos incluem organização financeira, tabelas e margem de lucro.
            O que muda é o número de membros e o limite da IA Tamanduá. Cada contratação
            vale 30 dias, sem renovação automática, pela Google Play.
          </p>
        </div>

        <PlanRecommender />

        <div className="plans-grid">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="plans-support-grid">
          {PLAN_FAQ.map((item) => (
            <article className="reason-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="info-banner">
          <strong>Sobre a cota da IA Tamanduá</strong>
          <span>
            Pro: 30 usos. Max: 100. Ultra: 300. Se a cota acabar antes dos 30 dias,
            apenas a IA fica pausada — o restante do aplicativo continua funcionando normalmente.
          </span>
        </div>
      </div>
    </section>
  );
}

function HomePage({ onSelectTab }) {
  return (
    <>
      <section className="section section-cream hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Controle financeiro pessoal e familiar</span>
            <h1>Tenha mais clareza sobre sua vida financeira.</h1>
            <p className="hero-lead">
              Veja para onde seu dinheiro está indo e mantenha receitas, despesas,
              cartões, contas, metas e patrimônio reunidos para você acompanhar o que
              está acontecendo e tomar decisões com mais clareza — sem conectar sua
              conta bancária.
            </p>

            <div className="hero-actions">
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Baixar na Google Play
              </a>
              <button type="button" className="btn btn-secondary" onClick={() => onSelectTab('app')}>
                Conhecer o aplicativo
              </button>
            </div>
          </div>

          <HeroPreview />
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Por que escolher o Copiloto</span>
            <h2>Menos informação espalhada. Mais clareza para organizar o mês.</h2>
            <p>
              O Copiloto foi pensado para transformar vários registros financeiros em
              uma visão mais simples do que entra, do que sai e do que você quer alcançar.
            </p>
          </div>

          <div className="reasons-grid">
            {REASONS.map((reason) => (
              <article key={reason.title} className="reason-card">
                <span className="reason-tag">{reason.tag}</span>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </article>
            ))}
          </div>

          <div className="hero-actions app-page-actions">
            <button type="button" className="btn btn-secondary" onClick={() => onSelectTab('recursos')}>
              Ver o aplicativo por dentro
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onSelectTab('planos')}>
              Conhecer os planos
            </button>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Ferramentas nos planos</span>
            <h2>Tabelas, margem de lucro e IA Tamanduá com limite por plano.</h2>
            <p>
              Além de receitas, despesas, cartões, contas, metas e patrimônio, o Copiloto
              inclui ferramentas para organizar e interpretar o que você cadastrou. A cota
              da IA sobe do Pro ao Ultra.
            </p>
          </div>

          <div className="reasons-grid">
            {TOOLS.map((tool) => (
              <article key={tool.title} className="reason-card">
                <span className="reason-tag">{tool.tag}</span>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </article>
            ))}
          </div>

          <div className="hero-actions app-page-actions">
            <button type="button" className="btn btn-primary" onClick={() => onSelectTab('planos')}>
              Ver planos e limites
            </button>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Como começar</span>
            <h2>Você escolhe o plano, baixa o app e começa a organizar.</h2>
            <p>
              O caminho é simples: escolha o acesso que combina com sua família e conheça
              os recursos diretamente no aplicativo.
            </p>
          </div>

          <div className="reasons-grid">
            <article className="reason-card">
              <span className="reason-tag">01</span>
              <h3>Escolha seu acesso</h3>
              <p>Compare Pro, Max e Ultra de acordo com a quantidade de membros e os recursos que você precisa.</p>
            </article>
            <article className="reason-card">
              <span className="reason-tag">02</span>
              <h3>Baixe pela Google Play</h3>
              <p>O aplicativo é Android e a contratação é processada pela Google Play.</p>
            </article>
            <article className="reason-card">
              <span className="reason-tag">03</span>
              <h3>Comece sua organização</h3>
              <p>Cadastre suas informações e acompanhe sua vida financeira dentro do Copiloto.</p>
            </article>
          </div>

          <div className="hero-actions app-page-actions">
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Baixar na Google Play
            </a>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Segurança e privacidade</span>
            <h2>Clareza também significa saber como seus dados são tratados.</h2>
            <p>
              Você cadastra as informações no aplicativo e pode consultar os detalhes
              sobre tratamento, armazenamento e seus direitos antes de começar.
            </p>
          </div>

          <div className="reasons-grid">
            <article className="reason-card">
              <h3>Você cadastra as informações</h3>
              <p>As receitas, despesas e demais informações financeiras utilizadas no aplicativo são inseridas por você.</p>
            </article>
            <article className="reason-card">
              <h3>Sem conexão bancária</h3>
              <p>O Copiloto não se conecta à sua conta para importar automaticamente suas movimentações.</p>
            </article>
            <article className="reason-card">
              <h3>Entenda o tratamento dos dados</h3>
              <p>A Política de Privacidade apresenta as informações tratadas, as finalidades de uso e os prestadores envolvidos na operação.</p>
            </article>
            <article className="reason-card">
              <h3>Consulte seus direitos</h3>
              <p>Saiba como solicitar informações e conhecer os procedimentos relacionados aos seus dados e à sua conta.</p>
            </article>
          </div>

          <div className="hero-actions app-page-actions">
            <a className="btn btn-secondary" href="privacidade.html">
              Ler a Política de Privacidade
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);

  useEffect(() => {
    const handleHashChange = () => {
      const tab = getInitialTab();
      setActiveTab(tab);
      updateMeta(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    updateMeta(activeTab);
    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activeTab]);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    window.history.replaceState(null, '', `#${tabId}`);
    updateMeta(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

      <main>
        {activeTab === 'inicio' && <HomePage onSelectTab={handleSelectTab} />}
        {activeTab === 'recursos' && <ResourcesPage />}
        {activeTab === 'app' && <AppPage onSelectTab={handleSelectTab} />}
        {activeTab === 'planos' && <PlansPage />}
        {activeTab === 'seguranca' && <SecurityPage />}
        {activeTab === 'sobre' && <AboutPage />}
        {activeTab === 'duvidas' && <FAQPage />}

        {activeTab !== 'inicio' && (
          <section className="section section-dark cta-banner">
            <div className="container cta-banner-inner">
              <div>
                <span className="eyebrow eyebrow-light">Disponível para Android</span>
                <h2>Baixe o Copiloto Financeiro</h2>
                <p>Escolha seu plano e tenha controle dos seus números por 30 dias.</p>
              </div>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                Baixar na Google Play
              </a>
            </div>
          </section>
        )}
      </main>

      <Footer onSelectTab={handleSelectTab} />
    </div>
  );
}
