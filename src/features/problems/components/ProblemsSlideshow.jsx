import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '@/shared/components/ui/Container.jsx';
import Icon from '@/shared/components/ui/Icon.jsx';
import SectionHeading from '@/shared/components/ui/SectionHeading.jsx';
import { problems, slideshowConfig } from '../data/problems.js';
import { getServiceById } from '@/features/services/lib/serviceHelpers.js';

function Stage({ step, title, tone, delay, image, imageAlt, children }) {
  const tones = {
    sun: 'border-sun/40 bg-sun/10 text-sun',
    aqua: 'border-aqua/40 bg-aqua/10 text-aqua',
    mint: 'border-mint/40 bg-mint/10 text-mint',
  };
  return (
    <div className={`anim-slide flex flex-col overflow-hidden rounded-3xl border ${tones[tone]}`} style={{ animationDelay: `${delay}ms` }}>
      {image && <img src={image} alt={imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" />}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em]">{step}</p>
        <div className="mt-3 flex-1 text-paper">{children}</div>
        {title && <p className="sr-only">{title}</p>}
      </div>
    </div>
  );
}

export default function ProblemsSlideshow({ id = 'problems', as = 'h2' }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = problems.length;
  const slide = problems[index];
  const service = getServiceById(slide.serviceId);

  const go = useCallback((n) => setIndex((n + count) % count), [count]);
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), slideshowConfig.autoplayMs);
    return () => clearTimeout(t);
  }, [index, paused, reduceMotion, count]);

  if (!count) return null;

  return (
    <section id={id} className="scroll-mt-24 py-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Container>
        <SectionHeading as={as} eyebrow="Real problems, real fixes" title="Problems addressed" aside={`${index + 1} / ${count}`} />

        <div className="card relative mt-8 overflow-hidden p-5 sm:p-8" aria-live="polite">
          {/* autoplay progress */}
          <div className="absolute inset-x-0 top-0 h-1 bg-white/5">
            {!paused && !reduceMotion && count > 1 && (
              <div key={index} className="anim-progress h-full bg-aqua" style={{ animationDuration: `${slideshowConfig.autoplayMs}ms` }} />
            )}
          </div>

          <div key={slide.id}>
            <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
              <span className="rounded-full bg-white/10 px-3 py-1 text-paper">{slide.label}</span>
              {service && <Link to={`/services/${service.slug}`} className="text-aqua hover:text-white">{service.title} →</Link>}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <Stage step="Client says" tone="sun" delay={0} image={slide.problem.image} imageAlt="The problem">
                <p className="font-display text-2xl font-semibold leading-snug">“{slide.problem.quote}”</p>
              </Stage>
              <Stage step="Me — the solution" tone="aqua" delay={350} image={slide.solution.image} imageAlt={slide.solution.title}>
                <h3 className="font-display text-xl font-extrabold">{slide.solution.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/80">{slide.solution.description}</p>
              </Stage>
              <Stage step="The outcome" tone="mint" delay={700} image={slide.outcome.image} imageAlt={slide.outcome.title}>
                {slide.outcome.metric && (
                  <p className="font-display text-5xl font-extrabold leading-none text-mint">{slide.outcome.metric.value}</p>
                )}
                {slide.outcome.metric && <p className="mt-1 text-xs font-bold uppercase tracking-wider text-mint/80">{slide.outcome.metric.label}</p>}
                <h3 className="mt-4 font-display text-xl font-extrabold">{slide.outcome.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/80">{slide.outcome.description}</p>
              </Stage>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex gap-2" role="tablist" aria-label="Choose a story">
              {problems.map((p, i) => (
                <button key={p.id} type="button" role="tab" aria-selected={i === index} aria-label={`Story ${i + 1}: ${p.label}`} onClick={() => go(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-9 bg-aqua' : 'w-2 bg-white/25 hover:bg-white/50'}`} />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setPaused((v) => !v)} className="grid size-10 place-items-center rounded-full border border-white/15 text-mist transition hover:border-aqua hover:text-aqua" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
                <Icon name={paused ? 'play' : 'pause'} size={16} />
              </button>
              <button type="button" onClick={() => go(index - 1)} className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-aqua hover:text-aqua" aria-label="Previous story"><Icon name="chevLeft" /></button>
              <button type="button" onClick={() => go(index + 1)} className="grid size-10 place-items-center rounded-full bg-aqua text-ink-950 transition hover:bg-white" aria-label="Next story"><Icon name="chevRight" /></button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
