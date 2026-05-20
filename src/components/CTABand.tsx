/**
 * Final CTA band — used at the bottom of most pages (WS-4 §4).
 * Pairs the self-serve "Get Started" CTA with the low-commitment
 * "Book a call" CTA.
 */

import Link from 'next/link';
import CTAButton from './CTAButton';
import type { Attribution } from '@/lib/attribution';

interface CTABandProps {
  headline: string;
  sub?: string;
  attribution: Attribution;
}

export default function CTABand({ headline, sub, attribution }: CTABandProps) {
  return (
    <section className="section" aria-labelledby="cta-band-heading">
      <div className="container">
        <div
          style={{
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-strong)',
            background: 'var(--gradient-soft)',
            padding: '56px 40px',
            textAlign: 'center',
          }}
        >
          <h2
            id="cta-band-heading"
            className="section-title"
            style={{ margin: '0 auto', maxWidth: 640 }}
          >
            {headline}
          </h2>
          {sub && (
            <p
              className="section-lead"
              style={{ margin: '14px auto 0', textAlign: 'center' }}
            >
              {sub}
            </p>
          )}
          <div
            style={{
              display: 'flex',
              gap: 14,
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: 30,
            }}
          >
            <CTAButton attribution={attribution} size="lg" />
            <Link href="/book-a-call" className="btn btn-secondary btn-lg">
              Book a 15-min call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
