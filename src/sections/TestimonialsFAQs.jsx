import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageSquareQuote } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { faqs } from '../data/faqs.js';

/* ── FAQ Accordion item ─────────────────────────────────────────────────── */
function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="border border-border rounded-2xl overflow-hidden">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${item.id}`}
          id={`faq-btn-${item.id}`}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-forest-50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest-700"
        >
          <span className="font-heading font-semibold text-text-primary text-[0.95rem] leading-snug">
            {item.question}
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="flex-shrink-0"
          >
            <ChevronDown size={18} className={isOpen ? 'text-forest-700' : 'text-text-secondary'} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-answer-${item.id}`}
            role="region"
            aria-labelledby={`faq-btn-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-1 bg-forest-50 border-t border-border">
              <p className="text-text-secondary text-sm leading-relaxed">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Main section ───────────────────────────────────────────────────────── */
export default function TestimonialsFAQs() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faqs" className="py-20 lg:py-28 bg-white">
      <Container>
        {/* Confidence statement — shown until verified testimonials are available */}
        <div className="mb-16 rounded-3xl bg-forest-900 text-white p-10 lg:p-14 text-center relative overflow-hidden">
          <div aria-hidden className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-forest-800/50" />
            <div className="absolute -bottom-12 -left-12 w-56 h-56 rounded-full bg-forest-800/40" />
          </div>
          <div className="relative">
            <MessageSquareQuote size={36} className="mx-auto mb-4 text-solar-500" strokeWidth={1.5} />
            <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-4 tracking-tight">
              What Our Customers Say
            </h2>
            <p className="text-white/70 text-base leading-relaxed max-w-xl mx-auto mb-6">
              We are proud to serve homeowners, businesses, and industrial customers who trust us to deliver
              professional, end-to-end solar energy solutions.
            </p>
            <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-white/60">
              Verified customer testimonials will be published here shortly.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <SectionHeading
          eyebrow="FAQs"
          title="Questions? We Have Answers."
          subtitle="Here are answers to the most common questions we receive about our solar energy services."
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: faq.id * 0.04 }}
            >
              <FAQItem
                item={faq}
                isOpen={openId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
