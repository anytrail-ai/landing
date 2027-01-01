import { generateKeyPairSync, createVerify } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { secret } = vi.hoisted(() => ({ secret: { value: 'placeholder' } }));
vi.mock('../secrets', () => ({ getSecret: async () => secret.value }));
import { busyTimes, overlaps, resetCalendarForTests, signedJwt } from './calendar';
import { isHoliday } from './holidays';
import { generateSlots } from './slots';

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const FROM = Date.parse('2027-01-04T12:00:00Z');
const TO = FROM + 86400_000;
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

beforeEach(() => {
  resetCalendarForTests();
  process.env.GOOGLE_CALENDAR_SECRET_ARN = 'arn';
  secret.value = JSON.stringify({ client_email: 'r@x.iam', private_key: privateKey, calendars: ['m@x.co'] });
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); delete process.env.GOOGLE_CALENDAR_SECRET_ARN; });

describe('busyTimes', () => {
  it('asks Google for free/busy only, with a token it can verify, and reads the answer', async () => {
    const calls: { url: string; body: string }[] = [];
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
      calls.push({ url, body: String(init.body) });
      return url.includes('token') ? reply({ access_token: 't', expires_in: 3600 })
        : reply({ calendars: { 'm@x.co': { busy: [{ start: '2027-01-04T15:00:00Z', end: '2027-01-04T15:30:00Z' }] } } });
    }));
    const busy = await busyTimes(FROM, TO);
    expect(busy).toEqual([{ start: Date.parse('2027-01-04T15:00:00Z'), end: Date.parse('2027-01-04T15:30:00Z') }]);
    const [head, body, sig] = new URLSearchParams(calls[0].body).get('assertion')!.split('.');
    expect(createVerify('RSA-SHA256').update(`${head}.${body}`).verify(publicKey, sig, 'base64url')).toBe(true);
    expect(JSON.parse(Buffer.from(body, 'base64url').toString()).scope).toBe('https://www.googleapis.com/auth/calendar.freebusy');
    await busyTimes(FROM, TO);
    expect(calls).toHaveLength(2); // cached for a minute
    await busyTimes(FROM, TO, true);
    expect(calls).toHaveLength(3); // but never when a booking is being written; the token is reused
  });
  it('checks nothing until the secret is filled in', async () => {
    secret.value = 'random-placeholder';
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    expect(await busyTimes(FROM, TO)).toEqual([]);
    expect(f).not.toHaveBeenCalled();
  });
  it('keeps offering times, and says so in the log, when Google fails or the calendar is not shared', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => reply({ error: 'x' }, 500)));
    expect(await busyTimes(FROM, TO)).toEqual([]);
    vi.stubGlobal('fetch', vi.fn(async (url: string) => (url.includes('token') ? reply({ access_token: 't' }) : reply({ calendars: { 'm@x.co': { errors: [{ reason: 'notFound' }] } } }))));
    expect(await busyTimes(FROM, TO)).toEqual([]);
    expect(console.error).toHaveBeenLastCalledWith('calendar_unavailable', { calendar: 'm@x.co', reason: 'notFound' });
  });
  it('a meeting that only touches a slot does not block it', () => {
    const busy = [{ start: 100, end: 200 }];
    expect([overlaps(0, 100, busy), overlaps(200, 300, busy), overlaps(150, 250, busy), overlaps(50, 300, busy)]).toEqual([false, false, true, true]);
  });
  it('signs without leaking the key', () => {
    expect(signedJwt({ client_email: 'a', private_key: privateKey }, FROM)).not.toContain('PRIVATE');
  });
});

describe('holidays', () => {
  it('knows the US ones, moved to the weekday they are observed on', () => {
    for (const d of ['2027-01-01', '2027-05-31', '2027-07-05', '2027-09-06', '2027-11-25', '2027-11-26', '2027-12-24', '2027-12-31']) expect([d, isHoliday(d)]).toEqual([d, true]);
    for (const d of ['2027-01-04', '2027-07-06', '2027-11-24', '2027-12-23']) expect([d, isHoliday(d)]).toEqual([d, false]);
  });
  it('offers no time on New Year’s Day', () => {
    const days = generateSlots(Date.parse('2026-12-31T05:00:00Z')).map((s) => s.slice(0, 10));
    expect(days).toContain('2026-12-31');
    expect(days).not.toContain('2027-01-01');
    expect(days).toContain('2027-01-04');
  });
});
