import React, { useEffect, useState } from 'react';
import {
  APP_FEATURES,
  FAQS,
  NAV_ITEMS,
  PLANS,
  PLAY_STORE_URL,
} from './data/content';
import { Navbar } from './components/Navbar';
import { PlanCard } from './components/PlanCard';
import { Footer } from './components/Footer';

const VALID_TABS = new Set(NAV_ITEMS.map((item) => item.id));

function getInitialTab() {
  const hash = window.location.hash.replace('#', '').trim();
  return hash === 'excluir-conta' ? hash : VALID_TABS.has(hash) ? hash : 'inicio';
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

function AccountDeletionPage() {
  return (
    <>
      <PageIntro
        eyebrow="Conta e privacidade"
        title="Solicitação de exclusão de conta"
        text="Veja como solicitar a exclusão da sua conta e entenda o que acontece com os dados associados ao Copiloto Financeiro."
      />
      <section className="section section-cream account-deletion-section">
        <div className="container account-deletion-content">
          <div className="account-deletion-panel">
            <span className="account-deletion-label">Solicitação de exclusão</span>
            <h2>Você pode iniciar o processo pelo aplicativo.</h2>
            <p>Acesse <strong>Conta e privacidade</strong> no Copiloto Financeiro e siga as instruções para excluir sua conta. Se não conseguir acessar o aplicativo, entre em contato pelo e-mail de suporte.</p>
            <a
              className="btn btn-primary"
              href="mailto:gustavosena972@gmail.com?subject=Solicita%C3%A7%C3%A3o%20de%20exclus%C3%A3o%20de%20conta"
            >
              Solicitar por e-mail
            </a>
          </div>

          <article className="account-deletion-block">
            <h2>1. Como fazer o pedido</h2>
            <ol>
              <li>Abra o Copiloto Financeiro e acesse <strong>Conta e privacidade</strong>.</li>
              <li>Escolha a opção de exclusão de conta e siga as instruções exibidas pelo aplicativo.</li>
              <li>Se não conseguir acessar o aplicativo, envie um pedido para <a href="mailto:gustavosena972@gmail.com">gustavosena972@gmail.com</a>.</li>
            </ol>
            <p>Não envie senha, código de recuperação, dados bancários ou documentos por canais não solicitados.</p>
          </article>

          <article className="account-deletion-block">
            <h2>2. O que será excluído</h2>
            <p>Após a verificação e conclusão do pedido, a conta de autenticação, o vínculo individual e os dados pessoais que não precisem ser mantidos serão excluídos ou desvinculados, conforme a estrutura do serviço. Se a conta for a única integrante da família, os dados da família também poderão ser excluídos. Dados compartilhados necessários para os demais integrantes poderão permanecer associados à família sem manter o acesso da pessoa que solicitou a exclusão.</p>
          </article>

          <article className="account-deletion-block">
            <h2>3. Prazo e retenção</h2>
            <p>O pedido será analisado e processado em até 30 dias após a confirmação da identidade, salvo necessidade justificada de prazo adicional, que será comunicada ao solicitante. Informações que precisem ser mantidas para cumprir obrigações legais, prevenir fraude, resolver disputas ou proteger direitos poderão ser retidas pelo período permitido. Cópias de segurança podem levar um período limitado para expirar e não serão usadas para fins incompatíveis com a retenção.</p>
          </article>

          <article className="account-deletion-block">
            <h2>4. Compras pela Google Play</h2>
            <p>A exclusão da conta no Copiloto não substitui o gerenciamento de compras ou pagamentos na Google Play. Consulte a própria loja para informações sobre o histórico de compras e as opções disponíveis na sua conta Google.</p>
          </article>

          <article className="account-deletion-block">
            <h2>5. Contato</h2>
            <p>Em caso de dúvidas sobre o pedido, entre em contato com o responsável operacional pelo endereço <a href="mailto:gustavosena972@gmail.com">gustavosena972@gmail.com</a>.</p>
          </article>

          <p className="account-deletion-note">Nunca envie sua senha ou código de recuperação ao suporte. Esses dados não são necessários para receber uma solicitação de exclusão.</p>
          <div className="account-deletion-links">
            <a href="privacidade.html">Política de Privacidade</a>
            <a href="termos.html">Termos de Uso</a>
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

    </>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const isAccountDeletionPage = activeTab === 'excluir-conta';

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
        {isAccountDeletionPage ? <AccountDeletionPage /> : <>
        {activeTab === 'inicio' && <HomePage onSelectTab={handleSelectTab} />}
        {activeTab === 'app' && <AppPage />}
        {activeTab === 'planos' && <PlansPage />}
        {activeTab === 'duvidas' && <FAQPage />}
        </>}
      </main>
      <Footer onSelectTab={handleSelectTab} />
    </div>
  );
}
