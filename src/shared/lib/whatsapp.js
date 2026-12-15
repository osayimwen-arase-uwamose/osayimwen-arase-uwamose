import { profile } from '@/features/profile/data/profile.js';

/** Replace {service} style tokens in a message template from profile.whatsappMessages. */
export function fillTemplate(template, vars = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? '');
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${profile.contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message) {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}
