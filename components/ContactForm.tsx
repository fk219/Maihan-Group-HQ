'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { site } from '@/content/site';
import {
  contactSchema,
  type ContactField,
  type ContactInput,
} from '@/lib/validation';
import { sendContactMessage } from '@/lib/actions/contact';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const contactFields: ContactField[] = ['name', 'phone', 'email', 'message'];
const labelClass = 'block text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep';
const fieldClass =
  'field-input w-full border-0 border-b border-navy/25 bg-transparent px-0 py-3 text-[15px] text-navy transition-colors placeholder:text-[#5f6875] aria-[invalid=true]:border-alert';
const errorClass = 'mt-2 text-[13px] leading-snug text-alert';

export default function ContactForm() {
  const { contact } = site;
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [focusName, setFocusName] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setError,
    setFocus,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', phone: '', email: '', message: '', website: '' },
    mode: 'onTouched',
  });

  // Success replaces the form, so move focus to the confirmation heading.
  // "Send another message" brings the form back and focuses the name field.
  useEffect(() => {
    if (status === 'success') {
      successRef.current?.focus();
    } else if (status === 'idle' && focusName) {
      setFocus('name');
      setFocusName(false);
    }
  }, [status, focusName, setFocus]);

  const onSubmit = handleSubmit(async (values) => {
    setStatus('sending');
    setFeedback('');
    try {
      const result = await sendContactMessage(values);
      if (result.ok) {
        setStatus('success');
        setFeedback(result.message);
        reset();
      } else {
        let firstInvalid: ContactField | undefined;
        if (result.fieldErrors) {
          for (const field of contactFields) {
            const message = result.fieldErrors[field];
            if (message) {
              setError(field, { type: 'server', message });
              if (!firstInvalid) firstInvalid = field;
            }
          }
        }
        setStatus('error');
        setFeedback(result.message || contact.errorFallback);
        if (firstInvalid) setFocus(firstInvalid);
      }
    } catch {
      setStatus('error');
      setFeedback(contact.errorFallback);
    }
  });

  const clearOldStatus = () => {
    if (status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const startAnother = () => {
    setFeedback('');
    setStatus('idle');
    setFocusName(true);
    reset();
  };

  const buildEmailFallback = () => {
    const copy = contact.email;
    const values = getValues();
    const subject = `${copy.subject} ${values.name?.trim() || ''}`.trim();
    const body = [
      copy.intro,
      '',
      `${copy.nameLabel}: ${values.name ?? ''}`,
      `${copy.emailLabel}: ${values.email ?? ''}`,
      `${copy.phoneLabel}: ${values.phone ?? ''}`,
      '',
      `${copy.messageLabel}:`,
      values.message ?? '',
    ].join('\n');

    return `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const fallbackMailto = status === 'error' ? buildEmailFallback() : '';

  return (
    <>
      <h3 className="font-serif text-[2rem] leading-tight text-navy sm:text-[2.3rem]">
        {contact.formHeading}
      </h3>
      <p className="mt-2 text-[13px] text-ink-soft">{contact.requiredHint}</p>

      {status === 'success' ? (
        <div role="status" className="mt-8 border-t border-gold-dark/40 pt-8">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-dark/50 bg-gold/10 text-gold-dark"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path
                d="M5 12.5l4.2 4.2L19 6.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <h4
            ref={successRef}
            tabIndex={-1}
            className="mt-5 font-serif text-[1.8rem] leading-tight text-navy outline-none sm:text-[2rem]"
          >
            {contact.successTitle}
          </h4>
          <p className="mt-3 max-w-md text-[15px] leading-[1.85] text-ink-soft">
            {feedback || contact.successBody}
          </p>
          <button
            type="button"
            onClick={startAnother}
            className="group mt-7 inline-flex min-h-12 items-center gap-3 border border-navy/70 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-navy transition-colors duration-300 hover:bg-navy hover:text-ivory"
          >
            {contact.sendAnother}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </button>
        </div>
      ) : (
        <form
          method="post"
          onSubmit={onSubmit}
          onChange={clearOldStatus}
          aria-busy={status === 'sending'}
          noValidate
          className="relative mt-8"
        >
          {/* Honeypot: hidden from people, visible to bots. */}
          <div
            className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
            aria-hidden="true"
          >
            <label htmlFor="website">{contact.honeypotLabel}</label>
            <input
              id="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register('website')}
            />
          </div>

          <div className="grid gap-7 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className={labelClass}>
                {contact.labels.name}
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                autoCapitalize="words"
                required
                minLength={2}
                maxLength={100}
                placeholder={contact.placeholders.name}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={fieldClass}
                {...register('name')}
              />
              {errors.name ? (
                <p id="name-error" className={errorClass}>
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                {contact.labels.phone}
              </label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={30}
                placeholder={contact.placeholders.phone}
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={fieldClass}
                {...register('phone')}
              />
              {errors.phone ? (
                <p id="phone-error" className={errorClass}>
                  {errors.phone.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                {contact.labels.email}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                maxLength={200}
                placeholder={contact.placeholders.email}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={fieldClass}
                {...register('email')}
              />
              {errors.email ? (
                <p id="email-error" className={errorClass}>
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className={labelClass}>
                {contact.labels.message}
              </label>
              <textarea
                id="message"
                rows={5}
                required
                minLength={10}
                maxLength={3000}
                placeholder={contact.placeholders.message}
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${fieldClass} resize-y`}
                {...register('message')}
              />
              {errors.message ? (
                <p id="message-error" className={errorClass}>
                  {errors.message.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex min-h-12 w-fit items-center justify-center gap-3 border border-navy bg-navy px-7 py-4 text-[11px] font-medium uppercase tracking-[0.26em] text-ivory transition-colors duration-300 hover:border-gold-deep hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? (
                <span
                  className="h-3.5 w-3.5 animate-spin rounded-full border border-current border-t-transparent"
                  aria-hidden="true"
                />
              ) : null}
              {status === 'sending' ? contact.sending : contact.submit}
            </button>
            <p className="max-w-xs text-[12px] leading-relaxed text-ink-soft">
              {contact.privacyNote}
            </p>
          </div>

          {/* Live feedback for the delivery-error state, with a pre-filled email fallback. */}
          <div aria-live="polite" className="mt-6">
            {status === 'error' ? (
              <div role="alert" className="border border-alert/35 bg-alert/5 px-4 py-3.5">
                <p className="text-sm leading-relaxed text-alert">{feedback}</p>
                <a
                  href={fallbackMailto}
                  className="group mt-1 inline-flex min-h-11 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep underline decoration-gold-dark/40 underline-offset-4 transition-colors hover:text-navy"
                >
                  {contact.errorEmailCta}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              </div>
            ) : null}
          </div>
        </form>
      )}
    </>
  );
}
