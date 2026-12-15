import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Container from '@/shared/components/ui/Container.jsx';
import Button from '@/shared/components/ui/Button.jsx';
import { profile } from '@/features/profile/data/profile.js';
import { fillTemplate, buildWhatsAppUrl } from '@/shared/lib/whatsapp.js';
import { getServiceBySlug } from '@/features/services/lib/serviceHelpers.js';
import { getProjectsByService } from '../lib/projectHelpers.js';
import ProjectCard from '../components/ProjectCard.jsx';

export default function ProjectsPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const list = service ? getProjectsByService(service.id) : [];
  const samplesUrl = service ? buildWhatsAppUrl(fillTemplate(profile.whatsappMessages.samples, { service: service.title })) : '';

  // No projects for this service => send the visitor to WhatsApp to ask for samples.
  useEffect(() => {
    if (service && list.length === 0) window.location.replace(samplesUrl);
  }, [service, list.length, samplesUrl]);

  if (!service) return <Navigate to="/services" replace />;

  if (list.length === 0) {
    return (
      <Container className="py-24 text-center">
        <p className="text-mist">Taking you to WhatsApp to request samples…</p>
        <Button href={samplesUrl} className="mt-6" icon="whatsapp">Open WhatsApp</Button>
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <Link to="/services" className="text-sm font-semibold text-aqua hover:text-white">← All services</Link>
      <p className="eyebrow mt-6">Projects</p>
      <h1 className="display-caps mt-3 text-4xl sm:text-5xl">{service.title}</h1>
      <p className="mt-3 text-mist">{list.length} project{list.length > 1 ? 's' : ''} delivered under this service.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </Container>
  );
}
