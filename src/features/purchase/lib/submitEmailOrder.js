import { emailConfig } from '../data/purchaseModes.js';
import { fillTemplate } from '@/shared/lib/whatsapp.js';

/** Sends the email enquiry. POSTs JSON if emailConfig.endpoint is set, otherwise opens a mailto: draft. */
export async function submitEmailOrder({ service, name, email, phone, message }) {
  const subject = fillTemplate(emailConfig.subject, { service: service.title });
  const lines = [`Service: ${service.title}`, `Name: ${name}`, `Email: ${email}`, phone ? `Phone: ${phone}` : null, '', message].filter((l) => l !== null);

  if (emailConfig.endpoint) {
    const res = await fetch(emailConfig.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: emailConfig.to, subject, service: service.title, name, email, phone, message }),
    });
    if (!res.ok) throw new Error('Could not send your message. Please try again.');
    return { via: 'endpoint' };
  }

  window.location.href = `mailto:${emailConfig.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  return { via: 'mailto' };
}
