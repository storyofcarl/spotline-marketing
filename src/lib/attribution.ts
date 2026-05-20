/**
 * Attribution & the Get-Started handoff (WS-4 §6, §7).
 *
 * Every CTA routes to the portal signup (app.thespotline.com / WS-5 S0) and
 * MUST carry attribution params so the portal can record `signup_source`,
 * `signup_vertical`, and campaign on the Account. This is what powers the
 * franchised-vs-independent learning loop in the GTM.
 */

import { SITE } from './site';

export type Vertical =
  | 'franchised-dealers'
  | 'independent-dealers'
  | 'general';

/** Attribution context for a CTA. */
export interface Attribution {
  /** Which vertical landing page (or page) the click came from. */
  vertical: Vertical;
  /** Logical page/section the CTA lives on, e.g. "homepage-hero". */
  source: string;
}

/**
 * Read marketing campaign params off the current URL (utm_*, gclid, etc.)
 * so paid-inbound attribution survives the hop to the portal. Client-only.
 */
export function readCampaignParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const keys = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'gclid',
    'fbclid',
    'ref',
  ];
  const out: Record<string, string> = {};
  for (const k of keys) {
    const v = params.get(k);
    if (v) out[k] = v;
  }
  return out;
}

/**
 * Build the fully-qualified portal signup URL for a CTA, with attribution
 * params attached. Use this for every "Get Started" link.
 */
export function buildGetStartedUrl(attr: Attribution): string {
  const url = new URL('/signup', SITE.portalUrl);
  url.searchParams.set('signup_vertical', attr.vertical);
  url.searchParams.set('signup_source', attr.source);

  // Carry campaign params through the handoff (client-side only).
  if (typeof window !== 'undefined') {
    const campaign = readCampaignParams();
    for (const [k, v] of Object.entries(campaign)) {
      url.searchParams.set(k, v);
    }
  }
  return url.toString();
}
