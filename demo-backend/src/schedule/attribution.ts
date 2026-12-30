import { z } from 'zod';

const label = z.string().trim().min(1).max(100).regex(/^[^@<>\r\n]+$/);
const path = z.string().max(500).regex(/^\/(?!\/)[^?#\r\n]*$/);
const touch = z.object({
  source: label, medium: label, campaign: label.optional(),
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

// Analytics metadata must never make an otherwise valid booking fail.
export const optionalAttribution = z.unknown().transform((value) => {
  const parsed = attributionSchema.safeParse(value);
  return parsed.success ? parsed.data : undefined;
}).optional();
