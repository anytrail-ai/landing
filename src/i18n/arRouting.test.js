import { describe, expect, it } from 'vitest'
import { AR_WORKFLOW_PAGES, LANGS, ROUTES, metaFor, productFor, productRoute, routeFromPath } from './copy'

describe.each(LANGS)('AR acquisition routes (%s)', (lang) => {
  it('keeps the platform booking and confirmation consistent with the AR entry points', () => {
    expect(productFor('home')).toBeNull()
    expect(productFor('bookDemo')).toBeNull()
    expect(productRoute(lang, 'home', 'schedule')).toBe(ROUTES[lang].bookDemo)
    expect(productRoute(lang, 'bookDemo', 'thanks')).toBe(ROUTES[lang].thanks)
    expect(productRoute(lang, 'thanks', 'home')).toBe(ROUTES[lang].home)
  })

  it('preserves the separate CRM booking and confirmation path', () => {
    expect(productRoute(lang, 'crmHome', 'schedule')).toBe(ROUTES[lang].crmSchedule)
    expect(productRoute(lang, 'crmSchedule', 'thanks')).toBe(ROUTES[lang].crmThanks)
  })

  it('resolves localized workflow links and keeps their CTAs in AR', () => {
    for (const page of AR_WORKFLOW_PAGES) {
      expect(routeFromPath(ROUTES[lang][page])).toEqual({ lang, page })
      expect(productRoute(lang, page, 'schedule')).toBe(ROUTES[lang].bookDemo)
    }
  })

  it('gives home and portal pages distinct search intent', () => {
    expect(metaFor(lang, 'home').title).not.toBe(metaFor(lang, 'arHome').title)
    const titles = AR_WORKFLOW_PAGES.map((page) => metaFor(lang, page).title)
    expect(new Set(titles).size).toBe(AR_WORKFLOW_PAGES.length)
  })
})
