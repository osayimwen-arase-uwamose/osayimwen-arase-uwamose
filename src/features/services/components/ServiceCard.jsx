import { useNavigate } from 'react-router-dom';
import Icon from '@/shared/components/ui/Icon.jsx';
import Button from '@/shared/components/ui/Button.jsx';
import PurchaseButton from '@/features/purchase/components/PurchaseButton.jsx';
import { handleViewProjects } from '@/features/projects/lib/handleViewProjects.js';
import ServiceMockup from './ServiceMockup.jsx';

export default function ServiceCard({ service }) {
  const navigate = useNavigate();

  return (
    <article className="card group flex h-full flex-col p-5 transition duration-300 hover:-translate-y-1 hover:border-aqua/40 sm:p-6">
      <div className="flex gap-5">
        <ServiceMockup type={service.mockup} className="w-24 shrink-0 transition duration-500 group-hover:-rotate-2 group-hover:scale-105 sm:w-32" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 text-aqua">
            <Icon name={service.icon} size={22} />
            <span className="text-xs font-bold tracking-widest">{service.number}</span>
          </div>
          <h3 className="mt-2 text-lg font-extrabold uppercase leading-tight sm:text-xl">{service.title}</h3>
          <p className="mt-2 text-sm font-bold leading-snug text-sun">{service.tagline}</p>
          <ul className="mt-3 space-y-1.5 text-sm text-paper/85">
            {service.bullets.map((b) => (
              <li key={b} className="flex gap-2.5"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-aqua" />{b}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="h-5" />
      <div className="mt-auto flex flex-wrap items-end gap-x-3 gap-y-3 border-t border-white/10 pt-5">
        <PurchaseButton service={service} size="sm" className="w-full sm:w-auto" />
        {/* <Button variant="outline" size="sm" onClick={() => handleViewProjects(service, navigate)}>View projects</Button>
        <Button variant="ghost" size="sm" to={`/services/${service.slug}`} iconRight="arrow">View more details</Button> */}
      </div>
    </article>
  );
}
