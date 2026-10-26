import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { business } from '../../config/business.js';

export default function CallButton() {
  const phoneNumber = business.phoneAlt || business.phone || '+91-96002-81759';
  const cleanNumber = phoneNumber.replace(/[^+\d]/g, '');

  return (
    <motion.a
      href={`tel:${cleanNumber}`}
      aria-label={`Call Solar Arise: ${phoneNumber}`}
      title={`Call: ${phoneNumber}`}
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white shadow-float hover:scale-110 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2"
    >
      <Phone size={24} strokeWidth={2.4} />
    </motion.a>
  );
}
