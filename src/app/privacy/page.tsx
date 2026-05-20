/**
 * Privacy Policy (`/privacy`).
 *
 * Baseline policy covering what the marketing site collects. Carl / legal
 * counsel should review and finalize before launch; placeholders for the
 * contact address are clearly marked.
 */

import type { Metadata } from 'next';
import LegalLayout from '@/components/LegalLayout';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${SITE.name} collects, uses, and protects information on ${SITE.domain}.`,
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="May 2026">
      <p>
        This Privacy Policy explains how {SITE.name}, a Composition Media
        company (&ldquo;we,&rdquo; &ldquo;us&rdquo;), collects and uses
        information when you visit {SITE.domain}.
      </p>

      <h2>Information we collect</h2>
      <p>
        <strong>Information you give us.</strong> When you submit the
        &ldquo;Book a call&rdquo; form, we collect the name, email, phone
        number, dealership name, dealership type, and any message you provide.
      </p>
      <p>
        <strong>Usage information.</strong> We use privacy-conscious analytics
        to understand how visitors use the site &mdash; pages viewed, general
        location, device type, and the marketing source a visit came from. This
        helps us measure which content and which dealer segments are most
        useful.
      </p>
      <p>
        <strong>Attribution parameters.</strong> When you click through to
        start a subscription, we pass non-identifying attribution parameters
        (such as which landing page and marketing campaign you came from) to
        our customer portal so we can understand how customers find us.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To respond to call requests and other inquiries</li>
        <li>To operate, measure, and improve the website</li>
        <li>To understand which marketing channels and segments perform best</li>
        <li>To comply with legal obligations</li>
      </ul>

      <h2>How we share information</h2>
      <p>
        We do not sell your personal information. We share it only with service
        providers that help us operate the site and our business &mdash; for
        example, our hosting provider, our analytics provider, and our customer
        database &mdash; and only as needed to provide those services, or when
        required by law.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        The site uses cookies and similar technologies for analytics and basic
        functionality. You can control cookies through your browser settings.
        Disabling them will not prevent you from using the site.
      </p>

      <h2>Data retention and security</h2>
      <p>
        We keep personal information only as long as needed for the purposes
        described here, and we use reasonable measures to protect it. No method
        of transmission or storage is completely secure.
      </p>

      <h2>Your choices</h2>
      <p>
        You may request access to, correction of, or deletion of the personal
        information you have provided to us. To make a request, contact us at
        the address below.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent to{' '}
        <a href="mailto:privacy@thespotline.com">privacy@thespotline.com</a>.
      </p>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-faint)' }}>
        Note for {SITE.name}: this is a baseline policy. Have legal counsel
        review and confirm the contact address, governing jurisdiction, and any
        state-specific disclosures (e.g. CCPA/CPRA) before launch.
      </p>
    </LegalLayout>
  );
}
