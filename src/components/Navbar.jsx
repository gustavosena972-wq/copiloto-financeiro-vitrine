import React, { useState } from 'react';
import { NAV_ITEMS, PLAY_STORE_URL } from '../data/content';

export function Navbar({ activeTab, onSelectTab }) {
  const [open, setOpen] = useState(false);

  const select = (id) => {
    setOpen(false);
    onSelectTab(id);
  };

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a href="#inicio" className="brand" onClick={(e) => { e.preventDefault(); select('inicio'); }}>
          <span className="brand-mark" aria-hidden="true">CF</span>
          <span className="brand-text">Copiloto Financeiro</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? '×' : '☰'}
        </button>

        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={activeTab === item.id ? 'page' : undefined}
              className={`nav-link ${activeTab === item.id ? 'is-active' : ''}`}
              onClick={() => select(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="nav-play">
          Baixar na Google Play
        </a>
      </div>
    </header>
  );
}
