import { Link, Navigate, useParams } from 'react-router-dom';
import Container from '@/shared/components/ui/Container.jsx';
import Icon from '@/shared/components/ui/Icon.jsx';
import Button from '@/shared/components/ui/Button.jsx';
import PriceList from '@/shared/components/ui/PriceList.jsx';
import Gallery from '@/shared/components/ui/Gallery.jsx';
import PurchaseButton from '@/features/purchase/components/PurchaseButton.jsx';
import { getServiceById } from '@/features/services/lib/serviceHelpers.js';
import { getProjectById } from '../lib/projectHelpers.js';

function Stat({ icon, label, children }) {
  return (
    <div className="card p-5">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-aqua"><Icon name={icon} size={16} />{label}</p>
      {children}
    </div>
  );
}

export default function ProjectDetailsPage() {
  const { projectId } = useParams();
  const project = getProjectById(projectId);
  if (!project) return <Navigate to="/services" replace />;
  const service = getServiceById(project.serviceId);

  return (
    <Container className="py-12">
      <Link to={`/services/${service.slug}/projects`} className="text-sm font-semibold text-aqua hover:text-white">← {service.title} projects</Link>

      <header className="mt-6">
        <p className="eyebrow">{project.client}</p>
        <h1 className="display-caps mt-3 max-w-3xl text-4xl sm:text-6xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-mist">{project.summary}</p>
      </header>

      <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-aqua/30 via-iris/25 to-sun/25">
        {project.cover ? <img src={project.cover} alt={project.title} className="size-full object-cover" /> : <Icon name="image" size={44} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30" />}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat icon="clock" label="Time to deliver"><p className="font-display text-2xl font-extrabold">{project.deliveryTime}</p></Stat>
        <Stat icon="calendar" label="Year completed"><p className="font-display text-2xl font-extrabold">{project.yearCompleted}</p></Stat>
        <Stat icon="tag" label="Project cost"><PriceList cost={project.cost} /></Stat>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <section>
          <h2 className="display-caps text-2xl">Project description</h2>
          <p className="mt-4 leading-relaxed text-paper/85">{project.description}</p>
          {project.liveUrl && <Button href={project.liveUrl} variant="outline" className="mt-6" iconRight="arrowUpRight">Visit live site</Button>}
        </section>

        <section className="card p-6">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-aqua">What you get</h2>
          <ul className="space-y-3">
            {project.whatYouGet.map((item) => <li key={item} className="flex gap-3"><Icon name="circleCheck" size={20} className="mt-0.5 text-mint" />{item}</li>)}
          </ul>
        </section>
      </div>

      {project.bonuses.length > 0 && (
        <section className="mt-8 rounded-3xl border border-sun/30 bg-sun/10 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-sun"><Icon name="gift" size={18} />Bonuses &amp; discount terms</h2>
          <ul className="space-y-3">
            {project.bonuses.map((b) => <li key={b.title}><strong>{b.title}</strong><p className="text-sm text-paper/75">{b.terms}</p></li>)}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="display-caps mb-5 text-2xl">Gallery</h2>
        <Gallery items={project.gallery} />
      </section>

      <section className="card mt-12 flex flex-wrap items-end justify-between gap-6 p-6 sm:p-8">
        <div><p className="eyebrow">Want something like this?</p><h2 className="display-caps mt-2 text-2xl">{service.title}</h2></div>
        <PurchaseButton service={service} />
      </section>
    </Container>
  );
}
