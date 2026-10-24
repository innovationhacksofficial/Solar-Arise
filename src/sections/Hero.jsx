import { motion } from 'framer-motion';
import { ArrowRight, Zap, Settings, Wrench, ChevronDown, Sun } from 'lucide-react';
import { business } from '../config/business.js';

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 24 },
  animate:   { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const features = [
  { icon: Zap,      label: 'End-to-End Solar Solutions' },
  { icon: Settings, label: 'Customised System Design'   },
  { icon: Wrench,   label: 'Professional Installation'  },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-white pt-[72px]"
    >
      {/* ── Background decoration ──────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[600px] h-[600px] rounded-full bg-forest-50 opacity-60" />
        <div className="absolute top-1/2 -left-32 w-[400px] h-[400px] rounded-full bg-solar-50 opacity-40" />
        <div className="absolute bottom-0 right-1/4 w-[320px] h-[320px] rounded-full bg-forest-50 opacity-50" />
      </div>

      <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left content ─────────────────────────────────────── */}
          <div>
            {/* Eyebrow */}
            <motion.div {...fadeUp(0.1)}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-50 border border-forest-200 text-forest-700 text-xs font-semibold uppercase tracking-widest font-heading mb-6">
                <Sun size={12} className="text-solar-500" strokeWidth={2.5} />
                Renewable Energy Solutions
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              {...fadeUp(0.18)}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem] font-bold text-text-primary leading-[1.12] tracking-tight mb-6"
            >
              Power Your Future with{' '}
              <span className="relative inline-block">
                <span className="text-forest-900">Smart Solar</span>
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-solar-500 opacity-70"
                />
              </span>{' '}
              Solutions.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              {...fadeUp(0.26)}
              className="text-lg text-text-secondary leading-relaxed mb-8 max-w-lg"
            >
              From premium solar panels to expert installation, we deliver reliable, efficient, and
              customised solar energy solutions for homes, businesses, and industries.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.34)} className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-forest-900 text-white font-semibold font-heading text-base hover:bg-forest-800 transition-all duration-200 shadow-[0_4px_16px_rgba(15,76,58,0.25)] hover:shadow-[0_6px_24px_rgba(15,76,58,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2"
              >
                Get a Free Quote
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollTo('#solutions')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white text-forest-900 font-semibold font-heading text-base border border-forest-200 hover:border-forest-400 hover:bg-forest-50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2"
              >
                Explore Solar Solutions
              </button>
            </motion.div>

            {/* Feature labels */}
            <motion.div {...fadeUp(0.42)} className="flex flex-col sm:flex-row gap-4">
              {features.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-50 border border-forest-200">
                    <Icon size={14} className="text-forest-700" strokeWidth={2.2} />
                  </span>
                  <span className="text-sm font-medium text-text-primary">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right – Hero image ───────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Image frame */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_16px_64px_rgba(15,76,58,0.18)]">
              <img
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=900&q=85&auto=format&fit=crop"
                alt="Modern residential rooftop with professionally installed solar panels"
                className="w-full h-full object-cover"
                loading="eager"
                fetchpriority="high"
              />
              {/* Green overlay strip */}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-forest-900/10 via-transparent to-transparent" />
            </div>

            {/* Floating info card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.7 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-float p-4 flex items-center gap-3 border border-border min-w-[200px]"
              aria-hidden
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-solar-500">
                <Sun size={22} className="text-forest-900" strokeWidth={2} />
              </span>
              <div>
                <p className="text-xs font-medium text-text-secondary">Clean Energy</p>
                <p className="font-heading font-bold text-text-primary text-base leading-tight">Solar Ready</p>
              </div>
            </motion.div>

            {/* Green accent blob */}
            <div
              aria-hidden
              className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-forest-900/8 border border-forest-900/10"
            />
          </motion.div>
        </div>

        {/* ── Scroll indicator ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="hidden lg:flex flex-col items-center gap-2 mt-16"
          aria-hidden
        >
          <span className="text-xs font-medium text-text-secondary uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} className="text-text-secondary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
