import Container from '@/shared/components/ui/Container.jsx';
import Button from '@/shared/components/ui/Button.jsx';
import Portrait from '@/features/profile/components/Portrait.jsx';
import { profile } from '@/features/profile/data/profile.js';
import { buildWhatsAppUrl } from '@/shared/lib/whatsapp.js';
import { hero } from '../data/landing.js';
import HeroDevices from './HeroDevices.jsx';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pt-14">
      <div className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-aqua/10 blur-3xl" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="anim-rise flex items-center gap-5">
            <Portrait size="lg" />
            <div>
              <p className="font-display text-xl font-extrabold uppercase leading-tight sm:text-2xl">{profile.name}</p>
              <p className="mt-1 text-sm text-mist">{profile.role}</p>
            </div>
          </div>

          <p className="eyebrow anim-rise mt-10" style={{ animationDelay: '120ms' }}>{hero.eyebrow}</p>
          <h1 className="display-caps anim-rise mt-4 text-5xl sm:text-6xl xl:text-7xl" style={{ animationDelay: '200ms' }}>
            {hero.headline.map((l) => <span key={l} className="block">{l}</span>)}
            <span className="block text-aqua">{hero.headlineAccent}</span>
          </h1>
          <p className="anim-rise mt-6 max-w-lg text-lg leading-relaxed text-mist" style={{ animationDelay: '300ms' }}>{hero.intro}</p>

          <div className="anim-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '400ms' }}>
            <Button to={hero.primaryCta.to} size="lg" iconRight="arrow">{hero.primaryCta.label}</Button>
            <Button href={buildWhatsAppUrl(profile.whatsappMessages.general)} variant="outline" size="lg" icon="whatsapp">{hero.secondaryCta.label}</Button>
          </div>
        </div>

        <HeroDevices />
      </Container>
    </section>
  );
}
