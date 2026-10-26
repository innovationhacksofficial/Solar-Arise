/**
 * Lead Service – dual submission
 * 1. Sends to Web3Forms (email delivery)
 * 2. Also saves to local MongoDB API (admin panel visibility)
 *
 * This is called from the Contact form after Web3Forms submission.
 * Both are fire-and-forget; the form already handles success/error display.
 */

const LOCAL_API = 'http://localhost:4000/api/leads';

/**
 * Save lead to the local MongoDB API (for admin panel).
 * Fails silently – this is secondary to the Web3Forms submission.
 */
export async function saveLead(data) {
  try {
    await fetch(LOCAL_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch {
    // silent – local server may not be running
  }
}
