import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import api from '../../services/api';

const FALLBACK = [
  {
    _id: '1',
    name: 'Emily & James Carter',
    event: 'Wedding — June 2024',
    text: 'Taylor made us feel so comfortable on our wedding day. The photos are absolutely stunning — every time we look at them we are brought right back to that moment.',
    rating: 5,
  },
  {
    _id: '2',
    name: 'Sarah & Michael Nguyen',
    event: 'Engagement Session',
    text: 'We had our engagement session in the forest and Taylor captured the most magical light. She knew exactly how to make us laugh and feel natural in front of the camera.',
    rating: 5,
  },
  {
    _id: '3',
    name: 'The Henderson Family',
    event: 'Family Portraits',
    text: 'Getting three kids to cooperate for photos is no small feat, but Taylor handled it so gracefully. The images are exactly what we hoped for — warm, genuine, and full of personality.',
    rating: 5,
  },
];

export default function TestimonialsSlider() {
  const [testimonials, setTestimonials] = useState(FALLBACK);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    api.get('/testimonials?approved=true')
      .then(res => { if (res.data?.testimonials?.length) setTestimonials(res.data.testimonials); })
      .catch(() => {});
  }, []);

  const go = (dir) => {
    setDirection(dir);
    setCurrent(c => (c + dir + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir * 50, scale: 0.95 }),
    center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
    exit: (dir) => ({ opacity: 0, x: -dir * 50, scale: 0.95, transition: { duration: 0.4, ease: "easeIn" } }),
  };

  const t = testimonials[current];

  return (
    <section className="relative py-32 bg-[#141414] overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#2D2D2D]/30 -skew-x-12 transform origin-top-right pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="symmetrical-grid items-center">
          
          {/* Header Area */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-[#722F37] to-[#DC143C]" />
              <p className="font-sans text-[#556B2F] tracking-[0.3em] uppercase text-xs font-semibold">Kind Words</p>
            </div>
            <h2 className="font-serif text-white text-5xl lg:text-6xl mb-8 leading-[1.1]">
              What<br/>Clients Say
            </h2>
            <p className="font-sans text-white/60 leading-relaxed mb-10">
              The greatest compliment I can receive is knowing that my clients cherish their photographs for a lifetime.
            </p>
            
            {/* Controls - Moved to left side for desktop */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => go(-1)}
                className="w-12 h-12 rounded-full border border-[#722F37] flex items-center justify-center text-white hover:bg-[#722F37] hover:text-white transition-colors duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => go(1)}
                className="w-12 h-12 rounded-full border border-[#722F37] flex items-center justify-center text-white hover:bg-[#722F37] hover:text-white transition-colors duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>

          {/* Slider Area */}
          <div className="relative">
            <div className="bg-[#1A1A1A] p-10 md:p-16 shadow-xl relative min-h-[400px] flex items-center border border-[#2D2D2D]">
              {/* Quote Mark Decoration */}
              <div className="absolute top-10 left-10 text-[120px] font-serif text-[#141414] leading-none select-none pointer-events-none">
                "
              </div>
              
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={t._id}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="relative z-10 w-full"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < (t.rating || 5) ? "text-[#DC143C] fill-[#DC143C]" : "text-gray-600"} />
                    ))}
                  </div>
                  
                  <p className="font-serif text-white text-2xl md:text-3xl italic leading-relaxed mb-10">
                    "{t.text}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#722F37] to-[#5A252C] rounded-full flex items-center justify-center text-white font-serif text-xl">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-sans text-white font-semibold text-sm tracking-wide uppercase">{t.name}</p>
                      <p className="font-sans text-white/50 text-xs tracking-wider mt-1">{t.event}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots */}
            <div className="absolute -bottom-12 left-0 w-full flex justify-center gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-[#722F37] w-8' : 'bg-[#722F37]/30 w-2 hover:bg-[#722F37]/60'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
