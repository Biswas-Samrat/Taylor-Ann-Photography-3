import { Link } from 'react-router-dom';
import { Aperture, Mail, MapPin, Phone } from 'lucide-react';

const nav = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/portfolio', 'Portfolio'],
  ['/services', 'Services'],
  ['/blog', 'Journal'],
  ['/contact', 'Contact'],
];

const services = ['Weddings', 'Engagements', 'Families', 'Maternity', 'Lifestyle'];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:py-20">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-charcoal">
              <Aperture size={22} />
            </span>
            <span>
              <span className="block font-serif text-2xl">Taylor Ann</span>
              <span className="mt-1 block text-[0.62rem] font-bold uppercase tracking-[0.32em] text-cream/55">Photography</span>
            </span>
          </Link>
          <p className="mt-7 max-w-sm text-sm leading-7 text-cream/62">
            Warm, intentional photography for weddings, portraits, and milestone stories across Illinois and beyond.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 text-cream/70 transition hover:border-gold hover:text-gold"
            aria-label="Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
            </svg>
          </a>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Navigate</h4>
          <ul className="mt-6 space-y-3">
            {nav.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-sm text-cream/62 transition hover:text-gold">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Sessions</h4>
          <ul className="mt-6 space-y-3">
            {services.map((service) => (
              <li key={service}>
                <Link to="/services" className="text-sm text-cream/62 transition hover:text-gold">{service}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Studio</h4>
          <ul className="mt-6 space-y-4 text-sm text-cream/62">
            <li className="flex gap-3"><MapPin size={17} className="mt-1 shrink-0 text-gold" /> Chicago Metro Area, Illinois</li>
            <li className="flex gap-3"><Mail size={17} className="mt-1 shrink-0 text-gold" /> hello@taylorannphoto.com</li>
            <li className="flex gap-3"><Phone size={17} className="mt-1 shrink-0 text-gold" /> (312) 555-0100</li>
          </ul>
          <Link
            to="/booking"
            className="mt-8 inline-flex rounded-full bg-cream px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold"
          >
            Book a Session
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-cream/42 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} Taylor Ann Photography.</p>
          <p>Illinois based. Available for travel.</p>
        </div>
      </div>
    </footer>
  );
}
