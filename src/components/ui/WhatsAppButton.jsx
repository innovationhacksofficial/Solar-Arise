import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { business } from '../../config/business.js';

/* Official WhatsApp brand SVG icon */
function WhatsAppIcon({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="24" fill="#25D366" />
      <path
        fill="#fff"
        d="M33.945 14.04A13.802 13.802 0 0 0 24.02 10C16.83 10 11 15.832 11 23.02c0 2.29.599 4.524 1.74 6.494L11 38l8.688-2.28a13.87 13.87 0 0 0 6.33 1.56h.006C33.21 37.28 39 31.447 39 24.26c0-3.684-1.433-7.148-4.055-9.22ZM24.02 34.95h-.005a11.52 11.52 0 0 1-5.874-1.607l-.42-.25-4.36 1.143 1.164-4.25-.274-.436a11.478 11.478 0 0 1-1.761-6.13c0-6.348 5.16-11.51 11.508-11.51a11.43 11.43 0 0 1 8.14 3.376 11.43 11.43 0 0 1 3.363 8.14c-.003 6.35-5.162 11.524-11.48 11.524Zm6.312-8.627c-.345-.173-2.042-1.007-2.36-1.124-.316-.115-.547-.172-.776.173-.23.345-.893 1.122-1.094 1.352-.2.23-.402.258-.747.086-.345-.172-1.456-.537-2.775-1.713-1.026-.916-1.718-2.047-1.92-2.392-.2-.344-.022-.53.15-.702.155-.154.345-.402.518-.603.172-.2.23-.345.345-.575.115-.23.058-.432-.029-.604-.086-.172-.776-1.872-1.063-2.562-.28-.673-.565-.582-.777-.592-.2-.009-.43-.011-.66-.011-.23 0-.603.086-.919.432-.316.345-1.207 1.18-1.207 2.878 0 1.697 1.236 3.337 1.407 3.567.172.23 2.432 3.714 5.892 5.209.824.355 1.467.568 1.969.727.827.263 1.58.226 2.174.137.663-.099 2.042-.835 2.33-1.641.288-.806.288-1.497.202-1.642-.086-.144-.316-.23-.661-.402Z"
      />
    </svg>
  );
}

export default function WhatsAppButton() {
  const [tooltip, setTooltip] = useState(true);

  useEffect(() => {
    const tipTimer = setTimeout(() => setTooltip(false), 6000);
    return () => clearTimeout(tipTimer);
  }, []);

  const num = business.whatsapp?.replace(/\D/g, '');
  const valid = num && num !== '91XXXXXXXXXX' && num.length >= 10;
  if (!valid) return null;

  const url = `https://wa.me/${num}?text=${encodeURIComponent(business.whatsappMessage)}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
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
            Chat with us on WhatsApp!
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

      {/* Official WhatsApp button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full shadow-float hover:scale-110 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon size={56} />
      </a>
    </motion.div>
  );
}
