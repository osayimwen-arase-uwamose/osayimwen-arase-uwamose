import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Container from '@/shared/components/ui/Container.jsx';
import Icon from '@/shared/components/ui/Icon.jsx';
import Portrait from '@/features/profile/components/Portrait.jsx';
import { profile } from '@/features/profile/data/profile.js';
import { navigation } from '@/shared/data/navigation.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const linkClass = ({ isActive }) =>
    `text-xs font-bold uppercase tracking-[0.18em] transition hover:text-aqua ${isActive ? 'text-aqua' : 'text-mist'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-900/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label={`${profile.name} — home`}>
          <Portrait size="xs" />
          <span className="font-display text-sm font-extrabold uppercase tracking-wide sm:text-base">{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navigation.map((item) =>
            item.to.includes('#') ? (
              <Link key={item.label} to={item.to} className="text-xs font-bold uppercase tracking-[0.18em] text-mist transition hover:text-aqua">{item.label}</Link>
            ) : (
              <NavLink key={item.label} to={item.to} className={linkClass}>{item.label}</NavLink>
            )
          )}
        </nav>

        <span className="hidden rounded-full border border-aqua/60 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-aqua xl:block">{profile.badge}</span>

        <button type="button" className="grid size-10 place-items-center rounded-full bg-white/5 lg:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Toggle menu">
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </Container>

      {open && (
        <nav className="anim-rise border-t border-white/5 bg-ink-900 lg:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-3">
            {navigation.map((item) => (
              <Link key={item.label} to={item.to} className="border-b border-white/5 py-3 text-sm font-bold uppercase tracking-[0.18em] text-mist last:border-0">{item.label}</Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
