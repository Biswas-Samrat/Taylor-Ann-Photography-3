import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, MapPin } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-charcoal text-cream">
      <img
        src="/images/hero-bg.jpg"
        alt="Wedding couple photographed at golden hour"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(21,21,21,0.86),rgba(21,21,21,0.45),rgba(21,21,21,0.18))]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal to-transparent" />

      <div className="relative z-10 mx-auto grid min-h-[92vh] max-w-7xl items-end gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-cream/82 backdrop-blur">
            <MapPin size={14} className="text-gold" />
            Illinois weddings, portraits, and stories
          </div>
          <h1 className="font-serif text-[clamp(3.3rem,9vw,8.6rem)] leading-[0.92] text-white">
            Taylor Ann
            <span className="block italic text-gold">Photography</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-cream/78 sm:text-lg">
            Refined, emotionally honest photography for weddings, families, and people who want their memories to feel alive years from now.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold"
            >
              View Portfolio
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/booking"
              className="inline-flex items-center justify-center rounded-full border border-white/28 px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:border-gold hover:text-gold"
            >
              Reserve a Date
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16 }}
          className="hidden justify-end lg:flex"
        >
          <div className="w-full max-w-sm border border-white/16 bg-white/10 p-5 backdrop-blur-md">
            <div className="grid grid-cols-3 gap-3 border-b border-white/14 pb-5 text-center">
              {[
                ['500+', 'Sessions'],
                ['10+', 'Years'],
                ['24h', 'Reply'],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-serif text-3xl text-gold">{num}</p>
                  <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-cream/55">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-start gap-3">
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-charcoal">
                <Camera size={18} />
              </span>
              <p className="text-sm leading-7 text-cream/75">
                Documentary attention, editorial polish, and calm direction when you need it.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
