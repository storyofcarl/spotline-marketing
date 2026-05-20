/**
 * Pricing (`/pricing`) — WS-4 §4.
 * Single tier + prepay ladder, ROI calculator, FAQ.
 */

import type { Metadata } from 'next';
import CTAButton from '@/components/CTAButton';
import ROICalculator from '@/components/ROICalculator';
import CTABand from '@/components/CTABand';
import { PRICING, PREPAY_LADDER, FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'One flat price: $2,500/mo for two professional 30-second TV commercials. Prepay for 6 or 12 months and get more spots. No overages, no hidden tiers.',
};

export default function PricingPage() {
  // FAQ JSON-LD for rich results.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section
        className="section"
        style={{ paddingBottom: 36 }}
        aria-labelledby="pricing-heading"
      >
        <div className="container" style={{ textAlign: 'center', maxWidth: 720 }}>
          <p className="eyebrow">Pricing</p>
          <h1
            id="pricing-heading"
            style={{ fontSize: 'clamp(2.2rem, 4.8vw, 3.5rem)' }}
          >
            One price. <span className="gradient-text">No surprises.</span>
          </h1>
          <p className="section-lead" style={{ margin: '18px auto 0' }}>
            {PRICING.basePriceLabel} a month for two professional{' '}
            {PRICING.spotLength} commercials. Want more? Commit longer or add a
            subscription. There are no overages and no hidden tiers.
          </p>
        </div>
      </section>

      {/* Prepay ladder */}
      <section className="section--tight" aria-label="Plans">
        <div className="container">
          <div className="grid grid-3">
            {PREPAY_LADDER.map((plan) => (
              <article
                key={plan.id}
                className="card"
                style={{
                  position: 'relative',
                  border: plan.featured
                    ? '1px solid var(--purple)'
                    : '1px solid var(--border)',
                  background: plan.featured
                    ? 'var(--gradient-soft)'
                    : 'var(--card)',
                }}
              >
                {plan.featured && (
                  <span
                    className="pill"
                    style={{
                      position: 'absolute',
                      top: -14,
                      left: 28,
                      background: 'var(--gradient)',
                      color: '#06101d',
                      border: 'none',
                    }}
                  >
                    Most popular
                  </span>
                )}
                <h2 style={{ fontSize: '1.25rem', marginBottom: 6 }}>
                  {plan.term}
                </h2>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem',
                    marginBottom: 20,
                  }}
                >
                  {plan.incentive}
                </p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span
                    className="gradient-text"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '2.6rem',
                    }}
                  >
                    {PRICING.basePriceLabel}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>/mo</span>
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    marginTop: 12,
                    marginBottom: 18,
                  }}
                >
                  {plan.headline}
                </p>
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    marginBottom: 24,
                  }}
                >
                  {[
                    `${plan.spots} new 30-second spots every month`,
                    'Every platform cut: 16:9, 9:16, 1:1',
                    'A dedicated Creative Director',
                    'In-portal review and revisions',
                  ].map((feat) => (
                    <li
                      key={feat}
                      style={{
                        display: 'flex',
                        gap: 10,
                        fontSize: '0.92rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        aria-hidden="true"
                        style={{ flexShrink: 0, marginTop: 2 }}
                      >
                        <path
                          d="M3 9.5l4 4 8-9"
                          stroke="#28E0C7"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
                <CTAButton
                  attribution={{
                    vertical: 'general',
                    source: `pricing-plan-${plan.id}`,
                  }}
                  variant={plan.featured ? 'primary' : 'secondary'}
                />
              </article>
            ))}
          </div>

          <p
            style={{
              textAlign: 'center',
              color: 'var(--text-faint)',
              fontSize: '0.92rem',
              marginTop: 28,
            }}
          >
            Need more than four spots a month? Add another subscription. No
            overages, no custom enterprise quotes &mdash; pricing always stays
            predictable.
          </p>
        </div>
      </section>

      {/* ROI / cost comparison */}
      <section className="section" aria-labelledby="roi-heading">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <p className="eyebrow">Run the numbers</p>
            <h2
              id="roi-heading"
              className="section-title"
              style={{ margin: '0 auto' }}
            >
              Compare it to what you pay now.
            </h2>
          </div>
          <ROICalculator
            attribution={{ vertical: 'general', source: 'pricing-roi-calculator' }}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container" style={{ maxWidth: 820 }}>
          <h2
            id="faq-heading"
            className="section-title"
            style={{ marginBottom: 32 }}
          >
            Questions, answered.
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FAQ.map((item) => (
              <details key={item.q} className="card faq-item">
                <summary>{item.q}</summary>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    marginTop: 12,
                    fontSize: '0.96rem',
                  }}
                >
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        headline="Lock in your monthly creative."
        sub="Pick a plan and get started, or book a call if you'd like to talk it through first."
        attribution={{ vertical: 'general', source: 'pricing-cta' }}
      />

      <style>{`
        .faq-item summary {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 1.05rem;
          cursor: pointer;
          list-style: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        .faq-item summary::-webkit-details-marker { display: none; }
        .faq-item summary::after {
          content: '+';
          font-family: var(--font-display);
          font-size: 1.4rem;
          color: var(--teal);
          line-height: 1;
        }
        .faq-item[open] summary::after { content: '\\2013'; }
      `}</style>
    </>
  );
}
