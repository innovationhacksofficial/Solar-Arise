import { motion } from 'framer-motion';
import { TrendingDown, Leaf, Clock, Unplug, Cpu, UserCheck, CreditCard, ArrowRight } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

const benefits = [
  {
    icon:  TrendingDown,
    title: 'Potential Electricity Bill Savings',
    desc:  'Solar generation can help reduce reliance on purchased grid electricity, depending on system size, performance, and your usage patterns.',
  },
  {
    icon:  Leaf,
    title: 'Renewable Energy Generation',
    desc:  'Generate clean, renewable electricity and contribute to more sustainable energy use for your home, business, or facility.',
  },
  {
    icon:  Clock,
    title: 'Long-Term Energy Value',
    desc:  'A well-planned solar installation can provide meaningful energy value over its operating lifetime.',
  },
  {
    icon:  Unplug,
    title: 'Reduced Grid Electricity Consumption',
    desc:  'Use more on-site solar power when generation is available, reducing your dependence on grid electricity.',
  },
  {
    icon:  Cpu,
    title: 'Customised System Options',
    desc:  'Choose from residential, commercial, industrial, and agricultural solar configurations, designed around your specific requirements.',
  },
  {
    icon:  UserCheck,
    title: 'Energy Solutions for Diverse Applications',
    desc:  'From rooftop solar to water pumps and fencing, our solutions cover a wide range of residential, commercial, and agricultural needs.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0 },
};

function scrollToContact() {
  const el = document.getElementById('contact');
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
}

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 lg:py-28 bg-surface">
      <Container>
        <SectionHeading
          eyebrow="Why Solar?"
          title="Smarter Energy. Greater Possibilities."
          subtitle="Solar energy offers a range of practical advantages for homes, businesses, industries, and agricultural properties."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.09 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="group p-7 bg-white rounded-2xl border border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-250"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-50 border border-forest-100 mb-5 transition-colors duration-200 group-hover:bg-forest-900 group-hover:border-forest-900">
                <Icon size={22} className="text-forest-700 group-hover:text-solar-500 transition-colors duration-200" strokeWidth={1.75} />
              </span>
              <h3 className="font-heading font-semibold text-text-primary text-base mb-2.5">{title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Financing information card ────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-10 p-6 sm:p-8 bg-white rounded-3xl border border-border shadow-card flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-solar-50 border border-solar-200">
            <CreditCard size={24} className="text-solar-600" strokeWidth={1.75} />
          </span>
          <div className="flex-1">
            <h3 className="font-heading font-bold text-text-primary text-base mb-1">Explore Financing Options</h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-1">
              Ask our team about available bank loan and EMI options for eligible solar projects.
            </p>
            <p className="text-xs text-text-secondary/70 italic">
              Financing availability and terms are subject to lender approval and current conditions.
            </p>
          </div>
          <button
            onClick={scrollToContact}
            className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-900 text-white font-semibold font-heading text-sm hover:bg-forest-800 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2"
          >
            Ask Us
            <ArrowRight size={15} />
          </button>
        </motion.div>
      </Container>
    </section>
  );
}
