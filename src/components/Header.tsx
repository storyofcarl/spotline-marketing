'use client';

/**
 * Sticky site header with responsive navigation.
 */

import Link from 'next/link';
import { useState } from 'react';
import Logo from './Logo';
import CTAButton from './CTAButton';
import { NAV_LINKS } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(8, 15, 26, 0.82)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 72,
        }}
      >
        <Link href="/" aria-label="The Spotline — home">
          <Logo height={36} />
        </Link>

        {/* Desktop nav */}
        <nav className="nav-desktop" aria-label="Primary">
          <ul style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    color: 'var(--text-muted)',
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-desktop" style={{ display: 'flex', gap: 12 }}>
          <Link href="/book-a-call" className="btn btn-ghost">
            Book a call
          </Link>
          <CTAButton
            attribution={{ vertical: 'general', source: 'header' }}
          />
        </div>

        {/* Mobile toggle */}
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
          style={{
            background: 'transparent',
            border: '1px solid var(--border-strong)',
            borderRadius: 10,
            width: 44,
            height: 44,
            cursor: 'pointer',
            color: 'var(--text)',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            {open ? (
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6h14M3 10h14M3 14h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          className="nav-mobile"
          aria-label="Primary mobile"
          style={{
            borderTop: '1px solid var(--border)',
            background: 'var(--surface)',
            padding: '18px 24px 28px',
          }}
        >
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'block',
                    padding: '12px 0',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    color: 'var(--text)',
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              marginTop: 18,
            }}
          >
            <Link
              href="/book-a-call"
              className="btn btn-secondary"
              onClick={() => setOpen(false)}
            >
              Book a 15-min call
            </Link>
            <CTAButton
              attribution={{ vertical: 'general', source: 'header-mobile' }}
            />
          </div>
        </nav>
      )}

      <style>{`
        .nav-toggle { display: none; }
        @media (max-width: 860px) {
          .nav-desktop { display: none !important; }
          .nav-toggle { display: inline-flex; align-items: center; justify-content: center; }
        }
        @media (min-width: 861px) {
          .nav-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
