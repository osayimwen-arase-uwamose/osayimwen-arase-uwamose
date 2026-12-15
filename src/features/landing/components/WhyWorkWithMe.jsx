import Container from '@/shared/components/ui/Container.jsx';
import Icon from '@/shared/components/ui/Icon.jsx';
import { whyWorkWithMe } from '../data/landing.js';

export default function WhyWorkWithMe() {
  return (
    <section id="why" className="scroll-mt-24 py-8">
      <Container>
        <div className="card p-6 sm:p-8">
          <h2 className="eyebrow">{whyWorkWithMe.title}</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyWorkWithMe.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg font-bold leading-snug"><Icon name="circleCheck" size={24} className="text-aqua" />{p}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
