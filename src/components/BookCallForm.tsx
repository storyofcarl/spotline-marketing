'use client';

/**
 * "Book a 15-min call" lead-capture form (WS-4 §9.2).
 *
 * Low-commitment CTA running alongside self-serve "Get Started". Submits to
 * the /api/book-call route, which writes the lead to Supabase (same project
 * as the portal) when configured. Carries vertical + source attribution.
 */

import { useState, type FormEvent } from 'react';
import { trackEvent } from '@/lib/analytics';
import type { Attribution } from '@/lib/attribution';
import { readCampaignParams } from '@/lib/attribution';

interface BookCallFormProps {
  attribution: Attribution;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function BookCallForm({ attribution }: BookCallFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill hidden fields; humans never see this one.
    if (data.get('company_website')) {
      setStatus('success');
      return;
    }

    const payload = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      phone: String(data.get('phone') || ''),
      dealership: String(data.get('dealership') || ''),
      dealerType: String(data.get('dealerType') || ''),
      message: String(data.get('message') || ''),
      signup_vertical: attribution.vertical,
      signup_source: attribution.source,
      campaign: readCampaignParams(),
    };

    trackEvent('book_call_submit', { ...attribution });

    try {
      const res = await fetch('/api/book-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMsg(
        'Something went wrong sending your request. Please try again, or email hello@thespotline.com.'
      );
    }
  }

  if (status === 'success') {
    return (
      <div
        className="card"
        style={{ textAlign: 'center', padding: '48px 32px' }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            margin: '0 auto 18px',
            borderRadius: '50%',
            background: 'var(--gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 13l4 4 10-12"
              stroke="#06101D"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
        <h3 style={{ fontSize: '1.45rem' }}>Request received.</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: 10 }}>
          Thanks &mdash; we have your details. A member of the team will reach
          out to schedule your 15-minute call.
        </p>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={onSubmit} noValidate>
      <div className="bc-grid">
        <Field label="Your name" name="name" required autoComplete="name" />
        <Field
          label="Work email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        <Field
          label="Dealership name"
          name="dealership"
          required
          autoComplete="organization"
        />
        <div className="bc-field">
          <label htmlFor="bc-dealerType">Dealership type</label>
          <select id="bc-dealerType" name="dealerType" defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            <option value="franchised">Franchised (new-car)</option>
            <option value="independent">Independent (used-car)</option>
            <option value="group">Dealer group / multi-rooftop</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="bc-field bc-field--full">
          <label htmlFor="bc-message">
            Anything we should know? <span className="bc-opt">(optional)</span>
          </label>
          <textarea
            id="bc-message"
            name="message"
            rows={3}
            placeholder="What you're advertising now, what you'd like to improve..."
          />
        </div>
      </div>

      {/* Honeypot — visually hidden, off the tab order. */}
      <div aria-hidden="true" className="bc-honeypot">
        <label htmlFor="bc-company-website">Company website</label>
        <input
          id="bc-company-website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="bc-error">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        className="btn btn-primary btn-lg"
        disabled={status === 'submitting'}
        style={{ width: '100%', marginTop: 20 }}
      >
        {status === 'submitting' ? 'Sending...' : 'Book my 15-minute call'}
      </button>
      <p
        style={{
          color: 'var(--text-faint)',
          fontSize: '0.82rem',
          marginTop: 12,
          textAlign: 'center',
        }}
      >
        No obligation. We will not share your details. See our{' '}
        <a href="/privacy" style={{ color: 'var(--text-muted)' }}>
          privacy policy
        </a>
        .
      </p>

      <style>{`
        .bc-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .bc-field { display: flex; flex-direction: column; }
        .bc-field--full { grid-column: 1 / -1; }
        .bc-field label {
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 7px;
        }
        .bc-opt { color: var(--text-faint); font-weight: 400; }
        .bc-field input,
        .bc-field select,
        .bc-field textarea {
          background: var(--surface);
          color: var(--text);
          border: 1px solid var(--border-strong);
          border-radius: 10px;
          padding: 12px 14px;
          font-family: var(--font-body);
          font-size: 0.95rem;
          width: 100%;
        }
        .bc-field textarea { resize: vertical; }
        .bc-field input::placeholder,
        .bc-field textarea::placeholder { color: var(--text-faint); }
        .bc-honeypot {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          overflow: hidden;
        }
        .bc-error {
          color: #ff8a8a;
          font-size: 0.9rem;
          margin-top: 14px;
        }
        @media (max-width: 560px) {
          .bc-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="bc-field">
      <label htmlFor={`bc-${name}`}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={`bc-${name}`}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
      />
    </div>
  );
}
