import React from 'react';
import { PLAY_STORE_URL } from '../data/content';

export function PlanCard({ plan }) {
  return (
    <article className={`plan-card ${plan.featured ? 'is-featured' : ''}`}>
      <div>
        <div className="plan-header-row">
          <h2 className="plan-name">{plan.name}</h2>
        </div>
        <div className="plan-price">{plan.price}</div>
        <p className="plan-audience">{plan.audience}</p>
        <p className="plan-ai">{plan.highlights.find((item) => item.startsWith('IA Tamanduá')) || 'IA Tamanduá incluída no ciclo de 30 dias'}</p>
        <ul className="plan-features">
          {plan.highlights.filter((item) => !item.startsWith('IA Tamanduá')).slice(0, 4).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-plan">
        Escolher na Play
      </a>
    </article>
  );
}
