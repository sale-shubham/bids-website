import { z } from 'zod';

// Mirrors bids-api/src/modules/contact/contact.validation.ts (Joi). Limits match the
// API exactly so a value the form accepts is never rejected server-side.
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80, 'Keep it under 80 characters'),
  email: z.string().trim().max(254).pipe(z.email('Enter a valid email address')),
  subject: z
    .string()
    .trim()
    .min(3, 'Enter a subject')
    .max(120, 'Keep it under 120 characters'),
  message: z
    .string()
    .trim()
    .min(10, 'Tell us a little more (at least 10 characters)')
    .max(4000, 'Keep it under 4000 characters'),
});

export type ContactValues = z.infer<typeof contactSchema>;
