'use client';

/**
 * Filterable sample-spot grid for the /examples page (WS-4 §4).
 * Filters by tone (serious / comedic) and segment (franchised / independent /
 * generic). Each card is a case study: scenario + finished spot + why it
 * works. The finished-spot slot is a WS-3 placeholder until the reel renders.
 */

import { useMemo, useState } from 'react';
import ReelPlayer from './ReelPlayer';
import {
  SPOTS,
  SPOT_TONES,
  SPOT_SEGMENTS,
  type SpotTone,
  type SpotSegment,
} from '@/content/spots';

export default function SpotGrid() {
  const [tone, setTone] = useState<SpotTone | 'all'>('all');
  const [segment, setSegment] = useState<SpotSegment | 'all'>('all');

  const filtered = useMemo(
    () =>
      SPOTS.filter(
        (s) =>
          (tone === 'all' || s.tone === tone) &&
          (segment === 'all' || s.segment === segment)
      ),
    [tone, segment]
  );

  return (
    <div>
      {/* Filter controls */}
      <div className="sg-filters">
        <FilterGroup
          label="Segment"
          options={SPOT_SEGMENTS}
          active={segment}
          onChange={(v) => setSegment(v as SpotSegment | 'all')}
        />
        <FilterGroup
          label="Tone"
          options={SPOT_TONES}
          active={tone}
          onChange={(v) => setTone(v as SpotTone | 'all')}
        />
      </div>

      <p
        aria-live="polite"
        style={{
          color: 'var(--text-faint)',
          fontSize: '0.88rem',
          margin: '18px 0 24px',
        }}
      >
        Showing {filtered.length} of {SPOTS.length} sample spots
      </p>

      {filtered.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>
          No spots match that combination yet.
        </p>
      ) : (
        <div className="grid grid-2">
          {filtered.map((spot) => (
            <article key={spot.id} className="card" style={{ padding: 0 }}>
              <ReelPlayer
                src={spot.videoSrc}
                poster={spot.poster}
                placeholderLabel={spot.title}
              />
              <div style={{ padding: 26 }}>
                <div
                  style={{ display: 'flex', gap: 8, marginBottom: 12 }}
                >
                  <span className="pill">{labelFor(spot.segment)}</span>
                  <span className="pill">{cap(spot.tone)}</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: 10 }}>
                  {spot.title}
                </h3>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.93rem',
                    marginBottom: 14,
                  }}
                >
                  <strong style={{ color: 'var(--text)' }}>
                    The scenario.{' '}
                  </strong>
                  {spot.scenario}
                </p>
                <p
                  style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}
                >
                  <strong style={{ color: 'var(--teal)' }}>
                    Why it works.{' '}
                  </strong>
                  {spot.whyItWorks}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      <style>{`
        .sg-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 28px;
        }
        .sg-filter-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .sg-filter-label {
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-faint);
        }
        .sg-chip {
          font-family: var(--font-display);
          font-size: 0.86rem;
          font-weight: 600;
          padding: 8px 15px;
          border-radius: 999px;
          border: 1px solid var(--border-strong);
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .sg-chip:hover { color: var(--text); }
        .sg-chip[aria-pressed='true'] {
          background: var(--gradient);
          color: #06101d;
          border-color: transparent;
        }
      `}</style>
    </div>
  );
}

function FilterGroup({
  label,
  options,
  active,
  onChange,
}: {
  label: string;
  options: readonly { value: string; label: string }[];
  active: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="sg-filter-group" role="group" aria-label={`Filter by ${label}`}>
      <span className="sg-filter-label">{label}</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className="sg-chip"
          aria-pressed={active === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function labelFor(segment: SpotSegment) {
  if (segment === 'franchised') return 'Franchised';
  if (segment === 'independent') return 'Independent';
  return 'Generic';
}
