import { Phone, Mail, MapPin, ArrowRight, Clock } from 'lucide-react';
import { business } from '../../config/business.js';

const navLinks = [
  { label: 'Home',         href: '#home' },
  { label: 'About Us',     href: '#about' },
  { label: 'Solutions',    href: '#solutions' },
  { label: 'Benefits',     href: '#benefits' },
  { label: 'Our Process',  href: '#process' },
  { label: 'Projects',     href: '#projects' },
  { label: 'FAQs',         href: '#faqs' },
  { label: 'Contact',      href: '#contact' },
];

const serviceLinks = [
  { label: 'Residential Solar', href: '#solutions' },
  { label: 'Commercial Solar',  href: '#solutions' },
  { label: 'Industrial Solar',  href: '#solutions' },
  { label: 'Agricultural Solar', href: '#solutions' },
  { label: 'Solar Water Pumps', href: '#solutions' },
  { label: 'Solar Fencing',     href: '#solutions' },
  { label: 'Hybrid Systems',    href: '#solutions' },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
}

export default function Footer() {
  const year = new Date().getFullYear();

  const wa = (() => {
    if (!business.whatsapp || business.whatsapp.includes('X')) return null;
    const num = business.whatsapp.replace(/\D/g, '');
    const msg = encodeURIComponent(business.whatsappMessage);
    return `https://wa.me/${num}?text=${msg}`;
  })();

  return (
    <footer className="bg-forest-950 text-white" role="contentinfo">
      {/* ── Main footer content ───────────────────────────────────── */}
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* 1. Brand & Overview */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
              className="inline-block mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-500 rounded-lg"
              aria-label="Solar Arise – back to top"
            >
              <img
                src="/solar_arise.png"
                alt="Solar Arise logo"
                className="h-12 w-auto object-contain bg-white/90 p-1 rounded-lg"
                loading="lazy"
              />
            </a>
            <p className="text-white/70 text-sm leading-relaxed mb-4 max-w-xs">
              {business.tagline} — delivering premium solar panels, on-grid & off-grid inverters, batteries, and turn-key installation services across Gobichettipalayam, Erode, and Western Tamil Nadu.
            </p>
            <div className="text-xs text-white/50 space-y-1">
              <p><span className="text-white/70 font-semibold">Managing Director:</span> {business.director}</p>
              <p><span className="text-white/70 font-semibold">GSTIN:</span> {business.gstin}</p>
            </div>
          </div>

          {/* 2. Quick Navigation Links (in 1-by-1 sequence) */}
          <div>
            <h3 className="font-heading font-semibold text-sm text-white uppercase tracking-widest mb-5 border-b border-white/10 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="flex items-center gap-2 text-white/70 text-sm hover:text-solar-400 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-solar-500 rounded group"
                  >
                    <ArrowRight size={13} className="text-solar-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Solar Services */}
          <div>
            <h3 className="font-heading font-semibold text-sm text-white uppercase tracking-widest mb-5 border-b border-white/10 pb-2">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="flex items-center gap-2 text-white/70 text-sm hover:text-solar-400 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-solar-500 rounded group"
                  >
                    <ArrowRight size={13} className="text-solar-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact & Inquiries */}
          <div>
            <h3 className="font-heading font-semibold text-sm text-white uppercase tracking-widest mb-5 border-b border-white/10 pb-2">
              Contact Us
            </h3>
            <div className="space-y-3.5 mb-6">
              <a
                href={`tel:${business.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-2.5 text-white/80 text-sm hover:text-solar-400 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-solar-500 rounded group"
              >
                <div className="h-7 w-7 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-solar-500/20">
                  <Phone size={14} className="text-solar-400" />
                </div>
                <span>{business.phone}</span>
              </a>
              <a
                href={`tel:${business.phoneAlt.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-2.5 text-white/80 text-sm hover:text-solar-400 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-solar-500 rounded group"
              >
                <div className="h-7 w-7 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-solar-500/20">
                  <Phone size={14} className="text-solar-400" />
                </div>
                <span>{business.phoneAlt}</span>
              </a>
              <a
                href={`mailto:${business.email}`}
                className="flex items-center gap-2.5 text-white/80 text-sm hover:text-solar-400 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-solar-500 rounded group"
              >
                <div className="h-7 w-7 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-solar-500/20">
                  <Mail size={14} className="text-solar-400" />
                </div>
                <span className="truncate">{business.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-white/70 text-sm">
                <div className="h-7 w-7 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} className="text-solar-400" />
                </div>
                <span className="leading-relaxed">
                  {business.addressLines.join(' ')}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-white/60 text-xs">
                <div className="h-7 w-7 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Clock size={14} className="text-solar-400" />
                </div>
                <span>{business.businessHours}</span>
              </div>
            </div>

            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-solar-500 text-forest-900 font-bold font-heading text-sm hover:bg-solar-400 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-500"
            >
              Get a Free Quote
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* ── Bottom bar (One by One Sequence) ───────────────────────── */}
      <div className="border-t border-white/10 mx-auto max-w-container px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center text-center space-y-2 text-xs text-white/50">
          <p className="font-medium text-white/80">
            &copy; {year} {business.name}. All rights reserved.
          </p>
          <p className="text-white/50">
            Serving {business.serviceAreas}
          </p>
          <p className="pt-1 text-white/60">
            Designed &amp; developed by{' '}
            <a
              href="https://www.innovationhacks.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-solar-400 hover:text-solar-300 font-semibold transition-colors underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-solar-500 rounded"
            >
              Innovation Hacks
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
