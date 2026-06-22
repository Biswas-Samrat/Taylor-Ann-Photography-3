import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import api from '../../services/api';

const FALLBACK = [
  { _id: '1', imageUrl: '/images/gallery-1.jpg', title: 'Golden Hour', category: 'Wedding' },
  { _id: '2', imageUrl: '/images/gallery-2.jpg', title: 'Lakeshore Portraits', category: 'Engagement' },
  { _id: '3', imageUrl: '/images/gallery-3.jpg', title: 'Forest Ceremony', category: 'Wedding' },
  { _id: '4', imageUrl: '/images/gallery-4.jpg', title: 'Garden Bloom', category: 'Lifestyle' },
  { _id: '5', imageUrl: '/images/gallery-5.jpg', title: 'City Sunset', category: 'Engagement' },
  { _id: '6', imageUrl: '/images/gallery-6.jpg', title: 'Barn Love Story', category: 'Wedding' },
];

export default function FeaturedWork() {
  const [images, setImages] = useState(FALLBACK);

  useEffect(() => {
    api.get('/gallery?limit=6&featured=true')
      .then((res) => { if (res.data?.images?.length) setImages(res.data.images); })
      .catch(() => {});
  }, []);

  return (
    <section className="bg-charcoal py-20 text-cream md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-gold">Featured Work</p>
            <h2 className="text-4xl md:text-6xl">Recent frames from love, family, and quiet celebration.</h2>
          </div>
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Full Portfolio
            <ArrowRight size={15} />
          </Link>
        </div>

        <motion.div
          className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        >
          {images.slice(0, 6).map((img, i) => (
            <motion.div
              key={img._id}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              className={`group relative overflow-hidden bg-white/10 ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''} ${i === 5 ? 'sm:col-span-2' : ''}`}
            >
              <img src={img.imageUrl} alt={img.title || 'Gallery image'} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-80" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold">{img.category}</p>
                <h3 className="mt-1 text-2xl text-white">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
