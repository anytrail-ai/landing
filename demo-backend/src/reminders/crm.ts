import { outboundFetch } from '../net/outbound-fetch';

/**
 * Whether lead-crm's demo messages are on. Asked each time something is due rather than
 * configured twice: turning them on in the CRM silences these, turning them off brings
 * these back. No answer means these go out: two reminders are better than none.
 */
export async function crmSendsReminders(): Promise<boolean> {
  const url = process.env.CRM_SEQUENCE_STATUS_URL;
  if (!url) return false;
  try {
    const res = await outboundFetch(url, { signal: AbortSignal.timeout(5_000) });
    return res.ok && ((await res.json()) as { active?: unknown }).active === true;
  } catch (err) {
    console.error('crm_sequence_status_failed', (err as Error).message);
    return false;
  }
}
