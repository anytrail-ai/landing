import { afterEach, describe, expect, it, vi } from 'vitest'
import { FIT_QUESTIONS, markQualified, takeQualified, unfitReasons } from './fit'
import { LANGS, copyFor, metaFor, productRoute, ROUTES } from './i18n/copy'

const GOOD = { pain: 'portals', volume: '500_2000', role: 'finance_lead', timing: 'now' }

afterEach(() => vi.unstubAllGlobals())

describe('who qualifies for a demo', () => {
  it('passes a finance team with enough invoices and a problem we solve', () => {
    expect(unfitReasons(GOOD)).toEqual([])
  })
  it.each([['pain', 'none'], ['volume', 'under_100'], ['role', 'outside']])('rules out %s = %s', (id, option) => {
    expect(unfitReasons({ ...GOOD, [id]: option })).toEqual([id])
  })
  it('never turns anyone away for timing', () => {
    for (const timing of ['now', 'quarter', 'later', 'exploring']) expect(unfitReasons({ ...GOOD, timing })).toEqual([])
  })
  it('does not pass missing or unknown answers', () => {
    expect(unfitReasons({})).toHaveLength(FIT_QUESTIONS.length)
    expect(unfitReasons({ ...GOOD, volume: 'lots' })).toEqual(['volume'])
  })
})

describe('the qualified marker', () => {
  it('is read once, so a refresh cannot report a booking twice', () => {
    const data = new Map()
    vi.stubGlobal('window', { sessionStorage: { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: (k) => data.delete(k) } })
    expect(takeQualified()).toBe(false)
    markQualified()
    expect(takeQualified()).toBe(true)
    expect(takeQualified()).toBe(false)
  })
})

describe.each(LANGS)('fit check copy (%s)', (lang) => {
  const c = copyFor(lang, 'fitCheck').fitCheck
  it('has a label for every question and option, and no others', () => {
    expect(Object.keys(c.questions)).toEqual(FIT_QUESTIONS.map((q) => q.id))
    for (const q of FIT_QUESTIONS) {
      expect(Object.keys(c.questions[q.id].options).sort()).toEqual([...q.options].sort())
      expect(c.noteLabels[q.id]).toBeTruthy()
    }
  })
  it('has metadata and hands bookings to the shared thanks page', () => {
    expect(metaFor(lang, 'fitCheck').title).toBeTruthy()
    expect(metaFor(lang, 'notFit').title).toBeTruthy()
    expect(productRoute(lang, 'fitCheck', 'thanks')).toBe(ROUTES[lang].thanks)
  })
})
