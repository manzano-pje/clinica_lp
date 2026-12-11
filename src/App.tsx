import React from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeSection } from './components/sections/MarqueeSection';
import { MetricsSection } from './components/sections/MetricsSection';
import { ObjectiveSelector } from './components/sections/ObjectiveSelector';
import { TreatmentsCarousel } from './components/sections/TreatmentsCarousel';
import { SpecialistSection } from './components/sections/SpecialistSection';
import { TestimonialsCarousel } from './components/sections/TestimonialsCarousel';
import { FaqSection } from './components/sections/FaqSection';
import { WhatsAppFloat } from './components/ui/WhatsAppFloat';

export function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <HeroSection />
        <MarqueeSection />
        <MetricsSection />
        <ObjectiveSelector />
        <TreatmentsCarousel />
        <SpecialistSection />
        <TestimonialsCarousel />
        <FaqSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
