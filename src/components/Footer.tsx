/**
 * Site footer.
 */

import Link from 'next/link';
import Logo from './Logo';
import { SITE } from '@/lib/site';

const COLUMNS = [
  {
    heading: 'Product',
    links: [
      { href: '/how-it-works', label: 'How It Works' },
      { href: '/examples', label: 'Examples' },
      { href: '/pricing', label: 'Pricing' },
    ],
  },
  {
    heading: 'For Dealers',
    links: [
      { href: '/for/franchised-dealers', label: 'Franchised Dealers' },
      { href: '/for/independent-dealers', label: 'Independent Dealers' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/book-a-call', label: 'Book a Call' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        background: 'var(--surface)',
        padding: '64px 0 36px',
      }}
    >
      <div className="container">
        <div className="footer-grid">
          <div style={{ maxWidth: 320 }}>
            <Logo height={38} />
            <p
              style={{
                color: 'var(--text-muted)',
                marginTop: 18,
                fontSize: '0.96rem',
              }}
            >
              {SITE.tagline} Professional TV commercials for car dealerships,
              produced fresh every month.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4
                style={{
                  fontSize: '0.82rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-faint)',
                  marginBottom: 16,
                }}
              >
                {col.heading}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="divider" style={{ margin: '44px 0 24px' }} />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            color: 'var(--text-faint)',
            fontSize: '0.86rem',
          }}
        >
          <span>
            &copy; {new Date().getFullYear()} {SITE.name}. A Composition Media
            company.
          </span>
          <span>{SITE.domain}</span>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.6fr repeat(4, 1fr);
          gap: 40px;
        }
        @media (max-width: 860px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 520px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
