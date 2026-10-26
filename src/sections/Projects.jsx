import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { projects, categories } from '../data/projects.js';

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-surface">
      <Container>
        <SectionHeading
          eyebrow="Our Work"
          title="Solar Solutions in Action"
          subtitle="A selection of solar installations across residential, commercial, and industrial projects."
        />

        {/* Notice */}
        <div className="flex items-start gap-2.5 mb-8 px-4 py-3.5 rounded-xl bg-solar-50 border border-solar-200 text-sm text-text-secondary max-w-2xl mx-auto">
          <Info size={16} className="text-solar-500 flex-shrink-0 mt-0.5" />
          <p>
            <span className="font-medium text-text-primary">Note:</span>{' '}
            Illustrative images. Actual project photographs will be updated soon.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={[
                'px-5 py-2 rounded-xl text-sm font-semibold font-heading transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2',
                active === cat
                  ? 'bg-forest-900 text-white shadow-sm'
                  : 'bg-white text-text-secondary border border-border hover:border-forest-300 hover:text-text-primary',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-2xl overflow-hidden bg-white shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 aspect-[4/3]"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80&auto=format&fit=crop';
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-forest-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Tag */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-xs font-semibold text-forest-900">
                  {project.tag}
                </span>
                {/* Title overlay */}
                <div className="absolute bottom-0 inset-x-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-heading font-semibold text-white text-sm">{project.title}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
