import React from 'react';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { specialistData } from '../../data/clinicData';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Button } from '../ui/Button';
import './SpecialistSection.css';

export function SpecialistSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="especialista"
      ref={ref}
      className={`specialist reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container specialist__grid">
        <div className="specialist__media">
          <div className="specialist__photo-wrap">
            <img
              src={specialistData.imageUrl}
              alt={specialistData.name}
              className="specialist__photo"
              loading="lazy"
            />
          </div>
          <div className="specialist__badge">{specialistData.credentials}</div>
        </div>

        <div>
          <span className="specialist__eyebrow">{specialistData.eyebrow}</span>
          <h2 className="specialist__title">
            Ciência, precisão e cuidado individualizado
          </h2>

          {specialistData.bioParagraphs.map((paragraph, idx) => (
            <p className="specialist__paragraph" key={idx}>
              {paragraph}
            </p>
          ))}

          <ul className="specialist__list">
            {specialistData.differentials.map((item) => (
              <li className="specialist__list-item" key={item}>
                <ShieldCheck size={19} color="var(--color-brand-accent)" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Button
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="dark"
          >
            <MessageCircle size={18} />
            {specialistData.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
