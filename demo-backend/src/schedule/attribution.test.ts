import { describe, expect, it } from 'vitest';
import { bookSchema } from '../api/schedule';
import { attributionSchema } from './attribution';

const touch = { source: 'google', medium: 'organic', landingPath: '/ar', at: '2026-12-30T00:00:00.000Z', referrerHost: 'www.google.com' };
const attribution = { version: 1, firstTouch: touch, lastTouch: touch, bookingPath: '/demo', product: 'ar', gaClientId: '123.456', gaSessionId: '789' };
const booking = { name: 'Example', email: 'person@example.com', website: 'https://example.com', lang: 'en', slotStartUtc: '2026-12-31T16:00:00.000Z' };

describe('booking attribution', () => {
  it('retains bounded acquisition metadata on a valid booking', () => {
    expect(bookSchema.parse({ ...booking, attribution }).attribution).toEqual(attribution);
  });
  it('drops invalid metadata while accepting the booking', () => {
    for (const value of [null, 'bad', { ...attribution, gaClientId: 'person@example.com' }, { ...attribution, bookingPath: '/schedule?sig=secret' }]) {
      expect(bookSchema.parse({ ...booking, attribution: value }).attribution).toBeUndefined();
    }
  });
  it('rejects raw query data and unknown product values', () => {
    expect(attributionSchema.safeParse({ ...attribution, firstTouch: { ...touch, landingPath: '/ar?email=private' } }).success).toBe(false);
    expect(attributionSchema.safeParse({ ...attribution, product: 'fake' }).success).toBe(false);
  });
});
