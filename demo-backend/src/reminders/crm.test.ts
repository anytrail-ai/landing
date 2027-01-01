import { afterEach, describe, expect, it, vi } from 'vitest';
import { crmSendsReminders } from './crm';

afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); delete process.env.CRM_SEQUENCE_STATUS_URL; });
const answer = (body: string, status = 200) => vi.stubGlobal('fetch', vi.fn(async () => new Response(body, { status })));

describe('crmSendsReminders', () => {
  it('is true only on a clear yes, so a broken CRM never silences both', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await crmSendsReminders()).toBe(false);
    process.env.CRM_SEQUENCE_STATUS_URL = 'https://crm.test/status';
    answer('{"active":true}'); expect(await crmSendsReminders()).toBe(true);
    answer('{"active":false}'); expect(await crmSendsReminders()).toBe(false);
    answer('{"active":true}', 500); expect(await crmSendsReminders()).toBe(false);
    answer('<html>'); expect(await crmSendsReminders()).toBe(false);
  });
});
