import { describe, expect, it } from 'vitest'
import { copyFor } from './i18n/copy.js'
import { productFeedCsv, productFeedRows } from './productFeed.js'

const SITE = 'https://www.anytrail.ai'

describe('product feed', () => {
  it('lists every platform module once', () => {
    const ids = copyFor('en', 'home').platform.modules.items.map((m) => m.id)
    expect(productFeedRows(SITE).map((r) => r.item_id)).toEqual(
      ids.map((id) => `anytrail-${id}`),
    )
  })

  it('fills every field except a price we have not set', () => {
    for (const { price, ...row } of productFeedRows(SITE)) {
      for (const value of Object.values(row)) expect(value).toBeTruthy()
      expect(row.url).toMatch(/^https:\/\/www\.anytrail\.ai\/[a-z]/)
      expect(price).toMatch(/^(\d+\.\d{2} [A-Z]{3})?$/)
    }
  })

  it('writes a header, then one quoted line per module', () => {
    const lines = productFeedCsv(SITE).trimEnd().split('\n')
    expect(lines[0]).toMatch(/^item_id,title,description,url,/)
    expect(lines).toHaveLength(productFeedRows(SITE).length + 1)
    expect(lines.find((line) => line.startsWith('anytrail-crm,'))).toContain('"Every inquiry is answered')
  })
})
