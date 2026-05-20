/**
 * The four feature pillars (WS-4 §4).
 * Order is deliberate: results first; the AI pillar sits last as a spec,
 * never a headline.
 */

import { FEATURE_PILLARS } from '@/lib/site';

const ICONS = [
  // TV-Ready Quality
  <path
    key="tv"
    d="M3 5h18v11H3zM8 21h8M12 16v5"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  />,
  // 2 TV Spots Every Month
  <path
    key="cal"
    d="M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M9 15l2 2 4-4"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  />,
  // Simple Pricing
  <path
    key="tag"
    d="M3 12V4h8l10 10-8 8L3 12zM7.5 8a.5.5 0 100-1 .5.5 0 000 1z"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  />,
  // AI-Powered Creative
  <path
    key="ai"
    d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18M12 9a3 3 0 100 6 3 3 0 000-6z"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  />,
];

export default function FeaturePillars() {
  return (
    <section className="section" aria-labelledby="pillars-heading">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="eyebrow">What you get</p>
          <h2
            id="pillars-heading"
            className="section-title"
            style={{ margin: '0 auto' }}
          >
            A production studio, on a subscription.
          </h2>
        </div>
        <div className="grid grid-4">
          {FEATURE_PILLARS.map((pillar, i) => (
            <article key={pillar.title} className="card card--hover">
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: 'var(--gradient-soft)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--teal)',
                  marginBottom: 18,
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[i]}
                </svg>
              </div>
              <h3 style={{ fontSize: '1.18rem', marginBottom: 9 }}>
                {pillar.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
