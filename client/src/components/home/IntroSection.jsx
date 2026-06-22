import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Heart, Sparkles } from 'lucide-react';

const values = [
  { icon: Heart, label: 'Calm Direction', desc: 'Natural prompts that help you feel comfortable fast.' },
  { icon: Sparkles, label: 'Editorial Finish', desc: 'Galleries feel polished without losing the real moment.' },
];

export default function IntroSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-t-[8rem] bg-beige">
            <img src="/images/taylor-portrait.jpg" alt="Taylor Ann, photographer" className="aspect-[4/5] h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 left-5 right-5 border border-beige bg-white p-5 shadow-xl sm:left-auto sm:right-[-2rem] sm:w-64">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-gold">
                <Award size={19} />
              </span>
              <div>
                <p className="font-serif text-xl text-charcoal">10+ years</p>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Behind the lens</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-wine">Meet Taylor</p>
          <h2 className="text-4xl text-charcoal md:text-6xl">
            Photographs that feel quiet, honest, and beautifully kept.
          </h2>
          <div className="gold-divider my-7" />
          <div className="space-y-5 text-muted">
            <p>
              I photograph weddings and lifestyle sessions with a documentary heart and an editorial eye. The goal is simple: images that look beautiful and still feel like you.
            </p>
            <p>
              From timeline help to gentle posing guidance, the experience is designed to feel calm, organized, and personal from first email to final gallery.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="border border-beige bg-background p-5">
                <Icon size={20} className="text-wine" />
                <h3 className="mt-4 font-sans text-sm font-bold uppercase tracking-[0.14em] text-charcoal">{label}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{desc}</p>
              </div>
            ))}
          </div>

          <Link to="/about" className="mt-9 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-wine hover:text-gold-dark">
            Learn About the Studio
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
