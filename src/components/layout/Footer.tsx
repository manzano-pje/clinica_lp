import React from 'react';
import { Clock, Instagram, MapPin } from 'lucide-react';
import { clinicConfig, specialistData } from '../../data/clinicData';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            {clinicConfig.logofooterUrl ? (
                        <img
                          src={clinicConfig.logofooterUrl}
                          alt={clinicConfig.logoAlt}
                          className="site-footer__logo-img"
                        />
                      ) : (
                        <>
                          <span className="site-footer__logo">{clinicConfig.brandName}</span>
                          <span className="site-footer__tagline">{clinicConfig.brandSubtitle}</span>
                        </>
                      )}
            <p className="site-footer__desc">
              Estética regenerativa e harmonização facial com foco em naturalidade, segurança
              clínica e resultados duradouros.
            </p>
          </div>

          <div>
            <h3 className="site-footer__heading">Navegação</h3>
            <ul className="site-footer__list">
              <li>
                <a href="#inicio">Início</a>
              </li>
              <li>
                <a href="#objetivos">Objetivos Faciais</a>
              </li>
              <li>
                <a href="#tratamentos">Tratamentos</a>
              </li>
              <li>
                <a href="#especialista">Especialista</a>
              </li>
              <li>
                <a href="#duvidas">Dúvidas Frequentes</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Atendimento</h3>
            <ul className="site-footer__list">
              <li className="site-footer__item">
                <MapPin size={16} />
                <span>{clinicConfig.address}</span>
              </li>
              <li className="site-footer__item">
                <Clock size={16} />
                <span>{clinicConfig.hours}</span>
              </li>
              <li className="site-footer__item">
                <Instagram size={16} />
                <span>{clinicConfig.instagramHandle}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            © {new Date().getFullYear()} {clinicConfig.brandName} Clínica. Todos os direitos
            reservados.
          </span>
          <span>Responsável Técnica: {specialistData.name} • CRBM-SP 48.219</span>
        </div>
      </div>
    </footer>
  );
}
