/**
 * Vertical landing-page content model (WS-4 §3, §4).
 *
 * The /for/<vertical> route is TEMPLATE-DRIVEN. Each entry in VERTICALS is a
 * complete landing page. Adding a new vertical (HVAC, attorneys, med spas...)
 * is a CONTENT OPERATION: add one object here, drop in segment-matched reel
 * cuts, and the page builds itself via Next.js generateStaticParams.
 *
 * The two auto-dealer instances ship first: franchised + independent.
 */

import type { SpotSegment } from './spots';
import type { Vertical } from '@/lib/attribution';

export interface VerticalContent {
  /** URL slug — the page lives at /for/<slug>. */
  slug: string;
  /** Attribution vertical tag passed through the Get-Started handoff. */
  attributionVertical: Vertical;
  /** Which reel segment to surface on this page. */
  reelSegment: SpotSegment;

  /** SEO. */
  seoTitle: string;
  seoDescription: string;

  /** Hero. */
  eyebrow: string;
  h1: string;
  h1Accent: string;
  subhead: string;

  /** Three pain points this segment feels — framed as the problem we solve. */
  painPoints: { title: string; body: string }[];

  /** Outcome bullets — what changes for this dealer. */
  outcomes: string[];

  /** A segment-specific proof / positioning block. */
  proof: { title: string; body: string };

  /** Closing CTA band copy. */
  ctaHeadline: string;
  ctaSub: string;
}

export const VERTICALS: VerticalContent[] = [
  {
    slug: 'franchised-dealers',
    attributionVertical: 'franchised-dealers',
    reelSegment: 'franchised',
    seoTitle: 'TV Commercials for Franchised Car Dealers | The Spotline',
    seoDescription:
      'Co-op-eligible, OEM-compliant TV commercials produced fresh every month for franchised new-car dealers. Professional creative beyond what the manufacturer hands down.',
    eyebrow: 'For Franchised Dealers',
    h1: 'Fresh creative your OEM',
    h1Accent: 'never sends down.',
    subhead:
      'Professional TV commercials, produced fresh every month — built to stay inside your manufacturer guidelines and co-op rules, so your media spend works harder across every rooftop.',
    painPoints: [
      {
        title: 'The OEM creative all looks the same',
        body: 'National campaigns are built for the brand, not your store. Between them, you are stuck recycling the same handed-down spots while your market tunes them out.',
      },
      {
        title: 'Co-op rules make custom creative painful',
        body: 'Getting fresh creative approved for co-op reimbursement is slow and risky. Most dealers give up and run generic — leaving money and differentiation on the table.',
      },
      {
        title: 'Multiple rooftops, inconsistent advertising',
        body: 'Each store ends up doing its own thing. The group has no consistent, professional creative voice across locations.',
      },
    ],
    outcomes: [
      'Two new 30-second spots every month — built to your OEM brand guidelines',
      'Creative structured to stay co-op-eligible, not fight it',
      'A consistent, professional look across every rooftop in the group',
      'A dedicated Creative Director who knows your brand and your market',
    ],
    proof: {
      title: 'Built for the manufacturer frame — not in spite of it',
      body: 'Our Creative Directors produce inside OEM brand guidelines as a starting point, not an afterthought. You get creative that feels current and local while staying on-brand and co-op-conscious — the fresh spots the manufacturer was never going to make for your store.',
    },
    ctaHeadline: 'Give every rooftop creative worth running.',
    ctaSub: 'Two professional TV spots a month, on-brand and on schedule.',
  },
  {
    slug: 'independent-dealers',
    attributionVertical: 'independent-dealers',
    reelSegment: 'independent',
    seoTitle: 'TV Commercials for Independent Used Car Dealers | The Spotline',
    seoDescription:
      'Fast-turn, offer-forward TV commercials for independent used-car dealers. Out-market bigger dealers on a flat monthly budget. Fresh creative every month.',
    eyebrow: 'For Independent Dealers',
    h1: 'Out-market the big dealers',
    h1Accent: 'on a flat budget.',
    subhead:
      'Professional TV commercials, produced fresh every month — offer-forward creative built to move the lot, priced as one predictable monthly cost.',
    painPoints: [
      {
        title: 'The lot changes faster than your creative',
        body: 'Inventory turns over weekly, but your commercial is months old. The spot on air no longer matches what is actually on the lot.',
      },
      {
        title: 'Agencies are too slow and too expensive',
        body: 'A traditional production shop quotes per project and takes weeks. For a dealer who needs offer-of-the-week creative, that math never works.',
      },
      {
        title: 'The big franchised stores look more professional',
        body: 'They have polished spots and you have a slideshow. On the same screen, you look smaller than you are.',
      },
    ],
    outcomes: [
      'Two new 30-second spots every month — offer-forward and lot-ready',
      'Credit-friendly messaging handled with warmth, not gimmicks',
      'Broadcast-quality production that stands next to any franchised store',
      'One flat monthly price — no per-project quotes, no surprises',
    ],
    proof: {
      title: 'Production quality that punches above your budget',
      body: 'Every spot is concepted and directed by a real Creative Director and finished to broadcast standard. For one predictable monthly price, your lot looks every bit as professional as the franchised dealer down the road — and your creative actually keeps up with your inventory.',
    },
    ctaHeadline: 'Make the lot look as good as it sells.',
    ctaSub: 'Two professional TV spots a month, for one flat price.',
  },
];

/** Lookup helper used by the dynamic route. */
export function getVertical(slug: string): VerticalContent | undefined {
  return VERTICALS.find((v) => v.slug === slug);
}
