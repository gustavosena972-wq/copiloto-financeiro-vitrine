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
        title="Respostas curtas."
        text="Preço, banco, acesso e exclusão, sem rodeio."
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
        title="Seus números ficam onde você colocou."
        text="Linguagem direta: o que o app guarda, onde, e o que ele não acessa."
      />
      <section className="section section-cream">
        <div className="container stacked-content">
          <article>
            <h2>Você cadastra</h2>
            <p>Receitas, despesas e o resto entram pelo app. Nada vem do banco.</p>
          </article>
          <article>
            <h2>Onde fica</h2>
            <p>Servidores na região de São Paulo. Há infraestrutura alternativa no Reino Unido e nos EUA.</p>
          </article>
          <article>
            <h2>O que não faz</h2>
            <p>Não lê a conta bancária e não publica nota de loja que ainda não existe.</p>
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
        title="Um app Android para organizar o mês."
        text="Controle pessoal e familiar. Você cadastra receitas, despesas, cartões, contas, metas e patrimônio. Não há versão web."
      />
      <section className="section section-cream">
        <div className="container about-copy">
          <p>A pergunta da vitrine é prática: para onde o dinheiro está indo. A resposta vem do que a pessoa lança, não de uma conexão com o banco.</p>
          <p>A história de quem faz o app fica para quando houver o que contar. Aqui o foco é o uso.</p>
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
    { title: 'O mês', description: 'O que entrou e o que saiu, na ordem em que você lançou.' },
    { title: 'Cartões e contas', description: 'Cada compromisso que você cadastrou, separado por onde ele está.' },
    { title: 'Metas', description: 'Um objetivo ao lado do que já foi separado para ele.' },
    { title: 'Margem', description: 'Entradas e saídas do período, para ver o que sobrou.' },
  ];

  return (
    <>
      <PageIntro
        eyebrow="Recursos"
        title="Para onde o seu dinheiro está indo?"
        text="Um lugar para o mês da casa: receitas, despesas, cartões, contas, metas e patrimônio."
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
        title="Para onde o seu dinheiro está indo?"
        text="Um lugar para o mês da casa: receitas, despesas, cartões, contas, metas e patrimônio."
      />
      <section className="section section-cream">
        <div className="container">
          <a className="btn btn-primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Baixar na Play
          </a>

          <div className="app-page-heading">
            <h2>Olhe uma parte de cada vez</h2>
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
        title="Escolha pelo tamanho da casa."
        text="30 dias na Google Play, sem renovar sozinho. Pro para duas pessoas, Max para a família, Ultra quando a casa inteira entra."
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
            <h1>Para onde o seu dinheiro está indo?</h1>
            <p className="hero-lead">Um lugar para o mês da casa: receitas, despesas, cartões, contas, metas e patrimônio.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Baixar na Play</a>
              <button className="btn btn-secondary" type="button" onClick={() => onSelectTab('recursos')}>Conhecer o app</button>
            </div>
          </div>
        </div>
      </section>

      <SimpleSection title="Olhe uma parte de cada vez" text="Cada área responde a uma pergunta simples do mês." tone="cream">
        <div className="feature-grid">
          <article className="feature-card is-featured"><h2>O mês</h2><p>O que entrou e o que saiu, na ordem em que você lançou.</p></article>
          <article className="feature-card"><h2>Cartões e contas</h2><p>Cada compromisso que você cadastrou, separado por onde ele está.</p></article>
          <article className="feature-card"><h2>Metas</h2><p>Um objetivo ao lado do que já foi separado para ele.</p></article>
          <article className="feature-card"><h2>Margem</h2><p>Entradas e saídas do período, para ver o que sobrou.</p></article>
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
          <div className="hero-actions"><button className="btn btn-primary" type="button" onClick={() => onSelectTab('planos')}>Escolher plano</button></div>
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
