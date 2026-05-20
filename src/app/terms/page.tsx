/**
 * Terms of Use (`/terms`).
 *
 * Covers use of the marketing website. The actual subscription agreement
 * (service terms, billing, SLA) is presented and accepted in the portal at
 * signup (WS-5) — this page intentionally does not restate it. Carl / legal
 * counsel should review before launch.
 */

import type { Metadata } from 'next';
import LegalLayout from '@/components/LegalLayout';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: `The terms that govern use of the ${SITE.domain} website.`,
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Use" lastUpdated="May 2026">
      <p>
        These Terms of Use govern your use of {SITE.domain} (the
        &ldquo;Site&rdquo;), operated by {SITE.name}, a Composition Media
        company. By using the Site you agree to these terms.
      </p>

      <h2>The Site is informational</h2>
      <p>
        The Site describes our subscription service for producing
        professional TV commercials. Content on the Site is provided for
        general information and does not constitute an offer or a contract.
      </p>

      <h2>The subscription agreement is separate</h2>
      <p>
        Becoming a customer &mdash; including pricing, billing terms, service
        levels, revisions, and cancellation &mdash; is governed by the
        subscription agreement presented and accepted during signup in our
        customer portal. Nothing on this Site modifies that agreement.
      </p>

      <h2>Estimates and examples</h2>
      <p>
        Any calculators, sample figures, or examples on the Site are
        illustrative estimates based on the inputs provided. They are not
        quotes and are not a guarantee of pricing, savings, or business
        results.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Site, its content, and the {SITE.name} brand, logos, and sample
        creative are owned by us or our licensors and are protected by
        applicable law. You may not copy, reproduce, or use them without
        permission.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Do not use the Site for any unlawful purpose</li>
        <li>Do not attempt to disrupt, probe, or gain unauthorized access</li>
        <li>Do not scrape or harvest content or contact information at scale</li>
      </ul>

      <h2>Third-party links</h2>
      <p>
        The Site may link to third-party websites, including our customer
        portal. We are not responsible for the content or practices of sites
        we do not operate.
      </p>

      <h2>Disclaimers and limitation of liability</h2>
      <p>
        The Site is provided &ldquo;as is&rdquo; without warranties of any
        kind. To the fullest extent permitted by law, we are not liable for
        any indirect or consequential damages arising from your use of the
        Site.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. Continued use of the Site
        after changes are posted constitutes acceptance of the updated terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{' '}
        <a href="mailto:hello@thespotline.com">hello@thespotline.com</a>.
      </p>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-faint)' }}>
        Note for {SITE.name}: baseline terms. Have legal counsel review and
        confirm the governing jurisdiction and contact address before launch.
      </p>
    </LegalLayout>
  );
}
