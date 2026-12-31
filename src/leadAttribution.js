// Keep acquisition context across the site's full-page navigations. No new
// visitor identifier or cookies: this record lasts only for the current tab.
const KEY = 'anytrail:acquisition:v1'
const SESSION_MS = 30 * 60 * 1000
export const GA_MEASUREMENT_ID = 'G-0KVF3PEMVW'

function safeText(value) {
  if (typeof value !== 'string' || value.length > 100 || /[@<>\r\n]/.test(value)) return undefined
  return value.trim() || undefined
}

export function acquisitionTouch(href, referrer, now = Date.now()) {
  const url = new URL(href)
  let ref
  try { ref = new URL(referrer) } catch { /* no referrer */ }
  const internal = ref && (ref.hostname === url.hostname || ref.hostname.replace(/^www\./, '') === url.hostname.replace(/^www\./, ''))
  const source = safeText(url.searchParams.get('utm_source'))
  const medium = safeText(url.searchParams.get('utm_medium'))
  const search = ref && /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|search\.brave\.com)$/.test(ref.hostname)
  // Click IDs identify paid traffic, but the IDs themselves are not stored.
  const paidSearch = url.searchParams.has('gclid') || url.searchParams.has('msclkid')
  const searchSource = ref?.hostname === 'search.yahoo.com' ? 'yahoo' : ref?.hostname === 'search.brave.com' ? 'brave' : ref?.hostname.replace(/^www\./, '').split('.')[0]
  if (!source && !medium && !paidSearch && internal) return null
  return {
    source: source ?? (paidSearch ? (url.searchParams.has('msclkid') ? 'bing' : 'google') : search ? searchSource : ref && !internal ? ref.hostname : '(direct)'),
    medium: medium ?? (paidSearch ? 'cpc' : search ? 'organic' : ref && !internal ? 'referral' : '(none)'),
    ...(safeText(url.searchParams.get('utm_campaign')) ? { campaign: safeText(url.searchParams.get('utm_campaign')) } : {}),
    // Which ad, when its link carries them (docs/demo-funnel.md).
    ...(safeText(url.searchParams.get('utm_content')) ? { content: safeText(url.searchParams.get('utm_content')) } : {}),
    ...(safeText(url.searchParams.get('utm_term')) ? { term: safeText(url.searchParams.get('utm_term')) } : {}),
    // Paths only: booking tokens, emails and other query data never enter the record.
    landingPath: url.pathname,
    ...(ref && !internal ? { referrerHost: ref.hostname } : {}),
    at: new Date(now).toISOString(),
  }
}

export function captureLeadAttribution() {
  if (typeof window === 'undefined') return null
  const now = Date.now()
  let previous
  try { previous = JSON.parse(window.sessionStorage.getItem(KEY)) } catch { /* storage unavailable */ }
  if (!previous || previous.version !== 1 || now - Date.parse(previous.seenAt) > SESSION_MS || !previous.firstTouch) previous = null
  const touch = acquisitionTouch(window.location.href, document.referrer, now)
  const current = touch ?? acquisitionTouch(window.location.href, '', now)
  const record = {
    version: 1,
    firstTouch: previous?.firstTouch ?? current,
    // An internal navigation or a direct return within the session keeps the source.
    lastTouch: touch && touch.medium !== '(none)' ? touch : previous?.lastTouch ?? current,
    seenAt: new Date(now).toISOString(),
  }
  try { window.sessionStorage.setItem(KEY, JSON.stringify(record)) } catch { /* optional storage */ }
  return record
}

function googleId(field) {
  if (typeof window.gtag !== 'function') return Promise.resolve(undefined)
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(undefined), 350)
    try {
      window.gtag('get', GA_MEASUREMENT_ID, field, (value) => {
        clearTimeout(timer)
        const text = typeof value === 'number' ? String(value) : value
        resolve(typeof text === 'string' && /^[\d.]{1,80}$/.test(text) ? text : undefined)
      })
    } catch { clearTimeout(timer); resolve(undefined) }
  })
}

export async function bookingAttribution(product) {
  const record = captureLeadAttribution()
  if (!record) return undefined
  const [clientId, sessionId] = await Promise.all([googleId('client_id'), googleId('session_id')])
  return {
    version: 1, firstTouch: record.firstTouch, lastTouch: record.lastTouch,
    bookingPath: window.location.pathname, product,
    ...(clientId ? { gaClientId: clientId } : {}),
    ...(sessionId ? { gaSessionId: sessionId } : {}),
  }
}
