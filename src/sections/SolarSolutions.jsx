import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, Zap, Battery, GitMerge, Home, Building2, Factory, Tractor, ShoppingBag } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { services, systemTypes } from '../data/services.js';
import { products, productCategories } from '../data/products.js';

function scrollToContact(preselect) {
  const el = document.getElementById('contact');
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  window.dispatchEvent(new CustomEvent('preselect-service', { detail: preselect }));
}

const categoryIcons = {
  residential:  Home,
  commercial:   Building2,
  industrial:   Factory,
  agricultural: Tractor,
};

const systemIcons = {
  Zap,
  Battery,
  GitMerge,
};

const tabs = ['Solutions', 'Products', 'System Types'];

export default function SolarSolutions() {
  const [activeTab, setActiveTab]                 = useState('Solutions');
  const [activeProductCat, setActiveProductCat]   = useState('All');

  const filteredProducts =
    activeProductCat === 'All'
      ? products
      : products.filter((p) => p.category === activeProductCat);

  return (
    <section id="solutions" className="py-20 lg:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Solar Solutions"
          title="Complete Solar Solutions for Every Requirement"
          subtitle="Tailored solar energy systems, professional-grade products, and end-to-end support designed around your specific needs."
        />

        {/* ── Tab switcher ──────────────────────────────────────────────── */}
        <div className="flex justify-center mb-12">
          <div className="flex gap-1 p-1 bg-surface rounded-xl border border-border" role="tablist" aria-label="Solution categories">
            {tabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={[
                  'px-5 py-2.5 rounded-lg text-sm font-semibold font-heading transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900',
                  activeTab === tab
                    ? 'bg-forest-900 text-white shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white',
                ].join(' ')}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">

          {/* ── Tab 1: Solutions ────────────────────────────────────────── */}
          {activeTab === 'Solutions' && (
            <motion.div
              key="solutions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {services.map((service, i) => {
                  const CatIcon = categoryIcons[service.id] || Home;
                  return (
                    <motion.article
                      key={service.id}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.08 }}
                      className="group flex flex-col rounded-3xl overflow-hidden border border-border bg-white shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                    >
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-900/55 via-forest-900/10 to-transparent" />
                        <span className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900/80 text-white text-xs font-semibold backdrop-blur-sm">
                          <CatIcon size={12} />
                          {service.title}
                        </span>
                      </div>

                      {/* Body */}
                      <div className="flex flex-col flex-1 p-6">
                        <h3 className="font-heading font-bold text-lg text-text-primary mb-2.5">
                          {service.title}
                        </h3>
                        <p className="text-text-secondary text-sm leading-relaxed mb-5">
                          {service.description}
                        </p>

                        {/* Features */}
                        <ul className="space-y-2 mb-6 flex-1">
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
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ── Tab 2: Products ─────────────────────────────────────────── */}
          {activeTab === 'Products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              {/* Product category filters */}
              <div className="flex flex-wrap justify-center gap-2 mb-8" role="group" aria-label="Filter products by category">
                {productCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveProductCat(cat)}
                    aria-pressed={activeProductCat === cat}
                    className={[
                      'px-4 py-2 rounded-lg text-sm font-semibold font-heading transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900',
                      activeProductCat === cat
                        ? 'bg-forest-900 text-white shadow-sm'
                        : 'bg-surface text-text-secondary border border-border hover:border-forest-300 hover:text-text-primary',
                    ].join(' ')}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="popLayout">
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <motion.article
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-white shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                    >
                      {/* Product image */}
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-900/40 to-transparent" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-xs font-semibold text-forest-900">
                          {product.category}
                        </span>
                      </div>

                      {/* Product body */}
                      <div className="flex flex-col flex-1 p-5">
                        <h3 className="font-heading font-bold text-base text-text-primary mb-2">{product.name}</h3>
                        <p className="text-text-secondary text-xs leading-relaxed mb-2 flex-1">{product.description}</p>
                        <p className="text-xs text-forest-700 font-medium mb-4 flex items-start gap-1.5">
                          <ShoppingBag size={12} className="flex-shrink-0 mt-0.5" />
                          {product.useCase}
                        </p>
                        <button
                          onClick={() => scrollToContact(product.id)}
                          className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-xl bg-forest-50 border border-forest-200 text-forest-900 font-semibold font-heading text-xs hover:bg-forest-900 hover:text-white hover:border-forest-900 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900"
                        >
                          Enquire About This Product
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── Tab 3: System Types ─────────────────────────────────────── */}
          {activeTab === 'System Types' && (
            <motion.div
              key="systems"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {systemTypes.map((sys, i) => {
                  const SysIcon = systemIcons[sys.icon] || Zap;
                  return (
                    <motion.div
                      key={sys.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="p-7 bg-white rounded-3xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
                    >
                      {/* Icon */}
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 border border-forest-200 mb-5 group-hover:bg-forest-900 group-hover:border-forest-900 transition-colors duration-300">
                        <SysIcon size={24} className="text-forest-700 group-hover:text-solar-500 transition-colors duration-300" strokeWidth={1.75} />
                      </span>

                      {/* Label badge */}
                      <span className="inline-block px-3 py-1 rounded-full bg-solar-50 border border-solar-200 text-solar-600 text-xs font-semibold uppercase tracking-wide mb-3">
                        {sys.label}
                      </span>

                      <h3 className="font-heading font-bold text-xl text-text-primary mb-3 leading-snug">
                        {sys.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed mb-5">
                        {sys.description}
                      </p>

                      {/* Suitable for */}
                      <div>
                        <p className="text-xs font-semibold text-text-primary uppercase tracking-wide mb-2">Suitable for:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {sys.suitable.map((s) => (
                            <span key={s} className="px-2.5 py-1 rounded-lg bg-forest-50 border border-forest-100 text-forest-700 text-xs font-medium">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => scrollToContact(sys.id)}
                        className="mt-6 inline-flex items-center gap-2 text-forest-900 text-sm font-semibold font-heading hover:gap-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 rounded-lg"
                      >
                        Enquire About {sys.label} System
                        <ArrowRight size={15} />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </Container>
    </section>
  );
}
