import { afterEach, describe, expect, it, vi } from 'vitest'
import { trackBookingSuccess } from './analytics'

vi.mock('./config', () => ({ TELEMETRY_URL: '' }))

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('confirmed booking measurement', () => {
  it('sends a GA4 lead even when the optional telemetry collector is disabled', async () => {
    vi.useFakeTimers()
    const gtag = vi.fn()
    vi.stubGlobal('window', { gtag })
    const sent = trackBookingSuccess({ lang: 'en', product: 'ar', source: 'bookDemo' })
    expect(gtag).toHaveBeenCalledOnce()
    const [kind, name, params] = gtag.mock.calls[0]
    expect([kind, name]).toEqual(['event', 'generate_lead'])
    expect(params).toEqual({
      lead_type: 'demo_booking', product: 'ar', language: 'en',
      booking_source: 'bookDemo', transport_type: 'beacon',
      event_callback: expect.any(Function), event_timeout: 800,
    })
    params.event_callback()
    await sent
    expect(vi.getTimerCount()).toBe(0)
  })

  it('lets the booking redirect continue when Google never calls back', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('window', { gtag: vi.fn() })
    const sent = trackBookingSuccess({ lang: 'es', product: 'ar', source: 'schedule' })
    await vi.advanceTimersByTimeAsync(1000)
    await expect(sent).resolves.toBeUndefined()
  })

  it('does not fail the booking if analytics throws', async () => {
    vi.stubGlobal('window', { gtag: () => { throw new Error('blocked') } })
    await expect(trackBookingSuccess({ lang: 'en', product: 'ar', source: 'bookDemo' })).resolves.toBeUndefined()
  })

  it('works when Google is absent and during server rendering', async () => {
    vi.stubGlobal('window', {})
    await expect(trackBookingSuccess({ lang: 'en', product: 'ar', source: 'bookDemo' })).resolves.toBeUndefined()
    vi.stubGlobal('window', undefined)
    await expect(trackBookingSuccess({ lang: 'en', product: 'ar', source: 'bookDemo' })).resolves.toBeUndefined()
  })
})
