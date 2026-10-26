import { motion } from 'framer-motion';
import { ArrowRight, Zap, Settings, Wrench, ChevronDown, Sun } from 'lucide-react';
import { business } from '../config/business.js';

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 24 },
  animate:   { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const features = [
  { icon: Zap,      label: 'Complete Solar Solutions' },
  { icon: Settings, label: 'Customized System Design' },
  { icon: Wrench,   label: 'Professional Installation' },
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
        {/* Subtle grid pattern */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(#0F4C3A 1px, transparent 1px), linear-gradient(90deg, #0F4C3A 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left content ─────────────────────────────────────── */}
          <div>
            {/* Brand eyebrow */}
            <motion.div {...fadeUp(0.05)}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-50 border border-forest-200 text-forest-700 text-xs font-semibold uppercase tracking-widest font-heading mb-6">
                <Sun size={12} className="text-solar-500" strokeWidth={2.5} />
                {business.name} &nbsp;·&nbsp; {business.tagline}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              {...fadeUp(0.15)}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-bold text-text-primary leading-[1.1] tracking-tight mb-6"
            >
              Powering a{' '}
              <span className="relative inline-block">
                <span className="text-forest-900">Brighter Tomorrow</span>
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-solar-500 opacity-80"
                />
              </span>{' '}
              with Solar Energy.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              {...fadeUp(0.24)}
              className="text-lg text-text-secondary leading-relaxed mb-8 max-w-lg"
            >
              Discover reliable solar products, customised energy systems, and professional
              installation services for homes, businesses, industries, and agriculture.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.32)} className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-forest-900 text-white font-semibold font-heading text-base hover:bg-forest-800 active:bg-forest-950 transition-all duration-200 shadow-[0_4px_20px_rgba(15,76,58,0.3)] hover:shadow-[0_8px_28px_rgba(15,76,58,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2"
              >
                Get a Free Solar Quote
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollTo('#solutions')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white text-forest-900 font-semibold font-heading text-base border border-forest-200 hover:border-forest-400 hover:bg-forest-50 active:bg-forest-100 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2"
              >
                Explore Our Solutions
              </button>
            </motion.div>

            {/* Feature labels */}
            <motion.div {...fadeUp(0.40)} className="flex flex-col sm:flex-row gap-4 flex-wrap">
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
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_20px_72px_rgba(15,76,58,0.2)]">
              <img
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=1000&q=85&auto=format&fit=crop"
                alt="Modern residential rooftop with professionally installed solar panels in sunny conditions"
                className="w-full h-full object-cover"
                loading="eager"
                fetchpriority="high"
              />
              {/* Green overlay */}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-forest-900/12 via-transparent to-transparent" />
            </div>

            {/* Floating Solar Ready card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.75 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-[0_8px_32px_rgba(15,76,58,0.18)] p-4 flex items-center gap-3 border border-border min-w-[210px]"
              aria-hidden
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-solar-500">
                <Sun size={22} className="text-forest-900" strokeWidth={2} />
              </span>
              <div>
                <p className="text-xs font-medium text-text-secondary">Clean Energy</p>
                <p className="font-heading font-bold text-text-primary text-base leading-tight">Solar Ready</p>
              </div>
            </motion.div>

            {/* Floating service area badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.9 }}
              className="absolute -top-4 -right-4 bg-forest-900 text-white rounded-2xl shadow-float px-4 py-3"
              aria-hidden
            >
              <p className="text-[10px] text-white/60 font-medium uppercase tracking-wide mb-0.5">Serving</p>
              <p className="font-heading font-bold text-sm">Gobichettipalayam</p>
              <p className="text-[10px] text-white/60">Erode, Tamil Nadu</p>
            </motion.div>
          </motion.div>
        </div>

        {/* ── Scroll indicator ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="hidden lg:flex flex-col items-center gap-2 mt-16"
          aria-hidden
        >
          <span className="text-xs font-medium text-text-secondary uppercase tracking-widest">Scroll to explore</span>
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
