# Solar Arise — Premium Solar Energy Solutions Website

A production-ready, fully responsive single-page website for a solar energy solutions company. Built with React, Vite, and Tailwind CSS.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Production Build

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
  config/
    business.js          ← ⚠️ Edit this file to customise the website
  data/
    services.js          ← Solar solution card content
    projects.js          ← Project gallery items
    faqs.js              ← FAQ accordion content
  services/
    leadService.js       ← Form submission integration point
  components/
    layout/
      Header.jsx
      Footer.jsx
      Container.jsx
    ui/
      Button.jsx
      SectionHeading.jsx
      WhatsAppButton.jsx
  sections/
    Hero.jsx
    About.jsx
    SolarSolutions.jsx
    Benefits.jsx
    InstallationProcess.jsx
    Projects.jsx
    TestimonialsFAQs.jsx
    Contact.jsx
  styles/
    globals.css
  App.jsx
  main.jsx
public/
  favicon.svg
  robots.txt
  sitemap.xml
```

---

## Client Configuration Checklist

Before going live, update all items in `src/config/business.js`:

| Setting | Status |
|---------|--------|
| Business name | ✅ SolarEdge (update if different) |
| Phone number | ⚠️ Replace `+91-XXXXXXXXXX` |
| WhatsApp number | ⚠️ Replace `+91XXXXXXXXXX` |
| Email address | ⚠️ Confirm `info@solarenergy.in` |
| Office address | ⚠️ Add real address |
| Service areas | ⚠️ Update to actual areas |
| Business hours | ⚠️ Confirm hours |
| Google Maps URL | ⚠️ Add embed URL |
| Domain | ⚠️ Update `https://www.solarenergy.in` |
| Social links | ⚠️ Add verified URLs (leave `''` to hide) |
| Form endpoint | ⚠️ **Required for lead capture** |

---

## Form Lead Capture Setup

The quotation form requires a configured endpoint to deliver leads.

**Recommended: Formspree**

1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form and copy the endpoint URL
3. Set it in `src/config/business.js`:
   ```js
   formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
   ```
4. Configure email notifications in your Formspree dashboard
5. Enable spam filtering in Formspree settings

**Alternative: Custom API endpoint**

Replace `formEndpoint` with your own HTTPS API URL.
The service sends a POST request with `Content-Type: application/json`.

---

## SEO Configuration

Before deployment:

1. Update `index.html` — replace all instances of `solarenergy.in` with the real domain
2. Update `public/sitemap.xml` — update URL and lastmod date
3. Update `public/robots.txt` — update sitemap URL
4. Add a real `public/og-image.jpg` (1200×630px) for social sharing

---

## WhatsApp Integration

1. Set `business.whatsapp` in `src/config/business.js` to a valid international number (e.g., `'+919876543210'`)
2. The floating WhatsApp button will only appear when a valid number is configured
3. Pre-filled message can be customised via `business.whatsappMessage`

---

## Real Project Photos

To replace illustrative images:

1. Open `src/data/projects.js`
2. Replace each `image` URL with your own hosted image URLs
3. Update `imageAlt` text for each image
4. Update `title` and `category` for each project

---

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Manual

Upload the contents of the `dist/` folder to your hosting provider.

---

## Technology Stack

- **React** 19 + **Vite** 8
- **Tailwind CSS** 3
- **Framer Motion** — animations
- **Lucide React** — icons
- **React Hook Form** + **Zod** — form validation

---

## Development Notes

- All editable client data is centralised in `src/config/business.js` and `src/data/`
- The lead service (`src/services/leadService.js`) is the single integration point for form submissions
- No API keys or credentials should be committed to this repository
- Google Fonts are loaded via CSS import — no extra script tag needed

---

*Developed by Innovation Hacks*
