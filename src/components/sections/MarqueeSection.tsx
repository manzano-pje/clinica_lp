import React from 'react';
import { marqueeItems } from '../../data/clinicData';
import './MarqueeSection.css';

export function MarqueeSection() {
  return (
    <div className="marquee" aria-label="Diferenciais da clínica">
      <div className="marquee__track">
        {[0, 1].map((loopIndex) => (
          <div className="marquee__group" key={loopIndex} aria-hidden={loopIndex === 1}>
            {marqueeItems.map((item) => (
              <span className="marquee__item" key={`${loopIndex}-${item}`}>
                {item}
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
