/**
 * The Spotline — site-wide configuration and canonical copy constants.
 * Centralized so sales (WS-7) and outbound (WS-8) can reference one source.
 */

export const SITE = {
  name: 'The Spotline',
  domain: 'thespotline.com',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://thespotline.com',
  portalUrl: process.env.NEXT_PUBLIC_PORTAL_URL || 'https://app.thespotline.com',
  tagline: 'Better commercials. Delivered monthly.',
  description:
    'Professional TV commercials for car dealerships — produced fresh every month for a flat monthly price. Two new 30-second spots, every month.',
} as const;

/** Base pricing — locked 2026-05-15. */
export const PRICING = {
  basePrice: 2500,
  basePriceLabel: '$2,500',
  spotsPerMonth: 2,
  spotLength: '30-second',
} as const;

/**
 * Prepay commitment ladder. Presented as "get more, commit more."
 * No overages — more content means another subscription.
 */
export const PREPAY_LADDER = [
  {
    id: 'monthly',
    term: 'Month-to-month',
    spots: 2,
    headline: '2 TV spots / month',
    incentive: 'Lowest friction. Cancel anytime.',
    featured: false,
  },
  {
    id: '6-month',
    term: '6-month prepay',
    spots: 3,
    headline: '3 TV spots / month',
    incentive: 'One extra spot every month.',
    featured: true,
  },
  {
    id: '12-month',
    term: '12-month prepay',
    spots: 4,
    headline: '4 TV spots / month',
    incentive: 'Two extra spots every month.',
    featured: false,
  },
] as const;

/** The four feature pillars. AI is a spec deeper on the page — never the headline. */
export const FEATURE_PILLARS = [
  {
    title: 'TV-Ready Quality',
    body: 'Every spot is concepted and directed by a real Creative Director and finished to broadcast standard — color, sound, and pacing that hold up on a 65-inch screen.',
  },
  {
    title: '2 TV Spots Every Month',
    body: 'Two brand-new 30-second commercials land every month. Your media buy stops recycling the same tired creative and starts working harder.',
  },
  {
    title: 'Simple Pricing',
    body: 'One flat monthly price. No per-project quotes, no surprise invoices, no agency retainer games. You always know exactly what a month of creative costs.',
  },
  {
    title: 'AI-Powered Creative',
    body: 'A modern, in-house production studio lets your Creative Director deliver agency-grade spots fast — the cost structure that makes a flat monthly price possible.',
  },
] as const;

/** The 4-stage process, in dealer-friendly language. */
export const PROCESS_STEPS = [
  {
    n: '01',
    title: 'Brief',
    short: 'You tell us the offer.',
    body: 'You submit a quick brief through your portal: the offer to push, the vehicles to feature, your target buyer, and any tone notes. Five minutes, not a meeting marathon.',
  },
  {
    n: '02',
    title: 'Concept',
    short: 'A Creative Director builds the idea.',
    body: 'Your dedicated Creative Director develops a real concept — a script, a visual approach, a tone. Not generic lot footage. An actual idea built to sell units.',
  },
  {
    n: '03',
    title: 'Production',
    short: 'We produce the spot.',
    body: 'Your CD produces the commercial in our in-house studio, then runs it through brand, legal, and technical QA so it lands on-brand and compliant the first time.',
  },
  {
    n: '04',
    title: 'Delivered',
    short: 'You review and run it.',
    body: 'You review the finished spot in your portal, approve it or request a revision, and download every cut you need — 16:9 for CTV and YouTube, 9:16 and 1:1 for social.',
  },
] as const;

export const FAQ = [
  {
    q: 'What exactly counts as a "spot"?',
    a: 'A spot is one fully produced 30-second commercial. You receive it in every platform-specific cut — 16:9 for CTV and YouTube, 9:16 for vertical social, and 1:1 for feed — so a single spot covers every channel you run.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. The month-to-month plan has no contract — cancel whenever you like. The 6-month and 12-month plans are prepaid in exchange for extra spots each month.',
  },
  {
    q: 'How do revisions work?',
    a: 'Every spot includes revision rounds. You review each commercial in your portal and either approve it or send timestamped notes back to your Creative Director.',
  },
  {
    q: 'What formats do I get?',
    a: 'Each spot is delivered in 16:9 (CTV, YouTube, broadcast), 9:16 (vertical social), and 1:1 (feed). One brief, every format you need.',
  },
  {
    q: 'I need more than two spots a month. What are my options?',
    a: 'Two paths. Prepay for 6 or 12 months and your monthly spot count rises to 3 or 4. Need even more? Add a second subscription. No overages, no custom tiers — pricing always stays predictable.',
  },
  {
    q: 'Do you handle media buying or posting?',
    a: 'No — and that is deliberate. We create the creative. You keep running it through your existing TV, CTV, and social channels. We make the media spend you already have work harder.',
  },
] as const;

/** Primary site navigation. */
export const NAV_LINKS = [
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/examples', label: 'Examples' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
] as const;
