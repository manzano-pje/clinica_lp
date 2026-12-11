import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../hooks/useWhatsAppLink';
import './WhatsAppFloat.css';

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 280);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a clínica pelo WhatsApp"
      className={`whatsapp-float ${visible ? 'whatsapp-float--visible' : ''}`}
    >
      <MessageCircle size={28} />
    </a>
  );
}
