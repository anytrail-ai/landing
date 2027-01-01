// Client-side sanity check for the /demo phone field. The backend
// (demo-backend/src/api/lead.ts) normalises and re-validates; this only
// keeps obviously unusable input from making a round trip.
const MIN_DIGITS = 8
// E.164 caps a number at 15 digits.
const MAX_DIGITS = 15

/**
 * @param {string} raw
 * @returns {string} only the digits of the input
 */
export function phoneDigits(raw) {
  return raw.replace(/[^0-9]/g, '')
}

/**
 * @param {string} raw
 * @returns {boolean}
 */
export function phoneLooksValid(raw) {
  const digits = phoneDigits(raw)
  return digits.length >= MIN_DIGITS && digits.length <= MAX_DIGITS
}

/**
 * The number as the CRM and the carriers need it, or null. Ten digits without a
 * country code are read as the visitor's own country: US in English, Mexico in Spanish.
 * @param {string} raw
 * @param {'en' | 'es'} lang
 * @returns {string | null}
 */
export function toE164(raw, lang) {
  const digits = phoneDigits(raw)
  if (/^\s*\+/.test(raw)) return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null
  if (digits.length === 10) return `${lang === 'es' ? '+52' : '+1'}${digits}`
  if (digits.length === 11 && digits[0] === '1') return `+${digits}`
  if (digits.length === 12 && digits.startsWith('52')) return `+${digits}`
  return null
}

/**
 * @param {string} template copy string with `{name}`-style slots
 * @param {Record<string, string>} vars
 * @returns {string}
 */
export function fill(template, vars) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? vars[key] : match))
}
