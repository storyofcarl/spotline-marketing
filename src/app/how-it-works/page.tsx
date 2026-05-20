/**
 * How It Works (`/how-it-works`) — WS-4 §4.
 * Explains the 4-stage pipeline in dealer-friendly language. Leads with
 * "what you get and when," not AI mechanics.
 */

import type { Metadata } from 'next';
import ProcessSteps from '@/components/ProcessSteps';
import CTABand from '@/components/CTABand';

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'How The Spotline produces professional TV commercials for car dealerships every month — brief, concept, production, delivery. A dedicated Creative Director, fresh spots monthly.',
};

const HIGHLIGHTS = [
  {
    title: 'A dedicated Creative Director',
    body: 'You are not handed a template or a form. A real Creative Director owns your account — they learn your brand, your market, and your offers, and they concept every spot you receive.',
  },
  {
    title: 'Fresh spots, every month',
    body: 'The value is the cadence. Two brand-new commercials land every month, so the creative on air keeps pace with your inventory and your promotions.',
  },
  {
    title: 'Built to brief, fast',
    body: 'A modern, in-house production studio is what lets your Creative Director move at subscription speed without cutting corners on quality.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section
        className="section"
        style={{ paddingBottom: 32 }}
        aria-labelledby="hiw-heading"
      >
        <div className="container" style={{ maxWidth: 760 }}>
          <p className="eyebrow">How it works</p>
          <h1
            id="hiw-heading"
            style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.4rem)' }}
          >
            What you get, and exactly when you get it.
          </h1>
          <p className="section-lead">
            The Spotline runs like a production house on a subscription. Here
            is the full pipeline — from the brief you submit to the
            broadcast-ready spots that land back in your portal.
          </p>
        </div>
      </section>

      <ProcessSteps />

      {/* What makes it work */}
      <section className="section" aria-labelledby="hiw-highlights">
        <div className="container">
          <h2
            id="hiw-highlights"
            className="section-title"
            style={{ marginBottom: 36 }}
          >
            Why it holds up at this price.
          </h2>
          <div className="grid grid-3">
            {HIGHLIGHTS.map((h) => (
              <article key={h.title} className="card">
                <h3 style={{ fontSize: '1.15rem', marginBottom: 9 }}>
                  {h.title}
                </h3>
                <p
                  style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}
                >
                  {h.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Human-directed framing */}
      <section className="section" aria-labelledby="hiw-model">
        <div className="container">
          <div
            className="card"
            style={{ padding: 44, background: 'var(--gradient-soft)' }}
          >
            <p className="eyebrow">The production model</p>
            <h2
              id="hiw-model"
              style={{ fontSize: '1.8rem', maxWidth: 680, marginBottom: 14 }}
            >
              Real Creative Directors. Modern production.
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: 680 }}>
              Every spot is concepted and directed by a human Creative Director
              with years of commercial experience. Our in-house production
              studio is the multiplier that lets them deliver agency-grade work
              on a subscription budget. The judgment stays human; the
              production keeps pace. That combination is what gives you the
              quality of a top agency without the agency invoice.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        headline="See it on your own dealership."
        sub="Get started and submit your first brief, or book a 15-minute call to walk through the process."
        attribution={{ vertical: 'general', source: 'how-it-works-cta' }}
      />
    </>
  );
}
