# The Spotline — Marketing Site (WS-4)

Public marketing website for **The Spotline** — a subscription service that
delivers professional TV commercials to car dealerships, produced fresh every
month. Built per the WS-4 Marketing Site brief.

- **Framework:** Next.js 14 (App Router, TypeScript), static-first.
- **Hosting:** Vercel (locked).
- **Domain (production):** `thespotline.com` — portal lives separately at
  `app.thespotline.com` (WS-5).

---

## Quick start (local)

Requires Node.js 18.18+ (developed on Node 20).

```bash
cd D:\agentWork\spotline-marketing-site
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run lint         # ESLint
```

The site runs with **zero environment variables** — every integration has a
safe local fallback. See `.env.example` for optional config.

---

## What's in the site

| Route | Page |
|---|---|
| `/` | Homepage — hero, feature pillars, reel, process, pricing teaser |
| `/how-it-works` | The 4-stage process, dealer-friendly |
| `/examples` | Sample reel + filterable spot-by-spot case studies |
| `/pricing` | Single tier + prepay ladder + ROI calculator + FAQ |
| `/for/franchised-dealers` | Vertical landing page — franchised |
| `/for/independent-dealers` | Vertical landing page — independent |
| `/about` | Company story |
| `/book-a-call` | "Book a 15-min call" lead-capture form |
| `/get-started` | Attribution-carrying handoff to the portal |
| `/privacy`, `/terms` | Legal (baseline — have counsel review) |
| `/api/book-call` | Lead-capture API endpoint |
| `/sitemap.xml`, `/robots.txt` | Auto-generated SEO routes |

### Key pieces

- **Vertical landing-page template** — `/for/<vertical>` is a single
  template-driven route (`src/app/for/[vertical]/page.tsx`). Adding a new
  vertical (HVAC, attorneys, med spas...) is a **content operation**: add one
  object to `src/content/verticals.ts` and the page builds itself. No code
  change required.
- **ROI / cost-comparison calculator** — `src/components/ROICalculator.tsx`.
  Compares current per-spot production cost vs. a flat Spotline subscription.
  Cost-of-creative only — invents no traffic, unit, or timeline claims.
- **Sample reel placeholder slots** — the reel is **not yet rendered**.
  `ReelPlayer` shows a clearly-marked placeholder everywhere a video appears.
  See `public/reel/README.md` for the one-step WS-3 drop-in.
- **Get-Started handoff & attribution** — every CTA routes to the portal
  signup carrying `signup_vertical`, `signup_source`, and campaign params
  (`utm_*`, `gclid`...). See `src/lib/attribution.ts`.
- **Analytics / funnel tracking** — `src/lib/analytics.ts` tracks the funnel
  (reel view → pricing view → get-started click). Vercel Analytics is wired
  in; GA4 loads if `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set.

### Brand system

Implemented in `src/app/globals.css`: deep navy `#080F1A`, purple `#7B61FF`,
blue `#4DA8FF`, teal `#28E0C7`, light gray `#F2F4F7`, with the
purple→blue→teal signature gradient. Type is Sora (display) + Inter (body) via
`next/font`. Dark, premium, media-studio aesthetic. Copy is results-forward
throughout — AI is one of four feature pillars, never a headline.

---

## Environment variables

All optional. Copy `.env.example` to `.env.local` for local overrides; set the
same keys in the Vercel dashboard for production.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_PORTAL_URL` | Portal base URL for the Get-Started handoff. Default `https://app.thespotline.com`. |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for canonical tags / sitemap / OG. Default `https://thespotline.com`. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 Measurement ID. If unset, GA is not loaded. |
| `SUPABASE_URL` | Supabase project URL — **same project as the portal**. |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service-role key (server-only). |

If Supabase vars are unset, `/api/book-call` logs the lead and still returns
success (safe no-op).

---

## Deploying to Vercel (Carl's account required)

The build is **deploy-ready**. Vercel project creation and DNS require Carl's
account. Exact steps:

### 1. Push the code to a Git repo
Create a repo (GitHub/GitLab/Bitbucket) and push the contents of
`D:\agentWork\spotline-marketing-site`. (This folder is intentionally **not**
inside Google Drive to avoid sync issues.)

### 2. Create the Vercel project
- In the Vercel dashboard: **Add New → Project**, import the repo.
- This is a **separate Vercel project** from the portal (per the brief).
- Framework preset auto-detects as **Next.js**. Leave build settings default
  (`vercel.json` already pins them).
- Deploy. The first build produces a working `*.vercel.app` URL.

### 3. Set environment variables
In **Project → Settings → Environment Variables**, add (Production scope):
- `NEXT_PUBLIC_SITE_URL` = `https://thespotline.com`
- `NEXT_PUBLIC_PORTAL_URL` = `https://app.thespotline.com`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` = the GA4 ID (once GA4 is created)
- `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` = from the portal's Supabase
  project (once it exists)

Redeploy after adding variables so they take effect.

### 4. Connect the domain
- **Project → Settings → Domains** → add `thespotline.com` and `www.thespotline.com`.
- At the domain registrar, set the DNS records Vercel shows — typically an
  **A record** for the apex (`thespotline.com`) and a **CNAME** for `www`.
  Vercel displays the exact target values.
- Vercel provisions HTTPS automatically once DNS resolves.
- Keep `app.thespotline.com` pointed at the **portal's** Vercel project — it
  is a separate deployment.

### 5. Create the Supabase leads table
In the portal's Supabase project, run the SQL in the header comment of
`src/app/api/book-call/route.ts` to create the `marketing_leads` table.

### 6. Post-deploy verification
- Click a "Get Started" CTA and confirm the portal URL carries
  `signup_vertical` and `signup_source`.
- Submit the "Book a call" form and confirm a row lands in
  `marketing_leads`.
- Confirm Vercel Analytics shows page views; confirm GA4 receives funnel
  events (once GA4 is configured).

---

## Dropping in the sample reel (WS-3)

The reel is not rendered yet. When WS-3 delivers, follow
`public/reel/README.md` — place the video/poster files in `public/reel/` and
fill the `videoSrc`/`poster` fields in `src/content/spots.ts`. No code change.

---

## Byproduct deliverables (Operations Manual)

- **Copy/messaging guide** — canonical site copy lives in `src/lib/site.ts`
  and `src/content/verticals.ts`; reuse it for sales scripts (WS-7) and
  outbound sequences (WS-8).
- **Vertical LP playbook** — adding a vertical = add one entry to
  `src/content/verticals.ts` (+ optional segment-matched reel cuts in
  `src/content/spots.ts`). This is the WS-12 spin-up process.
