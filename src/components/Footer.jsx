import React from 'react';
import { NAV_ITEMS } from '../data/content';

export function Footer({ onSelectTab }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <nav className="footer-links" aria-label="Navegação secundária">
          {NAV_ITEMS.map((item) => item.id === 'seguranca' ? (
            <a key={item.id} href="privacidade.html" className="footer-link-btn">
              {item.label}
            </a>
          ) : (
            <button
              key={item.id}
              type="button"
              className="footer-link-btn"
              onClick={() => onSelectTab(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a href="privacidade.html" className="footer-link-btn">Privacidade</a>
          <a href="termos.html" className="footer-link-btn">Termos</a>
          <a href="excluir-conta.html" className="footer-link-btn">Excluir conta</a>
        </nav>
      </div>
    </footer>
  );
}
