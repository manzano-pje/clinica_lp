import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { treatmentsData } from '../../data/clinicData';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import './TreatmentsCarousel.css';

export function TreatmentsCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { ref, isVisible } = useScrollReveal();

  const scrollByCard = (direction: 'left' | 'right') => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(300, track.clientWidth * 0.75);
    track.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="tratamentos"
      ref={ref}
      className={`treatments reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          eyebrow="Nossos Tratamentos Carros-Chefe"
          title="Tratamentos de Alta Performance"
          subtitle="Procedimentos minimamente invasivos com foco em rejuvenescimento natural e segurança clínica."
        />

        <div className="treatments__controls">
          <button
            type="button"
            className="treatments__nav-btn"
            aria-label="Tratamento anterior"
            onClick={() => scrollByCard('left')}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="treatments__nav-btn"
            aria-label="Próximo tratamento"
            onClick={() => scrollByCard('right')}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="treatments__track" ref={trackRef}>
          {treatmentsData.map((item) => (
            <article className="treatment-card" key={item.id}>
              <div className="treatment-card__media">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="treatment-card__img"
                  loading="lazy"
                />
                <span className="treatment-card__tag">{item.tag}</span>
              </div>

              <div className="treatment-card__body">
                <h3 className="treatment-card__title">{item.name}</h3>
                <div className="treatment-card__meta">
                  Sessão: {item.duration} • Duração: {item.durability}
                </div>
                <p className="treatment-card__summary">{item.summary}</p>
                <Button
                  href={buildWhatsAppUrl(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  <MessageCircle size={15} />
                  Falar com Especialista
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
