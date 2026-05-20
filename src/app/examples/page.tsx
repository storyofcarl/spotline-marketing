/**
 * Examples (`/examples`) — WS-4 §4.
 * The sample reel plus each spot as its own case-study card. The page
 * outbound reps point to most. Filterable by tone and segment.
 */

import type { Metadata } from 'next';
import ReelPlayer from '@/components/ReelPlayer';
import SpotGrid from '@/components/SpotGrid';
import CTABand from '@/components/CTABand';

export const metadata: Metadata = {
  title: 'Examples',
  description:
    'See the kind of TV commercials The Spotline produces for franchised and independent car dealers — the full sample reel plus spot-by-spot breakdowns.',
};

export default function ExamplesPage() {
  return (
    <>
      <section
        className="section"
        style={{ paddingBottom: 36 }}
        aria-labelledby="examples-heading"
      >
        <div className="container" style={{ maxWidth: 760 }}>
          <p className="eyebrow">Examples</p>
          <h1
            id="examples-heading"
            style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.4rem)' }}
          >
            The work, spot by spot.
          </h1>
          <p className="section-lead">
            Every commercial here started as a brief and ended as a
            broadcast-ready spot. See the scenario behind each one and what
            made it land.
          </p>
        </div>
      </section>

      {/* Full reel */}
      <section className="section--tight" aria-label="Full sample reel">
        <div className="container" style={{ maxWidth: 900 }}>
          <ReelPlayer placeholderLabel="Full sample reel" />
        </div>
      </section>

      {/* Filterable spot grid */}
      <section className="section" aria-label="Sample spots">
        <div className="container">
          <SpotGrid />
        </div>
      </section>

      <CTABand
        headline="Want spots like these for your dealership?"
        sub="Get started in minutes, or book a call to see how it would work for your store."
        attribution={{ vertical: 'general', source: 'examples-cta' }}
      />
    </>
  );
}
