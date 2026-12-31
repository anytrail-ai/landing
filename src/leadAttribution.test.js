import { afterEach, describe, expect, it, vi } from 'vitest'
import { acquisitionTouch, bookingAttribution, captureLeadAttribution } from './leadAttribution'

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })

function browser(href = 'https://www.anytrail.ai/ar', referrer = 'https://www.google.com/search?q=ar') {
  const data = new Map()
  const window = { location: new URL(href), sessionStorage: { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) } }
  const document = { referrer }
  vi.stubGlobal('window', window)
  vi.stubGlobal('document', document)
  return { window, document }
}

describe('booking acquisition context', () => {
  it('identifies search traffic without retaining search terms or query strings', () => {
    expect(acquisitionTouch('https://www.anytrail.ai/ar?email=private@example.com', 'https://www.google.com/search?q=private', 0)).toEqual({
      source: 'google', medium: 'organic', landingPath: '/ar', referrerHost: 'www.google.com', at: '1970-01-01T00:00:00.000Z',
    })
  })
  it.each([
    ['search.yahoo.com', 'yahoo', 'organic'],
    ['search.brave.com', 'brave', 'organic'],
    ['notyahoo.com', 'notyahoo.com', 'referral'],
    ['notbrave.com', 'notbrave.com', 'referral'],
  ])('classifies the exact search host %s', (host, source, medium) => {
    expect(acquisitionTouch('https://www.anytrail.ai/ar', `https://${host}/search`)).toMatchObject({ source, medium })
  })
  it('preserves the landing and source through a full-page navigation to the booking form', async () => {
    const { window, document } = browser()
    captureLeadAttribution()
    window.location = new URL('https://www.anytrail.ai/demo')
    document.referrer = 'https://www.anytrail.ai/ar'
    window.gtag = (_get, _id, field, callback) => callback(field === 'client_id' ? '123.456' : 789)
    const result = await bookingAttribution('platform')
    expect(result).toMatchObject({ firstTouch: { source: 'google', medium: 'organic', landingPath: '/ar' }, lastTouch: { source: 'google' }, bookingPath: '/demo', product: 'platform', gaClientId: '123.456', gaSessionId: '789' })
  })
  it('keeps the first touch and updates the latest non-direct campaign', () => {
    const { window, document } = browser()
    captureLeadAttribution()
    window.location = new URL('https://www.anytrail.ai/ar?utm_source=linkedin&utm_medium=paid_social&utm_campaign=finance')
    document.referrer = ''
    const next = captureLeadAttribution()
    expect(next.firstTouch.source).toBe('google')
    expect(next.lastTouch).toMatchObject({ source: 'linkedin', medium: 'paid_social', campaign: 'finance' })
  })
  it('keeps which ad a visitor came from', () => {
    expect(acquisitionTouch('https://www.anytrail.ai/diagnostic?utm_source=facebook&utm_medium=paid_social&utm_campaign=AR&utm_content=Portals+v2&utm_term=120249730081530056', '')).toMatchObject({
      source: 'facebook', medium: 'paid_social', campaign: 'AR', content: 'Portals v2', term: '120249730081530056', landingPath: '/diagnostic',
    })
  })
  it('expires the session after 30 minutes of inactivity', () => {
    vi.useFakeTimers()
    const { window, document } = browser()
    captureLeadAttribution()
    vi.advanceTimersByTime(31 * 60 * 1000)
    window.location = new URL('https://www.anytrail.ai/demo')
    document.referrer = ''
    expect(captureLeadAttribution().firstTouch.source).toBe('(direct)')
  })
  it('does not treat internal links as referrals or keep click IDs', () => {
    expect(acquisitionTouch('https://www.anytrail.ai/demo', 'https://anytrail.ai/ar')).toBeNull()
    const touch = acquisitionTouch('https://www.anytrail.ai/ar?gclid=private-click-id', '')
    expect(touch).toMatchObject({ source: 'google', medium: 'cpc', landingPath: '/ar' })
    expect(JSON.stringify(touch)).not.toContain('private-click-id')
  })
  it('rejects PII-shaped campaign labels and bounds a blocked Google callback', async () => {
    vi.useFakeTimers()
    const { window } = browser('https://www.anytrail.ai/demo?utm_campaign=private@example.com', '')
    window.gtag = vi.fn()
    const pending = bookingAttribution('ar')
    await vi.advanceTimersByTimeAsync(350)
    const result = await pending
    expect(result.firstTouch.campaign).toBeUndefined()
    expect(result.gaClientId).toBeUndefined()
  })
})
