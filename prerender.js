// Static prerender: turns the client-rendered SPA into real HTML that crawlers
// (including AI crawlers, which mostly do not execute JavaScript) can read.
//
// Runs after `vite build` and `vite build --ssr`. For every route in ROUTES it
// renders the app to markup, injects per-page <head> metadata, and writes a
// static page. Also emits sitemap.xml, robots.txt, llms.txt and products.csv.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.join(ROOT, 'dist')

// Canonical host. The apex 308-redirects to www, so www is the real origin --
// pointing canonical/hreflang/sitemap at the apex would aim every signal at a
// redirect. Verify with `curl -sI https://anytrail.ai/` before changing this.
const SITE = 'https://www.anytrail.ai'
const OG_IMAGE = `${SITE}/hero.jpg`
const OG_IMAGE_W = 1535
const OG_IMAGE_H = 1024

// Markup comes from the SSR bundle; metadata comes straight from the copy
// module, which is plain JS and needs no build step.
// pathToFileURL, not a bare path: on Windows an absolute path starts with a
// drive letter, which the ESM loader reads as an unsupported "c:" scheme.
const { render } = await import(
  pathToFileURL(path.join(ROOT, 'dist-ssr', 'entry-server.js')).href
)
const { LANGS, ROUTES, NOINDEX_PAGES, CLUSTER_PAGES, metaFor, copyFor } =
  await import('./src/i18n/copy.js')
const { productFeedCsv } = await import('./src/productFeed.js')
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const urlFor = (lang, page) => {
  const route = ROUTES[lang][page]
  return route === '/' ? `${SITE}/` : `${SITE}${route}`
}

function jsonLd(lang) {
  const { description } = metaFor(lang, 'home')
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Anytrail',
      url: `${SITE}/`,
      logo: `${SITE}/anytrail-mark.png`,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Anytrail',
      description,
      publisher: { '@id': `${SITE}/#organization` },
      inLanguage: LANGS,
    },
  ]
  // No SoftwareApplication node: Google requires one of offers,
  // aggregateRating, or review on that type, and we have no verified pricing
  // or ratings to cite. Semrush flagged the incomplete node as a markup error
  // (issue 45). Add it back only alongside real offer data.

  // Escape '<' so the payload can never terminate the surrounding <script>.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    .replace(/</g, '\\u003c')
}

function head(lang, page) {
  const { title, description, ogLocale } = metaFor(lang, page)
  const canonical = urlFor(lang, page)
  const noindex = NOINDEX_PAGES.includes(page)

  // hreflang pairs the SAME page across languages, so /thanks points at
  // /es/gracias rather than at the Spanish home page. Pages that exist in only
  // one language (the extension privacy notice) list just that one — emitting
  // an alternate for a language without the route would point at a URL that
  // does not exist.
  const langsWithPage = LANGS.filter((l) => ROUTES[l][page])
  const alternates = [
    ...langsWithPage.map(
      (l) => `<link rel="alternate" hreflang="${l}" href="${urlFor(l, page)}" />`,
    ),
    ...(ROUTES.en[page]
      ? [`<link rel="alternate" hreflang="x-default" href="${urlFor('en', page)}" />`]
      : []),
  ].join('\n    ')

  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${canonical}" />
${noindex ? '    <meta name="robots" content="noindex, follow" />\n' : ''}    ${alternates}

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Anytrail" />
    <meta property="og:locale" content="${ogLocale}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="${OG_IMAGE_W}" />
    <meta property="og:image:height" content="${OG_IMAGE_H}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />

    <script type="application/ld+json">${jsonLd(lang)}</script>`
}

const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8')

for (const lang of LANGS) {
  for (const page of Object.keys(ROUTES[lang])) {
    const html = template
      // Drop the dev-only placeholder title so only the generated one survives.
      .replace(/\s*<title>[\s\S]*?<\/title>/, '')
      .replace('<html lang="en"', `<html lang="${lang}"`)
      .replace('<!--app-head-->', head(lang, page))
      .replace('<!--app-html-->', render(lang, page))

    const route = ROUTES[lang][page]
    const outDir = route === '/' ? DIST : path.join(DIST, route)
    await fs.mkdir(outDir, { recursive: true })
    await fs.writeFile(path.join(outDir, 'index.html'), html)
    console.log(`prerendered ${urlFor(lang, page)}`)
  }
}

// Only indexable pages belong in the sitemap. Listing a noindex page tells
// Google to crawl something it is then told to drop.
const indexable = Object.keys(ROUTES.en).filter(
  (p) => !NOINDEX_PAGES.includes(p),
)
const lastmod = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexable
  .flatMap((page) =>
    LANGS.filter((lang) => ROUTES[lang][page]).map(
      (lang) => `  <url>
    <loc>${urlFor(lang, page)}</loc>
    <lastmod>${lastmod}</lastmod>
${LANGS.filter((l) => ROUTES[l][page])
  .map(
    (l) =>
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${urlFor(l, page)}" />`,
  )
  .join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor('en', page)}" />
  </url>`,
    ),
  )
  .join('\n')}
</urlset>
`
await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap)
console.log('wrote sitemap.xml')

// robots.txt and llms.txt are generated rather than kept in public/ so the
// absolute URLs inside them can never drift from SITE.
await fs.writeFile(
  path.join(DIST, 'robots.txt'),
  // Deliberately no Disallow for the thank-you pages. They carry a noindex
  // meta tag, and blocking them here would stop Google reading that tag -- a
  // blocked URL can still get indexed from external links.
  `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`,
)
console.log('wrote robots.txt')

// llms.txt: a plain-text summary for LLM crawlers, which mostly do not execute
// JavaScript. Semrush Site Audit flags its absence (issue 137).
const llms = `# Anytrail

> ${metaFor('en', 'home').description}

Anytrail is one platform for industrial companies and distributors, from the first quote to the paid invoice. Two parts of it have their own sites.

- Sales agent and WhatsApp CRM: an AI sales agent that works demand in both
  directions. Outbound, it surfaces accounts that match what the company sells
  and opens the conversation on WhatsApp, email, or LinkedIn; inbound, it
  answers every inquiry the moment it lands. Either way it diagnoses the
  application, collects the technical details needed to quote, follows up, and
  hands qualified opportunities to the sales team.
- Customer AP portal workflow (in early development): for B2B accounts
  receivable and finance teams that manage invoices across their customers'
  accounts payable portals. It covers portal requirements, invoice rejections,
  payment terms, payment runs and follow-ups.

## Pages

${LANGS.flatMap((l) =>
  ['home', 'crmHome', 'arHome'].map(
    (page) => `- [${metaFor(l, page).title}](${urlFor(l, page)}): ${metaFor(l, page).description}`,
  ),
).join('\n')}

## Reading

${LANGS.flatMap((l) =>
  CLUSTER_PAGES.map(
    (page) =>
      `- [${copyFor(l, page)[page].navLabel}](${urlFor(l, page)}): ${metaFor(l, page).description}`,
  ),
).join('\n')}

## Contact

- Sales agent: book a commercial process review: ${urlFor('en', 'crmSchedule')}
- Sales agent: try the live demo: ${urlFor('en', 'demo')}
- AP portal workflow: book an early-access demo: ${urlFor('en', 'schedule')}
`
await fs.writeFile(path.join(DIST, 'llms.txt'), llms)
console.log('wrote llms.txt')

// The product feed shopping and ads platforms download. See src/productFeed.js.
await fs.writeFile(path.join(DIST, 'products.csv'), productFeedCsv(SITE))
console.log('wrote products.csv')
