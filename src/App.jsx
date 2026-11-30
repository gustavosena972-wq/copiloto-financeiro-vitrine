import React, { useEffect, useState } from 'react';
import { FAQS, NAV_ITEMS, PLANS, PLAY_STORE_URL, REASONS, SECURITY_PILLARS, RESOURCE_GROUPS, ABOUT_SECTIONS, APP_FEATURES } from './data/content';
import { Navbar } from './components/Navbar';
import { PlanCard } from './components/PlanCard';
import { PlanRecommender } from './components/PlanRecommender';
import { Footer } from './components/Footer';

const VALID_TABS = new Set(NAV_ITEMS.map((item) => item.id));

const VIEWS = [
  { id: 'mes', title: 'O mês', text: 'O que entrou e o que saiu, na ordem em que você lançou.', rows: [['Salário', 'Entrada'], ['Mercado', 'Saída'], ['Aluguel', 'Saída'], ['Transporte', 'Saída']] },
  { id: 'cartoes', title: 'Cartões e contas', text: 'Cada compromisso que você cadastrou, separado por onde ele está.', rows: [['Cartão da casa', 'Fatura'], ['Conta principal', 'Conta'], ['Cartão do mercado', 'Fatura'], ['Reserva', 'Conta']] },
  { id: 'metas', title: 'Metas', text: 'Um objetivo ao lado do que já foi separado para ele.', rows: [['Reserva do mês', 'Em andamento'], ['Viagem', 'Em andamento'], ['Troca do celular', 'Começando'], ['Fundo da casa', 'Em andamento']] },
  { id: 'margem', title: 'Margem', text: 'Entradas e saídas do período, para ver o que sobrou.', rows: [['Entradas', 'Período'], ['Saídas', 'Período'], ['Margem', 'Resultado'], ['Em aberto', 'A lançar']] },
];

function getInitialTab() {
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_TABS.has(hash) ? hash : 'inicio';
}

const META = {
  inicio: ['Copiloto Financeiro — Controle financeiro pessoal e familiar', 'Organize receitas, despesas, cartões, contas, metas e patrimônio em um só lugar.'],
  recursos: ['Recursos — Copiloto Financeiro', 'Conheça os recursos do Copiloto Financeiro para organizar sua vida financeira pessoal e familiar.'],
  app: ['App — Copiloto Financeiro', 'Conheça o aplicativo Android, seus principais recursos e como começar.'],
  planos: ['Planos — Copiloto Financeiro', 'Compare os planos Pro, Max e Ultra e seus 30 dias de acesso.'],
  seguranca: ['Segurança — Copiloto Financeiro', 'Entenda como o Copiloto trata e protege as informações cadastradas no aplicativo.'],
  sobre: ['Sobre — Copiloto Financeiro', 'Conheça a proposta do Copiloto Financeiro e o projeto independente por trás do aplicativo.'],
  duvidas: ['Central de dúvidas — Copiloto Financeiro', 'Respostas sobre aplicativo, planos, família, privacidade, contratação e uso do Copiloto.'],
};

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
          <span className="eyebrow">CONHEÇA O APLICATIVO</span>
          <h2>Veja por dentro do Copiloto Financeiro.</h2>
          <p>Uma apresentação visual da experiência antes de baixar o aplicativo.</p>
        </div>
        <div className="app-preview">
          <div className="preview-top"><span>Copiloto Financeiro</span><small>Visão geral</small></div>
          <div className="app-panels">
            <div className="app-panel app-panel-main"><small>Saldo disponível</small><strong>R$ 4.820,00</strong><div className="panel-row"><span>Receitas</span><b>R$ 7.500,00</b></div><div className="panel-row"><span>Despesas</span><b>R$ 2.680,00</b></div></div>
            <div className="app-panel"><small>Despesas</small><div className="bars"><i/><i/><i/><i/><i/></div><b>Este mês</b></div>
            <div className="app-panel"><small>Cartões e contas</small><div className="list-line"><span>Cartão principal</span><b>R$ 840</b></div><div className="list-line"><span>Conta corrente</span><b>R$ 2.410</b></div></div>
            <div className="app-panel"><small>Metas</small><div className="goal"><span>Reserva</span><b>68%</b></div><div className="goal-track"><span/></div><div className="goal"><span>Viagem</span><b>42%</b></div><div className="goal-track"><span/></div></div>
          </div>
          <div className="app-nav"><span>Início</span><span>Finanças</span><span>Cartões</span><span>Metas</span></div>
        </div>
      </div>
    </section>
  );
}

function ResourcesPage() {
  return (
    <>
      <PageIntro eyebrow="RECURSOS DO APLICATIVO" title="Mais do que registrar: acompanhe sua vida financeira em um só lugar." text="Conheça a experiência do aplicativo e veja como cada área ajuda a organizar sua vida financeira: receitas, despesas, cartões, contas, família, metas e patrimônio." />
      <AppShowcase />
      <section className="section">
        <div className="container">
          {RESOURCE_GROUPS.map((group) => (
            <div className="content-group" key={group.title}>
              <div className="section-head"><h2>{group.title}</h2><p>{group.description}</p></div>
              <div className="reasons-grid">{group.items.map((item) => <article className="reason-card" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function AppPage() {
  return (
    <>
      <PageIntro eyebrow="O APLICATIVO" title="Organize sua vida financeira dentro do Copiloto." text="Veja o que o aplicativo oferece, entenda como começar e baixe pela Google Play. Os planos e preços ficam concentrados na página de Planos." />
      <section className="section section-white">
        <div className="container">
          <div className="section-head"><h2>O que você encontra no app</h2><p>Recursos reunidos para acompanhar sua organização financeira.</p></div>
          <div className="reasons-grid">{APP_FEATURES.map((item) => <article className="reason-card" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
          <div className="hero-actions app-page-actions"><a className="btn btn-primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Baixar na Google Play</a><button className="btn btn-secondary" onClick={() => window.location.hash = 'recursos'}>Ver recursos e telas</button></div>
        </div>
      </section>
    </>
  );
}

function SecurityPage() {
  return (
    <>
      <PageIntro eyebrow="SEGURANÇA E PRIVACIDADE" title="Seus dados financeiros nunca passam por conexão bancária." text="O Copiloto não acessa sua conta bancária. As informações financeiras usadas pelos recursos são cadastradas por você e tratadas para permitir o funcionamento do aplicativo." />
      <section className="section">
        <div className="container">
          <div className="reasons-grid">{SECURITY_PILLARS.map((pillar) => <article key={pillar.title} className="reason-card"><h3>{pillar.title}</h3><p>{pillar.description}</p></article>)}</div>
          <div className="info-banner"><strong>Onde os dados ficam</strong><span>A estrutura principal está configurada no Supabase em São Paulo, Brasil. A arquitetura também utiliza infraestrutura alternativa no Reino Unido e nos Estados Unidos para continuidade do serviço.</span></div>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="SOBRE" title="Um projeto independente para organizar a vida financeira." text="Conheça a proposta do Copiloto Financeiro e a pessoa responsável por seu desenvolvimento." />
      <section className="section section-white">
        <div className="container">
          {ABOUT_SECTIONS.map((section) => (
            <div className="content-group" key={section.title}>
              <div className="section-head"><span className="eyebrow">{section.eyebrow}</span><h2>{section.title}</h2><p>{section.description}</p></div>
              {section.items && <div className="reasons-grid">{section.items.map((item) => <article className="reason-card" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>}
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
      <PageIntro eyebrow="CENTRAL DE DÚVIDAS" title="Perguntas e respostas sobre o Copiloto Financeiro." text="Reunimos as principais dúvidas sobre o aplicativo, planos, uso familiar, privacidade e contratação para ajudar você a entender o produto antes de começar." />
      <section className="section">
        <div className="container"><div className="faq-list">{FAQS.map((faq) => <article key={faq.question} className="faq-item"><h3>{faq.question}</h3><p>{faq.answer}</p></article>)}</div></div>
      </section>
    </>
  );
}

function PlansPage() {
  return (
    <section className="section section-cream">
      <div className="container">
        <div className="section-head"><span className="eyebrow">ESCOLHA NO APLICATIVO ANDROID</span><h2>Planos de 30 dias sem renovação automática</h2><p>A contratação é feita dentro do Copiloto Financeiro pela Google Play, liberando 30 dias corridos de acesso sem cobrança recorrente ao final do período.</p></div>
        <PlanRecommender />
        <div className="plans-grid">{PLANS.map((plan) => <PlanCard key={plan.id} plan={plan} />)}</div>
      </div>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);

  useEffect(() => {
    const onHashChange = () => {
      const tab = getInitialTab();
      setActiveTab(tab);
      updateMeta(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    updateMeta(activeTab);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [activeTab]);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    window.history.replaceState(null, '', `#${tabId}`);
    updateMeta(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />
      <main>
        {activeTab === 'inicio' && (
          <>
            <section className="hero-section">
              <div className="container hero-grid">
                <div className="hero-copy">
                  <p className="eyebrow">ANDROID · GOOGLE PLAY</p>
                  <h1>Para onde o seu dinheiro está indo?</h1>
                  <p className="hero-lead">Um lugar para o mês da casa: receitas, despesas, cartões, contas, metas e patrimônio.</p>
                  <div className="hero-actions"><a className="btn btn-primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Baixar na Google Play</a><button className="btn btn-secondary" onClick={() => handleSelectTab('recursos')}>Conhecer o app</button></div>
                  <p className="hero-trust">Registro manual · Sem conexão bancária · Acesso por 30 dias</p>
                </div>
                <div className="hero-card">
                  <div className="hero-card-header"><span className="pill-badge">Visão do mês</span><span className="hero-card-cycle">Exemplo</span></div>
                  <div className="metric-box"><span className="metric-label">Saldo disponível</span><div className="metric-row"><strong className="metric-value">R$ 4.820,00</strong><span className="metric-status">Em acompanhamento</span></div><p className="metric-caption">Entradas, saídas e compromissos reunidos em uma visão simples.</p></div>
                  <div className="preview-list">{VIEWS.slice(0, 3).map((item) => <div className="preview-item" key={item.id}><div><strong>{item.title}</strong><span>{item.text}</span></div><span className="check-tag blue">Ver</span></div>)}</div>
                </div>
              </div>
            </section>
            <section className="section section-white">
              <div className="container"><div className="section-head"><span className="eyebrow">POR QUE USAR</span><h2>Uma estrutura para acompanhar o dinheiro sem transformar tudo em planilha.</h2><p>O Copiloto foi pensado para organizar registros do dia a dia e dar contexto às decisões financeiras.</p></div><div className="reasons-grid">{REASONS.map((reason) => <article className="reason-card" key={reason.title}><span className="reason-tag">{reason.tag}</span><h3>{reason.title}</h3><p>{reason.description}</p></article>)}</div></div>
            </section>
          </>
        )}
        {activeTab === 'recursos' && <ResourcesPage />}
        {activeTab === 'app' && <AppPage />}
        {activeTab === 'planos' && <PlansPage />}
        {activeTab === 'seguranca' && <SecurityPage />}
        {activeTab === 'sobre' && <AboutPage />}
        {activeTab === 'duvidas' && <FAQPage />}
        {activeTab !== 'inicio' && <section className="section section-dark cta-banner"><div className="container cta-banner-inner"><div><span className="eyebrow eyebrow-light">DISPONÍVEL PARA ANDROID</span><h2>Baixe o Copiloto Financeiro</h2><p>Escolha seu plano e tenha controle dos seus números por 30 dias.</p></div><a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-accent">Baixar na Google Play</a></div></section>}
      </main>
      <Footer onSelectTab={handleSelectTab} />
    </div>
  );
}
