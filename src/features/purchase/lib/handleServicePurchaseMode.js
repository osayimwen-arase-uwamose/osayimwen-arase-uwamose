import { PURCHASE_MODES } from '../data/purchaseModes.js';
import { profile } from '@/features/profile/data/profile.js';
import { fillTemplate, openWhatsApp } from '@/shared/lib/whatsapp.js';

/** Names of every mode currently switched on in data/purchaseModes.js. */
export function getEnabledModes(modes = PURCHASE_MODES) {
  return Object.keys(modes).filter((key) => modes[key]);
}

/**
 * Runs one specific purchase flow.
 * ctx = { navigate, openEmailForm(service) }
 */
export function executePurchaseMode(mode, service, ctx) {
  switch (mode) {
    case 'WHATSAPP':
      openWhatsApp(fillTemplate(profile.whatsappMessages.purchase, { service: service.title }));
      break;
    case 'EMAIL':
      ctx.openEmailForm(service);
      break;
    case 'EPAYMENT':
      ctx.navigate(`/checkout/${service.slug}`);
      break;
    default:
      console.warn(`Unknown purchase mode: ${mode}`);
  }
}

/**
 * Entry point for the "Purchase this service" button.
 *  - exactly one mode enabled -> run it straight away
 *  - several enabled          -> ask the visitor to pick (ctx.openModeSelector), which then
 *                                calls executePurchaseMode with the chosen value
 *  - none enabled             -> nothing happens (the button is disabled by the UI)
 * ctx = { navigate, openEmailForm(service), openModeSelector(service) }
 */
export function handleServicePurchaseMode(service, ctx) {
  const enabled = getEnabledModes();
  if (enabled.length === 0) return;
  if (enabled.length === 1) {
    executePurchaseMode(enabled[0], service, ctx);
    return;
  }
  ctx.openModeSelector(service);
}
