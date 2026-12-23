import { z } from 'zod';
import { site } from '@/content/site';

const errors = site.contact.errors;

/**
 * Shared by the client form (React Hook Form) and the server action.
 * `website` is a honeypot: real visitors never see or fill it.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, errors.nameRequired)
    .min(2, errors.nameShort)
    .max(100, errors.nameLong)
    .regex(/^[^\p{Cc}]+$/u, errors.nameInvalid),
  phone: z
    .string()
    .trim()
    .min(1, errors.phoneRequired)
    .max(30, errors.phoneLong)
    .regex(/^[0-9+()\-.\s]+$/, errors.phoneInvalid)
    .refine((value) => {
      const digits = value.replace(/\D/g, '').length;
      return digits >= 7 && digits <= 15;
    }, errors.phoneInvalid),
  email: z
    .string()
    .trim()
    .min(1, errors.emailRequired)
    .max(200, errors.emailLong)
    .email(errors.emailInvalid),
  message: z
    .string()
    .trim()
    .min(1, errors.messageRequired)
    .min(10, errors.messageShort)
    .max(3000, errors.messageLong),
  website: z.string().max(200).optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;

export type ContactField = 'name' | 'phone' | 'email' | 'message';
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: ContactFieldErrors };
