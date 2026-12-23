'use server';

import { Resend } from 'resend';
import { site } from '@/content/site';
import {
  contactSchema,
  type ContactActionResult,
  type ContactFieldErrors,
  type ContactInput,
} from '@/lib/validation';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendContactMessage(input: ContactInput): Promise<ContactActionResult> {
  // Honeypot first: a filled field means a bot. Pretend success and send nothing.
  if (typeof input?.website === 'string' && input.website.trim().length > 0) {
    return { ok: true, message: site.contact.successBody };
  }

  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        (key === 'name' || key === 'phone' || key === 'email' || key === 'message') &&
        !fieldErrors[key]
      ) {
        fieldErrors[key] = issue.message;
      }
    }
    return { ok: false, message: site.contact.errors.checkFields, fieldErrors };
  }

  const { name, phone, email, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !from) {
    console.error(
      '[contact] Email delivery is not configured. Set RESEND_API_KEY and CONTACT_FROM_EMAIL.',
    );
    return { ok: false, message: site.contact.errorFallback };
  }

  const to = (process.env.CONTACT_TO_EMAIL?.trim() || site.contactEmail)
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean);

  if (to.length === 0) {
    console.error('[contact] CONTACT_TO_EMAIL resolved to an empty recipient list.');
    return { ok: false, message: site.contact.errorFallback };
  }

  const copy = site.contact.email;
  const safeSubjectName = name.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

  const text = [
    copy.intro,
    '',
    `${copy.nameLabel}: ${name}`,
    `${copy.emailLabel}: ${email}`,
    `${copy.phoneLabel}: ${phone}`,
    '',
    `${copy.messageLabel}:`,
    message,
  ].join('\n');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#0D1B2A;line-height:1.6;max-width:600px">
      <h2 style="font-family:Georgia,serif;font-weight:500;margin:0 0 16px">${escapeHtml(`${copy.heading} — ${site.name}`)}</h2>
      <p style="margin:0 0 4px"><strong>${escapeHtml(copy.nameLabel)}:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 4px"><strong>${escapeHtml(copy.emailLabel)}:</strong> ${escapeHtml(email)}</p>
      <p style="margin:0 0 16px"><strong>${escapeHtml(copy.phoneLabel)}:</strong> ${escapeHtml(phone)}</p>
      <hr style="border:none;border-top:1px solid #C9A84C;margin:16px 0" />
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
    </div>
  `.trim();

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `${copy.subject} ${safeSubjectName}`,
      text,
      html,
    });

    if (error) {
      console.error('[contact] Resend returned an error:', error.message);
      return { ok: false, message: site.contact.errorFallback };
    }

    return { ok: true, message: site.contact.successBody };
  } catch (error) {
    console.error(
      '[contact] Failed to send message:',
      error instanceof Error ? error.message : 'Unknown error',
    );
    return { ok: false, message: site.contact.errorFallback };
  }
}
