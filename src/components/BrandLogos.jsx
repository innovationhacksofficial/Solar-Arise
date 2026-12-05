import React, { useId } from 'react';

/**
 * Official WhatsApp Brand Logo
 * Standard WhatsApp brand colors & speech bubble phone glyph
 */
export function WhatsAppLogo({ className = "w-5 h-5", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="WhatsApp"
      {...props}
    >
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.04 4.5C7.9 4.5 4.54 7.86 4.54 12C4.54 13.33 4.89 14.62 5.54 15.75L4.5 19.5L8.38 18.49C9.48 19.09 10.73 19.5 12.04 19.5C16.18 19.5 19.54 16.14 19.54 12C19.54 10 18.76 8.12 17.34 6.7C15.92 5.28 14.04 4.5 12.04 4.5ZM16.2 13.88C15.97 13.77 14.85 13.22 14.64 13.14C14.43 13.06 14.28 13.02 14.13 13.25C13.98 13.48 13.55 13.99 13.42 14.14C13.29 14.29 13.15 14.31 12.92 14.2C12.69 14.09 11.96 13.85 11.09 13.07C10.41 12.46 9.95 11.71 9.82 11.48C9.69 11.25 9.81 11.13 9.92 11.02C10.02 10.92 10.15 10.76 10.27 10.63C10.38 10.49 10.42 10.4 10.5 10.25C10.58 10.1 10.54 9.97 10.49 9.85C10.43 9.74 9.99 8.66 9.81 8.22C9.63 7.79 9.45 7.85 9.31 7.85C9.19 7.84 9.04 7.84 8.89 7.84C8.74 7.84 8.5 7.9 8.3 8.11C8.09 8.33 7.52 8.87 7.52 9.97C7.52 11.07 8.32 12.13 8.43 12.28C8.54 12.43 10.01 14.69 12.25 15.66C12.78 15.89 13.2 16.03 13.53 16.13C14.06 16.3 14.55 16.28 14.93 16.22C15.36 16.16 16.25 15.68 16.43 15.16C16.62 14.64 16.62 14.19 16.56 14.1C16.5 14.01 16.39 13.96 16.2 13.88Z"
      />
    </svg>
  );
}

/**
 * Official Google Gmail Multi-Color Logo
 * Modern Google 4-color rounded "M" glyph inside a crisp circular badge
 */
export function GmailLogo({ className = "w-5 h-5", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Gmail"
      {...props}
    >
      <circle cx="12" cy="12" r="11.6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.6" />
      {/* Left vertical Blue bar */}
      <path
        fill="#4285F4"
        d="M6.35 16.9H8.2V11.8L5.55 9.8V16.1C5.55 16.54 5.91 16.9 6.35 16.9Z"
      />
      {/* Right vertical Green bar */}
      <path
        fill="#34A853"
        d="M15.8 16.9H17.65C18.09 16.9 18.45 16.54 18.45 16.1V9.8L15.8 11.8V16.9Z"
      />
      {/* Top-right Yellow shoulder */}
      <path
        fill="#FBBC04"
        d="M15.8 8.05V11.8L18.45 9.8V8.6C18.45 7.56 17.27 6.96 16.43 7.59L15.8 8.05Z"
      />
      {/* Center Red M fold */}
      <path
        fill="#EA4335"
        d="M8.2 11.8V8.05L12 10.9L15.8 8.05V11.8L12 14.65L8.2 11.8Z"
      />
      {/* Top-left Dark Red shoulder */}
      <path
        fill="#C5221F"
        d="M5.55 8.6V9.8L8.2 11.8V8.05L7.57 7.59C6.73 6.96 5.55 7.56 5.55 8.6Z"
      />
    </svg>
  );
}

/**
 * Official Phone Call Dialer Logo
 * Smooth vibrant blue circular badge with crisp white handset
 */
export function PhoneDialerLogo({ className = "w-5 h-5", ...props }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Phone Call"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1EC8FF" />
          <stop offset="100%" stopColor="#0077E6" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill={`url(#${gradId})`} />
      <path
        fill="#FFFFFF"
        d="M16.5 13.97C16.14 13.77 15.3 13.35 15.07 13.25C14.84 13.15 14.68 13.1 14.52 13.34C14.36 13.58 13.8 14.26 13.63 14.45C13.46 14.65 13.29 14.67 12.93 14.49C12.57 14.31 11.41 13.93 10.03 12.71C8.96 11.76 8.23 10.59 8.03 10.23C7.83 9.87 8.01 9.68 8.19 9.5C8.35 9.34 8.55 9.08 8.73 8.88C8.91 8.67 8.97 8.52 9.09 8.28C9.21 8.04 9.15 7.83 9.06 7.65C8.97 7.47 8.28 5.77 7.99 5.07C7.71 4.39 7.42 4.48 7.21 4.47H6.55C6.32 4.47 5.95 4.56 5.63 4.9C5.31 5.25 4.41 6.1 4.41 7.82C4.41 9.55 5.67 11.22 5.85 11.45C6.02 11.69 8.33 15.23 11.85 16.75C14.5 17.9 15.37 17.7 16 17.6C16.63 17.5 18.03 16.73 18.32 15.93C18.61 15.13 18.61 14.44 18.52 14.3C18.43 14.16 18.27 14.07 17.91 13.88L16.5 13.97Z"
      />
    </svg>
  );
}

/**
 * Official Google Maps Pin Logo
 * Authentic 4-color Google Maps pin inside a crisp circular badge
 */
export function GoogleMapsLogo({ className = "w-5 h-5", ...props }) {
  const clipId = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Google Maps"
      {...props}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M16.16 12C15.2 13.7 13.1 16 12 19.2C10.9 16 8.8 13.7 7.84 12A4.8 4.8 0 1 1 16.16 12Z" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="11.6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.6" />
      <g clipPath={`url(#${clipId})`}>
        {/* Top-left Red */}
        <path fill="#EA4335" d="M12 9.6L6 8.8V4H14.3L12 9.6Z" />
        {/* Top-left Dark Red accent */}
        <path fill="#C5221F" d="M12 9.6L7.5 6.4L6 8.8L12 9.6Z" />
        {/* Top-right Blue */}
        <path fill="#4285F4" d="M12 9.6L14.3 4H18V13.2L12 9.6Z" />
        {/* Bottom tip Green */}
        <path fill="#34A853" d="M12 9.6L18 13.2V20H7V15.5L12 9.6Z" />
        {/* Left side Yellow */}
        <path fill="#FBBC04" d="M12 9.6L7 15.5H6V8.8L12 9.6Z" />
      </g>
      <circle cx="12" cy="9.6" r="1.9" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Official Instagram Brand Logo
 * Official multi-stop Instagram gradient badge with white camera glyph
 */
export function InstagramLogo({ className = "w-5 h-5", ...props }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Instagram"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="2.5" y1="21.5" x2="21.5" y2="2.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="52%" stopColor="#D62976" />
          <stop offset="78%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill={`url(#${gradId})`} />
      <rect
        x="6.25"
        y="6.25"
        width="11.5"
        height="11.5"
        rx="3.3"
        stroke="#FFFFFF"
        strokeWidth="1.65"
      />
      <circle cx="12" cy="12" r="2.75" stroke="#FFFFFF" strokeWidth="1.65" />
      <circle cx="15.55" cy="8.45" r="0.85" fill="#FFFFFF" />
    </svg>
  );
}
