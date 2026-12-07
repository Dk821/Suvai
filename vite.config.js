import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site, routes } from './src/data/site.js'

// Builds SEO tags, sitemap.xml and robots.txt from the business details in src/data/site.js.
function seo() {
  const base = site.siteUrl || 'https://www.example.com' // placeholder until the domain is set
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FoodEstablishment', // a LocalBusiness subtype
    name: site.name,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
      ...(site.streetAddress && { streetAddress: site.streetAddress }),
      ...(site.postalCode && { postalCode: site.postalCode }),
    },
    areaServed: 'Salem and surrounding areas, Tamil Nadu',
    knowsLanguage: ['ta', 'en'],
    servesCuisine: 'South Indian',
    ...(site.siteUrl && { url: site.siteUrl, image: `${site.siteUrl}/og-image.jpg` }),
    ...(site.phone && { telephone: site.phone }),
    ...(site.email && { email: site.email }),
  }
  return {
    name: 'suvai-seo',
    transformIndexHtml(html) {
      const tags = [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(schema), injectTo: 'head' }]
      if (site.siteUrl) tags.push(
        { tag: 'link', attrs: { rel: 'canonical', href: `${site.siteUrl}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: `${site.siteUrl}/` }, injectTo: 'head' },
      )
      return { html: html.replace('content="/og-image.jpg"', `content="${site.siteUrl}/og-image.jpg"`), tags }
    },
    generateBundle() {
      const urls = routes.map((r) => `  <url><loc>${base}${r}</loc></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${site.siteUrl ? `Sitemap: ${base}/sitemap.xml\n` : ''}` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\/](react|react-dom|react-router|react-router-dom|scheduler)[\/]/ },
            { name: 'motion', test: /node_modules[\/](framer-motion|motion-dom|motion-utils)[\/]/ },
          ],
        },
      },
    },
  },
})
