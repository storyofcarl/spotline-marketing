/**
 * Reusable hero block. Used by the homepage and the vertical landing-page
 * template. Pairs the primary "Get Started" CTA with a secondary action.
 */

import Link from 'next/link';
import CTAButton from './CTAButton';
import type { Attribution } from '@/lib/attribution';

interface HeroProps {
  eyebrow: string;
  /** Main headline, split so the accent half can carry the gradient. */
  title: string;
  titleAccent: string;
  subhead: string;
  attribution: Attribution;
  /** Secondary CTA. */
  secondary?: { href: string; label: string };
  /** Optional right-hand visual (e.g. the reel player). */
  visual?: React.ReactNode;
}

export default function Hero({
  eyebrow,
  title,
  titleAccent,
  subhead,
  attribution,
  secondary,
  visual,
}: HeroProps) {
  return (
    <section
      className="section"
      style={{ paddingTop: 80, paddingBottom: 72 }}
      aria-labelledby="hero-heading"
    >
      <div className="container">
        <div className={visual ? 'hero-grid' : ''}>
          <div style={{ maxWidth: visual ? undefined : 760 }}>
            <p className="pill" style={{ marginBottom: 22 }}>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'var(--teal)',
                  display: 'inline-block',
                }}
              />
              {eyebrow}
            </p>
            <h1
              id="hero-heading"
              style={{
                fontSize: 'clamp(2.4rem, 5.4vw, 4.1rem)',
                lineHeight: 1.06,
              }}
            >
              {title}{' '}
              <span className="gradient-text">{titleAccent}</span>
            </h1>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.18rem',
                marginTop: 22,
                maxWidth: 560,
              }}
            >
              {subhead}
            </p>
            <div
              style={{
                display: 'flex',
                gap: 14,
                marginTop: 32,
                flexWrap: 'wrap',
              }}
            >
              <CTAButton attribution={attribution} size="lg" />
              {secondary && (
                <Link href={secondary.href} className="btn btn-secondary btn-lg">
                  {secondary.label}
                </Link>
              )}
            </div>
            <p
              style={{
                color: 'var(--text-faint)',
                fontSize: '0.9rem',
                marginTop: 22,
              }}
            >
              $2,500/mo &middot; 2 TV spots every month &middot; No contracts
            </p>
          </div>

          {visual && <div>{visual}</div>}
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 56px;
          align-items: center;
        }
        @media (max-width: 920px) {
          .hero-grid { grid-template-columns: 1fr; gap: 40px; }
        }
      `}</style>
    </section>
  );
}
