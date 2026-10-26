import { motion } from 'framer-motion';
import { MessageSquare, Search, LayoutList, HardHat, CheckCircle2, ArrowRight } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

const steps = [
  {
    num:   '01',
    icon:  MessageSquare,
    title: 'Consultation',
    desc:  "Understand the customer's electricity needs, property details, and project requirements through an initial discussion.",
  },
  {
    num:   '02',
    icon:  Search,
    title: 'Site Inspection',
    desc:  'Evaluate the location, assess installation feasibility, rooftop conditions, and plan the system layout.',
  },
  {
    num:   '03',
    icon:  LayoutList,
    title: 'Customised System Design',
    desc:  'Plan an appropriate solar configuration based on site suitability, available space, and energy requirements.',
  },
  {
    num:   '04',
    icon:  HardHat,
    title: 'Professional Installation',
    desc:  'Install the selected solar equipment and associated components with attention to safety and technical quality.',
  },
  {
    num:   '05',
    icon:  CheckCircle2,
    title: 'Testing & Commissioning',
    desc:  'Inspect, test, commission, and hand over the system with guidance on basic operation and ongoing support.',
  },
];

function scrollToContact() {
  const el = document.getElementById('contact');
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  window.dispatchEvent(new CustomEvent('preselect-service', { detail: 'site-inspection' }));
}

export default function InstallationProcess() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="Your Solar Journey, Simplified."
          subtitle="A clear, structured five-step process that takes care of everything from the first conversation to final commissioning."
        />

        {/* Desktop timeline */}
        <div className="hidden lg:block relative mb-14">
          {/* Connector line */}
          <div
            aria-hidden
            className="absolute top-[2.25rem] left-[calc(10%+1.25rem)] right-[calc(10%+1.25rem)] h-0.5 bg-gradient-to-r from-forest-100 via-forest-400 to-forest-100"
          />

          <div className="grid grid-cols-5 gap-4">
            {steps.map(({ num, icon: Icon, title, desc }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                {/* Circle */}
                <div className="relative z-10 mb-6">
                  <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-forest-900 text-white shadow-float ring-4 ring-white">
                    <Icon size={22} strokeWidth={1.75} />
                  </span>
                  <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-solar-500 text-forest-900 text-[10px] font-bold font-heading shadow-sm">
                    {num}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-text-primary text-[0.9rem] mb-2 leading-snug">{title}</h3>
                <p className="text-text-secondary text-[0.78rem] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden relative pl-10 mb-12">
          {/* Vertical line */}
          <div aria-hidden className="absolute left-[1.625rem] top-0 bottom-0 w-0.5 bg-gradient-to-b from-forest-200 via-forest-400 to-forest-200" />

          <div className="space-y-6">
            {steps.map(({ num, icon: Icon, title, desc }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
              >
                {/* Circle */}
                <span className="absolute -left-10 flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-white text-xs font-bold font-heading ring-4 ring-white shadow-sm">
                  {num}
                </span>

                <div className="bg-surface rounded-2xl border border-border p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon size={18} className="text-forest-700 flex-shrink-0" strokeWidth={1.75} />
                    <h3 className="font-heading font-semibold text-text-primary text-sm">{title}</h3>
                  </div>
                  <p className="text-text-secondary text-xs leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 sm:p-8 bg-forest-900 rounded-3xl shadow-[0_8px_40px_rgba(15,76,58,0.3)]">
            <div className="text-left">
              <p className="font-heading font-bold text-white text-lg mb-1">Ready to get started?</p>
              <p className="text-white/70 text-sm">Schedule a free site inspection with our team today.</p>
            </div>
            <button
              onClick={scrollToContact}
              className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-solar-500 text-forest-900 font-bold font-heading text-sm hover:bg-solar-400 active:bg-solar-600 transition-colors duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-500 focus-visible:ring-offset-2 focus-visible:ring-offset-forest-900 whitespace-nowrap"
            >
              Schedule a Site Inspection
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
