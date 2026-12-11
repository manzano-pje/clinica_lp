import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonialsData } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './TestimonialsCarousel.css';

export function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { ref, isVisible } = useScrollReveal();

  const slide = (dir: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(290, el.clientWidth * 0.7);
    el.scrollBy({
      left: dir === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="depoimentos"
      ref={ref}
      className={`testimonials reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="testimonials__top">
          <div>
            <span className="section-header__eyebrow">Prova Social Real</span>
            <h2 className="section-header__title" style={{ marginBottom: 0 }}>
              O que dizem nossas pacientes
            </h2>
          </div>

          <div className="testimonials__google-badge">★ 4.9 / 5.0 no Google</div>
        </div>

        <div className="testimonials__track" ref={trackRef}>
          {testimonialsData.map((item) => (
            <article className="testimonial-card" key={item.id}>
              <div>
                <div className="testimonial-card__stars" aria-label="5 estrelas">
                  {'★'.repeat(item.rating)}
                </div>
                <p className="testimonial-card__quote">“{item.quote}”</p>
              </div>

              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{item.initials}</div>
                <div>
                  <div className="testimonial-card__name">{item.patientName}</div>
                  <div className="testimonial-card__proc">{item.procedure}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="testimonials__nav">
          <button
            type="button"
            className="treatments__nav-btn"
            aria-label="Depoimento anterior"
            onClick={() => slide('left')}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="treatments__nav-btn"
            aria-label="Próximo depoimento"
            onClick={() => slide('right')}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
