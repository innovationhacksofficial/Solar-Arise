import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { services } from '../data/services.js';

function scrollToContact(serviceId) {
  const el = document.getElementById('contact');
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  // Optionally pre-select service in form — handled via a global event
  window.dispatchEvent(new CustomEvent('preselect-service', { detail: serviceId }));
}

export default function SolarSolutions() {
  return (
    <section id="solutions" className="py-20 lg:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Solar Solutions"
          title="Smart Solar Solutions for Every Need"
          subtitle="Tailored solar energy systems designed around your property, electricity requirements, and long-term goals."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group flex flex-col rounded-3xl overflow-hidden border border-border bg-white shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-900/50 via-transparent to-transparent" />
                {/* Tag */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-forest-900/80 text-white text-xs font-semibold backdrop-blur-sm">
                  {service.title}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-7">
                <h3 className="font-heading font-bold text-xl text-text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2.5 mb-8 flex-1">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-text-primary">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-forest-50 border border-forest-200">
                        <Check size={11} className="text-forest-700" strokeWidth={2.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => scrollToContact(service.id)}
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl border border-forest-900 text-forest-900 font-semibold font-heading text-sm hover:bg-forest-900 hover:text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2"
                >
                  Enquire Now
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
