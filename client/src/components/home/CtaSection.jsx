import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <img src="/images/gallery-6.jpg" alt="Couple photographed outdoors" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/45 to-transparent" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8"
      >
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-wine">Now Booking {new Date().getFullYear()}</p>
          <h2 className="text-4xl text-charcoal md:text-6xl">
            Let your photographs feel like the day actually felt.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted">
            Send the date, the location, and the kind of story you are hoping to preserve. I will reply with availability and next steps.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/booking" className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-cream transition hover:bg-wine">
              Start Booking
              <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-charcoal/18 px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-charcoal transition hover:border-gold hover:text-gold-dark">
              Ask a Question
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
