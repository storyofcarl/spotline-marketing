/**
 * The 4-stage process (WS-4 §4). `condensed` renders the homepage version;
 * full renders the detailed /how-it-works version.
 */

import { PROCESS_STEPS } from '@/lib/site';

interface ProcessStepsProps {
  condensed?: boolean;
}

export default function ProcessSteps({ condensed = false }: ProcessStepsProps) {
  return (
    <section className="section" aria-labelledby="process-heading">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="eyebrow">How it works</p>
          <h2
            id="process-heading"
            className="section-title"
            style={{ margin: '0 auto' }}
          >
            Four steps. Brief to broadcast-ready.
          </h2>
        </div>

        {condensed ? (
          <div className="grid grid-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.n} className="card">
                <span
                  className="gradient-text"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.6rem',
                  }}
                >
                  {step.n}
                </span>
                <h3 style={{ fontSize: '1.1rem', margin: '10px 0 6px' }}>
                  {step.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                  {step.short}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.n}
                className="card"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '88px 1fr',
                  gap: 24,
                  alignItems: 'start',
                }}
              >
                <span
                  className="gradient-text"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '2.6rem',
                    lineHeight: 1,
                  }}
                >
                  {step.n}
                </span>
                <div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: 8 }}>
                    {step.title}
                    <span
                      style={{
                        color: 'var(--text-faint)',
                        fontWeight: 400,
                        fontSize: '1rem',
                        marginLeft: 12,
                      }}
                    >
                      {step.short}
                    </span>
                  </h3>
                  <p style={{ color: 'var(--text-muted)' }}>{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
