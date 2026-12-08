import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { CONTENT } from './src/content'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Bakes title, description, Open Graph and LocalBusiness JSON-LD into index.html so crawlers and link previews see them without JS. */
function seo(siteUrl: string): Plugin {
  const s = CONTENT.settings
  const title = `${s.studio_name} Graphics & Printing — Flex Printing, Design & Photography in Mangrulpir`
  const description = s.hero_description
  const hasOg = true // public/og-image.png (1200×630) ships with the site
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `${s.studio_name} Graphics & Printing`,
    alternateName: s.local_name ?? undefined,
    description,
    ...(siteUrl && { url: `${siteUrl}/` }),
    ...(siteUrl && hasOg && { image: `${siteUrl}/og-image.png` }),
    telephone: s.phone ?? s.whatsapp ?? undefined,
    ...(s.email && { email: s.email }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.address?.split('\n')[0],
      addressLocality: 'Mangrulpir',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    ...(s.maps_url && { hasMap: s.maps_url }),
    founder: s.proprietor ? { '@type': 'Person', name: s.proprietor } : undefined,
    sameAs: [s.instagram_url, s.facebook_url].filter(Boolean),
  }
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(s.studio_name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:card" content="${hasOg ? 'summary_large_image' : 'summary'}" />`,
    // absolute URLs only make sense once the domain is known
    ...(siteUrl
      ? [
          `<link rel="canonical" href="${siteUrl}/" />`,
          `<meta property="og:url" content="${siteUrl}/" />`,
          ...(hasOg ? [`<meta property="og:image" content="${siteUrl}/og-image.png" />`, `<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`] : []),
        ]
      : []),
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
  ]

  return {
    name: 'studio-seo',
    transformIndexHtml: (html) => html.replace('<!-- seo -->', tags.join('\n    ')),
    generateBundle() {
      if (!siteUrl) return
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><changefreq>monthly</changefreq></url>\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const siteUrl = (loadEnv(mode, '.', 'VITE_').VITE_SITE_URL ?? '').replace(/\/$/, '')
  return { plugins: [react(), tailwindcss(), seo(siteUrl)] }
})
