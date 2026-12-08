# Studio Website — Graphics · Printing · Photography

A static, animated one-page site built with React, Vite, TypeScript, Tailwind CSS v4,
Framer Motion, GSAP ScrollTrigger and Lenis. No backend: every word, price and image
comes from **`src/content.ts`**.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
npm test         # checks the WhatsApp link + form validation logic
```

## Edit content — `src/content.ts`

| What | Where |
| --- | --- |
| Studio name, tagline, hero text, about text | `SETTINGS` |
| Phone, WhatsApp, email, Instagram, address, Maps link, hours | `SETTINGS` (empty until filled — the matching UI stays hidden) |
| Hero / about / "why us" images | `CONTENT.settings.*_image_url` |
| Portfolio photos & categories | `CONTENT.portfolio`, `CONTENT.categories` |
| Services | `CONTENT.services` |
| Photography & printing packages | `CONTENT.packages` (`category: 'photography' \| 'printing'`, `price: null` shows "On request", `is_featured` shows "Recommended") |
| Testimonials | `CONTENT.testimonials` (empty array hides the section) |

### Before going live
- **Fill in the WhatsApp number** (with country code, e.g. `+91 98xxx xxxxx`). Until then the floating
  WhatsApp button is hidden and "Enquire" buttons scroll to the contact form.
- **Replace every image.** Current images are Unsplash stock placeholders. Put the studio's photos in
  `public/images/` (WebP, ~2000px long side for full images, ~900px for `thumb_url`) and reference them as `/images/name.webp`.
- **Replace the placeholder testimonials and printing packages.**
- Photography packages (Silver ₹34,999, Gold ₹49,000, Diamond ₹69,000, Pre-Wedding ₹24,999) come from the studio's price sheet. "Gold" is marked Recommended — change `is_featured` if the studio prefers another.

## Contact form
There is no server, so the form validates the enquiry and opens **WhatsApp** with the message
pre-filled (or the visitor's **email app** if only an email is set). Nothing is stored.

## SEO
- Title, description, Open Graph tags and LocalBusiness JSON-LD are written into `index.html` at build time from `src/content.ts` (see the `seo` plugin in `vite.config.ts`).
- Put the live domain in `.env` as `VITE_SITE_URL=https://…` (see `.env.example`) before `npm run build`: that adds the canonical link, `og:url`/`og:image`, and emits `robots.txt` and `sitemap.xml`.
- `public/og-image.png` (1200×630) is the link-preview image for WhatsApp/Facebook.

## Animations
- Aperture intro (once per browser session), hero viewfinder with autofocus lock, CMYK ink scroll bar.
- "Behind the Lens / Behind the Press" section: camera and large-format printer scenes scrubbed by scroll (`src/components/craft/Craft.tsx`).
- Portfolio viewfinder corners on hover; shutter flash in the lightbox.
- Everything settles to its final state when the visitor prefers reduced motion.
- LocalBusiness JSON-LD is added automatically once an address and phone/WhatsApp are filled in.

## Deploy
`npm run build` and upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, cPanel).

## Animation notes
Hero mask reveal + zoom, staggered headline reveals, clip-path image reveals, gentle GSAP parallax,
Lenis smooth scrolling, portfolio filter/lightbox (keyboard + swipe), animated mobile menu.
Everything is disabled or reduced when the visitor has `prefers-reduced-motion` set.
