import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../services/api';

const CATEGORIES = ['All', 'Wedding', 'Engagement', 'Lifestyle', 'Family', 'Maternity'];

const FALLBACK = Array.from({ length: 12 }, (_, i) => ({
  _id: String(i + 1),
  imageUrl: `/images/gallery-${(i % 6) + 1}.jpg`,
  title: `Gallery Image ${i + 1}`,
  category: CATEGORIES[(i % (CATEGORIES.length - 1)) + 1],
}));

export default function PortfolioPage() {
  const [images, setImages] = useState(FALLBACK);
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null); // index

  useEffect(() => {
    api.get('/gallery')
      .then(res => { if (res.data?.images?.length) setImages(res.data.images); })
      .catch(() => {});
  }, []);

  const filtered = active === 'All' ? images : images.filter(img => img.category === active);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prev = useCallback(() => setLightbox(i => (i - 1 + filtered.length) % filtered.length), [filtered.length]);
  const next = useCallback(() => setLightbox(i => (i + 1) % filtered.length), [filtered.length]);

  useEffect(() => {
    const handler = (e) => {
      if (lightbox === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, prev, next]);

  return (
    <>
      <Helmet>
        <title>Portfolio — Taylor Ann Photography</title>
        <meta name="description" content="Browse Taylor Ann's wedding, engagement, and lifestyle photography portfolio." />
      </Helmet>

      {/* Header */}
      <div className="bg-charcoal py-28 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="font-sans text-gold tracking-[0.3em] uppercase text-xs mb-4">My Work</p>
          <h1 className="font-serif text-cream text-5xl md:text-7xl">Portfolio</h1>
        </motion.div>
      </div>

      {/* Filter Tabs */}
      <section className="bg-cream py-10 border-b border-beige">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap gap-3 justify-center">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-sans text-xs tracking-widest uppercase px-6 py-3 border transition-colors duration-300 ${
                active === cat
                  ? 'bg-charcoal text-cream border-charcoal'
                  : 'border-charcoal/30 text-charcoal hover:border-gold hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="columns-1 sm:columns-2 lg:columns-3 gap-4"
            layout
          >
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={img._id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className="break-inside-avoid mb-4 group cursor-pointer relative overflow-hidden bg-beige"
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={img.imageUrl}
                    alt={img.title || 'Gallery image'}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-end">
                    <div className="p-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                      <p className="font-sans text-gold text-xs tracking-widest uppercase">{img.category}</p>
                      <p className="font-serif text-cream text-base">{img.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-4 md:left-8 text-white/70 hover:text-gold transition-colors"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous image"
            >
              <ChevronLeft size={40} />
            </button>
            <motion.img
              key={lightbox}
              src={filtered[lightbox]?.imageUrl}
              alt={filtered[lightbox]?.title}
              className="max-h-[85vh] max-w-[85vw] object-contain"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={e => e.stopPropagation()}
            />
            <button
              className="absolute right-4 md:right-8 text-white/70 hover:text-gold transition-colors"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next image"
            >
              <ChevronRight size={40} />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <p className="font-sans text-gold text-xs tracking-widest uppercase">{filtered[lightbox]?.category}</p>
              <p className="font-serif text-white text-lg">{filtered[lightbox]?.title}</p>
              <p className="font-sans text-white/40 text-xs mt-1">{lightbox + 1} / {filtered.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
