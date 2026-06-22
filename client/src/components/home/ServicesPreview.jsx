import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, Heart, Sparkles } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const services = [
  {
    icon: Heart,
    title: 'Wedding Stories',
    description: 'Full-day coverage with timeline support, calm direction, and a complete edited gallery.',
    price: 'From $2,800',
    image: '/images/gallery-1.jpg',
  },
  {
    icon: Camera,
    title: 'Engagements',
    description: 'A relaxed session for save-the-dates, announcements, or documenting this season together.',
    price: 'From $450',
    image: '/images/gallery-2.jpg',
  },
  {
    icon: Sparkles,
    title: 'Portrait Sessions',
    description: 'Family, maternity, newborn, senior, and lifestyle sessions with soft, natural storytelling.',
    price: 'From $350',
    image: '/images/gallery-4.jpg',
  },
];

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          label="Services"
          title="Photography experiences built around real life."
          subtitle="Choose a session path, then we tailor locations, timing, mood, and coverage around what matters most."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.article
                key={svc.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
                className="group border border-beige bg-cream"
              >
                <div className="relative overflow-hidden">
                  <img src={svc.image} alt={svc.title} className="aspect-[5/4] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-cream text-wine shadow-lg">
                    <Icon size={21} />
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{svc.price}</p>
                  <h3 className="mt-3 text-3xl text-charcoal">{svc.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{svc.description}</p>
                  <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-wine">
                    Details
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
