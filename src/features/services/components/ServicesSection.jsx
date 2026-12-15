import Container from '@/shared/components/ui/Container.jsx';
import SectionHeading from '@/shared/components/ui/SectionHeading.jsx';
import { services } from '../data/services.js';
import ServiceCard from './ServiceCard.jsx';

export default function ServicesSection({ id = 'services', as = 'h2' }) {
  return (
    <section id={id} className="scroll-mt-24 py-16">
      <Container>
        <SectionHeading as={as} title="What I can build for you" aside={`${services.length} online solutions`} />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {services.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </Container>
    </section>
  );
}
