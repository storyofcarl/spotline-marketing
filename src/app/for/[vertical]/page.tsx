/**
 * Vertical landing-page TEMPLATE (`/for/<vertical>`) — WS-4 §3, §4.
 *
 * This single dynamic route renders every vertical landing page. The two
 * auto-dealer instances (franchised, independent) ship now; adding a new
 * vertical (HVAC, attorneys, med spas...) is a CONTENT OPERATION — add an
 * entry to src/content/verticals.ts and the page builds itself via
 * generateStaticParams. No build/code change required.
 *
 * Every CTA on the page carries this vertical's attribution tag through the
 * Get-Started handoff, so the portal records signup_vertical (WS-4 §6/§7) and
 * the franchised-vs-independent learning loop works.
 */

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Hero from '@/components/Hero';
import ReelPlayer from '@/components/ReelPlayer';
import ROICalculator from '@/components/ROICalculator';
import ProcessSteps from '@/components/ProcessSteps';
import CTABand from '@/components/CTABand';
import { VERTICALS, getVertical } from '@/content/verticals';
import { SPOTS } from '@/content/spots';
import type { Attribution } from '@/lib/attribution';

interface PageProps {
  params: { vertical: string };
}

/** Pre-render one static page per vertical. */
export function generateStaticParams() {
  return VERTICALS.map((v) => ({ vertical: v.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const v = getVertical(params.vertical);
  if (!v) return { title: 'Not found' };
  return {
    title: v.seoTitle,
    description: v.seoDescription,
    alternates: { canonical: `/for/${v.slug}` },
    openGraph: { title: v.seoTitle, description: v.seoDescription },
  };
}

export default function VerticalLandingPage({ params }: PageProps) {
  const v = getVertical(params.vertical);
  if (!v) notFound();

  // Surface the reel cuts matched to this segment.
  const segmentSpots = SPOTS.filter((s) => s.segment === v.reelSegment);

  const attribution: Attribution = {
    vertical: v.attributionVertical,
    source: `vertical-lp-${v.slug}`,
  };

  return (
    <>
      <Hero
        eyebrow={v.eyebrow}
        title={v.h1}
        titleAccent={v.h1Accent}
        subhead={v.subhead}
        attribution={{ ...attribution, source: `${v.slug}-hero` }}
        secondary={{ href: '/examples', label: 'Watch the reel' }}
        visual={
          <ReelPlayer
            placeholderLabel={`${v.eyebrow} — sample reel`}
          />
        }
      />

      {/* Pain points — the problem this segment feels */}
      <section className="section" aria-labelledby="lp-pain">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <p className="eyebrow">Sound familiar?</p>
            <h2
              id="lp-pain"
              className="section-title"
              style={{ margin: '0 auto' }}
            >
              The creative problem you already have.
            </h2>
          </div>
          <div className="grid grid-3">
            {v.painPoints.map((p) => (
              <article key={p.title} className="card">
                <h3 style={{ fontSize: '1.12rem', marginBottom: 9 }}>
                  {p.title}
                </h3>
                <p
                  style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}
                >
                  {p.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes — what changes */}
      <section className="section" aria-labelledby="lp-outcomes">
        <div className="container">
          <div
            className="card"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 40,
              padding: 44,
              alignItems: 'center',
            }}
          >
            <div>
              <p className="eyebrow">What changes</p>
              <h2 id="lp-outcomes" style={{ fontSize: '1.9rem' }}>
                Here is what a Spotline subscription puts on your screen.
              </h2>
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {v.outcomes.map((o) => (
                <li
                  key={o}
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
                    <circle cx="11" cy="11" r="11" fill="rgba(40,224,199,0.16)" />
                    <path
                      d="M6 11.5l3.5 3.5 6.5-7.5"
                      stroke="#28E0C7"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Segment-matched reel cuts */}
      <section className="section" aria-labelledby="lp-reel">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <p className="eyebrow">See the work</p>
            <h2
              id="lp-reel"
              className="section-title"
              style={{ margin: '0 auto' }}
            >
              Spots built for dealers like you.
            </h2>
          </div>
          <div className="grid grid-2">
            {segmentSpots.length > 0 ? (
              segmentSpots.map((spot) => (
                <article key={spot.id} className="card" style={{ padding: 0 }}>
                  <ReelPlayer
                    src={spot.videoSrc}
                    poster={spot.poster}
                    placeholderLabel={spot.title}
                  />
                  <div style={{ padding: 24 }}>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>
                      {spot.title}
                    </h3>
                    <p
                      style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.92rem',
                      }}
                    >
                      {spot.scenario}
                    </p>
                  </div>
                </article>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1' }}>
                <ReelPlayer placeholderLabel={`${v.eyebrow} reel`} />
              </div>
            )}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link href="/examples" className="btn btn-secondary">
              See every example
            </Link>
          </div>
        </div>
      </section>

      {/* Segment proof / positioning */}
      <section className="section" aria-labelledby="lp-proof">
        <div className="container">
          <div
            className="card"
            style={{ padding: 44, background: 'var(--gradient-soft)' }}
          >
            <p className="eyebrow">Why The Spotline</p>
            <h2
              id="lp-proof"
              style={{ fontSize: '1.8rem', maxWidth: 680, marginBottom: 14 }}
            >
              {v.proof.title}
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: 680 }}>
              {v.proof.body}
            </p>
          </div>
        </div>
      </section>

      <ProcessSteps condensed />

      {/* Cost comparison */}
      <section className="section" aria-labelledby="lp-roi">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <p className="eyebrow">Run the numbers</p>
            <h2
              id="lp-roi"
              className="section-title"
              style={{ margin: '0 auto' }}
            >
              See it against what you spend today.
            </h2>
          </div>
          <ROICalculator
            attribution={{ ...attribution, source: `${v.slug}-roi-calculator` }}
          />
        </div>
      </section>

      <CTABand
        headline={v.ctaHeadline}
        sub={v.ctaSub}
        attribution={{ ...attribution, source: `${v.slug}-cta-band` }}
      />
    </>
  );
}
