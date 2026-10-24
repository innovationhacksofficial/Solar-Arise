import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle, Loader2, MessageCircle } from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { business } from '../config/business.js';
import { submitLead } from '../services/leadService.js';

/* ── Validation schema ─────────────────────────────────────────────────── */
const schema = z.object({
  fullName:      z.string().min(2, 'Please enter your full name.'),
  mobile:        z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number.'),
  email:         z.union([z.literal(''), z.string().email('Please enter a valid email address.')]).optional(),
  location:      z.string().min(2, 'Please enter your location or city.'),
  propertyType:  z.enum(['Residential', 'Commercial', 'Industrial'], { errorMap: () => ({ message: 'Please select a property type.' }) }),
  serviceRequired: z.enum(
    ['Solar Panel Purchase', 'Site Inspection', 'Solar System Design', 'Installation', 'Complete Solar Solution'],
    { errorMap: () => ({ message: 'Please select a service.' }) }
  ),
  monthlyBill:   z.string().optional(),
  message:       z.string().optional(),
  consent:       z.literal(true, { errorMap: () => ({ message: 'Please confirm your consent to proceed.' }) }),
});

const propertyTypes   = ['Residential', 'Commercial', 'Industrial'];
const serviceOptions  = ['Solar Panel Purchase', 'Site Inspection', 'Solar System Design', 'Installation', 'Complete Solar Solution'];

const whatsappUrl = () => {
  if (!business.whatsapp || business.whatsapp === '+91XXXXXXXXXX') return null;
  const num = business.whatsapp.replace(/\D/g, '');
  const msg = encodeURIComponent(business.whatsappMessage);
  return `https://wa.me/${num}?text=${msg}`;
};

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-red-600 text-xs font-medium">
      <AlertCircle size={12} />
      {message}
    </p>
  );
}

function Label({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-text-primary mb-1.5">
      {children}
      {required && <span aria-hidden className="ml-0.5 text-red-500">*</span>}
    </label>
  );
}

const inputCls = (hasError) =>
  `w-full px-4 py-3 rounded-xl border text-text-primary text-sm bg-white placeholder:text-text-secondary/60
   focus:outline-none focus:ring-2 transition-all duration-150
   ${hasError
     ? 'border-red-300 focus:ring-red-400'
     : 'border-border focus:border-forest-400 focus:ring-forest-400/30'}`;

/* ── Contact detail item ─────────────────────────────────────────────── */
function ContactItem({ icon: Icon, label, value, href }) {
  const inner = (
    <div className="flex items-start gap-3.5">
      <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-forest-50 border border-forest-100 flex-shrink-0">
        <Icon size={16} className="text-forest-700" strokeWidth={2} />
      </span>
      <div>
        <p className="text-xs font-medium text-text-secondary mb-0.5">{label}</p>
        <p className="text-sm font-medium text-text-primary leading-snug">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} className="block hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 rounded-lg">{inner}</a> : <div>{inner}</div>;
}

/* ── Main section ─────────────────────────────────────────────────────── */
export default function Contact() {
  const wa = whatsappUrl();
  const [submitState, setSubmitState] = useState(null); // null | 'loading' | { success, message }

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), mode: 'onBlur' });

  /* Pre-select service when triggered by a solution card CTA */
  useEffect(() => {
    const handler = (e) => {
      const map = { residential: 'Complete Solar Solution', commercial: 'Complete Solar Solution', industrial: 'Complete Solar Solution' };
      if (map[e.detail]) setValue('serviceRequired', map[e.detail], { shouldValidate: false });
    };
    window.addEventListener('preselect-service', handler);
    return () => window.removeEventListener('preselect-service', handler);
  }, [setValue]);

  const onSubmit = async (data) => {
    setSubmitState('loading');
    const result = await submitLead(data);
    setSubmitState(result);
    if (result.success) reset();
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-surface">
      <Container>
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Build Your Solar Future."
          subtitle="Tell us about your requirements, and our team will help you explore the right solar solution for your property."
        />

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">

          {/* ── Contact sidebar ───────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="bg-white rounded-2xl border border-border shadow-card p-6 space-y-5">
              <h3 className="font-heading font-semibold text-text-primary text-base mb-1">Contact Details</h3>

              {business.phone !== '+91-XXXXXXXXXX' && (
                <ContactItem icon={Phone} label="Phone" value={business.phone} href={`tel:${business.phone}`} />
              )}
              {business.email && (
                <ContactItem icon={Mail} label="Email" value={business.email} href={`mailto:${business.email}`} />
              )}
              {business.address && business.address !== 'Your Office Address, City, State – PIN' && (
                <ContactItem icon={MapPin} label="Office Address" value={business.address} />
              )}
              {business.businessHours && (
                <ContactItem icon={Clock} label="Business Hours" value={business.businessHours} />
              )}
              {business.serviceAreas && (
                <ContactItem icon={MapPin} label="Service Area" value={business.serviceAreas} />
              )}
            </div>

            {/* WhatsApp CTA */}
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-2xl bg-[#25D366] text-white font-semibold font-heading text-sm hover:bg-[#20bd5c] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            )}
          </motion.div>

          {/* ── Quote form ───────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white rounded-3xl border border-border shadow-card p-8"
          >
            <h3 className="font-heading font-bold text-text-primary text-lg mb-6">Request My Free Quote</h3>

            {/* Success state */}
            {submitState?.success && (
              <div role="alert" className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-green-50 border border-green-200 text-green-800">
                <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{submitState.message}</p>
              </div>
            )}

            {/* Error / not-configured state */}
            {submitState && !submitState.success && submitState !== 'loading' && (
              <div role="alert" className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-red-50 border border-red-200 text-red-800">
                <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{submitState.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {/* Row 1: Name + Mobile */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="fullName" required>Full Name</Label>
                  <input id="fullName" type="text" autoComplete="name" placeholder="Your full name" {...register('fullName')} className={inputCls(!!errors.fullName)} />
                  <FieldError message={errors.fullName?.message} />
                </div>
                <div>
                  <Label htmlFor="mobile" required>Mobile Number</Label>
                  <input id="mobile" type="tel" autoComplete="tel" placeholder="10-digit mobile number" maxLength={10} {...register('mobile')} className={inputCls(!!errors.mobile)} />
                  <FieldError message={errors.mobile?.message} />
                </div>
              </div>

              {/* Row 2: Email + Location */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="email">Email Address <span className="text-text-secondary text-xs font-normal">(optional)</span></Label>
                  <input id="email" type="email" autoComplete="email" placeholder="your@email.com" {...register('email')} className={inputCls(!!errors.email)} />
                  <FieldError message={errors.email?.message} />
                </div>
                <div>
                  <Label htmlFor="location" required>Location / City</Label>
                  <input id="location" type="text" placeholder="Your city or district" {...register('location')} className={inputCls(!!errors.location)} />
                  <FieldError message={errors.location?.message} />
                </div>
              </div>

              {/* Row 3: Property type + Service */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="propertyType" required>Property Type</Label>
                  <select id="propertyType" {...register('propertyType')} className={inputCls(!!errors.propertyType)}>
                    <option value="">Select type</option>
                    {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <FieldError message={errors.propertyType?.message} />
                </div>
                <div>
                  <Label htmlFor="serviceRequired" required>Service Required</Label>
                  <select id="serviceRequired" {...register('serviceRequired')} className={inputCls(!!errors.serviceRequired)}>
                    <option value="">Select service</option>
                    {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <FieldError message={errors.serviceRequired?.message} />
                </div>
              </div>

              {/* Monthly bill (optional) */}
              <div>
                <Label htmlFor="monthlyBill">Approx. Monthly Electricity Bill <span className="text-text-secondary text-xs font-normal">(optional)</span></Label>
                <input id="monthlyBill" type="text" placeholder="e.g. ₹2,000 – ₹5,000" {...register('monthlyBill')} className={inputCls(false)} />
              </div>

              {/* Message */}
              <div>
                <Label htmlFor="message">Project Requirements / Message <span className="text-text-secondary text-xs font-normal">(optional)</span></Label>
                <textarea id="message" rows={3} placeholder="Share any details about your property, existing setup, or requirements..." {...register('message')} className={`${inputCls(false)} resize-none`} />
              </div>

              {/* Consent */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    {...register('consent')}
                    className="mt-0.5 h-4 w-4 rounded border-border text-forest-900 focus:ring-forest-400 flex-shrink-0"
                  />
                  <span className="text-sm text-text-secondary leading-snug">
                    I consent to being contacted by the solar energy team regarding my enquiry.*
                  </span>
                </label>
                <FieldError message={errors.consent?.message} />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting || submitState === 'loading'}
                className="flex w-full items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-forest-900 text-white font-semibold font-heading text-base hover:bg-forest-800 transition-all duration-200 shadow-[0_4px_16px_rgba(15,76,58,0.2)] hover:shadow-[0_6px_24px_rgba(15,76,58,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {(isSubmitting || submitState === 'loading') ? (
                  <><Loader2 size={18} className="animate-spin" /> Sending…</>
                ) : 'Request My Free Quote'}
              </button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
