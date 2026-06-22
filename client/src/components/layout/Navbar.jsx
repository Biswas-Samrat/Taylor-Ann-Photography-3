import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Aperture, CalendarDays, Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `relative text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
      isActive ? 'text-gold' : scrolled ? 'text-charcoal/70 hover:text-charcoal' : 'text-cream/80 hover:text-white'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between border px-4 py-3 transition-all duration-300 sm:px-5 ${
          scrolled || menuOpen
            ? 'border-beige/80 bg-cream/88 text-charcoal shadow-[0_18px_55px_rgba(21,21,21,0.10)] backdrop-blur-xl'
            : 'border-white/16 bg-charcoal/8 text-cream backdrop-blur-sm'
        }`}
      >
        <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className={`flex h-11 w-11 items-center justify-center rounded-full border ${scrolled || menuOpen ? 'border-gold/40 bg-white' : 'border-white/25 bg-white/10'}`}>
            <Aperture size={21} className={scrolled || menuOpen ? 'text-wine' : 'text-gold'} strokeWidth={1.6} />
          </span>
          <span className="leading-none">
            <span className="block font-serif text-xl">Taylor Ann</span>
            <span className={`mt-1 block text-[0.58rem] font-bold uppercase tracking-[0.32em] ${scrolled || menuOpen ? 'text-muted' : 'text-cream/65'}`}>
              Photography
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {({ isActive }) => (
                <>
                  {label}
                  <span className={`absolute -bottom-2 left-0 h-px bg-gold transition-all ${isActive ? 'w-full' : 'w-0'}`} />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/booking"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] transition-all ${
              scrolled
                ? 'bg-charcoal text-cream hover:bg-wine'
                : 'bg-cream text-charcoal hover:bg-gold hover:text-charcoal'
            }`}
          >
            <CalendarDays size={15} />
            Book
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
            scrolled || menuOpen ? 'border-beige bg-white text-charcoal' : 'border-white/25 bg-white/10 text-white'
          }`}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-7xl border border-beige bg-cream p-3 shadow-2xl lg:hidden"
          >
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-beige/70 px-4 py-4 text-sm font-semibold uppercase tracking-[0.16em] last:border-0 ${
                    isActive ? 'text-wine' : 'text-charcoal/72'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/booking"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-4 text-xs font-bold uppercase tracking-[0.16em] text-cream"
            >
              <CalendarDays size={15} />
              Book a Session
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
