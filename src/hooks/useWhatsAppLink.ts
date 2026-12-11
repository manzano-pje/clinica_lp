import { clinicConfig } from '../data/clinicData';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || clinicConfig.defaultWhatsappMessage;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${clinicConfig.whatsappNumber}?text=${encoded}`;
}
