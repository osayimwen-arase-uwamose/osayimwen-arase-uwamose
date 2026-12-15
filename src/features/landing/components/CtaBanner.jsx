import Container from '@/shared/components/ui/Container.jsx';
import Icon from '@/shared/components/ui/Icon.jsx';
import { profile } from '@/features/profile/data/profile.js';
import { buildWhatsAppUrl } from '@/shared/lib/whatsapp.js';
import { cta } from '../data/landing.js';

function ContactTile({ icon, tint, label, value, href }) {
  return (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex min-w-0 items-center gap-4 rounded-2xl bg-ink-950 p-4 transition hover:bg-ink-800">
      <span className={`grid size-12 shrink-0 place-items-center rounded-full text-ink-950 ${tint}`}><Icon name={icon} size={22} /></span>
      <span className="min-w-0 flex-1"><span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-mist">{label}</span><span className="block [overflow-wrap:anywhere] font-bold text-paper group-hover:text-aqua">{value}</span></span>
    </a>
  );
}

export default function CtaBanner() {
  const { contact } = profile;
  return (
    <section id="contact" className="scroll-mt-24 pt-16">
      <Container>
        <div className="rounded-[2rem] bg-aqua p-6 text-ink-950 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="display-caps text-4xl sm:text-5xl">{cta.title.map((l) => <span key={l} className="block">{l}</span>)}</h2>
              <p className="mt-3 text-lg font-semibold">{cta.subtitle}</p>
            </div>
            <a href={buildWhatsAppUrl(profile.whatsappMessages.general)} target="_blank" rel="noopener noreferrer"
              className="inline-flex h-16 items-center rounded-2xl bg-ink-950 px-8 font-display text-lg font-extrabold uppercase text-white transition hover:-translate-y-0.5 hover:bg-ink-700">{cta.button}</a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <ContactTile icon="whatsapp" tint="bg-[#25d366]" label="WhatsApp" value={contact.whatsapp.display} href={buildWhatsAppUrl(profile.whatsappMessages.general)} />
            <ContactTile icon="phone" tint="bg-sun" label="Phone" value={contact.phone.display} href={`tel:${contact.phone.number}`} />
            {/* <ContactTile icon="globe" tint="bg-iris" label="GitHub" value={contact.portfolio.label} href={contact.portfolio.url} /> */}
            <ContactTile icon="at" tint="bg-mint" label="Email" value={contact.email} href={`mailto:${contact.email}`} />
          </div>
        </div>
      </Container>
    </section>
  );
}
