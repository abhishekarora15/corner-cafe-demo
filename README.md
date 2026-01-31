# The Corner Café — Website

This is a mobile-first, production-ready website scaffold for **The Corner Café** (London). It is designed to be warm, premium, and Instagram-ready.

## What’s included
- `index.html` — semantic markup with SEO meta tags and JSON-LD for LocalBusiness
- `css/styles.css` — mobile-first styles, theme variables, responsive layout, and subtle animations
- `js/main.js` — smooth scroll, reveal-on-scroll, mobile nav, and micro-interactions
- `assets/icons.svg` — SVG icons used across the site

## How to use
1. Replace placeholder images in `assets/` with optimized WebP/JPEG images (suggested sizes: hero 1600px wide, content images 800–1200px).
2. Update copy, prices and menu items directly in `index.html`.
3. Deploy to any static host (Netlify / Vercel / GitHub Pages).

## Vercel deployment (recommended)
- Quick deploy via Vercel CLI:
  1. Install: `npm i -g vercel` or use `npx vercel`.
  2. From project folder run: `vercel` and follow prompts (link to a new or existing project).
  3. For local testing: `vercel dev`.

- Production notes:
  - `vercel.json` is included to set static builds and strong caching for `/assets/`.
  - Add your images to `assets/`, commit to your Git repo, and connect your repo to Vercel for automatic deploys on push.
  - Enable Brotli/Gzip and a CDN (Vercel handles edge distribution automatically).


## Performance & SEO tips
- Export images as WebP and serve with srcset for multiple sizes.
- Enable Brotli/Gzip on the server and a CDN.
- Add structured review snippets & link Business Profile in Google My Business.

## Accessibility
- Ensure color-contrast is maintained when swapping palette values.
- Keep focus states for interactive elements and meaningful alt text on images.

---

If you want, I can add a light build pipeline (Sass, autoprefixer, minification) and a small deployment config.# corner-cafe-demo
