'use client';

/**
 * Sample reel player (WS-3 placeholder slot).
 *
 * The reel is NOT yet rendered. When `src` is empty this renders a clearly
 * marked PLACEHOLDER. When WS-3 delivers, set `videoSrc`/`poster` in
 * src/content/spots.ts (or pass `src` directly) and the real <video> renders:
 * autoplay muted, click to unmute (WS-4 §4 homepage spec).
 *
 * Fires the `reel_view` funnel event the first time the slot enters view.
 */

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

interface ReelPlayerProps {
  /** Video file under /public/reel/. Empty string => placeholder. */
  src?: string;
  /** Poster image under /public/reel/. */
  poster?: string;
  /** Label shown on the placeholder, e.g. "Sample reel". */
  placeholderLabel?: string;
  /** Aspect ratio CSS value. Defaults to 16/9. */
  aspectRatio?: string;
}

export default function ReelPlayer({
  src = '',
  poster = '',
  placeholderLabel = 'Sample reel',
  aspectRatio = '16 / 9',
}: ReelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [muted, setMuted] = useState(true);
  const viewed = useRef(false);

  // Fire the reel_view funnel event once the slot scrolls into view.
  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !viewed.current) {
            viewed.current = true;
            trackEvent('reel_view', { source: placeholderLabel });
          }
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [placeholderLabel]);

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }

  const frame = {
    position: 'relative' as const,
    width: '100%',
    aspectRatio,
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    border: '1px solid var(--border-strong)',
    background: 'var(--card)',
  };

  // ----- Real reel (WS-3 delivered) ----------------------------------------
  if (src) {
    return (
      <div ref={wrapRef} style={frame}>
        <video
          ref={videoRef}
          src={src}
          poster={poster || undefined}
          autoPlay
          muted
          loop
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <button
          onClick={toggleMute}
          aria-label={muted ? 'Unmute reel' : 'Mute reel'}
          style={{
            position: 'absolute',
            bottom: 16,
            right: 16,
            background: 'rgba(8, 15, 26, 0.78)',
            border: '1px solid var(--border-strong)',
            color: 'var(--text)',
            borderRadius: 999,
            padding: '9px 16px',
            fontSize: '0.85rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {muted ? 'Tap for sound' : 'Mute'}
        </button>
      </div>
    );
  }

  // ----- Placeholder slot (WS-3 not yet delivered) -------------------------
  return (
    <div
      ref={wrapRef}
      style={{
        ...frame,
        background:
          'linear-gradient(135deg, rgba(123,97,255,0.16), rgba(40,224,199,0.08))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      data-placeholder="reel"
      aria-label={`${placeholderLabel} — coming soon`}
    >
      {/* Dashed overlay clearly marks this as a placeholder slot */}
      <div
        style={{
          position: 'absolute',
          inset: 14,
          border: '2px dashed rgba(242,244,247,0.28)',
          borderRadius: 16,
          pointerEvents: 'none',
        }}
      />
      <div style={{ textAlign: 'center', padding: 24 }}>
        <div
          style={{
            width: 64,
            height: 64,
            margin: '0 auto 18px',
            borderRadius: '50%',
            background: 'var(--gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="#06101D" />
          </svg>
        </div>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.15rem',
          }}
        >
          {placeholderLabel}
        </p>
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.92rem',
            marginTop: 6,
            maxWidth: 360,
          }}
        >
          Reel placeholder &mdash; the finished sample spots drop in here once
          production wraps.
        </p>
      </div>
    </div>
  );
}
