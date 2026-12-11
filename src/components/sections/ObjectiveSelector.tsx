import React, { useState } from 'react';
import { CheckCircle2, Clock, MessageCircle, Sparkles } from 'lucide-react';
import { objectivesData } from '../../data/clinicData';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import './ObjectiveSelector.css';

export function ObjectiveSelector() {
  const [activeId, setActiveId] = useState(objectivesData[0].id);
  const { ref, isVisible } = useScrollReveal();

  const currentObjective =
    objectivesData.find((item) => item.id === activeId) || objectivesData[0];

  return (
    <section
      id="objetivos"
      ref={ref}
      className={`objectives reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          eyebrow="Protocolo Sob Medida"
          title="Qual é o seu objetivo hoje?"
          subtitle="Selecione o que você deseja priorizar para descobrir o protocolo facial indicado."
        />

        <div className="objectives__tabs" role="tablist" aria-label="Objetivos estéticos">
          {objectivesData.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`objectives__tab ${isActive ? 'objectives__tab--active' : ''}`}
                onClick={() => setActiveId(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="objectives__panel" key={currentObjective.id}>
          <div>
            <h3 className="objectives__panel-title">{currentObjective.title}</h3>
            <p className="objectives__panel-subtitle">{currentObjective.subtitle}</p>
            <p className="objectives__panel-desc">{currentObjective.description}</p>

            <ul className="objectives__highlights">
              {currentObjective.highlights.map((point) => (
                <li className="objectives__highlight-item" key={point}>
                  <CheckCircle2 size={18} className="objectives__highlight-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="objectives__aside">
            <div className="objectives__meta-row">
              <Clock size={20} color="var(--color-brand-accent)" />
              <div>
                <span className="objectives__meta-label">Tempo médio da sessão</span>
                <strong>{currentObjective.duration}</strong>
              </div>
            </div>

            <div className="objectives__meta-row">
              <Sparkles size={20} color="var(--color-brand-accent)" />
              <div>
                <span className="objectives__meta-label">Recuperação</span>
                <strong>{currentObjective.recovery}</strong>
              </div>
            </div>

            <Button
              href={buildWhatsAppUrl(currentObjective.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <MessageCircle size={17} />
              Saber mais via WhatsApp
            </Button>
          </aside>
        </div>
      </div>
    </section>
  );
}
