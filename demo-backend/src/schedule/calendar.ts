// Busy times from Google Calendar, so a visitor is never offered a time we already
// have something in. Read-only, and only free/busy: no titles, guests or details.
//
// Auth is a service account the calendar is shared with ("See only free/busy").
// The secret holds {"client_email","private_key","calendars":["miguel@anytrail.ai"]}.
// Until it does, no calendar is checked and every slot inside working hours is offered.
import { createSign } from 'node:crypto';
import { outboundFetch } from '../net/outbound-fetch';
import { getSecret } from '../secrets';

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const FREEBUSY_URL = 'https://www.googleapis.com/calendar/v3/freeBusy';
const SCOPE = 'https://www.googleapis.com/auth/calendar.freebusy';
const TIMEOUT_MS = 5_000;
const CACHE_MS = 60_000;

export interface Busy { start: number; end: number }
interface Config { client_email: string; private_key: string; calendars: string[] }

async function config(): Promise<Config | null> {
  if (!process.env.GOOGLE_CALENDAR_SECRET_ARN) return null;
  try {
    const c = JSON.parse(await getSecret('GOOGLE_CALENDAR_SECRET_ARN')) as Partial<Config>;
    if (c.client_email && c.private_key && Array.isArray(c.calendars) && c.calendars.length) return c as Config;
  } catch {
    /* the placeholder value is not JSON */
  }
  return null;
}

const b64 = (v: object) => Buffer.from(JSON.stringify(v)).toString('base64url');

export function signedJwt(c: Pick<Config, 'client_email' | 'private_key'>, nowMs: number): string {
  const iat = Math.floor(nowMs / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: c.client_email, scope: SCOPE, aud: TOKEN_URL, iat, exp: iat + 3600 })}`;
  return `${unsigned}.${createSign('RSA-SHA256').update(unsigned).sign(c.private_key, 'base64url')}`;
}

let token: { value: string; until: number } | undefined;
let cached: { from: number; to: number; at: number; busy: Busy[] } | undefined;
export function resetCalendarForTests(): void { token = undefined; cached = undefined; }

async function accessToken(c: Config, nowMs: number): Promise<string> {
  if (token && token.until > nowMs) return token.value;
  const res = await outboundFetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: signedJwt(c, nowMs) }).toString(),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const body = (await res.json()) as { access_token?: string; expires_in?: number; error?: string };
  if (!res.ok || !body.access_token) throw new Error(`google_token_${res.status}_${body.error ?? ''}`);
  token = { value: body.access_token, until: nowMs + ((body.expires_in ?? 3600) - 120) * 1000 };
  return token.value;
}

/**
 * `fresh` skips the one-minute cache: used when a booking is about to be written.
 * A Google outage answers [] and logs `calendar_unavailable`: a possible double booking,
 * which can be moved, beats turning every visitor away.
 */
export async function busyTimes(fromMs: number, toMs: number, fresh = false): Promise<Busy[]> {
  if (!fresh && cached && cached.from <= fromMs && cached.to >= toMs - CACHE_MS && Date.now() - cached.at < CACHE_MS) return cached.busy;
  try {
    const c = await config();
    if (!c) return [];
    const res = await outboundFetch(FREEBUSY_URL, {
      method: 'POST',
      headers: { authorization: `Bearer ${await accessToken(c, Date.now())}`, 'content-type': 'application/json' },
      body: JSON.stringify({ timeMin: new Date(fromMs).toISOString(), timeMax: new Date(toMs).toISOString(), items: c.calendars.map((id) => ({ id })) }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`google_freebusy_${res.status}`);
    const body = (await res.json()) as { calendars?: Record<string, { busy?: { start: string; end: string }[]; errors?: { reason?: string }[] }> };
    const busy: Busy[] = [];
    for (const id of c.calendars) {
      const cal = body.calendars?.[id];
      // Google answers 200 with an error per calendar when one is not shared with us.
      if (!cal || cal.errors?.length) { console.error('calendar_unavailable', { calendar: id, reason: cal?.errors?.[0]?.reason ?? 'missing' }); continue; }
      for (const b of cal.busy ?? []) busy.push({ start: Date.parse(b.start), end: Date.parse(b.end) });
    }
    cached = { from: fromMs, to: toMs, at: Date.now(), busy };
    return busy;
  } catch (err) {
    console.error('calendar_unavailable', { reason: (err as Error).message });
    return [];
  }
}

export const overlaps = (startMs: number, endMs: number, busy: Busy[]): boolean => busy.some((b) => b.start < endMs && b.end > startMs);
