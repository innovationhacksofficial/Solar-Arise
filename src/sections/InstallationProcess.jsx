import { motion } from 'framer-motion';
import { MessageSquare, Search, LayoutList, HardHat, CheckCircle2 } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

const steps = [
  {
    num:   '01',
    icon:  MessageSquare,
    title: 'Consultation',
    desc:  "Understand the customer's property, electricity needs, and project expectations through an initial discussion.",
  },
  {
    num:   '02',
    icon:  Search,
    title: 'Site Inspection',
    desc:  'Assess the rooftop or installation space, site conditions, and technical feasibility to plan accordingly.',
  },
  {
    num:   '03',
    icon:  LayoutList,
    title: 'Customised System Design',
    desc:  'Plan the system configuration according to site suitability, space availability, and energy requirements.',
  },
  {
    num:   '04',
    icon:  HardHat,
    title: 'Installation',
    desc:  'Carry out professional on-site installation and equipment setup with attention to safety and quality.',
  },
  {
    num:   '05',
    icon:  CheckCircle2,
    title: 'Testing, Commissioning & Handover',
    desc:  "Verify the installed system, complete commissioning, and walk you through basic usage and support procedures.",
  },
];

export default function InstallationProcess() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="From Consultation to Clean Energy"
          subtitle="A clear, structured process that takes care of everything from the first conversation to final commissioning."
        />

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Connector line */}
          <div
            aria-hidden
            className="absolute top-[2.25rem] left-[calc(10%+1.25rem)] right-[calc(10%+1.25rem)] h-0.5 bg-gradient-to-r from-forest-200 via-forest-400 to-forest-200"
          />

          <div className="grid grid-cols-5 gap-6">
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
                  <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-solar-500 text-forest-900 text-[10px] font-bold font-heading">
                    {num}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-text-primary text-[0.95rem] mb-2 leading-snug">{title}</h3>
                <p className="text-text-secondary text-[0.8rem] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden relative pl-10">
          {/* Vertical line */}
          <div aria-hidden className="absolute left-[1.625rem] top-0 bottom-0 w-0.5 bg-forest-100" />

          <div className="space-y-8">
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
                <span className="absolute -left-10 flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-white text-xs font-bold font-heading ring-4 ring-white">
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
      </Container>
    </section>
  );
}
