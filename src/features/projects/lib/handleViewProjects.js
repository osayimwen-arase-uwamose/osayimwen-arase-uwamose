import { getProjectsByService } from './projectHelpers.js';
import { profile } from '@/features/profile/data/profile.js';
import { fillTemplate, openWhatsApp } from '@/shared/lib/whatsapp.js';

/**
 * "View projects" rule:
 *  - the service has projects      -> go to its projects page
 *  - the service has no projects   -> open WhatsApp asking for samples
 */
export function handleViewProjects(service, navigate) {
  if (getProjectsByService(service.id).length > 0) {
    navigate(`/services/${service.slug}/projects`);
    return;
  }
  openWhatsApp(fillTemplate(profile.whatsappMessages.samples, { service: service.title }));
}
