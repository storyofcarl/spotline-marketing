/**
 * 404 page.
 */

import Link from 'next/link';

export default function NotFound() {
  return (
    <section
      className="section"
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div className="container" style={{ maxWidth: 520 }}>
        <span
          className="gradient-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '5rem',
            lineHeight: 1,
          }}
        >
          404
        </span>
        <h1 style={{ fontSize: '1.8rem', marginTop: 14 }}>
          That page is off the air.
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>
          The page you were looking for does not exist or has moved.
        </p>
        <div
          style={{
            display: 'flex',
            gap: 12,
            justifyContent: 'center',
            marginTop: 26,
            flexWrap: 'wrap',
          }}
        >
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href="/examples" className="btn btn-secondary">
            See the work
          </Link>
        </div>
      </div>
    </section>
  );
}
