import { motion } from 'framer-motion';
import { ShieldCheck, Sliders, GitMerge, HeartHandshake } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

const cards = [
  { icon: ShieldCheck, title: 'Quality-Focused Products',    desc: 'We source and supply solar panels and components with a focus on quality and long-term performance.' },
  { icon: Sliders,     title: 'Tailored Energy Solutions',   desc: 'Systems are designed around your property, space, and electricity requirements — not a generic template.' },
  { icon: GitMerge,    title: 'End-to-End Project Support',  desc: 'From the initial site inspection to installation, testing, and commissioning, we coordinate the entire process.' },
  { icon: HeartHandshake, title: 'Customer-First Service',  desc: 'We take time to understand your needs and explain your options so you can make an informed decision.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-surface">
      <Container>
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Image column ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-card-hover">
              <img
                src="https://images.unsplash.com/photo-1624397640148-949b1732bb0a?w=800&q=80&auto=format&fit=crop"
                alt="Solar engineer inspecting rooftop solar panel installation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-900/20 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-5 -right-5 bg-forest-900 text-white rounded-2xl p-5 shadow-float"
              aria-hidden
            >
              <p className="font-heading font-bold text-2xl text-solar-500">100%</p>
              <p className="text-xs text-white/70 font-medium mt-0.5">Customer First</p>
            </motion.div>
          </motion.div>

          {/* ── Text column ──────────────────────────────────────── */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="About Us"
              title="Your Trusted Partner in Sustainable Energy"
              align="left"
              className="mb-8"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="text-text-secondary leading-relaxed mb-10 text-base lg:text-[1.05rem]"
            >
              We provide complete solar energy solutions, from high-quality solar panel sales to
              professional on-site installation. Our services include site inspection, customised
              system design, installation, testing, and commissioning to ensure dependable
              performance and efficient energy use. Our customer-first approach helps us deliver
              solutions tailored to individual requirements.
            </motion.p>

            {/* Benefit cards */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ staggerChildren: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {cards.map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="p-5 bg-white rounded-2xl border border-border shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 border border-forest-200 mb-3">
                    <Icon size={18} className="text-forest-700" strokeWidth={2} />
                  </span>
                  <h3 className="font-heading font-semibold text-text-primary text-sm mb-1.5">{title}</h3>
                  <p className="text-text-secondary text-xs leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
