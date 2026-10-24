import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { business } from '../../config/business.js';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    const tipTimer = setTimeout(() => setTooltip(false), 5000);
    return () => { clearTimeout(timer); clearTimeout(tipTimer); };
  }, []);

  const num = business.whatsapp?.replace(/\D/g, '');
  const valid = num && num !== '91XXXXXXXXXX' && num.length >= 10;
  if (!valid) return null;

  const url = `https://wa.me/${num}?text=${encodeURIComponent(business.whatsappMessage)}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 flex items-end gap-3"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {tooltip && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="relative flex items-center gap-2 mb-1 px-4 py-2.5 bg-white rounded-xl shadow-float border border-border text-sm font-medium text-text-primary whitespace-nowrap"
              >
                Chat with us!
                <button
                  onClick={() => setTooltip(false)}
                  aria-label="Dismiss WhatsApp tooltip"
                  className="text-text-secondary hover:text-text-primary focus-visible:outline-none"
                >
                  <X size={14} />
                </button>
                {/* Arrow */}
                <span aria-hidden className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-r border-t border-border rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-float hover:bg-[#20bd5c] hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
          >
            <MessageCircle size={28} strokeWidth={2} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
