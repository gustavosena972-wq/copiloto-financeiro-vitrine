import React, { useEffect, useState } from 'react';
import {
  ABOUT_SECTIONS,
  APP_FEATURES,
  FAQS,
  NAV_ITEMS,
  PLANS,
  PLAY_STORE_URL,
  RESOURCE_GROUPS,
  SECURITY_PILLARS,
} from './data/content';
import { Navbar } from './components/Navbar';
import { PlanCard } from './components/PlanCard';
import { Footer } from './components/Footer';

const VALID_TABS = new Set(NAV_ITEMS.map((item) => item.id));

function getInitialTab() {
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_TABS.has(hash) ? hash : 'inicio';
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="hero-lead">{text}</p>
      </div>
    </section>
  );
}

function SimpleSection({ title, text, children, tone = 'cream' }) {
  return (
    <section className={`section section-${tone}`}>
      <div className="container">
        {(title || text) && (
          <div className="section-head">
            {title && <h2>{title}</h2>}
            {text && <p>{text}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function FAQPage() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <PageIntro
        eyebrow="Dúvidas"
        title="Antes de escolher, tire suas dúvidas."
        text="Entenda como funcionam os planos, o cadastro manual, a privacidade e o acesso ao aplicativo."
      />
      <section className="section section-cream">
        <div className="container faq-accordion">
          {FAQS.map((faq, index) => (
            <div className="faq-row" key={faq.question}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={open === index}
                onClick={() => setOpen(open === index ? null : index)}
              >
                <span className="faq-marker">{open === index ? '▼' : '▶'}</span>
                <span>{faq.question}</span>
              </button>
              {open === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function SecurityPage() {
  return (
    <>
      <PageIntro
        eyebrow="Segurança"
        title="Você mantém o controle das informações."
        text="Os registros são feitos por você. Veja como os dados são armazenados e quais informações o aplicativo não acessa."
      />
      <section className="section section-cream">
        <div className="container stacked-content">
          <article>
            <h2>Você registra seus dados</h2>
            <p>Receitas, despesas e outros dados financeiros são inseridos por você. O aplicativo não importa movimentações bancárias.</p>
          </article>
          <article>
            <h2>Onde os dados ficam</h2>
            <p>A estrutura principal utiliza servidores em São Paulo, com infraestrutura alternativa no Reino Unido e nos Estados Unidos.</p>
          </article>
          <article>
            <h2>O que o app não acessa</h2>
            <p>O Copiloto não entra na sua conta bancária nem importa transações automaticamente.</p>
          </article>
          <p className="legal-note">Detalhe jurídico na <a href="privacidade.html">Política de Privacidade</a>.</p>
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
        title="Organize suas finanças em um só aplicativo."
        text="Registre receitas e despesas, acompanhe cartões e contas e organize metas e patrimônio. O Copiloto foi pensado para o controle pessoal e familiar no Android."
      />
      <section className="section section-cream">
        <div className="container about-copy">
          <p>O Copiloto reúne em um só lugar os registros que ajudam você a entender como o dinheiro entra, sai e é distribuído ao longo do mês.</p>
          <p>Você mantém os lançamentos sob seu controle: o aplicativo não precisa acessar sua conta bancária para organizar suas informações.</p>
          {ABOUT_SECTIONS.length > 0 && (
            <div className="about-source-details">
              {ABOUT_SECTIONS[0].items.slice(0, 2).map((item) => (
                <article key={item.title}>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function ResourcesPage() {
  const cards = [
    { title: 'Receitas e despesas', description: 'Registre o dinheiro que entrou e os gastos do período para acompanhar a movimentação do mês.' },
    { title: 'Cartões e contas', description: 'Reúna os cartões e as contas cadastrados e consulte os compromissos ligados a cada um.' },
    { title: 'Metas', description: 'Cadastre objetivos financeiros e acompanhe os valores que você reservou para cada um.' },
    { title: 'Resultado do mês', description: 'Compare receitas e despesas registradas para entender o saldo do período.' },
  ];

  return (
    <>
      <PageIntro
        eyebrow="Recursos"
        title="Entenda melhor como seu dinheiro é utilizado."
        text="Registre receitas e despesas, organize cartões e contas e acompanhe metas e patrimônio em um só lugar."
      />
      <section className="section section-cream">
        <div className="container">
          <div className="feature-grid">
            {cards.map((card, index) => (
              <article className={`feature-card ${index === 0 ? 'is-featured' : ''}`} key={card.title}>
                <h2>{card.title}</h2>
                <p>{card.description}</p>
              </article>
            ))}
          </div>

          <div className="app-example">
            <div className="app-example-label">EXEMPLO DE TELA</div>
            <h2>O mês</h2>
            <div className="app-example-row"><span>Salário</span><b>Entrada</b></div>
            <div className="app-example-row"><span>Mercado</span><b>Saída</b></div>
            <div className="app-example-row"><span>Aluguel</span><b>Saída</b></div>
            <div className="app-example-row"><span>Transporte</span><b>Saída</b></div>
          </div>

          <div className="resource-details">
            {RESOURCE_GROUPS.map((group) => (
              <article key={group.title}>
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function AppPage() {
  return (
    <>
      <PageIntro
        eyebrow="Android · Google Play"
        title="Veja como o Copiloto pode ajudar na sua rotina." 
        text="Conheça os recursos para registrar movimentações, organizar compromissos e acompanhar suas metas e seu patrimônio."
      />
      <section className="section section-cream">
        <div className="container">
          <a className="btn btn-primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Baixar na Play
          </a>

          <div className="app-page-heading">
            <h2>Organize cada parte da sua vida financeira</h2>
          </div>

          <div className="feature-grid">
            {APP_FEATURES.slice(0, 4).map((item, index) => (
              <article className={`feature-card ${index === 0 ? 'is-featured' : ''}`} key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="app-example">
            <div className="app-example-label">EXEMPLO DE TELA</div>
            <h2>O mês</h2>
            <div className="app-example-row"><span>Salário</span><b>Entrada</b></div>
            <div className="app-example-row"><span>Mercado</span><b>Saída</b></div>
            <div className="app-example-row"><span>Aluguel</span><b>Saída</b></div>
            <div className="app-example-row"><span>Transporte</span><b>Saída</b></div>
          </div>
        </div>
      </section>
    </>
  );
}

function PlansPage() {
  return (
    <>
      <PageIntro
        eyebrow="Planos"
        title="Um plano para cada tamanho de família."
        text="Todos oferecem 30 dias de acesso, sem renovação automática. Compare a quantidade de membros e os recursos de cada plano para escolher o que atende sua casa."
      />
      <section className="section section-cream">
        <div className="container plans-page-grid">
          {PLANS.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
        </div>
      </section>
    </>
  );
}

function HomePage({ onSelectTab }) {
  return (
    <>
      <section className="section section-cream home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Android · Google Play</span>
            <h1>Entenda melhor como seu dinheiro é utilizado.</h1>
            <p className="hero-lead">Registre receitas e despesas, organize cartões e contas e acompanhe metas e patrimônio em um só lugar, sem conectar sua conta bancária.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" >Baixar na Google Play</a>
              <button className="btn btn-secondary" type="button" onClick={() => onSelectTab('recursos')} >Ver recursos</button>
            </div>
          </div>
        </div>
      </section>

      <SimpleSection title="Organize cada parte da sua vida financeira" text="Acompanhe os registros do dia a dia e tenha mais contexto para suas decisões financeiras." tone="cream">
        <div className="feature-grid">
          <article className="feature-card is-featured"><h2>Receitas e despesas</h2><p>Registre entradas e gastos para acompanhar a movimentação financeira do mês.</p></article>
          <article className="feature-card"><h2>Cartões e contas</h2><p>Organize os compromissos cadastrados e consulte cada um com mais facilidade.</p></article>
          <article className="feature-card"><h2>Metas</h2><p>Defina objetivos e acompanhe os valores que você já reservou.</p></article>
          <article className="feature-card"><h2>Saldo do período</h2><p>Compare o que entrou e saiu para entender o resultado dos seus registros.</p></article>
        </div>

        <div className="app-example home-app-example">
          <div className="app-example-label">EXEMPLO DE TELA</div>
          <h2>O mês</h2>
          <div className="app-example-row"><span>Salário</span><b>Entrada</b></div>
          <div className="app-example-row"><span>Mercado</span><b>Saída</b></div>
          <div className="app-example-row"><span>Aluguel</span><b>Saída</b></div>
          <div className="app-example-row"><span>Transporte</span><b>Saída</b></div>
        </div>
      </SimpleSection>

      <section className="section section-cream">
        <div className="container">
          <div className="hero-actions"><button className="btn btn-primary" type="button" onClick={() => onSelectTab('planos')} >Ver planos</button></div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);

  useEffect(() => {
    const handleHashChange = () => setActiveTab(getInitialTab());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    window.history.replaceState(null, '', `#${tabId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />
      <main>
        {activeTab === 'inicio' && <HomePage onSelectTab={handleSelectTab} />}
        {activeTab === 'recursos' && <ResourcesPage />}
        {activeTab === 'app' && <AppPage />}
        {activeTab === 'planos' && <PlansPage />}
        {activeTab === 'seguranca' && <SecurityPage />}
        {activeTab === 'sobre' && <AboutPage />}
        {activeTab === 'duvidas' && <FAQPage />}
      </main>
      <Footer onSelectTab={handleSelectTab} />
    </div>
  );
}
