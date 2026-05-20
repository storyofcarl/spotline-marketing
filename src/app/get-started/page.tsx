/**
 * Get Started (`/get-started`) — WS-4 §3, §7.
 *
 * A pure handoff route. It does NOT handle auth, payment, or accounts — those
 * live in the portal (WS-5). It immediately routes the visitor to the portal
 * signup (app.thespotline.com / S0), carrying attribution params (vertical,
 * source, campaign) intact so the portal records signup_source and
 * signup_vertical on the Account.
 *
 * Direct hits to /get-started (e.g. typed URL, or a CTA that links here
 * instead of straight to the portal) are tagged source="get-started-route".
 */

import type { Metadata } from 'next';
import GetStartedRedirect from './GetStartedRedirect';

export const metadata: Metadata = {
  title: 'Get Started',
  description: 'Start your Spotline subscription.',
  robots: { index: false, follow: false },
};

export default function GetStartedPage() {
  return <GetStartedRedirect />;
}
