'use client';

/**
 * ROI / cost-comparison calculator (WS-4 §3, WS-7 alignment).
 *
 * Compares what a dealer currently spends to produce commercials the
 * traditional way against The Spotline's flat subscription. It is a
 * COST-OF-CREATIVE comparison, not a media-spend or attribution model — it
 * does not invent traffic lift or unit-sales claims, and it invents no
 * timelines or durations. Every number is dealer-supplied or a labeled,
 * editable assumption.
 *
 * Fires the `roi_calculated` funnel event on interaction.
 */

import { useMemo, useState } from 'react';
import { PRICING, PREPAY_LADDER } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';
import CTAButton from './CTAButton';
import type { Attribution } from '@/lib/attribution';

interface ROICalculatorProps {
  /** Attribution context for the embedded Get-Started CTA. */
  attribution: Attribution;
}

const PLANS = PREPAY_LADDER.map((p) => ({
  id: p.id,
  label: `${p.term} — ${p.spots} spots/mo`,
  spots: p.spots,
}));

function dollars(n: number): string {
  return n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
}

export default function ROICalculator({ attribution }: ROICalculatorProps) {
  // Dealer-supplied inputs (editable assumptions, sensible starting values).
  const [spotsWanted, setSpotsWanted] = useState(2);
  const [costPerSpot, setCostPerSpot] = useState(3500);
  const [planId, setPlanId] = useState<string>('monthly');

  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[0];

  const result = useMemo(() => {
    // Traditional route: pay a production shop per spot, every month.
    const traditionalMonthly = spotsWanted * costPerSpot;
    const traditionalAnnual = traditionalMonthly * 12;

    // Spotline route: flat subscription. One subscription delivers `plan.spots`
    // spots/mo. If the dealer wants more than that, they add subscriptions
    // (no overages — per the offer architecture).
    const subscriptionsNeeded = Math.max(
      1,
      Math.ceil(spotsWanted / plan.spots)
    );
    const spotlineMonthly = subscriptionsNeeded * PRICING.basePrice;
    const spotlineAnnual = spotlineMonthly * 12;
    const spotsDelivered = subscriptionsNeeded * plan.spots;

    const monthlySaving = traditionalMonthly - spotlineMonthly;
    const annualSaving = traditionalAnnual - spotlineAnnual;
    const effectiveCostPerSpot =
      spotsDelivered > 0 ? spotlineMonthly / spotsDelivered : 0;

    return {
      traditionalMonthly,
      traditionalAnnual,
      spotlineMonthly,
      spotlineAnnual,
      subscriptionsNeeded,
      spotsDelivered,
      monthlySaving,
      annualSaving,
      effectiveCostPerSpot,
    };
  }, [spotsWanted, costPerSpot, plan]);

  function onInteract() {
    trackEvent('roi_calculated', {
      ...attribution,
      spotsWanted,
      costPerSpot,
      planId,
    });
  }

  const saves = result.annualSaving > 0;

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="roi-grid">
        {/* ---- Inputs -------------------------------------------------- */}
        <div style={{ padding: 32 }}>
          <span className="eyebrow" style={{ marginBottom: 10 }}>
            Cost comparison
          </span>
          <h3 style={{ fontSize: '1.4rem', marginBottom: 6 }}>
            What does your creative cost today?
          </h3>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '0.92rem',
              marginBottom: 26,
            }}
          >
            Adjust the figures to match your dealership. We compare your
            current production cost to a flat Spotline subscription.
          </p>

          {/* Spots wanted */}
          <label className="roi-label" htmlFor="roi-spots">
            New commercials you want each month
            <strong>{spotsWanted}</strong>
          </label>
          <input
            id="roi-spots"
            type="range"
            min={1}
            max={8}
            step={1}
            value={spotsWanted}
            onChange={(e) => {
              setSpotsWanted(Number(e.target.value));
              onInteract();
            }}
            className="roi-range"
          />

          {/* Cost per spot */}
          <label
            className="roi-label"
            htmlFor="roi-cost"
            style={{ marginTop: 24 }}
          >
            Your cost to produce one commercial
            <strong>{dollars(costPerSpot)}</strong>
          </label>
          <input
            id="roi-cost"
            type="range"
            min={1000}
            max={15000}
            step={500}
            value={costPerSpot}
            onChange={(e) => {
              setCostPerSpot(Number(e.target.value));
              onInteract();
            }}
            className="roi-range"
          />
          <p className="roi-hint">
            Typical local TV / video production runs several thousand dollars
            per spot. Set this to whatever you actually pay.
          </p>

          {/* Plan */}
          <label
            className="roi-label"
            htmlFor="roi-plan"
            style={{ marginTop: 24 }}
          >
            Spotline plan
          </label>
          <select
            id="roi-plan"
            value={planId}
            onChange={(e) => {
              setPlanId(e.target.value);
              onInteract();
            }}
            className="roi-select"
          >
            {PLANS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {/* ---- Results ------------------------------------------------- */}
        <div className="roi-result">
          <div className="roi-compare">
            <div>
              <span className="roi-result-label">Producing it the old way</span>
              <span className="roi-big">{dollars(result.traditionalMonthly)}</span>
              <span className="roi-sub">per month</span>
            </div>
            <div className="roi-vs">vs</div>
            <div>
              <span className="roi-result-label">With The Spotline</span>
              <span className="roi-big gradient-text">
                {dollars(result.spotlineMonthly)}
              </span>
              <span className="roi-sub">
                per month &middot; {result.spotsDelivered} spots delivered
              </span>
            </div>
          </div>

          <hr
            className="divider"
            style={{ margin: '24px 0', background: 'var(--border-strong)' }}
          />

          <div className="roi-headline">
            {saves ? (
              <>
                <span className="roi-result-label">
                  Estimated annual difference
                </span>
                <span className="roi-big gradient-text">
                  {dollars(Math.abs(result.annualSaving))}
                </span>
                <span className="roi-sub">
                  kept in your budget every year
                </span>
              </>
            ) : (
              <>
                <span className="roi-result-label">Effective cost per spot</span>
                <span className="roi-big gradient-text">
                  {dollars(result.effectiveCostPerSpot)}
                </span>
                <span className="roi-sub">
                  broadcast-quality, concepted by a Creative Director
                </span>
              </>
            )}
          </div>

          <ul className="roi-facts">
            <li>
              <span>Subscriptions needed</span>
              <strong>{result.subscriptionsNeeded}</strong>
            </li>
            <li>
              <span>Spots delivered / month</span>
              <strong>{result.spotsDelivered}</strong>
            </li>
            <li>
              <span>Effective cost / spot</span>
              <strong>{dollars(result.effectiveCostPerSpot)}</strong>
            </li>
            <li>
              <span>Spotline cost / year</span>
              <strong>{dollars(result.spotlineAnnual)}</strong>
            </li>
          </ul>

          <CTAButton
            attribution={attribution}
            label="Get Started"
            size="lg"
          />
          <p className="roi-disclaimer">
            A cost-of-production comparison only. Figures use the numbers you
            enter and are an estimate, not a quote or a guarantee of results.
          </p>
        </div>
      </div>

      <style>{`
        .roi-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .roi-result {
          padding: 32px;
          background: var(--gradient-soft);
          border-left: 1px solid var(--border);
          display: flex;
          flex-direction: column;
        }
        .roi-label {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          font-family: var(--font-display);
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 10px;
        }
        .roi-label strong {
          font-size: 1.05rem;
          color: var(--blue);
        }
        .roi-range {
          width: 100%;
          accent-color: var(--purple);
          cursor: pointer;
        }
        .roi-select {
          width: 100%;
          background: var(--surface);
          color: var(--text);
          border: 1px solid var(--border-strong);
          border-radius: 10px;
          padding: 12px 14px;
          font-family: var(--font-body);
          font-size: 0.95rem;
        }
        .roi-hint {
          color: var(--text-faint);
          font-size: 0.82rem;
          margin-top: 8px;
        }
        .roi-compare {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 14px;
        }
        .roi-vs {
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--text-faint);
          font-size: 0.85rem;
        }
        .roi-result-label {
          display: block;
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-faint);
          margin-bottom: 6px;
        }
        .roi-big {
          display: block;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 1.85rem;
          line-height: 1.1;
        }
        .roi-sub {
          display: block;
          color: var(--text-muted);
          font-size: 0.82rem;
          margin-top: 4px;
        }
        .roi-headline {
          text-align: center;
          margin-bottom: 8px;
        }
        .roi-headline .roi-big {
          font-size: 2.5rem;
        }
        .roi-facts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px 20px;
          margin: 22px 0 24px;
        }
        .roi-facts li {
          display: flex;
          justify-content: space-between;
          font-size: 0.88rem;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--border);
        }
        .roi-facts span {
          color: var(--text-muted);
        }
        .roi-facts strong {
          font-family: var(--font-display);
        }
        .roi-disclaimer {
          color: var(--text-faint);
          font-size: 0.78rem;
          margin-top: 14px;
        }
        @media (max-width: 760px) {
          .roi-grid { grid-template-columns: 1fr; }
          .roi-result { border-left: 0; border-top: 1px solid var(--border); }
        }
      `}</style>
    </div>
  );
}
