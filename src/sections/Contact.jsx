import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle, Loader2,
  ExternalLink,
} from 'lucide-react';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { business } from '../config/business.js';
import { saveLead } from '../services/leadService.js';

/* Official WhatsApp SVG */
function WhatsAppSVG() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path fill="#fff" d="M33.945 14.04A13.802 13.802 0 0 0 24.02 10C16.83 10 11 15.832 11 23.02c0 2.29.599 4.524 1.74 6.494L11 38l8.688-2.28a13.87 13.87 0 0 0 6.33 1.56h.006C33.21 37.28 39 31.447 39 24.26c0-3.684-1.433-7.148-4.055-9.22ZM24.02 34.95h-.005a11.52 11.52 0 0 1-5.874-1.607l-.42-.25-4.36 1.143 1.164-4.25-.274-.436a11.478 11.478 0 0 1-1.761-6.13c0-6.348 5.16-11.51 11.508-11.51a11.43 11.43 0 0 1 8.14 3.376 11.43 11.43 0 0 1 3.363 8.14c-.003 6.35-5.162 11.524-11.48 11.524Zm6.312-8.627c-.345-.173-2.042-1.007-2.36-1.124-.316-.115-.547-.172-.776.173-.23.345-.893 1.122-1.094 1.352-.2.23-.402.258-.747.086-.345-.172-1.456-.537-2.775-1.713-1.026-.916-1.718-2.047-1.92-2.392-.2-.344-.022-.53.15-.702.155-.154.345-.402.518-.603.172-.2.23-.345.345-.575.115-.23.058-.432-.029-.604-.086-.172-.776-1.872-1.063-2.562-.28-.673-.565-.582-.777-.592-.2-.009-.43-.011-.66-.011-.23 0-.603.086-.919.432-.316.345-1.207 1.18-1.207 2.878 0 1.697 1.236 3.337 1.407 3.567.172.23 2.432 3.714 5.892 5.209.824.355 1.467.568 1.969.727.827.263 1.58.226 2.174.137.663-.099 2.042-.835 2.33-1.641.288-.806.288-1.497.202-1.642-.086-.144-.316-.23-.661-.402Z"/>
    </svg>
  );
}

const WEB3FORMS_KEY = '52d2838f-fc0b-4eb1-b9e2-8cdb25d2ec8b';

const customerCategories = ['Residential', 'Commercial', 'Industrial', 'Agricultural'];

const serviceOptions = [
  'Solar Panels', 'Solar Inverters', 'Solar Batteries',
  'Residential Installation', 'Commercial Installation', 'Industrial Installation',
  'Agricultural Solar', 'Solar Water Pumps', 'Solar Fencing',
  'Hybrid Solar', 'Site Inspection', 'Complete Solar Solution',
];

const whatsappUrl = () => {
  if (!business.whatsapp || business.whatsapp.includes('X')) return null;
  const num = business.whatsapp.replace(/\D/g, '');
  const msg = encodeURIComponent(business.whatsappMessage);
  return `https://wa.me/${num}?text=${msg}`;
};

function Label({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-text-primary mb-1.5">
      {children}
      {required && <span aria-hidden className="ml-0.5 text-red-500">*</span>}
    </label>
  );
}

const inputCls = 'w-full px-4 py-3 rounded-xl border border-border text-text-primary text-sm bg-white placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:border-forest-400 focus:ring-forest-400/30 transition-all duration-150';

/* ── Contact detail item ─────────────────────────────────────────────── */
function ContactItem({ icon: Icon, label, value, href, className = '' }) {
  const inner = (
    <div className={`flex items-start gap-3.5 ${className}`}>
      <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-forest-50 border border-forest-100">
        <Icon size={17} className="text-forest-700" strokeWidth={2} />
      </span>
      <div>
        <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-0.5">{label}</p>
        <p className="text-sm font-medium text-text-primary leading-snug">{value}</p>
      </div>
    </div>
  );
  return href
    ? <a href={href} className="block hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 rounded-lg" target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>{inner}</a>
    : <div>{inner}</div>;
}

/* ── Main section ─────────────────────────────────────────────────────── */
export default function Contact() {
  const wa = whatsappUrl();
  const [submitState, setSubmitState] = useState(null); // null | 'loading' | { success, message }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitState(null);

    const formData = new FormData(e.target);
    formData.append('access_key', WEB3FORMS_KEY);
    // Label the email subject so it shows nicely in inbox
    formData.append('subject', 'New Solar Enquiry – Solar Arise Website');
    formData.append('from_name', 'Solar Arise Website');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setSubmitState({ success: true, message: 'Thank you! Your enquiry has been received. We will be in touch shortly.' });
        formRef.current?.reset();
        // Also save to MongoDB Atlas (for admin panel) – fire and forget
        saveLead(Object.fromEntries(new FormData(e.target)));
      } else {
        setSubmitState({ success: false, message: data.message || 'Something went wrong. Please try again or call us directly.' });
      }
    } catch {
      setSubmitState({ success: false, message: 'Unable to reach the server. Please check your internet connection or call us directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-surface">
      <Container>
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Start Your Solar Journey."
          subtitle="Looking for a solar energy solution? Contact SOLAR ARISE to discuss your requirements and request a personalised quotation."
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
            {/* Company name card */}
            <div className="bg-forest-900 text-white rounded-2xl p-6 shadow-[0_8px_32px_rgba(15,76,58,0.25)]">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/solar_arise.png"
                  alt="Solar Arise logo"
                  className="h-10 w-auto object-contain"
                  loading="lazy"
                />
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                {business.tagline}
              </p>
              <p className="text-white/50 text-xs mt-2 font-medium">Director: {business.director}</p>
            </div>

            {/* Contact details card */}
            <div className="bg-white rounded-2xl border border-border shadow-card p-6 space-y-5">
              <h3 className="font-heading font-semibold text-text-primary text-base">Contact Details</h3>

              <ContactItem
                icon={Phone}
                label="Primary Phone"
                value={business.phone}
                href={`tel:${business.phone.replace(/[^+\d]/g, '')}`}
              />
              <ContactItem
                icon={Phone}
                label="Alternative Phone"
                value={business.phoneAlt}
                href={`tel:${business.phoneAlt.replace(/[^+\d]/g, '')}`}
              />
              <ContactItem
                icon={Mail}
                label="Email"
                value={business.email}
                href={`mailto:${business.email}`}
              />
              <ContactItem
                icon={MapPin}
                label="Office Address"
                value={business.address}
              />
              <ContactItem
                icon={Clock}
                label="Business Hours"
                value={business.businessHours}
              />
              <ContactItem
                icon={MapPin}
                label="Service Area"
                value={business.serviceAreas}
              />
            </div>

            {/* Maps link */}
            {business.googleMapsUrl && (
              <a
                href={business.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full px-6 py-3.5 rounded-2xl bg-white border border-border text-text-primary font-semibold font-heading text-sm hover:bg-surface hover:border-forest-300 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 focus-visible:ring-offset-2"
              >
                <MapPin size={18} className="text-forest-700" />
                Get Directions on Google Maps
                <ExternalLink size={14} className="text-text-secondary" />
              </a>
            )}

            {/* WhatsApp CTA */}
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-2xl bg-[#25D366] text-white font-semibold font-heading text-sm hover:bg-[#1fb957] active:bg-[#18a34c] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
              >
                <WhatsAppSVG />
                Chat on WhatsApp
              </a>
            )}

            {/* GSTIN note */}
            {business.gstin && (
              <p className="text-center text-xs text-text-secondary/60">
                GSTIN: {business.gstin}
                <span className="block mt-0.5 italic">Confirm with client before publishing</span>
              </p>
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
            <h3 className="font-heading font-bold text-text-primary text-xl mb-2">Request My Free Quote</h3>
            <p className="text-text-secondary text-sm mb-7">Fill in the form and we will get in touch to discuss your requirements.</p>

            {/* Success state */}
            {submitState?.success && (
              <div role="alert" className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-green-50 border border-green-200 text-green-800">
                <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{submitState.message}</p>
              </div>
            )}

            {/* Error state */}
            {submitState && !submitState.success && submitState !== 'loading' && (
              <div role="alert" className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-amber-50 border border-amber-200 text-amber-800">
                <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">{submitState.message}</p>
                  <p className="text-xs mt-1 text-amber-700">
                    Alternatively, call us on{' '}
                    <a href={`tel:${business.phone.replace(/[^+\d]/g, '')}`} className="font-semibold underline">{business.phone}</a>
                    {' '}or email{' '}
                    <a href={`mailto:${business.email}`} className="font-semibold underline">{business.email}</a>
                  </p>
                </div>
              </div>
            )}

            <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
              {/* Row 1: Name + Mobile */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="fullName" required>Full Name</Label>
                  <input id="fullName" name="fullName" type="text" autoComplete="name" placeholder="Your full name" required className={inputCls} />
                </div>
                <div>
                  <Label htmlFor="mobile" required>Mobile Number</Label>
                  <input id="mobile" name="mobile" type="tel" autoComplete="tel" placeholder="10-digit mobile number" maxLength={10} required className={inputCls} />
                </div>
              </div>

              {/* Row 2: Email + Location */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="email">Email Address <span className="text-text-secondary text-xs font-normal">(optional)</span></Label>
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="your@email.com" className={inputCls} />
                </div>
                <div>
                  <Label htmlFor="location" required>Location / City</Label>
                  <input id="location" name="location" type="text" placeholder="Your city or district" required className={inputCls} />
                </div>
              </div>

              {/* Row 3: Customer category + Service */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="customerCategory" required>Customer Category</Label>
                  <select id="customerCategory" name="customerCategory" required className={inputCls}>
                    <option value="">Select category</option>
                    {customerCategories.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <Label htmlFor="serviceRequired" required>Required Product or Service</Label>
                  <select id="serviceRequired" name="serviceRequired" required className={inputCls}>
                    <option value="">Select product or service</option>
                    {['Solar Panels','Solar Inverters','Solar Batteries','Residential Installation','Commercial Installation','Industrial Installation','Agricultural Solar','Solar Water Pumps','Solar Fencing','Hybrid Solar','Site Inspection','Complete Solar Solution'].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Monthly bill */}
              <div>
                <Label htmlFor="monthlyBill">Approximate Monthly Electricity Bill <span className="text-text-secondary text-xs font-normal">(optional)</span></Label>
                <input id="monthlyBill" name="monthlyBill" type="text" placeholder="e.g. ₹2,000 – ₹5,000" className={inputCls} />
              </div>

              {/* Message */}
              <div>
                <Label htmlFor="message">Project Details / Message <span className="text-text-secondary text-xs font-normal">(optional)</span></Label>
                <textarea id="message" name="message" rows={3} placeholder="Share any details about your property, current setup, or specific requirements..." className={`${inputCls} resize-none`} />
              </div>

              {/* Consent */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-0.5 h-4 w-4 rounded border-border text-forest-900 focus:ring-forest-400 flex-shrink-0"
                  />
                  <span className="text-sm text-text-secondary leading-snug">
                    I consent to being contacted by SOLAR ARISE regarding my solar energy enquiry.*
                  </span>
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-forest-900 text-white font-semibold font-heading text-base hover:bg-forest-800 transition-all duration-200 shadow-[0_4px_20px_rgba(15,76,58,0.25)] hover:shadow-[0_8px_28px_rgba(15,76,58,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-900 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <><Loader2 size={18} className="animate-spin" /> Sending…</>
                ) : 'Request My Free Quote'}
              </button>

              <p className="text-center text-xs text-text-secondary/60">
                * Required field. Your information is used solely to respond to your enquiry.
              </p>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
