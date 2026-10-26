/**
 * ─────────────────────────────────────────────
 *  BUSINESS CONFIGURATION — SOLAR ARISE
 *  Edit this file to customise the website for the client.
 *  Do NOT hard-code any of these values elsewhere.
 * ─────────────────────────────────────────────
 */

export const business = {
  // Brand
  name:    'Solar Arise',
  tagline: 'A Unique Reliable Solar Product',

  // Director
  director: 'T. Kathirvel',

  // Contact — confirmed from company brochure
  phone:          '+91-97892-81759',
  phoneAlt:       '+91-96002-81759',
  // WhatsApp: confirm with client which number is WhatsApp-enabled before going live
  // Using first number as primary; replace if different number is WhatsApp-enabled
  whatsapp:       '+919789281759',
  email:          'solararise1@gmail.com',
  address:        '81, Dheeran Towers, SDN Colony 2nd Street, Gobichettipalayam, Erode – 638476, Tamil Nadu, India.',
  addressLines: [
    '81, Dheeran Towers,',
    'SDN Colony 2nd Street,',
    'Gobichettipalayam,',
    'Erode – 638476,',
    'Tamil Nadu, India.',
  ],
  serviceAreas:   'Gobichettipalayam, Erode and surrounding areas',
  businessHours:  'Mon – Sat: 9:00 AM – 6:00 PM',

  // GST — transcribed from brochure; confirm before publication
  gstin: '33GFXPK6789A1ZT',

  // Maps — paste a Google Maps embed or directions URL here
  googleMapsUrl:  'https://maps.google.com/?q=Gobichettipalayam,Erode,Tamil+Nadu',

  // Domain — update before deployment
  domain: 'https://www.solarenergy.in',

  // Social media — leave empty ('') to hide the link
  social: {
    facebook:  '',
    instagram: '',
    linkedin:  '',
    youtube:   '',
    twitter:   '',
  },

  // Lead form — provide a real endpoint before going live
  // Supported: formspree.io URL | custom API endpoint | ''
  formEndpoint: '',   // e.g. 'https://formspree.io/f/XXXXXXXX'

  // WhatsApp pre-filled message
  whatsappMessage:
    'Hello, I am interested in solar energy solutions from Solar Arise. I would like to know more about your products and services.',

  // SEO
  seo: {
    title:       'SOLAR ARISE | Solar Panels & Installation in Gobichettipalayam, Erode',
    description:
      'Explore solar panels, inverters, batteries, rooftop solar installations, solar water pumps and customised solar solutions from Solar Arise in Gobichettipalayam, Erode, Tamil Nadu.',
    keywords:
      'solar arise, solar panel gobichettipalayam, solar installation erode, rooftop solar, residential solar, commercial solar, industrial solar, agricultural solar, solar water pump, solar fencing, solar system erode, solar power tamil nadu',
  },
};
