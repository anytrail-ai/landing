import { ROUTES, copyFor } from './i18n/copy.js'

// The product feed served at /products.csv, written by prerender.js. Our
// products are the platform modules, so the rows come from the same copy as
// the home page's module section and cannot drift from it.
//
// Columns follow OpenAI's product file schema:
// https://developers.openai.com/commerce/specs/file-upload/products
// CSV rather than gzip or Parquet: the feed is a handful of rows, and a plain
// file can be opened and checked in a browser.

// Set each module's public price here, as "79.99 USD". The schema requires a
// positive price, so a row with an empty one is expected to be rejected. We
// publish no prices yet; do not fill these with placeholders.
const PRICES = { crm: '', sourcing: '', inventory: '', ar: '' }

// The portal work is still in development, so it is not claimed as in stock.
const AVAILABILITY = { ar: 'unknown' }

const COLUMNS = [
  'item_id',
  'title',
  'description',
  'url',
  'brand',
  'seller_name',
  'image_url',
  'availability',
  'price',
  'target_countries',
  'store_country',
  'is_ads_eligible',
]

const cell = (value) => {
  const s = String(value)
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function productFeedRows(site) {
  const routes = ROUTES.en
  return copyFor('en', 'home').platform.modules.items.map((item) => ({
    // Ids must stay stable between uploads, so they follow the module id and
    // not its name.
    item_id: `anytrail-${item.id}`,
    title: `Anytrail ${item.name}`,
    description: item.body,
    // A module without a page of its own goes to the platform page's list.
    url: site + (item.page ? routes[item.page] : `${routes.overview}#modules`),
    brand: 'Anytrail',
    seller_name: 'Anytrail',
    image_url: `${site}/hero.jpg`,
    availability: AVAILABILITY[item.id] ?? 'in_stock',
    price: PRICES[item.id] ?? '',
    target_countries: 'US',
    store_country: 'US',
    is_ads_eligible: 'true',
  }))
}

export function productFeedCsv(site) {
  const rows = productFeedRows(site).map((row) =>
    COLUMNS.map((column) => cell(row[column])).join(','),
  )
  return [COLUMNS.join(','), ...rows].join('\n') + '\n'
}
