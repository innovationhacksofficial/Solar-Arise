// ─── Services / Solution Categories data ───────────────────────────────────

export const services = [
  {
    id:          'residential',
    title:       'Residential Solar',
    description:
      'Customised rooftop solar systems designed to support cleaner energy generation and help homeowners manage electricity expenses.',
    features: [
      'Rooftop solar system design',
      'Customised capacity planning',
      'Professional installation',
      'Testing & commissioning',
    ],
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Residential rooftop solar panel installation on a home',
    color:    '#0F4C3A',
  },
  {
    id:          'commercial',
    title:       'Commercial Solar',
    description:
      'Solar energy solutions for commercial buildings, offices, shops, institutions, and business facilities seeking improved energy efficiency.',
    features: [
      'Site feasibility assessment',
      'Customised system design',
      'Energy requirement evaluation',
      'Professional setup and testing',
    ],
    image:
      'https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Commercial rooftop solar installation on an office building',
    color:    '#0F4C3A',
  },
  {
    id:          'industrial',
    title:       'Industrial Solar',
    description:
      'Scalable solar power solutions for industrial energy requirements, designed around site conditions and operational needs.',
    features: [
      'Technical site evaluation',
      'Customised system configuration',
      'Installation coordination',
      'Testing and commissioning',
    ],
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Large-scale industrial solar panel array installation',
    color:    '#0F4C3A',
  },
  {
    id:          'agricultural',
    title:       'Agricultural Solar',
    description:
      'Practical solar solutions for agricultural applications, including solar water pumping and energy systems for farms and rural properties.',
    features: [
      'Solar water pump systems',
      'Agricultural load assessment',
      'Off-grid and hybrid options',
      'Durable field installation',
    ],
    image:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80&auto=format&fit=crop',
    imageAlt: 'Agricultural solar panels and water pumping system in a farm field',
    color:    '#0F4C3A',
  },
];

// ─── System Types (On-Grid / Off-Grid / Hybrid) ─────────────────────────────

export const systemTypes = [
  {
    id:    'on-grid',
    label: 'On-Grid',
    icon:  'Zap',
    title: 'On-Grid Solar Systems',
    description:
      'Grid-connected solar systems designed to work alongside the electricity distribution network, subject to local connection rules. Suitable for properties with a stable grid supply.',
    suitable: ['Residential', 'Commercial', 'Industrial'],
  },
  {
    id:    'off-grid',
    label: 'Off-Grid',
    icon:  'Battery',
    title: 'Off-Grid Solar Systems',
    description:
      'Independent solar configurations that can include battery storage for locations where grid supply is unavailable or unsuitable. System design determines storage and backup capability.',
    suitable: ['Agricultural', 'Remote properties', 'Backup power'],
  },
  {
    id:    'hybrid',
    label: 'Hybrid',
    icon:  'GitMerge',
    title: 'Hybrid Solar Systems',
    description:
      'Solar systems that combine different power sources or storage arrangements according to system design. Configuration and capabilities depend on the specific system chosen.',
    suitable: ['Residential', 'Commercial', 'Versatile applications'],
  },
];
