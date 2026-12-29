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
const labelClass = 'eyebrow block text-[10px] text-ink-soft';
const fieldClass =
  'field-input w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3.5 text-[15px] text-ink transition-colors duration-500 placeholder:text-ink-soft aria-[invalid=true]:border-alert-ink hover:border-ink/50';
const errorClass = 'mt-3 text-[13px] leading-snug text-alert-ink';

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
      <h3 className="t-h3">{contact.formHeading}</h3>
      <p className="t-small mt-3 text-ink-soft">{contact.requiredHint}</p>

      {status === 'success' ? (
        <div role="status" className="mt-10 border-t border-ink/12 pt-10">
          <h4
            ref={successRef}
            tabIndex={-1}
            className="t-h3 outline-none"
          >
            {contact.successTitle}
          </h4>
          <p className="t-body mt-5 max-w-md text-ink-soft">
            {feedback || contact.successBody}
          </p>
          <button
            type="button"
            onClick={startAnother}
            className="link-arrow mt-8 border-b border-ink/25 pb-1 text-sm text-ink transition-colors duration-500 hover:border-ink hover:text-silver-ink"
          >
            {contact.sendAnother}
            <span
              aria-hidden="true"
              className="transition-transform duration-500 group-hover:translate-x-0.5"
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
          className="relative mt-10"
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

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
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

          <div className="mt-14 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-navy inline-flex min-h-12 w-fit items-center justify-center gap-3 whitespace-nowrap px-8 py-4 text-[11px] font-medium uppercase tracking-[0.26em] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'sending' ? contact.sending : contact.submit}
            </button>
            <p className="t-small max-w-xs text-ink-soft">{contact.privacyNote}</p>
          </div>

          {/* Live feedback for the delivery-error state, with a pre-filled email fallback. */}
          <div aria-live="polite" className="mt-8">
            {status === 'error' ? (
              <div role="alert" className="border-l border-alert-ink pl-5">
                <p className="t-small text-alert-ink">{feedback}</p>
                <a
                  href={fallbackMailto}
                  className="group eyebrow mt-3 inline-flex min-h-11 items-center gap-2 text-[10px] text-ink underline decoration-ink/40 underline-offset-8 transition-colors duration-500 hover:text-silver-ink hover:decoration-silver-ink"
                >
                  {contact.errorEmailCta}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:translate-x-0.5"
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
