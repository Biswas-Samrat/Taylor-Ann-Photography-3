import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const packages = [
  {
    name: 'Elopement',
    price: '$1,800',
    duration: '4 Hours',
    ideal: 'Intimate ceremonies & micro-weddings',
    features: [
      '4 hours of coverage',
      '300+ edited images',
      'Online gallery (download)',
      '1 photographer',
      '2-week turnaround',
    ],
  },
  {
    name: 'Classic Wedding',
    price: '$2,800',
    duration: '8 Hours',
    ideal: 'Most popular for full-day weddings',
    featured: true,
    features: [
      '8 hours of coverage',
      '600+ edited images',
      'Online gallery (download)',
      '1 photographer',
      'Engagement session included',
      '3-week turnaround',
      'Wedding day timeline help',
    ],
  },
  {
    name: 'Full Day',
    price: '$4,200',
    duration: '12 Hours',
    ideal: 'Destination & multi-location weddings',
    features: [
      '12 hours of coverage',
      '900+ edited images',
      'Online gallery (download)',
      '2 photographers',
      'Engagement session included',
      'Rehearsal dinner coverage',
      '3-week turnaround',
      'Complimentary print credit',
    ],
  },
];

const lifestyle = [
  { name: 'Engagement Session', price: 'From $450', desc: '1–2 hours, 60+ images, one location.' },
  { name: 'Family Portraits', price: 'From $350', desc: '1 hour, 40+ images. Includes up to 6 people.' },
  { name: 'Maternity Session', price: 'From $350', desc: '1 hour, 40+ beautifully lit images.' },
  { name: 'Newborn Session', price: 'From $400', desc: '2 hours in-home or studio, 50+ images.' },
  { name: 'Senior Portraits', price: 'From $300', desc: '1 hour, 40+ images, 2 outfit changes.' },
  { name: 'Mini Sessions', price: 'From $175', desc: '30 minutes, 20+ images. Seasonal availability.' },
];

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Services &amp; Pricing — Taylor Ann Photography</title>
        <meta name="description" content="Wedding, engagement, and lifestyle photography packages and pricing for Taylor Ann Photography." />
      </Helmet>

      {/* Header */}
      <div className="bg-charcoal py-28 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-4">Investment</p>
          <h1 className="font-serif text-cream text-5xl md:text-7xl">Services &amp; Pricing</h1>
        </motion.div>
      </div>

      {/* Wedding Packages */}
      <section className="section-padding bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="Wedding Photography" title="Choose Your Package" centered />
          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                className={`relative flex flex-col p-10 ${
                  pkg.featured
                    ? 'bg-charcoal text-cream ring-2 ring-gold'
                    : 'bg-background border border-beige'
                }`}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-charcoal font-sans text-xs tracking-widest uppercase px-5 py-1">
                    Most Popular
                  </div>
                )}
                <p className={`font-sans text-xs tracking-widest uppercase mb-2 ${pkg.featured ? 'text-gold' : 'text-gold'}`}>
                  {pkg.duration}
                </p>
                <h3 className={`font-serif text-2xl mb-1 ${pkg.featured ? 'text-cream' : 'text-charcoal'}`}>
                  {pkg.name}
                </h3>
                <p className={`font-sans text-xs mb-6 ${pkg.featured ? 'text-cream/50' : 'text-muted'}`}>
                  {pkg.ideal}
                </p>
                <p className={`font-serif text-4xl mb-8 ${pkg.featured ? 'text-gold' : 'text-charcoal'}`}>
                  {pkg.price}
                </p>
                <ul className="space-y-3 mb-10 flex-1">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-start gap-3 font-sans text-sm">
                      <Check size={14} className="text-gold mt-0.5 shrink-0" />
                      <span className={pkg.featured ? 'text-cream/80' : 'text-muted'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`text-center font-sans text-xs tracking-widest uppercase py-4 px-6 transition-colors duration-300 ${
                    pkg.featured
                      ? 'bg-gold text-charcoal hover:bg-gold-dark'
                      : 'border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream'
                  }`}
                >
                  Book This Package
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle Sessions */}
      <section className="section-padding bg-beige">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader label="Lifestyle Photography" title="Portrait Sessions" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {lifestyle.map((item, i) => (
              <motion.div
                key={item.name}
                className="bg-cream p-8 flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <h3 className="font-serif text-charcoal text-xl mb-2">{item.name}</h3>
                <p className="font-sans text-gold text-sm font-medium mb-3">{item.price}</p>
                <p className="font-sans text-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-background">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader label="Questions" title="Frequently Asked" centered />
          <div className="mt-14 space-y-8">
            {[
              { q: 'How far in advance should I book?', a: 'Wedding dates book out 6–18 months in advance, especially for peak season (May–October). I recommend reaching out as soon as you have a date in mind.' },
              { q: 'Do you travel for destination weddings?', a: 'Absolutely. I am available for travel throughout the US and internationally. Travel fees may apply depending on location.' },
              { q: 'How long until I receive my photos?', a: 'Engagement sessions and portraits are delivered within 2 weeks. Wedding galleries are delivered within 3–4 weeks.' },
              { q: 'What is your editing style?', a: 'My editing style is warm, timeless, and film-inspired. I focus on natural skin tones and soft, luminous light rather than heavy filters.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="border-b border-beige pb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <h3 className="font-serif text-charcoal text-xl mb-3">{item.q}</h3>
                <p className="font-sans text-muted text-sm leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-charcoal text-center">
        <motion.div
          className="max-w-2xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-serif text-cream text-4xl md:text-5xl mb-6">Ready to Get Started?</h2>
          <p className="font-sans text-cream/70 leading-relaxed mb-10">
            Fill out the booking form and I will reach out within 24 hours to confirm your date and details.
          </p>
          <Link
            to="/booking"
            className="inline-flex items-center justify-center bg-gold text-charcoal font-sans font-medium px-12 py-4 text-sm tracking-widest uppercase hover:bg-gold-dark transition-colors duration-300"
          >
            Book Your Session
          </Link>
        </motion.div>
      </section>
    </>
  );
}
