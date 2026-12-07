# Suvai Catering Services: website

React + Vite + Tailwind CSS + React Router + Framer Motion.

```
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the build
npm run images    # re-optimise photos after changing image-sources/
```

## Before going live

| What | Where |
| --- | --- |
| WhatsApp number, phone, email, address, hours, map, social links, domain | `src/data/site.js` |
| Counter figures (sample) | `src/data/stats.js` |
| Testimonials (sample, not real reviews) | `src/data/testimonials.js` |
| Team names and photos (placeholders) | `src/data/team.js` |
| Services, menu, gallery, banana-leaf dishes | `src/data/` |
| English and Tamil text | `src/data/translations.js` (have a native speaker review the Tamil) |
| Photos (sample, from Wikimedia Commons) | `image-sources/`, then `npm run images` |

Photo credits are listed at `/credits` from `src/data/imageCredits.json`. Remove an entry when you replace that photo with your own.

While `siteUrl` is empty, `sitemap.xml` uses `https://www.example.com` and no canonical URL is emitted.

## Hosting

This is a single-page app: the host must serve `index.html` for every route. Netlify (`public/_redirects`) and Vercel (`vercel.json`) are already configured.

## Adding an admin dashboard later

Components read editable content through `src/hooks/useContent.js`. Replace the static imports there with API calls and add loading states. Contact details are in `src/data/site.js`, which the build also reads for SEO tags.
