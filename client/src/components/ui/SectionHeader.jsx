import { motion } from 'framer-motion';

const SectionHeader = ({ label, eyebrow, title, subtitle, centered, center = true, light = false }) => {
  const tag = label || eyebrow;
  const isCentered = centered !== undefined ? centered : center;

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className={`${isCentered ? 'mx-auto text-center' : ''} max-w-3xl`}
    >
      {tag && (
        <p className={`mb-4 text-xs font-bold uppercase tracking-[0.22em] ${light ? 'text-gold' : 'text-wine'}`}>
          {tag}
        </p>
      )}
      <h2 className={`text-4xl leading-tight md:text-6xl ${light ? 'text-cream' : 'text-charcoal'}`}>
        {title}
      </h2>
      <div className={`gold-divider mt-6 ${isCentered ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`mt-6 text-base leading-8 ${isCentered ? 'mx-auto' : ''} ${light ? 'text-cream/72' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
