import { motion } from 'framer-motion';
import { TrendingDown, Leaf, Clock, Unplug, Cpu, UserCheck } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

const benefits = [
  {
    icon:  TrendingDown,
    title: 'Lower Electricity Expenses',
    desc:  'Solar generation can help reduce reliance on purchased grid electricity, depending on system performance and usage.',
  },
  {
    icon:  Leaf,
    title: 'Cleaner Energy',
    desc:  'Generate renewable electricity and support a more sustainable future for your home, business, or facility.',
  },
  {
    icon:  Clock,
    title: 'Long-Term Value',
    desc:  'A well-planned solar installation can provide value over its operating lifetime.',
  },
  {
    icon:  Unplug,
    title: 'Reduced Grid Dependence',
    desc:  'Use more on-site solar power when generation is available, reducing your reliance on the electricity grid.',
  },
  {
    icon:  Cpu,
    title: 'Solutions Built Around Your Needs',
    desc:  'Choose system specifications informed by your energy requirements, property type, and available space.',
  },
  {
    icon:  UserCheck,
    title: 'Professional Implementation',
    desc:  'Benefit from guided installation, testing, and commissioning carried out by trained professionals.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0 },
};

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 lg:py-28 bg-surface">
      <Container>
        <SectionHeading
          eyebrow="Why Solar?"
          title="Why Choose Solar Energy?"
          subtitle="Solar energy offers a range of practical advantages for homes, businesses, and industrial facilities."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.09 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map(({ icon: Icon, title, desc }, i) => (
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
      </Container>
    </section>
  );
}
