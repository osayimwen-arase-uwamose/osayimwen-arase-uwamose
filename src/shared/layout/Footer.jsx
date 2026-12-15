import { Link } from 'react-router-dom';
import Container from '@/shared/components/ui/Container.jsx';
import { profile } from '@/features/profile/data/profile.js';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 py-10">
      <Container className="flex flex-col items-start justify-between gap-6 text-sm text-mist sm:flex-row sm:items-center">
        <div>
          <p className="font-display font-extrabold uppercase text-paper">{profile.name}</p>
          <p className="mt-1">{profile.badge}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><Link className="hover:text-aqua" to="/services">Services</Link></li>
          {/* <li><Link className="hover:text-aqua" to="/problems">Problems addressed</Link></li> */}
          <li><a className="hover:text-aqua" href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a></li>
        </ul>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </Container>
    </footer>
  );
}
