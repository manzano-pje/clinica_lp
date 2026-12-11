import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { clinicConfig } from '../../data/clinicData';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import { Button } from '../ui/Button';
import './Header.css';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a href="#inicio" className="site-header__brand" onClick={closeMenu}>
          {clinicConfig.logoUrl ? (
            <img
              src={clinicConfig.logoUrl}
              alt={clinicConfig.logoAlt}
              className="site-header__logo-img"
            />
          ) : (
            <>
              <span className="site-header__logo">{clinicConfig.brandName}</span>
              <span className="site-header__tagline">{clinicConfig.brandSubtitle}</span>
            </>
          )}
        </a>

        <nav className={`site-header__nav ${menuOpen ? 'site-header__nav--open' : ''}`}>
          <a href="#inicio" className="site-header__link" onClick={closeMenu}>
            Início
          </a>
          <a href="#objetivos" className="site-header__link" onClick={closeMenu}>
            Objetivos
          </a>
          <a href="#tratamentos" className="site-header__link" onClick={closeMenu}>
            Tratamentos
          </a>
          <a href="#especialista" className="site-header__link" onClick={closeMenu}>
            A Clínica
          </a>
          <a href="#depoimentos" className="site-header__link" onClick={closeMenu}>
            Resultados
          </a>
          <a href="#duvidas" className="site-header__link" onClick={closeMenu}>
            Dúvidas
          </a>
        </nav>

        <div className="site-header__cta-desktop">
          <Button
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="sm"
          >
            Agendar Avaliação
          </Button>
        </div>

        <button
          type="button"
          className="site-header__menu-btn"
          aria-label="Abrir menu de navegação"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
}
