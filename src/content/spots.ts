/**
 * Sample reel content model (WS-3 soft dependency).
 *
 * The reel is NOT yet rendered. Each spot below is a PLACEHOLDER SLOT — the
 * `videoSrc` and `poster` fields are intentionally empty. When WS-3 delivers,
 * drop the files into /public/reel/ and fill these two fields per spot; no
 * other code changes are required. The <ReelPlayer> and spot cards render a
 * clearly-marked placeholder until then.
 *
 * The /examples page filters on `tone` and `segment`.
 */

export type SpotTone = 'serious' | 'comedic';
export type SpotSegment = 'franchised' | 'independent' | 'generic';

export interface Spot {
  id: string;
  title: string;
  /** One-line scenario / brief summary shown on the card. */
  scenario: string;
  /** What made the spot work — the case-study takeaway. */
  whyItWorks: string;
  tone: SpotTone;
  segment: SpotSegment;
  /** PLACEHOLDER until WS-3: path under /public/reel/, e.g. "/reel/spot-01.mp4". */
  videoSrc: string;
  /** PLACEHOLDER until WS-3: poster image under /public/reel/. */
  poster: string;
}

export const SPOTS: Spot[] = [
  {
    id: 'franchised-model-year-end',
    title: 'Model-Year-End Clearance',
    scenario:
      'A franchised domestic dealer needed to move outgoing model-year inventory without breaking OEM brand guidelines or co-op creative rules.',
    whyItWorks:
      'The spot stays inside the manufacturer look and legal frame while still feeling like this dealership — proof that co-op-eligible creative does not have to be generic.',
    tone: 'serious',
    segment: 'franchised',
    videoSrc: '',
    poster: '',
  },
  {
    id: 'franchised-service-loyalty',
    title: 'Service Drive Loyalty',
    scenario:
      'A franchised dealer wanted to drive fixed-ops revenue and remind owners to service where they bought — beyond the spots the OEM hands down.',
    whyItWorks:
      'A warm, trust-led narrative the OEM never produces for an individual rooftop — fresh creative that fills the gap between national campaigns.',
    tone: 'serious',
    segment: 'franchised',
    videoSrc: '',
    poster: '',
  },
  {
    id: 'independent-offer-of-the-week',
    title: 'Offer of the Week',
    scenario:
      'An independent used-car lot needed fast-turn creative around a weekly payment offer to keep the lot moving.',
    whyItWorks:
      'Punchy, offer-forward, and built to be swapped weekly — the cadence is the value. New creative as fast as the lot changes.',
    tone: 'serious',
    segment: 'independent',
    videoSrc: '',
    poster: '',
  },
  {
    id: 'independent-credit-friendly',
    title: 'Credit-Friendly Approval',
    scenario:
      'An independent dealer wanted credit-challenged buyers to feel welcome without the spot feeling cheap or predatory.',
    whyItWorks:
      'Reframes a sensitive message with warmth and dignity — the kind of tone control that out-markets bigger dealers on a flat budget.',
    tone: 'serious',
    segment: 'independent',
    videoSrc: '',
    poster: '',
  },
  {
    id: 'generic-brand-anthem',
    title: 'Dealership Brand Anthem',
    scenario:
      'A demonstration of a brand-level spot — the dealership story, not a specific offer — usable by either segment.',
    whyItWorks:
      'Shows the range of the studio: this is identity-building creative, the kind a dealer reaches for between promotions.',
    tone: 'comedic',
    segment: 'generic',
    videoSrc: '',
    poster: '',
  },
];

export const SPOT_TONES: { value: SpotTone | 'all'; label: string }[] = [
  { value: 'all', label: 'All tones' },
  { value: 'serious', label: 'Serious' },
  { value: 'comedic', label: 'Comedic' },
];

export const SPOT_SEGMENTS: { value: SpotSegment | 'all'; label: string }[] = [
  { value: 'all', label: 'All dealers' },
  { value: 'franchised', label: 'Franchised' },
  { value: 'independent', label: 'Independent' },
  { value: 'generic', label: 'Generic' },
];
