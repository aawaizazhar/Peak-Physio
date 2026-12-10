'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calendar,
  MessageSquare,
} from 'lucide-react';
import { serviceNavItems } from '@/app/data/navigation';

export type AppointmentFormProps = {
  defaultService?: string;
  variant?: 'full' | 'compact';
  heading?: string;
  allowInquiryToggle?: boolean;
};

type InquiryType = 'appointment' | 'general';

type ConfirmationPayload = {
  referenceId: string;
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate?: string;
  preferredTime?: string;
};

export function AppointmentForm({
  defaultService = 'Unsure / Help Me Choose',
  variant = 'full',
  heading,
  allowInquiryToggle = false,
}: AppointmentFormProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('appointment');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (8am – 12pm)');
  const [concern, setConcern] = useState('');
  const [consent, setConsent] = useState(false);
  const [minDate, setMinDate] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationPayload | null>(null);

  const errorRef = useRef<HTMLDivElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    if (variant === 'full') {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      setMinDate(`${yyyy}-${mm}-${dd}`);
    }
  }, [variant]);

  const showError = (msg: string) => {
    setErrorMessage(msg);
    requestAnimationFrame(() => {
      errorRef.current?.focus();
      errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      showError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      showError('Please enter a valid phone number so our clinic team can reach you.');
      return;
    }
    if (inquiryType === 'general' && !concern.trim()) {
      showError('Please enter your question or message.');
      return;
    }
    if (!consent) {
      showError('Please confirm consent for Peak Physio to contact you regarding your request.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryType,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          preferredDate:
            variant === 'full' && inquiryType === 'appointment' ? preferredDate : undefined,
          preferredTime:
            variant === 'full' && inquiryType === 'appointment' ? preferredTime : undefined,
          concern: concern.trim() || undefined,
          consent,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        showError(data?.error || 'Unable to send your request. Please try again or call us.');
        return;
      }

      setConfirmation(data.data);
      requestAnimationFrame(() => {
        confirmationRef.current?.focus();
        confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    } catch {
      showError('A network error occurred. Please try again or call (555) 123-4567.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmation(null);
    setErrorMessage(null);
    setConcern('');
    setPreferredDate('');
  };

  if (confirmation) {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="bg-surface border border-forest/25 rounded-lg p-6 sm:p-8 space-y-5 focus:outline-none"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-full bg-sage text-forest flex items-center justify-center shrink-0">
            <CheckCircle2 size={20} aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              {confirmation.inquiryType === 'general'
                ? 'Message Received'
                : 'Assessment Request Received'}
            </p>
            <h3 className="font-serif text-2xl font-medium text-ink">
              Thank you, {confirmation.fullName}.
            </h3>
          </div>
        </div>

        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          We have received your request and our Toronto reception team will follow up by phone or
          email within one business day to confirm next steps.
        </p>

        <dl className="bg-canvas border border-hairline rounded-md p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-xs text-ink-subtle">Reference Number</dt>
            <dd className="font-semibold text-ink tabular-nums">{confirmation.referenceId}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle">
              {confirmation.inquiryType === 'general' ? 'Topic' : 'Focus Area'}
            </dt>
            <dd className="font-medium text-ink">{confirmation.service}</dd>
          </div>
          {confirmation.preferredDate && (
            <div>
              <dt className="text-xs text-ink-subtle">Preferred Date</dt>
              <dd className="font-medium text-ink">{confirmation.preferredDate}</dd>
            </div>
          )}
          {confirmation.preferredTime && (
            <div>
              <dt className="text-xs text-ink-subtle">Preferred Window</dt>
              <dd className="font-medium text-ink">{confirmation.preferredTime}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <p className="text-xs text-ink-subtle">
            Need immediate assistance? Call{' '}
            <a href="tel:+15551234567" className="text-forest font-medium underline">
              (555) 123-4567
            </a>
            .
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="text-sm font-semibold text-forest hover:text-forest-dark underline underline-offset-4 cursor-pointer"
          >
            Send Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface border border-hairline rounded-lg p-6 sm:p-8 space-y-5"
    >
      {heading && (
        <div className="space-y-1">
          <h3 className="font-serif text-2xl font-medium text-ink">{heading}</h3>
          <p className="text-sm text-ink-muted">
            60-minute initial assessments are $127. Direct billing available for most major insurers.
          </p>
        </div>
      )}

      {allowInquiryToggle && (
        <div
          role="tablist"
          aria-label="Inquiry type"
          className="grid grid-cols-2 p-1 bg-stone rounded-md border border-hairline"
        >
          <button
            type="button"
            role="tab"
            aria-selected={inquiryType === 'appointment'}
            onClick={() => {
              setInquiryType('appointment');
              setErrorMessage(null);
            }}
            className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium rounded-sm transition-colors cursor-pointer ${
              inquiryType === 'appointment'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Calendar size={15} aria-hidden="true" />
            <span>Book Assessment</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={inquiryType === 'general'}
            onClick={() => {
              setInquiryType('general');
              setErrorMessage(null);
            }}
            className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium rounded-sm transition-colors cursor-pointer ${
              inquiryType === 'general'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            <MessageSquare size={15} aria-hidden="true" />
            <span>General Question</span>
          </button>
        </div>
      )}

      {errorMessage && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-error focus:outline-none"
        >
          <AlertCircle size={17} className="shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`fullName-${variant}`} className="block text-sm font-medium text-ink mb-1.5">
            Full Name <span className="text-error">*</span>
          </label>
          <input
            id={`fullName-${variant}`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Alex Rivera"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
          />
        </div>

        <div>
          <label htmlFor={`email-${variant}`} className="block text-sm font-medium text-ink mb-1.5">
            Email Address <span className="text-error">*</span>
          </label>
          <input
            id={`email-${variant}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="alex@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`phone-${variant}`} className="block text-sm font-medium text-ink mb-1.5">
            Phone Number <span className="text-error">*</span>
          </label>
          <input
            id={`phone-${variant}`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(416) 555-0192"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
          />
        </div>

        <div>
          <label htmlFor={`service-${variant}`} className="block text-sm font-medium text-ink mb-1.5">
            {inquiryType === 'general' ? 'Topic' : 'Primary Focus'}
          </label>
          <select
            id={`service-${variant}`}
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-hairline rounded-md text-ink focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
          >
            <option value="Unsure / Help Me Choose">Unsure / Help Me Choose</option>
            {serviceNavItems.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
            {inquiryType === 'general' && (
              <>
                <option value="Insurance & Direct Billing">Insurance &amp; Direct Billing</option>
                <option value="Accessibility & Parking">Accessibility &amp; Parking</option>
                <option value="Other Clinic Question">Other Clinic Question</option>
              </>
            )}
          </select>
        </div>
      </div>

      {variant === 'full' && inquiryType === 'appointment' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`preferredDate-${variant}`}
              className="block text-sm font-medium text-ink mb-1.5"
            >
              Preferred Date <span className="text-xs text-ink-subtle font-normal">(optional)</span>
            </label>
            <input
              id={`preferredDate-${variant}`}
              name="preferredDate"
              type="date"
              min={minDate || undefined}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-hairline rounded-md text-ink focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>

          <div>
            <label
              htmlFor={`preferredTime-${variant}`}
              className="block text-sm font-medium text-ink mb-1.5"
            >
              Preferred Window
            </label>
            <select
              id={`preferredTime-${variant}`}
              name="preferredTime"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-hairline rounded-md text-ink focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            >
              <option value="Morning (8am – 12pm)">Morning (8am – 12pm)</option>
              <option value="Afternoon (12pm – 4pm)">Afternoon (12pm – 4pm)</option>
              <option value="Late Afternoon / Early Evening (4pm – 7pm)">
                Late Afternoon / Early Evening (4pm – 7pm)
              </option>
              <option value="First Available">First Available</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`concern-${variant}`} className="block text-sm font-medium text-ink mb-1.5">
          {inquiryType === 'general' ? (
            <>
              How can we help? <span className="text-error">*</span>
            </>
          ) : (
            <>
              Brief Description of Symptoms or Goals{' '}
              <span className="text-xs text-ink-subtle font-normal">(optional)</span>
            </>
          )}
        </label>
        <textarea
          id={`concern-${variant}`}
          name="concern"
          rows={variant === 'full' ? 3 : 2}
          required={inquiryType === 'general'}
          placeholder={
            inquiryType === 'general'
              ? 'Ask about insurance direct billing, parking, referral questions, or appointment availability...'
              : 'Share what is bothering you, how long it has been going on, or what you want to get back to...'
          }
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/20 resize-y"
        />
      </div>

      <div className="flex items-start gap-2.5 pt-1">
        <input
          id={`consent-${variant}`}
          name="consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-hairline text-forest focus:ring-forest accent-[#1F4A3B]"
        />
        <label htmlFor={`consent-${variant}`} className="text-xs text-ink-muted leading-relaxed">
          I agree that Peak Physio may contact me using the details above to respond to this request,
          in accordance with our{' '}
          <Link href="/privacy-policy" className="text-forest underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-forest hover:bg-forest-dark disabled:opacity-60 rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            <span>Sending Request...</span>
          </>
        ) : inquiryType === 'general' ? (
          'Send Message'
        ) : (
          'Request Initial Assessment'
        )}
      </button>
    </form>
  );
}
