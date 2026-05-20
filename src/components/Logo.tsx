/**
 * The Spotline wordmark.
 *
 * The brand mark is the word "Spotline" with "The" set small above it, plus
 * a signal-line glyph nodding to the "line / feed / production stream"
 * metaphor in the brand system. Rendered as inline SVG so it stays crisp,
 * theme-aware, and dependency-free.
 */

interface LogoProps {
  /** Pixel height of the mark. Width scales automatically. */
  height?: number;
  /** Accessible label. */
  title?: string;
}

export default function Logo({ height = 34, title = 'The Spotline' }: LogoProps) {
  return (
    <span
      role="img"
      aria-label={title}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        height,
      }}
    >
      {/* Signal-line glyph */}
      <svg
        width={height}
        height={height}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="spotline-mark" x1="0" y1="0" x2="36" y2="36">
            <stop offset="0%" stopColor="#7B61FF" />
            <stop offset="52%" stopColor="#4DA8FF" />
            <stop offset="100%" stopColor="#28E0C7" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="9" fill="url(#spotline-mark)" />
        <path
          d="M7 21.5h5l3.2-8 4 13 3.4-9.5 2.1 4.5H29"
          stroke="#06101D"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{
          display: 'flex',
          flexDirection: 'column',
          lineHeight: 1,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: height * 0.26,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-faint)',
          }}
        >
          The
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: height * 0.5,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--text)',
          }}
        >
          Spotline
        </span>
      </span>
    </span>
  );
}
