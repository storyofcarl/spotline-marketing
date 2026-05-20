/**
 * Book a Call (`/book-a-call`) — WS-4 §9.2.
 * The low-commitment "Book a 15-min call" lead-capture CTA. Leads write to
 * Supabase via /api/book-call (same project as the portal).
 */

import type { Metadata } from 'next';
import BookCallForm from '@/components/BookCallForm';

export const metadata: Metadata = {
  title: 'Book a Call',
  description:
    'Book a 15-minute call with The Spotline to see how monthly TV commercial production would work for your dealership. No obligation.',
  robots: { index: true, follow: true },
};

const TALKING_POINTS = [
  'A walkthrough of how the monthly process works for your store',
  'A look at the sample reel and the kind of spots you would receive',
  'Straight answers on pricing, formats, and turnaround',
  'No pressure — it is a conversation, not a pitch',
];

export default function BookACallPage() {
  return (
    <section className="section" aria-labelledby="book-heading">
      <div className="container">
        <div className="book-grid">
          <div>
            <p className="eyebrow">Book a call</p>
            <h1
              id="book-heading"
              style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.1rem)' }}
            >
              Fifteen minutes. <span className="gradient-text">No pitch deck.</span>
            </h1>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.1rem',
                marginTop: 18,
                maxWidth: 460,
              }}
            >
              Prefer to talk it through before signing up? Tell us a little
              about your dealership and we will set up a short call.
            </p>
            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 13,
                marginTop: 28,
              }}
            >
              {TALKING_POINTS.map((point) => (
                <li
                  key={point}
                  style={{
                    display: 'flex',
                    gap: 12,
                    color: 'var(--text-muted)',
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    aria-hidden="true"
                    style={{ flexShrink: 0, marginTop: 1 }}
                  >
                    <circle
                      cx="11"
                      cy="11"
                      r="11"
                      fill="rgba(40,224,199,0.16)"
                    />
                    <path
                      d="M6 11.5l3.5 3.5 6.5-7.5"
                      stroke="#28E0C7"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p
              style={{
                color: 'var(--text-faint)',
                fontSize: '0.92rem',
                marginTop: 28,
              }}
            >
              Ready to skip the call? You can{' '}
              <a href="/get-started" style={{ color: 'var(--blue)' }}>
                get started directly
              </a>
              .
            </p>
          </div>

          <div>
            <BookCallForm
              attribution={{ vertical: 'general', source: 'book-a-call-page' }}
            />
          </div>
        </div>
      </div>

      <style>{`
        .book-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 56px;
          align-items: start;
        }
        @media (max-width: 880px) {
          .book-grid { grid-template-columns: 1fr; gap: 40px; }
        }
      `}</style>
    </section>
  );
}
