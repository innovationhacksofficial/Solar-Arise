/**
 * Lead Submission Service
 *
 * This module is the single integration point for form submissions.
 *
 * SETUP INSTRUCTIONS:
 * 1. Create an account at https://formspree.io (or use your own API endpoint).
 * 2. Add your form endpoint to src/config/business.js → formEndpoint.
 * 3. Optionally, configure spam protection (honeypot, reCAPTCHA) server-side.
 *
 * WARNING:
 * - Never commit real API secrets to this file.
 * - Always validate and sanitise submissions server-side.
 * - Your endpoint should implement rate limiting and spam filtering.
 */

import { business } from '../config/business.js';

/**
 * Submit a lead inquiry to the configured form endpoint.
 *
 * @param {Object} data  - Form field values
 * @returns {Promise<{ success: boolean; message: string }>}
 */
export async function submitLead(data) {
  const endpoint = business.formEndpoint;

  // ── No endpoint configured ──────────────────────────────────────────────
  if (!endpoint) {
    console.warn(
      '[leadService] No form endpoint configured. ' +
        'Set business.formEndpoint in src/config/business.js to enable lead capture.'
    );
    return {
      success: false,
      message:
        'Form submission is not yet configured. Please contact us via phone or WhatsApp to send your enquiry.',
    };
  }

  // ── Submit to endpoint ──────────────────────────────────────────────────
  try {
    const response = await fetch(endpoint, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body:    JSON.stringify(data),
    });

    if (response.ok) {
      return { success: true, message: 'Thank you! Your enquiry has been received. We will be in touch shortly.' };
    }

    const json = await response.json().catch(() => ({}));
    return {
      success: false,
      message:
        json?.error ||
        'Something went wrong while sending your enquiry. Please try again or contact us directly.',
    };
  } catch {
    return {
      success: false,
      message:
        'Unable to reach the server. Please check your internet connection and try again, or contact us directly.',
    };
  }
}
