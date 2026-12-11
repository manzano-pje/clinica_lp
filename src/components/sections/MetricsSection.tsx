import React from 'react';
import { authorityMetrics } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './MetricsSection.css';

export function MetricsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`metrics reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-label="Números de autoridade"
    >
      <div className="container metrics__grid">
        {authorityMetrics.map((metric) => (
          <div className="metrics__card" key={metric.label}>
            <div className="metrics__value">{metric.value}</div>
            <div className="metrics__label">{metric.label}</div>
            <p className="metrics__detail">{metric.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
