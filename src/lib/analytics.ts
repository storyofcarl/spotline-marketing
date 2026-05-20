/**
 * Funnel analytics (WS-4 §6).
 *
 * Tracked funnel: visit -> reel view -> pricing view -> get-started click
 * -> completed signup. The "completed signup" event fires in the portal
 * (WS-5); this site fires everything up to and including the get-started
 * click, tagged with vertical + source.
 *
 * Events flow to GA4 (if NEXT_PUBLIC_GA_MEASUREMENT_ID is set) and are also
 * pushed to a window-level dataLayer so any tag manager can consume them.
 * Vercel Analytics page views are wired separately via the <Analytics />
 * component in the root layout.
 */

import type { Attribution } from './attribution';

export type FunnelEvent =
  | 'reel_view'
  | 'pricing_view'
  | 'get_started_click'
  | 'book_call_open'
  | 'book_call_submit'
  | 'roi_calculated';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Record a funnel event. Safe to call from any client component; it no-ops
 * cleanly during SSR and when no analytics provider is configured.
 */
export function trackEvent(
  event: FunnelEvent,
  payload: Partial<Attribution> & Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;

  // Generic dataLayer push (tag-manager friendly).
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });

  // GA4 direct, if configured.
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, payload);
  }

  if (process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.debug('[analytics]', event, payload);
  }
}
