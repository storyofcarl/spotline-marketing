/**
 * Shared layout for legal pages (privacy, terms). Provides consistent
 * typographic styling for prose content.
 */

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalLayout({
  title,
  lastUpdated,
  children,
}: LegalLayoutProps) {
  return (
    <section className="section" aria-labelledby="legal-heading">
      <div className="container" style={{ maxWidth: 760 }}>
        <p className="eyebrow">Legal</p>
        <h1
          id="legal-heading"
          style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}
        >
          {title}
        </h1>
        <p
          style={{
            color: 'var(--text-faint)',
            fontSize: '0.9rem',
            marginTop: 8,
          }}
        >
          Last updated {lastUpdated}
        </p>
        <div className="legal-prose">{children}</div>
      </div>

      <style>{`
        .legal-prose {
          margin-top: 32px;
          color: var(--text-muted);
        }
        .legal-prose h2 {
          font-size: 1.25rem;
          color: var(--text);
          margin: 32px 0 10px;
        }
        .legal-prose p { margin-bottom: 14px; }
        .legal-prose ul {
          list-style: disc;
          padding-left: 22px;
          margin-bottom: 14px;
        }
        .legal-prose li { margin-bottom: 6px; }
        .legal-prose a { color: var(--blue); }
      `}</style>
    </section>
  );
}
