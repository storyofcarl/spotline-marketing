'use client';

/**
 * Get-Started CTA button.
 *
 * Renders an anchor to the portal signup with attribution params attached
 * (WS-4 §7). Fires the `get_started_click` funnel event before navigation.
 * The href is resolved on the client so live campaign params (utm_*, gclid)
 * survive the hop into the portal.
 */

import { useEffect, useState } from 'react';
import { buildGetStartedUrl, type Attribution } from '@/lib/attribution';
import { trackEvent } from '@/lib/analytics';
import { SITE } from '@/lib/site';

interface CTAButtonProps {
  attribution: Attribution;
  label?: string;
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'lg';
}

export default function CTAButton({
  attribution,
  label = 'Get Started',
  variant = 'primary',
  size = 'md',
}: CTAButtonProps) {
  // SSR-safe fallback href; upgraded with campaign params after mount.
  const [href, setHref] = useState(
    `${SITE.portalUrl}/signup?signup_vertical=${attribution.vertical}&signup_source=${attribution.source}`
  );

  useEffect(() => {
    setHref(buildGetStartedUrl(attribution));
  }, [attribution]);

  const cls = [
    'btn',
    variant === 'primary' ? 'btn-primary' : 'btn-secondary',
    size === 'lg' ? 'btn-lg' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href={href}
      className={cls}
      onClick={() => trackEvent('get_started_click', { ...attribution })}
    >
      {label}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M3 8h9M8 3l5 5-5 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
