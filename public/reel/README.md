# Sample reel assets (WS-3 drop-in)

This folder holds the finished sample reel and per-spot video files. The reel
is **not yet rendered** — until WS-3 delivers, the site shows clearly-marked
placeholder slots everywhere a video would appear.

## How to drop in the reel when WS-3 completes

1. Place the video files in this folder, e.g.:
   - `full-reel.mp4` — the full sample reel
   - `franchised-model-year-end.mp4`
   - `franchised-service-loyalty.mp4`
   - `independent-offer-of-the-week.mp4`
   - `independent-credit-friendly.mp4`
   - `generic-brand-anthem.mp4`
   - Matching poster images, e.g. `franchised-model-year-end.jpg`

2. Open `src/content/spots.ts` and set the `videoSrc` and `poster` fields for
   each spot, e.g.:

   ```ts
   videoSrc: '/reel/franchised-model-year-end.mp4',
   poster: '/reel/franchised-model-year-end.jpg',
   ```

3. For the homepage / examples full-reel slots, pass `src` and `poster`
   directly to the `<ReelPlayer />` component (see `src/app/page.tsx` and
   `src/app/examples/page.tsx`).

That is the entire change — no other code edits are required. A `ReelPlayer`
with a non-empty `src` automatically renders the real `<video>` element
(autoplay muted, click to unmute).

## Encoding guidance

- H.264 MP4, web-optimized (faststart), 1080p for 16:9 cuts.
- Keep file sizes reasonable; the player lazy-loads and the reel should not
  block hero LCP.
