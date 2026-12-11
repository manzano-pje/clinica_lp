import React from 'react';
import { MessageCircle } from 'lucide-react';
import { heroData } from '../../data/clinicData';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import { Button } from '../ui/Button';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__badge">{heroData.badge}</div>
          <h1 className="hero__title">{heroData.title}</h1>
          <p className="hero__subtitle">{heroData.subtitle}</p>
          <div className="hero__actions">
            <Button
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              pulse
            >
              <MessageCircle size={18} />
              {heroData.primaryCta}
            </Button>
            <Button href="#tratamentos" variant="outline">
              {heroData.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-frame">
            <img
              src={heroData.imageUrl}
              alt={heroData.imageAlt}
              className="hero__image"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
