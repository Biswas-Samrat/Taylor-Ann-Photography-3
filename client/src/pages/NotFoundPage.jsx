import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <>
      <Helmet><title>Page Not Found — Taylor Ann Photography</title></Helmet>
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-serif text-gold text-[120px] md:text-[180px] leading-none opacity-20 select-none">404</p>
          <h1 className="font-serif text-charcoal text-4xl md:text-5xl -mt-8 mb-4">Page Not Found</h1>
          <div className="gold-divider mx-auto mb-6" />
          <p className="font-sans text-muted leading-relaxed mb-10 max-w-sm mx-auto">
            The page you are looking for may have been moved, renamed, or might never have existed.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gold text-charcoal font-sans font-medium px-10 py-4 text-sm tracking-widest uppercase hover:bg-gold-dark transition-colors duration-300"
          >
            Go Back Home
          </Link>
        </motion.div>
      </div>
    </>
  );
}
