import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  User,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Award,
  Landmark,
  ChevronDown,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import { WhatsAppLogo, PhoneDialerLogo, GmailLogo, GoogleMapsLogo, InstagramLogo } from './BrandLogos';

const DIRECT_CHANNELS = [
  {
    eyebrow: 'WhatsApp',
    label: 'WhatsApp Chat',
    href: 'https://wa.me/919600281759?text=Hello%20Solar%20Arise!%20I%20want%20to%20discuss%20a%20solar%20rooftop%20project.',
    external: true,
    Logo: WhatsAppLogo,
    hoverStyle: 'hover:border-[#25D366]/60 hover:bg-[#25D366]/[0.03]',
    arrowHover: 'group-hover:text-[#25D366]',
  },
  {
    eyebrow: 'Direct Call',
    label: '+91 96002 81759',
    href: 'tel:+919600281759',
    external: false,
    Logo: PhoneDialerLogo,
    hoverStyle: 'hover:border-[#00AAEE]/60 hover:bg-[#00AAEE]/[0.03]',
    arrowHover: 'group-hover:text-[#00AAEE]',
  },
  {
    eyebrow: 'General Inquiries',
    label: 'contact@solararise.in',
    href: 'mailto:contact@solararise.in?subject=Direct%20Inquiry%20from%20Website',
    external: false,
    Logo: GmailLogo,
    hoverStyle: 'hover:border-[#0866C6]/50 hover:bg-[#0866C6]/[0.03]',
    arrowHover: 'group-hover:text-[#0866C6]',
  },
  {
    eyebrow: 'Customer Support',
    label: 'support@solararise.in',
    href: 'mailto:support@solararise.in?subject=Support%20Request%20from%20Website',
    external: false,
    Logo: GmailLogo,
    hoverStyle: 'hover:border-[#0866C6]/50 hover:bg-[#0866C6]/[0.03]',
    arrowHover: 'group-hover:text-[#0866C6]',
  },
  {
    eyebrow: 'Official Instagram',
    label: '@solararise.in',
    href: 'https://www.instagram.com/solararise.in/',
    external: true,
    fullWidth: true,
    Logo: InstagramLogo,
    hoverStyle: 'hover:border-[#E1306C]/60 hover:bg-[#E1306C]/[0.03]',
    arrowHover: 'group-hover:text-[#E1306C]',
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    phone: '',
    email: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, city, phone, email } = formData;

    // Build clean WhatsApp message with all form details
    const lines = [
      `🌞 *New Solar Quote Request — Solar Arise*`,
      ``,
      `👤 *Name:* ${name}`,
      city  ? `📍 *District:* ${city}`  : '',
      `📞 *Phone:* ${phone}`,
      email ? `📧 *Email:* ${email}` : '',
      ``,
      `💬 I saw your ad and I'm interested in solar installation. Please contact me with details about pricing, government subsidies, and installation process.`,
      ``,
      `🙏 Thank you! Please call me at the earliest convenience.`,
    ].filter(Boolean).join('\n');

    const whatsappUrl = `https://wa.me/919600281759?text=${encodeURIComponent(lines)}`;

    // Confetti celebration
    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#239B35', '#70D943', '#0866C6'] });
    } catch (_) {}

    setIsSubmitted(true);

    // Open WhatsApp with pre-filled message
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 300);

    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', city: '', phone: '', email: '' });
    }, 5000);
  };

  const trust = [
    { label: 'Free Consultation', Icon: User },
    { label: '2-Hour Response',   Icon: Clock },
    { label: 'MNRE Approved',     Icon: ShieldCheck },
    { label: 'TANGEDCO Partner',  Icon: Landmark },
    { label: '25-Year Warranty',  Icon: Award },
  ];

  return (
    <section
      id="contact"
      className="relative w-full scroll-mt-20"
      style={{ minHeight: '640px' }}
      aria-label="Contact Solar Arise"
    >


      {/* ── FULL-BLEED 50/50 split ── */}
      <div className="flex flex-col lg:flex-row min-h-[640px]">

        {/* LEFT — scenic background photo (restored) */}
        <div className="relative lg:w-1/2 w-full min-h-[320px] lg:min-h-0 overflow-hidden">
          <img
            src="/images/contact-solar-villa-bg.jpg"
            alt="Solar Arise (Solararise) rooftop solar villa installation in Gobichettipalayam, Gobi, Tamil Nadu"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* subtle right-side fade so card sits cleanly */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/30 lg:to-white/10 pointer-events-none" />
        </div>

        {/* RIGHT — white content card */}
        <div className="lg:w-1/2 w-full bg-white flex items-center justify-center px-6 sm:px-10 lg:px-14 py-14 sm:py-16">
          <div className="w-full max-w-xl">

            {/* ── HEADER ── */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-0.5 bg-[#239B35] rounded-full" />
                <span className="text-xs font-black tracking-[0.2em] uppercase text-[#239B35]">Contact Us</span>
              </div>
              <img
                src="/images/solar-arise-logo-192.webp"
                alt="Solar Arise Official Round Emblem"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-md ring-2 ring-[#239B35]/30 object-cover"
                width="48"
                height="48"
                loading="lazy"
              />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-[#0F1F5C] leading-tight mb-3">
              Get Your Solar<br className="hidden sm:block" /> Quote Today
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8 max-w-md">
              Fill in your details and our engineer will suggest the best solar solution for you.
            </p>

            {/* ── 2-COL GRID: trust badges + form ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">

              {/* LEFT SUB-COL — trust badges */}
              <div className="flex flex-col justify-between gap-4">
                {trust.map(({ label, Icon }) => (
                  <div key={label} className="flex items-center gap-3 group">
                    <div className="
                      w-10 h-10 rounded-full flex-shrink-0
                      bg-[#EAF8EE] text-[#239B35]
                      border border-[#239B35]/20
                      flex items-center justify-center
                      group-hover:bg-[#239B35] group-hover:text-white
                      transition-all duration-200
                    ">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-sm sm:text-base font-semibold text-[#0F1F5C]">{label}</span>
                  </div>
                ))}
              </div>

              {/* RIGHT SUB-COL — form fields */}
              <form id="contact-quote-form" onSubmit={handleSubmit} className="flex flex-col gap-3.5">

                {/* Full Name */}
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    id="contact-name-input"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name *"
                    className="
                      w-full pl-11 pr-4 py-3.5
                      rounded-xl border border-slate-300 bg-slate-50/80
                      text-base font-bold text-[#0F1F5C]
                      placeholder:text-slate-400 placeholder:font-medium
                      focus:outline-none focus:border-[#239B35] focus:bg-white focus:ring-2 focus:ring-[#239B35]/20
                      transition-all
                    "
                  />
                </div>

                {/* City / District */}
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <GoogleMapsLogo className="w-4 h-4" />
                  </div>
                  <select
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="
                      w-full pl-11 pr-8 py-3.5
                      rounded-xl border border-slate-300 bg-slate-50/80
                      text-base font-bold text-[#0F1F5C]
                      focus:outline-none focus:border-[#239B35] focus:bg-white focus:ring-2 focus:ring-[#239B35]/20
                      appearance-none cursor-pointer transition-all
                    "
                  >
                    <option value="">City / District in TN *</option>
                    <option>Gobichettipalayam</option>
                    <option>Erode</option>
                    <option>Coimbatore</option>
                    <option>Tiruppur</option>
                    <option>Salem</option>
                    <option>Namakkal</option>
                    <option>Karur</option>
                    <option>Dindigul</option>
                    <option>Madurai</option>
                    <option>Tiruchirappalli</option>
                    <option>Chennai</option>
                    <option>Other District</option>
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>

                {/* Phone */}
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <PhoneDialerLogo className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Phone Number *"
                    className="
                      w-full pl-11 pr-4 py-3.5
                      rounded-xl border border-slate-300 bg-slate-50/80
                      text-base font-bold text-[#0F1F5C]
                      placeholder:text-slate-400 placeholder:font-medium
                      focus:outline-none focus:border-[#239B35] focus:bg-white focus:ring-2 focus:ring-[#239B35]/20
                      transition-all
                    "
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <GmailLogo className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email Address *"
                    className="
                      w-full pl-11 pr-4 py-3.5
                      rounded-xl border border-slate-300 bg-slate-50/80
                      text-base font-bold text-[#0F1F5C]
                      placeholder:text-slate-400 placeholder:font-medium
                      focus:outline-none focus:border-[#239B35] focus:bg-white focus:ring-2 focus:ring-[#239B35]/20
                      transition-all
                    "
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="
                    w-full mt-1.5 py-4 px-6 rounded-xl
                    bg-gradient-to-r from-[#239B35] to-[#1d8229] hover:from-[#1d8229] hover:to-[#176a24]
                    text-white font-black text-base tracking-wider uppercase
                    flex items-center justify-center gap-2.5
                    shadow-lg hover:shadow-xl
                    hover:scale-[1.01] active:scale-[0.99]
                    transition-all duration-200 disabled:opacity-70 cursor-pointer
                  "
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Opening WhatsApp… 🚀</span>
                    </>
                  ) : (
                    <>
                      <WhatsAppLogo className="w-5 h-5" />
                      <span>Get Free Solar Quote via WhatsApp</span>
                    </>
                  )}
                </button>

              </form>

            </div>

            {/* Quick direct contact with Official Logos */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400 mb-3.5 text-center sm:text-left">
                Or Connect Directly with Us
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DIRECT_CHANNELS.map(({ eyebrow, label, href, external, fullWidth, Logo, hoverStyle, arrowHover }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className={`group flex flex-col justify-between gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-[0_2px_8px_rgba(7,27,73,0.04)] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] transition-all duration-200 cursor-pointer ${
                      fullWidth ? 'sm:col-span-2' : ''
                    } ${hoverStyle}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        {eyebrow}
                      </span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${arrowHover}`}
                      />
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                      <Logo className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                      <span className="text-[12px] xl:text-[13px] font-extrabold text-[#071B49] tracking-tight truncate">
                        {label}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* ── GOOGLE MAP — Full-width horizontal strip below the contact form ── */}
      <div className="relative w-full" style={{ height: '340px' }}>

        {/* Live Google Maps embed */}
        <iframe
          title="Solar Arise Office — Google Maps"
          src="https://maps.google.com/maps?q=81+Dheeran+Towers+SDN+Colony+2nd+Street+Gobichettipalayam+Erode+638476+Tamil+Nadu+India&output=embed&z=16"
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />



        {/* Floating address pill — bottom-left */}
        <div className="absolute bottom-5 left-5 z-20 pointer-events-none">
          <div className="bg-[#071B49]/90 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 shadow-2xl flex items-center gap-3 pointer-events-auto">
            <div className="w-8 h-8 rounded-lg bg-[#239B35] flex items-center justify-center shrink-0">
              <GoogleMapsLogo className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-black text-[#70D943] uppercase tracking-widest">Solar Arise</div>
              <div className="text-xs text-white/80 font-semibold">81, Dheeran Towers, Gobichettipalayam, Erode</div>
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=81+Dheeran+Towers+SDN+Colony+2nd+Street+Gobichettipalayam+Erode+638476"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#239B35] hover:bg-[#1a7a28] text-white text-xs font-black transition-all shadow-md whitespace-nowrap"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Directions</span>
            </a>
          </div>
        </div>

      </div>

    </section>
  );
}
