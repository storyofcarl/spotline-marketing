/**
 * About (`/about`) — WS-4 §4.
 * Company story; the human-directed / AI-produced model framed as a strength.
 */

import type { Metadata } from 'next';
import CTABand from '@/components/CTABand';

export const metadata: Metadata = {
  title: 'About',
  description:
    'The Spotline is a production company built for local advertisers — real Creative Directors, modern production, and professional TV commercials delivered on a subscription.',
};

const VALUES = [
  {
    title: 'Creative judgment stays human',
    body: 'Every spot is concepted and directed by a Creative Director with real commercial experience. Ideas are not generated — they are made by people who have sold cars on a screen before.',
  },
  {
    title: 'The cadence is the product',
    body: 'A one-off commercial goes stale. A fresh spot every month keeps your advertising current with your lot, your offers, and your market. We are built around the rhythm, not the project.',
  },
  {
    title: 'Priced like a subscription, made like a studio',
    body: 'You should not need an agency retainer to get agency-grade work. We hold the quality bar high and make the price flat and predictable.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section
        className="section"
        style={{ paddingBottom: 32 }}
        aria-labelledby="about-heading"
      >
        <div className="container" style={{ maxWidth: 760 }}>
          <p className="eyebrow">About</p>
          <h1
            id="about-heading"
            style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.4rem)' }}
          >
            We make local advertising worth watching.
          </h1>
          <p className="section-lead">
            The Spotline is a production company built for the businesses that
            already advertise — dealers who spend real money on TV, CTV, and
            social, then run the same tired creative against it. We exist to
            fix the creative half of that equation.
          </p>
        </div>
      </section>

      {/* Why we exist */}
      <section className="section" aria-labelledby="about-why">
        <div className="container">
          <div
            className="card"
            style={{ padding: 44, maxWidth: 880, margin: '0 auto' }}
          >
            <h2 id="about-why" style={{ fontSize: '1.7rem', marginBottom: 14 }}>
              Why we exist
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>
              Car dealers invest heavily in media. But the creative running on
              that media is usually an afterthought — a manufacturer hand-me-down,
              a slideshow of stock photos, or a spot that has not changed in a
              year. The media spend works against stale creative.
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              A traditional production house can fix that, but only at
              per-project prices and timelines that do not fit a dealer who
              needs new creative every month. The Spotline closes that gap: a
              real production studio, structured as a subscription, so fresh
              professional commercials land on schedule for a flat monthly
              price.
            </p>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section" aria-labelledby="about-model">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <p className="eyebrow">How we work</p>
            <h2
              id="about-model"
              className="section-title"
              style={{ margin: '0 auto' }}
            >
              Real Creative Directors. Modern production.
            </h2>
          </div>
          <div className="grid grid-3">
            {VALUES.map((val) => (
              <article key={val.title} className="card">
                <h3 style={{ fontSize: '1.12rem', marginBottom: 9 }}>
                  {val.title}
                </h3>
                <p
                  style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}
                >
                  {val.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The team / company */}
      <section className="section" aria-labelledby="about-company">
        <div className="container">
          <div
            className="card"
            style={{ padding: 44, background: 'var(--gradient-soft)' }}
          >
            <p className="eyebrow">The company</p>
            <h2
              id="about-company"
              style={{ fontSize: '1.7rem', maxWidth: 640, marginBottom: 14 }}
            >
              A Composition Media company.
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: 680 }}>
              The Spotline is built and operated by Composition Media. Each
              client is paired with a dedicated Creative Director who owns the
              relationship end to end — they learn your brand, concept your
              spots, and stay with you month after month. You are not handed
              off to a queue; you have a creative partner.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        headline="Let's put your brand on TV."
        sub="Get started in minutes, or book a 15-minute call to meet the team."
        attribution={{ vertical: 'general', source: 'about-cta' }}
      />
    </>
  );
}
