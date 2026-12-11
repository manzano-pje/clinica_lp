import React, { useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';
import { faqData } from '../../data/clinicData';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import './FaqSection.css';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqData[0].id);
  const { ref, isVisible } = useScrollReveal();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      ref={ref}
      className={`faq-section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          eyebrow="Transparência e Segurança"
          title="Dúvidas Frequentes"
          subtitle="Respostas diretas para as principais perguntas antes do seu atendimento."
        />

        <div className="faq-list">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                key={item.id}
              >
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <Plus size={20} className="faq-item__icon" />
                </button>
                <div className="faq-item__panel">
                  <p className="faq-item__answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cta-banner">
          <h3 className="cta-banner__title">Pronta para destacar sua melhor versão?</h3>
          <p className="cta-banner__subtitle">
            Agende agora sua avaliação individualizada e receba um plano pensado exclusivamente
            para você.
          </p>
          <Button
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            pulse
          >
            <MessageCircle size={18} />
            Agendar Avaliação pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
