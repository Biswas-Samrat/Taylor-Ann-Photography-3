import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/ui/SectionHeader';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const values = [
  { title: 'Authenticity', desc: 'I believe the most beautiful photographs come from real moments, not posed performances.' },
  { title: 'Presence', desc: 'I become a quiet part of your day so that you forget the camera is even there.' },
  { title: 'Artistry', desc: 'Every gallery is carefully curated and edited to reflect a timeless, cohesive aesthetic.' },
  { title: 'Connection', desc: 'Getting to know you before your session means every image reflects your true spirit.' },
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About — Taylor Ann Photography</title>
        <meta name="description" content="Learn about Taylor Ann, Illinois wedding and lifestyle photographer." />
      </Helmet>

      {/* Page Header */}
      <div className="bg-charcoal py-28 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-4">Our Story</p>
          <h1 className="font-serif text-cream text-5xl md:text-7xl">About Taylor</h1>
        </motion.div>
      </div>

      {/* Bio Section */}
      <section className="section-padding bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
              <div className="relative">
                <div className="aspect-[3/4] bg-beige overflow-hidden">
                  <img
                    src="/images/taylor-about.jpg"
                    alt="Taylor Ann photographer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 w-full h-full border border-gold pointer-events-none" />
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
              <p className="font-sans text-gold tracking-[0.25em] uppercase text-xs mb-4">Hello, I&apos;m Taylor</p>
              <h2 className="font-serif text-charcoal text-4xl md:text-5xl leading-tight mb-6">
                Photographer, Storyteller,
                <span className="italic block">Light Chaser</span>
              </h2>
              <div className="gold-divider mb-8" />
              <div className="space-y-4 font-sans text-muted leading-relaxed">
                <p>
                  I am a wedding and lifestyle photographer based in the heart of Illinois. My journey into
                  photography began with a borrowed film camera and a deep fascination with how light could
                  transform an ordinary moment into something extraordinary.
                </p>
                <p>
                  Over the past decade, I have had the privilege of photographing hundreds of weddings,
                  engagements, and family sessions across Illinois and beyond. Each one has taught me
                  something new about love, courage, and the art of being present.
                </p>
                <p>
                  When I am not behind the lens, you will find me hiking the Illinois prairie, drinking too
                  much coffee, and planning my next adventure with my husband and two dogs.
                </p>
              </div>
              <div className="mt-10">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 bg-gold text-charcoal font-sans font-medium px-10 py-4 text-sm tracking-widest uppercase hover:bg-gold-dark transition-colors duration-300"
                >
                  Work With Me
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="My Approach" title="What I Believe In" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="gold-divider mx-auto mb-6" />
                <h3 className="font-serif text-charcoal text-xl mb-3">{v.title}</h3>
                <p className="font-sans text-muted text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gear / Fun Facts */}
      <section className="section-padding bg-beige">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionHeader label="A Few Things" title="About My Process" centered />
          <div className="grid sm:grid-cols-3 gap-10 mt-14 font-sans text-charcoal">
            {[
              { stat: '500+', label: 'Weddings Photographed' },
              { stat: '10+', label: 'Years of Experience' },
              { stat: '100%', label: 'Happy Clients' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-3">
                <span className="font-serif text-gold text-5xl">{item.stat}</span>
                <span className="text-sm tracking-widest uppercase text-muted">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
