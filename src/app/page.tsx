/**
 * Homepage (`/`) — WS-4 §4.
 */

import Link from 'next/link';
import Hero from '@/components/Hero';
import ReelPlayer from '@/components/ReelPlayer';
import FeaturePillars from '@/components/FeaturePillars';
import ProcessSteps from '@/components/ProcessSteps';
import CTABand from '@/components/CTABand';
import CTAButton from '@/components/CTAButton';
import { PRICING } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="TV commercials, on a subscription"
        title="Your brand. On TV."
        titleAccent="Every month."
        subhead="Professional TV commercials, produced fresh every month — for a flat monthly price. Your media buy stops recycling the same tired creative and starts working harder."
        attribution={{ vertical: 'general', source: 'homepage-hero' }}
        secondary={{ href: '/examples', label: 'Watch the reel' }}
        visual={
          <ReelPlayer placeholderLabel="Sample reel" />
        }
      />

      {/* Proof bar — segments served, not invented metrics. */}
      <section className="section--tight" aria-label="Who we serve">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-faint)',
              }}
            >
              Built for
            </span>
            {[
              'Franchised new-car dealers',
              'Independent used-car lots',
              'Multi-rooftop dealer groups',
            ].map((label) => (
              <span key={label} className="pill">
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <FeaturePillars />

      {/* Reel section */}
      <section className="section" aria-labelledby="reel-heading">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <p className="eyebrow">See the work</p>
            <h2
              id="reel-heading"
              className="section-title"
              style={{ margin: '0 auto' }}
            >
              The kind of spots dealers actually run.
            </h2>
            <p className="section-lead" style={{ margin: '16px auto 0' }}>
              Real concepts, broadcast-quality production. The full reel and
              spot-by-spot breakdowns live on the examples page.
            </p>
          </div>
          <div style={{ maxWidth: 860, margin: '0 auto' }}>
            <ReelPlayer placeholderLabel="Full sample reel" />
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link href="/examples" className="btn btn-secondary">
              See every example
            </Link>
          </div>
        </div>
      </section>

      <ProcessSteps condensed />

      {/* Pricing teaser */}
      <section className="section" aria-labelledby="pricing-teaser-heading">
        <div className="container">
          <div
            className="card"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr',
              gap: 36,
              alignItems: 'center',
              padding: 44,
            }}
          >
            <div>
              <p className="eyebrow">Simple pricing</p>
              <h2
                id="pricing-teaser-heading"
                style={{ fontSize: '2rem', marginBottom: 12 }}
              >
                {PRICING.basePriceLabel}/mo. {PRICING.spotsPerMonth} TV spots.
                No contracts.
              </h2>
              <p style={{ color: 'var(--text-muted)' }}>
                One flat price for two new commercials every month. Prepay for
                6 or 12 months and your monthly spot count goes up. No
                overages, no surprise invoices.
              </p>
              <div style={{ display: 'flex', gap: 14, marginTop: 24, flexWrap: 'wrap' }}>
                <CTAButton
                  attribution={{ vertical: 'general', source: 'homepage-pricing-teaser' }}
                />
                <Link href="/pricing" className="btn btn-secondary">
                  See full pricing
                </Link>
              </div>
            </div>
            <div
              style={{
                textAlign: 'center',
                borderLeft: '1px solid var(--border)',
                paddingLeft: 36,
              }}
              className="pricing-teaser-figure"
            >
              <span
                className="gradient-text"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '3.6rem',
                  lineHeight: 1,
                }}
              >
                {PRICING.basePriceLabel}
              </span>
              <span
                style={{
                  display: 'block',
                  color: 'var(--text-muted)',
                  marginTop: 6,
                }}
              >
                per month, flat
              </span>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        headline="Ready to put your brand on TV every month?"
        sub="Two professional commercials a month, for one flat price. Get started in minutes."
        attribution={{ vertical: 'general', source: 'homepage-cta-band' }}
      />

      <style>{`
        @media (max-width: 760px) {
          .pricing-teaser-figure {
            border-left: 0 !important;
            padding-left: 0 !important;
          }
        }
      `}</style>
    </>
  );
}
