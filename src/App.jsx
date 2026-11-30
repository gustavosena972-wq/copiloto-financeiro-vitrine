import React, { useEffect, useState } from 'react';
import {
  ABOUT_SECTIONS,
  APP_FEATURES,
  FAQS,
  NAV_ITEMS,
  PLANS,
  PLAY_STORE_URL,
  REASONS,
  RESOURCE_GROUPS,
  SECURITY_PILLARS,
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
    'Organize receitas, despesas, cartões, contas, metas e patrimônio em um só lugar.',
  ],
  recursos: [
    'Recursos — Copiloto Financeiro',
    'Conheça os recursos do Copiloto Financeiro para organizar sua vida financeira pessoal e familiar.',
  ],
  app: [
    'App — Copiloto Financeiro',
    'Conheça o aplicativo Android, seus principais recursos e como começar.',
  ],
  planos: [
    'Planos — Copiloto Financeiro',
    'Compare os planos Pro, Max e Ultra e seus 30 dias de acesso.',
  ],
  seguranca: [
    'Segurança — Copiloto Financeiro',
    'Entenda como o Copiloto trata e protege as informações cadastradas no aplicativo.',
  ],
  sobre: [
    'Sobre — Copiloto Financeiro',
    'Conheça a proposta do Copiloto Financeiro e o projeto independente por trás do aplicativo.',
  ],
  duvidas: [
    'Central de dúvidas — Copiloto Financeiro',
    'Respostas sobre aplicativo, planos, família, privacidade, contratação e uso do Copiloto.',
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
          <span className="eyebrow">Conheça o aplicativo</span>
          <h2>Veja por dentro do Copiloto Financeiro.</h2>
          <p>Uma apresentação visual da experiência antes de baixar o aplicativo.</p>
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
      </div>
    </section>
  );
}

function ResourcesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Recursos do aplicativo"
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
            <p>Recursos reunidos para acompanhar sua organização financeira.</p>
          </div>

          <div className="reasons-grid">
            {APP_FEATURES.map((item) => (
              <article className="reason-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="hero-actions app-page-actions">
            <a
              className="btn btn-primary"
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Baixar na Google Play
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onSelectTab('recursos')}
            >
              Ver recursos e telas
            </button>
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
        title="Seus dados financeiros nunca passam por conexão bancária."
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
            <strong>Onde os dados ficam</strong>
            <span>
              A estrutura principal está configurada no Supabase em São Paulo, Brasil.
              A arquitetura também utiliza infraestrutura alternativa no Reino Unido e
              nos Estados Unidos para continuidade do serviço.
            </span>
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

              {section.items && (
                <div className="reasons-grid">
                  {section.items.map((item) => (
                    <article className="reason-card" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function FAQPage() {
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
            {FAQS.map((faq) => (
              <article key={faq.question} className="faq-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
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
          <span className="eyebrow">Escolha no aplicativo Android</span>
          <h2>Planos de 30 dias sem renovação automática</h2>
          <p>
            A contratação é feita dentro do Copiloto Financeiro pela Google Play,
            liberando 30 dias corridos de acesso sem cobrança recorrente ao final do período.
          </p>
        </div>

        <PlanRecommender />

        <div className="plans-grid">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="info-banner">
          <strong>Sobre a cota da IA Tamanduá:</strong>
          <span>
            Cada plano inclui uma cota de consultas à IA Tamanduá (30 no Pro, 100 no Max
            e 300 no Ultra). Se a cota acabar antes dos 30 dias, apenas a IA fica pausada —
            todo o restante do aplicativo continua funcionando normalmente.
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
            <span className="eyebrow">Exclusivo para Android • Google Play</span>
            <h1>Controle financeiro pessoal e familiar sem conectar seu banco.</h1>
            <p className="hero-lead">
              Organize receitas, despesas, cartões, contas, metas e patrimônio com
              registro 100% manual, tabelas diretas e o apoio da IA Tamanduá — pagando
              apenas pelos 30 dias que usar, sem renovação automática.
            </p>

            <div className="hero-actions">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Baixar na Google Play
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onSelectTab('planos')}
              >
                Ver planos de 30 dias
              </button>
            </div>

            <p className="hero-trust">
              Sem Open Finance • Sem senhas bancárias • Sem assinatura recorrente
            </p>
          </div>

          <HeroPreview />
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Como funciona na prática</span>
            <h2>Feito para quem quer clareza, não burocracia</h2>
            <p>
              Cada recurso do Copiloto Financeiro foi desenhado para manter o controle
              na sua mão sem depender de integrações bancárias.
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
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Planos e valores transparentes</span>
            <h2>Pague apenas pelos 30 dias que usar</h2>
            <p>
              Sem assinatura que renova sozinha. Todos os planos liberam o controle
              completo de receitas, despesas, cartões, contas, metas e patrimônio —
              sem conectar seu banco. Você escolhe entre Pro, Max ou Ultra conforme
              o número de pessoas da casa e a quantidade de consultas na IA Tamanduá.
            </p>
          </div>

          <PlanRecommender />

          <div className="plans-grid">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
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
                <p>
                  Escolha seu plano e tenha controle dos seus números por 30 dias.
                </p>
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