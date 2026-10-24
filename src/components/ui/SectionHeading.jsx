import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0 },
};

/**
 * Section heading block — eyebrow + title + subtitle.
 * @param {string}  eyebrow   - Small label above the heading
 * @param {string}  title     - Main heading
 * @param {string}  subtitle  - Optional supporting paragraph
 * @param {string}  align     - 'center' | 'left'
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ staggerChildren: 0.12 }}
      className={['mb-14', align === 'center' ? 'text-center' : 'text-left', className].join(' ')}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-forest-50 border border-forest-200 text-forest-700 text-xs font-semibold uppercase tracking-widest font-heading"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        transition={{ duration: 0.55 }}
        className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-text-primary leading-tight tracking-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className={['mt-4 text-lg text-text-secondary leading-relaxed', align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'].join(' ')}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
