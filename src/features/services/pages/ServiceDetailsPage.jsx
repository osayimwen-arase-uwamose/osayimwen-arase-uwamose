import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Container from '@/shared/components/ui/Container.jsx';
import Icon from '@/shared/components/ui/Icon.jsx';
import Button from '@/shared/components/ui/Button.jsx';
import PriceList from '@/shared/components/ui/PriceList.jsx';
import Gallery from '@/shared/components/ui/Gallery.jsx';
import PurchaseButton from '@/features/purchase/components/PurchaseButton.jsx';
import { handleViewProjects } from '@/features/projects/lib/handleViewProjects.js';
import { getProjectsByService } from '@/features/projects/lib/projectHelpers.js';
import ServiceMockup from '../components/ServiceMockup.jsx';
import { getServiceBySlug } from '../lib/serviceHelpers.js';

function Block({ icon, title, children, className = '' }) {
  return (
    <section className={`card p-6 ${className}`}>
      <h2 className="mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.2em] text-aqua"><Icon name={icon} size={18} />{title}</h2>
      {children}
    </section>
  );
}

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = getServiceBySlug(slug);
  if (!service) return <Navigate to="/services" replace />;

  const { details } = service;
  const projectCount = getProjectsByService(service.id).length;

  return (
    <Container className="py-12">
      <Link to="/services" className="text-sm font-semibold text-aqua hover:text-white">← All services</Link>

      <header className="mt-6 grid items-center gap-8 md:grid-cols-[1fr_220px]">
        <div>
          <p className="eyebrow">Service {service.number}</p>
          <h1 className="display-caps mt-3 text-4xl sm:text-6xl">{service.title}</h1>
          <p className="mt-4 max-w-xl text-lg font-bold text-sun">{service.tagline}</p>
          <div className="mt-8 flex flex-wrap items-end gap-3">
            <PurchaseButton service={service} />
            <Button variant="outline" onClick={() => handleViewProjects(service, navigate)}>
              View projects{projectCount ? ` (${projectCount})` : ''}
            </Button>
          </div>
        </div>
        <ServiceMockup type={service.mockup} className="anim-float mx-auto hidden w-48 md:block" />
      </header>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        <Block icon="check" title="Features included" className="lg:col-span-2">
          <ul className="grid gap-3 sm:grid-cols-2">
            {details.featuresIncluded.map((f) => (
              <li key={f} className="flex gap-3"><Icon name="circleCheck" size={20} className="mt-0.5 text-mint" />{f}</li>
            ))}
          </ul>
        </Block>

        <div className="grid gap-5">
          <Block icon="clock" title="Time taken"><p className="font-display text-3xl font-extrabold">{details.timeTaken}</p></Block>
          <Block icon="tag" title="Cost (from)"><PriceList cost={details.cost} /></Block>
        </div>

        <Block icon="quote" title="Client feedback after usage" className="lg:col-span-2">
          <blockquote className="font-display text-2xl font-semibold leading-snug">“{details.clientFeedback.quote}”</blockquote>
          <p className="mt-4 text-sm text-mist"><strong className="text-paper">{details.clientFeedback.name}</strong> · {details.clientFeedback.role}</p>
        </Block>

        <Block icon="sparkle" title="Most recent use case">
          <p className="font-bold">{details.recentUseCase.brand}</p>
          <p className="mt-2 text-sm text-mist">{details.recentUseCase.summary}</p>
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-sun">{details.recentUseCase.date}</p>
        </Block>
      </div>

      <section className="mt-12">
        <h2 className="display-caps mb-5 text-2xl">Photo gallery</h2>
        <Gallery items={details.gallery} />
      </section>
    </Container>
  );
}
