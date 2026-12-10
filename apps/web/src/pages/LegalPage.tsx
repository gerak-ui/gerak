import type { ReactNode } from 'react';
import { legalLinks } from '@/data/legalLinks';
import { proOffer } from '@/data/proOffer';

import mitLicense from '../../../../LICENSE?url';

const supportHref = `mailto:${proOffer.supportEmail}`;

type LegalTitle = (typeof legalLinks)[number]['title'];

const subtitles: Record<LegalTitle, string> = {
  Privacy: 'How Gerak handles site preferences and Polar purchase data.',
  Terms: 'Purchases, delivery, refunds, and acceptable use for @gerak-ui/pro.',
  License: 'MIT open-source terms for Gerak Core and commercial terms for @gerak-ui/pro.',
};

const content: Record<LegalTitle, ReactNode> = {
  Privacy: (
    <>
      <section>
        <h2>Browsing Gerak</h2>
        <p>
          Gerak does not use analytics trackers, fingerprinting, or advertising cookies. Your theme
          and sound preferences are stored locally in your browser via <code>localStorage</code> and
          are never sent to Gerak. You can clear those preferences at any time in your browser
          settings.
        </p>
      </section>
      <section>
        <h2>Purchases and billing</h2>
        <p>
          <a href="https://polar.sh" target="_blank" rel="noreferrer">
            Polar
          </a>{' '}
          is the Merchant of Record for <code>@gerak-ui/pro</code>. Polar collects and processes the
          information required for checkout, invoicing, sales tax/VAT, and license key delivery
          under its{' '}
          <a href="https://polar.sh/legal/privacy-policy" target="_blank" rel="noreferrer">
            privacy policy
          </a>
          . Gerak never sees or stores your payment card details.
        </p>
      </section>
      <section>
        <h2>Private registry requests</h2>
        <p>
          When you install <code>@gerak-ui/pro</code> from <code>registry.gerak.dev</code>, your
          Polar license key is validated against Polar’s API to authorize package downloads and
          prevent key abuse. Request logs are minimal and are not sold or shared with third parties.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          For privacy questions or data requests, email{' '}
          <a href={supportHref}>{proOffer.supportEmail}</a>.
        </p>
      </section>
    </>
  ),
  Terms: (
    <>
      <section>
        <h2>Purchases and delivery</h2>
        <p>
          <code>@gerak-ui/pro</code> is a one-time digital purchase, not a recurring subscription.
          Polar is the Merchant of Record. Once payment is confirmed, you receive immediate access
          to your Polar license key for the private npm registry (<code>registry.gerak.dev</code>)
          along with downloadable source assets. Your purchase includes lifetime updates to{' '}
          <code>@gerak-ui/pro</code> at no extra charge.
        </p>
      </section>
      <section>
        <h2>License keys and fair use</h2>
        <p>
          Each individual license key is intended for one developer across their personal machines
          and CI/CD environments. Do not publish your license key in public repositories or share it
          across a team. If a key is accidentally leaked, contact{' '}
          <a href={supportHref}>{proOffer.supportEmail}</a> and we will rotate it for you. Keys that
          show abusive sharing may be revoked.
        </p>
      </section>
      <section>
        <h2>Refunds</h2>
        <p>
          If <code>@gerak-ui/pro</code> is not the right fit, email{' '}
          <a href={supportHref}>{proOffer.supportEmail}</a> or contact Polar through your purchase
          receipt within 14 days with your order details. Polar processes refunds as Merchant of
          Record. Nothing in these terms limits your statutory refund or cancellation rights under
          applicable law.
        </p>
      </section>
      <section>
        <h2>Using Gerak</h2>
        <p>
          Use Gerak in your own and client projects under the applicable{' '}
          <a href="/license/">license</a>. Do not redistribute or resell raw{' '}
          <code>@gerak-ui/pro</code> source files. Gerak is provided “as is”, without warranties to
          the fullest extent permitted by law.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms or billing? Reach out at{' '}
          <a href={supportHref}>{proOffer.supportEmail}</a>.
        </p>
      </section>
    </>
  ),
  License: (
    <>
      <section>
        <h2>Gerak Core · MIT License</h2>
        <p>
          All free <code>gerak-ui</code> icons, animations, sounds, and runtime code are open source
          under the{' '}
          <a href={mitLicense} download="Gerak-LICENSE.txt">
            MIT License
          </a>
          . You may use, copy, modify, merge, publish, and distribute them—including in commercial
          products—as long as you retain the copyright and license notice.
        </p>
      </section>
      <section>
        <h2>@gerak-ui/pro · Commercial License</h2>
        <p>
          A <code>@gerak-ui/pro</code> purchase grants a non-exclusive, worldwide, perpetual license
          for one developer to use the Pro icons, animations, and audio assets in unlimited
          personal, client, and commercial projects.
        </p>
        <ul>
          <li>
            <strong>Allowed:</strong> Ship Pro icons in unlimited web apps, mobile apps, SaaS
            products, and client deliverables; modify colors, strokes, motion, and audio for your
            projects.
          </li>
          <li>
            <strong>Not allowed:</strong> Redistribute, sublicense, or resell raw{' '}
            <code>@gerak-ui/pro</code> assets, publish them in an open-source repo, or include them
            in a competing icon pack, UI kit, or template asset library.
          </li>
        </ul>
      </section>
      <section>
        <h2>Team licensing</h2>
        <p>
          Need seats for multiple developers or an agency? Email{' '}
          <a href={supportHref}>{proOffer.supportEmail}</a> for team licensing.
        </p>
      </section>
    </>
  ),
};

export function LegalPage({ page }: { page: (typeof legalLinks)[number] }) {
  return (
    <main
      className="page legal-page mx-auto w-[min(680px,calc(100%-40px))] pt-[clamp(28px,5vh,48px)] pb-14"
      id="main"
      aria-labelledby="legal-title"
    >
      <nav
        className="mb-7 inline-flex items-center gap-1 rounded-full border border-line bg-soft p-[3px]"
        aria-label="Legal documents"
      >
        {legalLinks.map((item) => {
          const active = item.title === page.title;
          return (
            <a
              key={item.path}
              href={item.path}
              aria-current={active ? 'page' : undefined}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? 'bg-raised text-ink shadow-[0_1px_2px_color-mix(in_srgb,var(--ink)_8%,transparent)]'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {item.title}
            </a>
          );
        })}
      </nav>

      <header className="border-b border-line pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1
            id="legal-title"
            className="m-0 font-display text-[clamp(30px,4.6vw,42px)] leading-[1.08] font-semibold tracking-[-0.05em] text-ink"
          >
            {page.title}
          </h1>
          <span className="font-mono text-[11px] text-muted">Updated April 2026</span>
        </div>
        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">{subtitles[page.title]}</p>
      </header>

      <div className="mt-7 grid gap-6 text-[14.5px] leading-[1.7] text-muted [&_a]:text-ink [&_a]:underline [&_a]:decoration-edge [&_a]:underline-offset-[3px] [&_a:hover]:decoration-current [&_code]:rounded-[5px] [&_code]:bg-soft [&_code]:px-[5px] [&_code]:py-[1px] [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-ink [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-[16px] [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:mt-1.5 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:mt-2.5 [&_ul]:list-disc [&_ul]:pl-5">
        {content[page.title]}
      </div>
    </main>
  );
}
