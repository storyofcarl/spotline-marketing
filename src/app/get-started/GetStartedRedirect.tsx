'use client';

/**
 * Client redirect for /get-started. Resolves the portal signup URL with
 * attribution + campaign params, fires the get_started_click funnel event,
 * and navigates. Shows a brief branded interstitial and a manual link in case
 * JavaScript is disabled or the redirect is slow.
 */

import { useEffect, useState } from 'react';
import { buildGetStartedUrl, type Vertical } from '@/lib/attribution';
import { trackEvent } from '@/lib/analytics';
import Logo from '@/components/Logo';

const VALID_VERTICALS: Vertical[] = [
  'franchised-dealers',
  'independent-dealers',
  'general',
];

export default function GetStartedRedirect() {
  const [target, setTarget] = useState<string>('');

  useEffect(() => {
    // Honor an explicit ?vertical= if a CTA routed through here; else general.
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('vertical') as Vertical | null;
    const vertical: Vertical =
      raw && VALID_VERTICALS.includes(raw) ? raw : 'general';
    const source = params.get('source') || 'get-started-route';

    const url = buildGetStartedUrl({ vertical, source });
    setTarget(url);
    trackEvent('get_started_click', { vertical, source });

    // Small delay lets the analytics beacon flush before navigation.
    const t = window.setTimeout(() => {
      window.location.replace(url);
    }, 350);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section
      className="section"
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div className="container" style={{ maxWidth: 460 }}>
        <Logo height={44} />
        <h1 style={{ fontSize: '1.6rem', marginTop: 26 }}>
          Taking you to signup...
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 10 }}>
          One moment while we open your Spotline account.
        </p>
        {target && (
          <p style={{ marginTop: 22 }}>
            <a href={target} className="btn btn-secondary">
              Continue to signup
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
