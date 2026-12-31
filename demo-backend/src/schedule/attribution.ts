import { z } from 'zod';

const label = z.string().trim().min(1).max(100).regex(/^[^@<>\r\n]+$/);
const path = z.string().max(500).regex(/^\/(?!\/)[^?#\r\n]*$/);
const touch = z.object({
  source: label, medium: label, campaign: label.optional(),
  // utm_content and utm_term: the ad's name and id on our Meta links.
  content: label.optional(), term: label.optional(),
  landingPath: path,
  referrerHost: z.string().max(253).regex(/^[a-z\d.-]+$/i).optional(),
  at: z.string().datetime(),
});

export const attributionSchema = z.object({
  version: z.literal(1), firstTouch: touch, lastTouch: touch,
  bookingPath: path, product: z.enum(['ar', 'crm', 'platform']),
  gaClientId: z.string().max(80).regex(/^[\d.]+$/).optional(),
  gaSessionId: z.string().max(80).regex(/^\d+$/).optional(),
});
export type LeadAttribution = z.infer<typeof attributionSchema>;

/** One line for the team: where the booking came from, down to the ad. */
export function sourceLine(a: LeadAttribution | undefined): string | undefined {
  if (!a) return undefined;
  const t = a.lastTouch;
  return [`${t.source} / ${t.medium}`, t.campaign, t.content, t.term].filter(Boolean).join(' / ');
}

/** Fit-check answers by question id. The ids belong to the site (src/fit.js), so
 * a new question needs no backend deploy; only the shape is checked here. */
const fitId = z.string().max(40).regex(/^[a-z\d_]+$/);
export const optionalFitAnswers = z.unknown().transform((value) => {
  const parsed = z.record(fitId, fitId).safeParse(value);
  return parsed.success && Object.keys(parsed.data).length <= 10 ? parsed.data : undefined;
}).optional();

// Analytics metadata must never make an otherwise valid booking fail.
export const optionalAttribution = z.unknown().transform((value) => {
  const parsed = attributionSchema.safeParse(value);
  return parsed.success ? parsed.data : undefined;
}).optional();
